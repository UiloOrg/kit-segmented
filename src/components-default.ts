import type {
  Props as USegmentedProps,
  Emits as USegmentedEmits,
  Slots as USegmentedSlots,
} from './USegmented.vue';
import type { UiloComponentDefault } from '@uilo/kit-config';


declare module '@uilo/kit-config' {
  interface UiloComponentDefaults {
    USegmented?: UiloComponentDefault<USegmentedProps, USegmentedEmits, USegmentedSlots>;
  }
}
