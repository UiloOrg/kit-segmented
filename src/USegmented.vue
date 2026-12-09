<script lang="ts">
/** 分段值。
 * @en Segmented value. */
export type SegmentedValue = string | number;

/** 分段选项。
 * @en Segmented option. */
export interface SegmentedOption {
  /** 选项文案。
   * @en Option label. */
  label: string;
  /** 选项值。
   * @en Option value. */
  value: SegmentedValue;
  /** 是否禁用该选项。
   * @en Whether this option is disabled. */
  disabled?: boolean;
}

/** 分段控制器尺寸。
 * @en Segmented size. */
export type SegmentedSize = 'sm' | 'md' | 'lg';

/** 分段控制器属性。
 * @en Segmented props. */
export interface Props {
  /** 当前值；传入时受控。
   * @en Current value; controlled when provided. */
  modelValue?: SegmentedValue;
  /** 非受控时的初始值。
   * @en Initial value when uncontrolled. */
  defaultValue?: SegmentedValue;
  /**
   * 选项列表。
   * @default []
   * @en Option list.
   */
  options?: SegmentedOption[];
  /**
   * 禁用整个控件。
   * @default false
   * @en Disable the whole control.
   */
  disabled?: boolean;
  /**
   * 尺寸。
   * @default 'md'
   * @en Size.
   */
  size?: SegmentedSize;
  /**
   * 是否占满父容器宽度并均分选项。
   * @default false
   * @en Whether to fill the parent width and distribute options evenly.
   */
  block?: boolean;
  /** 控件组的无障碍名称。
   * @en Accessible name for the radio group. */
  ariaLabel?: string;
}

/** 分段控制器事件。
 * @en Segmented events. */
export interface Emits {
  /** 选中值变化。
   * @en Emitted when the selected value changes. */
  'update:modelValue': [value: SegmentedValue];
  /** 用户操作后的选中值。
   * @en Emitted with the selected value after user interaction. */
  change: [value: SegmentedValue];
}

/** 分段控制器插槽参数。
 * @en Segmented slot props. */
export interface SegmentedSlotProps {
  option: SegmentedOption;
  selected: boolean;
}

/** 分段控制器插槽。
 * @en Segmented slots. */
export interface Slots {
  /** 自定义选项内容。
   * @en Custom option content. */
  option: (props: SegmentedSlotProps) => unknown;
}
</script>

<script setup lang="ts">
import { useComponentSize, useComponentProps } from '@uilo/kit-config';
import { computed, ref } from 'vue';

const rawProps = withDefaults(defineProps<Props>(), {
  modelValue: undefined,
  size: 'md',
  defaultValue: undefined,
  options: () => [],
  disabled: false,
  block: false,
  ariaLabel: '',
});
const emit = defineEmits<Emits>();
const props = useComponentProps('USegmented', rawProps);
const resolvedSize = useComponentSize(props, ['sm', 'md', 'lg'] as const, 'USegmented');
defineSlots<Slots>();

const inner = ref<SegmentedValue | undefined>(props.defaultValue);
const controlled = computed(() => props.modelValue !== undefined);
const selected = computed(() => (controlled.value ? props.modelValue : inner.value));

const isDisabled = (option: SegmentedOption): boolean => props.disabled || option.disabled === true;

const select = (option: SegmentedOption): void => {
  if (isDisabled(option)) return;
  if (!controlled.value) inner.value = option.value;
  emit('update:modelValue', option.value);
  emit('change', option.value);
};

const buttons = ref<(HTMLButtonElement | null)[]>([]);
const setButton = (element: Element | null, index: number): void => {
  buttons.value[index] = element as HTMLButtonElement | null;
};

const firstEnabled = computed(() => props.options.find((option) => !isDisabled(option)));
const tabindexFor = (option: SegmentedOption): number => {
  if (isDisabled(option)) return -1;
  if (selected.value !== undefined) return selected.value === option.value ? 0 : -1;
  return firstEnabled.value?.value === option.value ? 0 : -1;
};

const move = (currentIndex: number, step: number): void => {
  const count = props.options.length;
  let index = currentIndex;
  for (let i = 0; i < count; i += 1) {
    index = (index + step + count) % count;
    const option = props.options[index];
    if (option && !isDisabled(option)) {
      select(option);
      buttons.value[index]?.focus();
      return;
    }
  }
};

const onKeydown = (event: KeyboardEvent, index: number): void => {
  if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
    event.preventDefault();
    move(index, 1);
    return;
  }
  if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
    event.preventDefault();
    move(index, -1);
    return;
  }
  if (event.key === 'Home') {
    event.preventDefault();
    const first = props.options.findIndex((option) => !isDisabled(option));
    if (first >= 0) move(first - 1, 1);
    return;
  }
  if (event.key === 'End') {
    event.preventDefault();
    const last = [...props.options].reverse().findIndex((option) => !isDisabled(option));
    if (last >= 0) move(props.options.length - last, -1);
  }
};
</script>

<template>
  <div
    class="u-segmented"
    :class="[`u-segmented--${resolvedSize}`, { 'is-block': block, 'is-disabled': disabled }]"
    role="radiogroup"
    :aria-label="ariaLabel || undefined"
  >
    <button
      v-for="(option, index) in options"
      :key="option.value"
      :ref="(element) => setButton(element as Element | null, index)"
      type="button"
      role="radio"
      class="u-segmented__item"
      :class="{ 'is-selected': option.value === selected }"
      :aria-checked="option.value === selected ? 'true' : 'false'"
      :disabled="isDisabled(option)"
      :tabindex="tabindexFor(option)"
      @click="select(option)"
      @keydown="onKeydown($event, index)"
    >
      <slot name="option" :option="option" :selected="option.value === selected">
        {{ option.label }}
      </slot>
    </button>
  </div>
</template>

<style scoped>
.u-segmented {
  display: inline-flex;
  box-sizing: border-box;
  max-width: 100%;
  gap: 0;
  padding: var(--uilo-space-1);
  overflow-x: auto;
  background: var(--uilo-color-bg-subtle);
  border-radius: var(--uilo-radius-md);
  font-family: var(--uilo-font-sans);
  scroll-snap-type: x proximity;
  scrollbar-width: none;
}

.u-segmented::-webkit-scrollbar {
  display: none;
}

.u-segmented.is-block {
  display: flex;
  width: 100%;
}

.u-segmented.is-block .u-segmented__item {
  flex: 1;
}

.u-segmented__item {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--uilo-space-1);
  flex: 0 0 auto;
  min-width: var(--uilo-control-height-touch-min);
  height: max(var(--uilo-size-28), var(--uilo-control-height-touch-min));
  padding: 0 var(--uilo-space-3);
  overflow: hidden;
  text-overflow: ellipsis;
  scroll-snap-align: start;
  color: var(--uilo-color-text-secondary);
  font-family: inherit;
  font-size: var(--uilo-font-size-12);
  font-weight: var(--uilo-font-weight-medium);
  white-space: nowrap;
  background: transparent;
  border: 0;
  border-radius: calc(var(--uilo-radius-md) - var(--uilo-size-2));
  cursor: pointer;
}

.u-segmented--sm .u-segmented__item {
  height: max(var(--uilo-size-24), var(--uilo-control-height-touch-min));
  padding: 0 var(--uilo-space-2);
}

.u-segmented--lg .u-segmented__item {
  height: max(var(--uilo-size-32), var(--uilo-control-height-touch-min));
  padding: 0 var(--uilo-space-4);
  font-size: var(--uilo-font-size-13);
}

@media (hover: hover) and (pointer: fine) {
  .u-segmented__item:hover:not(:disabled) {
    color: var(--uilo-color-text-primary);
  }
}

.u-segmented__item.is-selected {
  color: var(--uilo-color-text-primary);
  background: var(--uilo-color-bg-surface);
  box-shadow: var(--uilo-shadow-sm);
}

.u-segmented__item:disabled {
  color: var(--uilo-color-text-disabled);
  cursor: not-allowed;
}

.u-segmented.is-disabled {
  opacity: 0.7;
}
</style>
