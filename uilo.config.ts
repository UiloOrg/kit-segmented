import { defineUiloConfig } from '@uilo/config/docs';
import { component } from '@uilo/config/rules';

export default defineUiloConfig({
  rules: component,
  docs: {
    package: {
      kind: 'component',
      name: 'USegmented',
      slug: 'segmented',
      siteId: 'kit',
      sitePath: 'components/segmented',
      category: { 'zh-CN': '导航', 'en-US': 'Navigation' },
      since: '1.0.1',
      examplesOrder: ['BasicDemo', 'FeaturesDemo'],
      readmeBanner: {
        light: '/brand/uilo-kit-lockup.svg',
        dark: '/brand/uilo-kit-lockup-dark.svg',
        alt: 'Uilo Kit',
        width: 168,
      },
    },
  },
});
