import { mount } from '@vue/test-utils';
import { describe, expect, it } from 'vitest';
import { h } from 'vue';

import USegmented from '../src/USegmented.vue';

const options = [
  { label: '列表', value: 'list' },
  { label: '卡片', value: 'grid' },
  { label: '时间线', value: 'timeline', disabled: true },
];

describe('USegmented', () => {
  it('渲染 radiogroup 与选项', () => {
    const wrapper = mount(USegmented, {
      props: { options, ariaLabel: '视图', defaultValue: 'list' },
    });
    expect(wrapper.attributes('role')).toBe('radiogroup');
    expect(wrapper.attributes('aria-label')).toBe('视图');
    const items = wrapper.findAll('[role="radio"]');
    expect(items).toHaveLength(3);
    expect(items[0].attributes('aria-checked')).toBe('true');
    expect(items[1].attributes('aria-checked')).toBe('false');
  });

  it('点击选项派发事件', async () => {
    const wrapper = mount(USegmented, { props: { options, modelValue: 'list' } });
    await wrapper.findAll('[role="radio"]')[1].trigger('click');
    expect(wrapper.emitted('update:modelValue')?.at(-1)).toEqual(['grid']);
    expect(wrapper.emitted('change')?.at(-1)).toEqual(['grid']);
  });

  it('受控时不在内部切换', async () => {
    const wrapper = mount(USegmented, { props: { options, modelValue: 'list' } });
    await wrapper.findAll('[role="radio"]')[1].trigger('click');
    expect(wrapper.findAll('[role="radio"]')[0].attributes('aria-checked')).toBe('true');
  });

  it('非受控时内部切换', async () => {
    const wrapper = mount(USegmented, { props: { options, defaultValue: 'list' } });
    await wrapper.findAll('[role="radio"]')[1].trigger('click');
    expect(wrapper.findAll('[role="radio"]')[1].attributes('aria-checked')).toBe('true');
  });

  it('禁用选项与整组不可点击', async () => {
    const wrapper = mount(USegmented, { props: { options, modelValue: 'list' } });
    expect(wrapper.findAll('[role="radio"]')[2].attributes('disabled')).toBeDefined();
    await wrapper.findAll('[role="radio"]')[2].trigger('click');
    expect(wrapper.emitted('update:modelValue')).toBeUndefined();

    const allDisabled = mount(USegmented, {
      props: { options, modelValue: 'list', disabled: true },
    });
    expect(
      allDisabled
        .findAll('[role="radio"]')
        .every((item) => item.attributes('disabled') !== undefined),
    ).toBe(true);
  });

  it('roving tabindex 只让选中项可聚焦', () => {
    const wrapper = mount(USegmented, { props: { options, modelValue: 'grid' } });
    const items = wrapper.findAll('[role="radio"]');
    expect(items[0].attributes('tabindex')).toBe('-1');
    expect(items[1].attributes('tabindex')).toBe('0');
  });

  it('方向键切换并移动焦点', async () => {
    const wrapper = mount(USegmented, {
      props: { options, modelValue: 'list' },
      attachTo: document.body,
    });
    const items = wrapper.findAll<HTMLElement>('[role="radio"]');
    items[0].element.focus();
    await items[0].trigger('keydown', { key: 'ArrowRight' });
    expect(wrapper.emitted('update:modelValue')?.at(-1)).toEqual(['grid']);
    expect(document.activeElement).toBe(items[1].element);
  });

  it('自定义选项插槽', () => {
    const wrapper = mount(USegmented, {
      props: { options, modelValue: 'list' },
      slots: {
        option: ({ option, selected }: { option: { label: string }; selected: boolean }) =>
          h('span', { 'data-test': 'option' }, `${option.label}${selected ? '*' : ''}`),
      },
    });
    expect(wrapper.find('[data-test="option"]').text()).toBe('列表*');
  });
});
