import { defineConfig } from 'cf/config';

export default defineConfig({
	worker: {
		name: 'svelte-app',
		compatibilityDate: '2026-10-01',
		compatibilityFlags: ['nodejs_compat'],
		workersDev: true,
		previewUrls: true
	}
});
