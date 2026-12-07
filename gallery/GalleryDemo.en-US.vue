<script setup lang="ts">
import { USegmented } from '@uilo/kit-segmented';
</script>

<template>
  <div class="gallery-demo">
    <USegmented
      :default-value="'list'"
      size="sm"
      :options="[
        { label: 'List', value: 'list' },
        { label: 'Grid', value: 'grid' },
        { label: 'Timeline', value: 'timeline' },
      ]"
      aria-label="View"
    />
  </div>
</template>

<style scoped>
.gallery-demo {
  box-sizing: border-box;
  display: flex;
  align-items: center;
  justify-content: center;
  width: calc(180 * var(--uilo-unit));
  padding: var(--uilo-space-3);
  background: var(--uilo-color-bg-surface);
  border-radius: var(--uilo-radius-lg);
  box-shadow: var(--uilo-shadow-sm);
}

.gallery-demo :deep(.u-segmented__item) {
  padding: 0 var(--uilo-space-1);
  font-size: var(--uilo-font-size-12);
}
</style>
