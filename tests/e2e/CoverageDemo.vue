<script setup lang="ts">
import { ref } from 'vue';

import { USegmented, type SegmentedOption, type SegmentedValue } from '@uilo/kit-segmented';

const period = ref<SegmentedValue>('day');
const unselected = ref<SegmentedValue | undefined>(undefined);
const lastChange = ref('');

const periodOptions: SegmentedOption[] = [
  { label: '日', value: 'day' },
  { label: '周', value: 'week' },
  { label: '月', value: 'month', disabled: true },
];
const unselectedOptions: SegmentedOption[] = [
  { label: '一', value: 'one' },
  { label: '二', value: 'two', disabled: true },
  { label: '三', value: 'three' },
];
</script>

<template>
  <section id="coverage" class="segmented-coverage">
    <div id="cov-period">
      <USegmented
        v-model="period"
        :options="periodOptions"
        aria-label="覆盖统计周期"
        @change="lastChange = String($event)"
      />
      <p id="cov-period-value">{{ period }}</p>
      <p id="cov-period-change">{{ lastChange || '无' }}</p>
    </div>
    <div id="cov-unselected">
      <USegmented v-model="unselected" :options="unselectedOptions" aria-label="覆盖未选中分组" />
      <p id="cov-unselected-value">{{ unselected ?? '未选择' }}</p>
    </div>
  </section>
</template>

<style scoped>
.segmented-coverage {
  display: grid;
  justify-items: start;
  gap: var(--uilo-space-4);
}
</style>
