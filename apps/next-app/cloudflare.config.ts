import { bindings, defineConfig } from 'cf/config';

export default defineConfig({
  worker: {
    name: 'next-app',
    compatibilityDate: '2026-10-01',
    compatibilityFlags: ['nodejs_compat'],
    entrypoint: 'vinext/server/fetch-handler',
    workersDev: true,
    previewUrls: true,
    assets: { notFoundHandling: 'none' },
    env: { ASSETS: bindings.assets() }
  }
});
