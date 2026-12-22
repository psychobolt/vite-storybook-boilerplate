export default {
  worker: {
    name: 'next-app',
    entrypoint: 'vinext/server/fetch-handler',
    compatibilityDate: '2026-10-01',
    compatibilityFlags: ['nodejs_compat'],
    workersDev: true,
    previewUrls: true,
    assets: {
      notFoundHandling: 'none'
    },
    env: {
      ASSETS: { type: 'assets' }
    }
  }
};
