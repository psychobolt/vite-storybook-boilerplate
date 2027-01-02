import type { Plugin } from '@opencode/plugin';

import config from './config.json' with { type: 'json' };

const models = [...new Set(config.models)];
const fallbackErrors = ['provider.rate-limit', 'provider.free-limit'];

export default {
  id: 'model-fallback',
  async setup({ session }) {
    await session.hook('retry', async (event) => {
      const { error, model, sessionID } = event;
      if (!fallbackErrors.includes(error.type)) return;

      const index = models.indexOf(`${model.providerID}/${model.id}`);
      if (index === -1) return;

      const [providerID, ...path] = models[index + 1]?.split('/') ?? [];
      const id = path.join('/');
      if (!providerID) return;

      await session.switchModel({
        sessionID,
        model: { providerID, id }
      });
      console.error(
        `[model-fallback] ${error.type}: ${models[index]} -> ${models[index + 1]}`
      );
      event.decision = { retry: true, delay: 0 };
    });
  }
} satisfies Plugin.Plugin;
