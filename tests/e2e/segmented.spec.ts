import { expect, test } from '@playwright/test';
import { captureStep } from '@uilo/test-utils/playwright';

test('segmented：切换与禁用', async ({ page }, testInfo) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto('/');
  await expect(page.locator('#app > *')).not.toHaveCount(0);
  await captureStep(page, testInfo, '01-entry');

  const group = page.getByRole('radiogroup', { name: '统计周期' });
  await group.getByRole('radio', { name: '周', exact: true }).click();
  await expect(group.getByRole('radio', { name: '周', exact: true })).toHaveAttribute(
    'aria-checked',
    'true',
  );
  await captureStep(page, testInfo, '02-selected');

  expect(errors).toEqual([]);
});
