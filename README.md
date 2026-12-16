@rat.md/vitepress-theme - Shared VitePress Theme
================================================

We use `@rat.md/vitepress-theme` for the project documentation on [docs.rat.md](https://docs.rat.md).
It combines the [@rt.md/fur](https://fur.rat.md) component library with VitePress navigation, local
search, project and version selectors, and shared preferences for interactive examples.

[Source](https://github.com/RatMD/vitepress-theme) · [MIT](LICENSE.md)

## Requirements

- Documentation sites use VitePress `2.0.0-alpha.21`, Vite 8 and Vue 3.5.
- Theme development requires Node.js 24+ and npm.

The theme replaces several internal VitePress components. Keep VitePress pinned to the supported
version when updating your documentation project.

## Getting Started

Install the theme and its peer dependencies in your project.

```sh
npm install -D @rat.md/vitepress-theme vitepress@2.0.0-alpha.21 vite@^8 vue@^3.5
```

The theme includes @rat.md/fur, Tabler Icons, Tailwind CSS and Shiki. If your own examples import
@rat.md/fur components directly, add @rat.md/fur to your project's development dependencies as well.

Create `.vitepress/config.ts` at the project root.

```ts
import { createRatConfig } from '@rat.md/vitepress-theme/config';

export default {
    ...createRatConfig({
        project: 'example',
        title: 'Example',
        packageName: '@rat.md/example',
        version: '1.0.0',
        description: 'Guides and API reference for Example.',
        base: process.env.DOCS_BASE ?? '/',
        sidebar: [{ text: 'Overview', link: '/' }],
    }),
    srcDir: 'docs',
};
```

Load the theme in `.vitepress/theme/index.ts`.

```ts
import RatTheme from '@rat.md/vitepress-theme';

export default { extends: RatTheme };
```

Add a heading to `docs/index.md`. Copy the assets you need from
`node_modules/@rat.md/vitepress-theme/public/` into `docs/public/` and customize the web manifest.
The default layout uses `rat.svg` and `pytesnet.svg`.

```sh
npx vitepress dev
```

## Configure the Theme

Pass site settings to `createRatConfig()`. Use the project slug for `project` and set `base` to
the deployment path, such as `/select/` or `/select/~v1/`.

| Option                  | Purpose                                                           |
| ----------------------- | ----------------------------------------------------------------- |
| `navigation`, `sidebar` | Define header links, dropdowns and sidebar groups.                |
| `selector`, `projects`  | Configure the project picker or set `selector: false` to hide it. |
| `socials`, `footer`     | Supply social links, branding, navigation and credits.            |
| `exampleThemes`         | List themes available to interactive examples.                    |
| `vitePlugins`           | Add project-specific Vite plugins.                                |

For sites hosted under a project path, the header reads `/projects.json` and the project's
`versions.json`. Standalone sites can supply their own `projects` list.

## Development

```sh
npm ci
npm run dev
```

Open [127.0.0.1:5173](http://127.0.0.1:5173) to inspect the example site.

| Command             | Purpose                                                        |
| ------------------- | -------------------------------------------------------------- |
| `npm run dev`       | Start the example site with live updates.                      |
| `npm run typecheck` | Check the theme and example configuration with TypeScript.     |
| `npm run build`     | Check types and generate the configuration module for Node.js. |
| `npm test`          | Build the theme and render the example site with VitePress.    |
| `npm run preview`   | Serve the built example site.                                  |

## Thanks to

- [Vue](https://vuejs.org)
- [VitePress](https://vitepress.dev)
- [Tailwind CSS](https://tailwindcss.com)
- [Tabler Icons](https://tabler.io/icons)
- [Shiki](https://shiki.style)

## Copyright & License

Published under the [MIT License](LICENSE.md). \
Copyright © 2026 Sam <sam@rat.md> (https://rat.md)

rat.md is an open-source initiative by pytesNET.
