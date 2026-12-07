# Vite Storybook Boilerplate

[<img src="https://codecov.io/gh/psychobolt/vite-storybook-boilerplate/branch/main/graph/badge.svg" alt>](https://codecov.io/gh/psychobolt/vite-storybook-boilerplate/tree/main) [<img src="https://github.com/psychobolt/vite-storybook-boilerplate/actions/workflows/status.yml/badge.svg" alt>](https://github.com/psychobolt/vite-storybook-boilerplate/actions/workflows/status.yml?query=branch%3Amain)

A modern starter plate for building front-end components

## Features

- [ES Module enabled](https://nodejs.org/api/esm.html#enabling)
- [Monorepo](https://monorepo.tools/) support ready
  - Utilizes Yarn's [default PnP strategy](https://yarnpkg.com/features/pnp) to hoist and map workspace dependencies
  - Speed up tasks and script runs with [SWC](https://swc.rs/), [Turborepo](https://turbo.build/repo) and [remote caching](https://turbo.build/repo/docs/core-concepts/remote-caching)
  - [Workspace scripts](https://github.com/psychobolt/vite-storybook-boilerplate/tree/main/bin) for handling various workflows such as [release versioning](WORKFLOWS.md), [hybrid PnP and node_modules](https://yarnpkg.com/getting-started/recipes#hybrid-pnp--node_modules-mono-repo) support
  - [Common configs and plugins](https://github.com/psychobolt/vite-storybook-boilerplate/tree/main/packages/commons) for your project needs: [Vite](https://vitejs.dev/), [TypeScript](https://www.typescriptlang.org/), [Storybook](https://storybook.js.org), [ESLint](https://eslint.org/), [Stylelint](https://stylelint.io/), [Prettier](https://prettier.io/) and more...
- Extend and eval AI agent harnesses
  - Manage, share, and install agent packages and tools with [APM](https://microsoft.github.io/apm/) (Microsoft's Agent Package Manager)
  - Declare local knowledge and workflows using [AGENTS.md](https://agents.md/) and [skills](https://agentskills.io/)
  - Measure codebase AI readiness with [agentrc](https://github.com/microsoft/agentrc)
  - Interface with different AI models using [OpenCode](https://opencode.ai/) as a coding assistant
- Pre-commit formatting hook configured with [Husky](https://typicode.github.io/husky/) and [lint-staged](https://github.com/lint-staged/lint-staged)
- Load and store environment variables using [dotenvx](https://dotenvx.com/)
- Continous upgrades with [Renovate Bot](https://docs.renovatebot.com/)

## Development

See [development guide](DEVELOPMENT.md) for details

## Demos

Sample web application integrations with UI packages and Storyboook tests.

### Apps

- [svelte-app](apps/svelte-app/)
- [next-app](apps/next-app/)

### Packages

- [html-ui](packages/html-ui/)
- [react-ui](packages/react-ui/)
