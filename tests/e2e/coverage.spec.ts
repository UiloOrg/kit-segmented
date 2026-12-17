import { expect, test } from '@playwright/test';
import { captureStep } from '@uilo/test-utils/playwright';

test('segmented：键盘导航、禁用跳过与未选中默认值', async ({ page }, testInfo) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto('/?coverage=1');
  const scope = page.locator('#coverage');
  await expect(scope).toBeVisible();
  await captureStep(page, testInfo, '01-entry', { selector: '#coverage' });

  const group = page.getByRole('radiogroup', { name: '覆盖统计周期' });
  const day = group.getByRole('radio', { name: '日', exact: true });
  const week = group.getByRole('radio', { name: '周', exact: true });
  const month = group.getByRole('radio', { name: '月', exact: true });
  await expect(day).toHaveAttribute('aria-checked', 'true');
  await expect(month).toBeDisabled();

  await day.focus();
  await page.keyboard.press('ArrowRight');
  await expect(week).toBeFocused();
  await expect(week).toHaveAttribute('aria-checked', 'true');
  await page.keyboard.press('ArrowRight');
  await expect(day).toBeFocused();
  await expect(day).toHaveAttribute('aria-checked', 'true');
  await page.keyboard.press('ArrowLeft');
  await expect(week).toBeFocused();
  await expect(week).toHaveAttribute('aria-checked', 'true');
  await page.keyboard.press('ArrowDown');
  await expect(day).toBeFocused();
  await expect(day).toHaveAttribute('aria-checked', 'true');
  await page.keyboard.press('ArrowUp');
  await expect(week).toBeFocused();
  await expect(week).toHaveAttribute('aria-checked', 'true');
  await page.keyboard.press('Home');
  await expect(day).toBeFocused();
  await expect(day).toHaveAttribute('aria-checked', 'true');
  await page.keyboard.press('End');
  await expect(week).toBeFocused();
  await expect(week).toHaveAttribute('aria-checked', 'true');
  await expect(scope.locator('#cov-period-change')).toHaveText('week');

  const emptyGroup = page.getByRole('radiogroup', { name: '覆盖未选中分组' });
  const first = emptyGroup.getByRole('radio', { name: '一', exact: true });
  const second = emptyGroup.getByRole('radio', { name: '二', exact: true });
  const third = emptyGroup.getByRole('radio', { name: '三', exact: true });
  await expect(first).toHaveAttribute('tabindex', '0');
  await expect(second).toBeDisabled();
  await expect(second).toHaveAttribute('tabindex', '-1');
  await expect(third).toHaveAttribute('tabindex', '-1');
  await expect(scope.locator('#cov-unselected-value')).toHaveText('未选择');
  await third.click();
  await expect(third).toHaveAttribute('aria-checked', 'true');
  await expect(scope.locator('#cov-unselected-value')).toHaveText('three');
  await captureStep(page, testInfo, '02-keyboard', { selector: '#coverage' });
  expect(errors).toEqual([]);
});
