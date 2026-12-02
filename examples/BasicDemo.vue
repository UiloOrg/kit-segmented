<script setup lang="ts">
import { ref } from 'vue';

import { USegmented } from '@uilo/kit-segmented';

const view = ref<string | number>('list');

const options = [
  { label: '列表', value: 'list' },
  { label: '卡片', value: 'grid' },
  { label: '时间线', value: 'timeline' },
];
</script>

<template>
  <div class="example-row">
    <section class="demo-item">
      <h3 class="demo-item__title">受控</h3>
      <USegmented v-model="view" :options="options" aria-label="视图模式" />
      <p class="hint">当前：{{ view }}</p>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">非受控与尺寸</h3>
      <USegmented :default-value="'list'" :options="options" size="sm" />
      <USegmented :default-value="'grid'" :options="options" size="lg" />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">块级</h3>
      <USegmented block :default-value="'list'" :options="options" aria-label="块级视图" />
    </section>
  </div>
</template>

<style scoped>
.example-row {
  display: flex;
  flex-direction: column;
  gap: var(--uilo-space-4);
}

.demo-item {
  display: grid;
  gap: var(--uilo-space-2);
}

.demo-item__title {
  margin: 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-13);
  font-weight: var(--uilo-font-weight-medium);
}

.hint {
  margin: 0;
  color: var(--uilo-color-text-muted);
  font-size: var(--uilo-font-size-12);
}
</style>
