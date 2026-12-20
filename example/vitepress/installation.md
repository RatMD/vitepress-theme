---
pageHeader:
    description: Install the rat.md theme, create your first page and check the production build.
---

# Installation

This guide uses Node.js 24 or newer and npm. Run all commands from your project root. The `docs/` directory is the VitePress root, so it contains both the Markdown pages and the theme configuration.

## Install the packages

If you are starting in an empty directory, run `npm init -y` first. Use an ES module project. For a new project, run `npm pkg set type=module`.

```sh
npm install -D --save-exact vitepress@2.0.0-alpha.21
npm install -D @rat.md/vitepress-theme vite@^8 vue@^3.5
```

Keep VitePress pinned to this release. The theme replaces several internal layout components, including the header, sidebar and search dialog.

The theme brings in Fur, Tabler Icons, Tailwind CSS and Shiki. If your own Vue files import components directly from `@rat.md/fur`, also declare it as a direct dependency with `npm install -D @rat.md/fur`.

## Create the site

```text
docs/
├── .vitepress/
│   ├── config.ts
│   └── theme/
│       └── index.ts
├── public/
└── index.md
```

Create **docs/.vitepress/config.ts**. The configuration helper sets up the Vite plugins, Markdown rendering, search and navigation.

```ts
import { createRatConfig } from '@rat.md/vitepress-theme/config';

export default createRatConfig({
    project: 'example',
    title: 'Example',
    packageName: 'example',
    version: '1.0.0',
    description: 'Documentation for Example.',
    base: '/',
    sidebar: [{ text: 'Overview', link: '/' }],
    selector: false,
    socials: [],
});
```

Create **docs/.vitepress/theme/index.ts**. This entry loads the Vue layout, shared controls and styles.

```ts
import RatTheme from '@rat.md/vitepress-theme';

export default { extends: RatTheme };
```

Add **docs/index.md**. The theme uses the first heading as the page title and registers `RequestEndpoint` globally.

```md
# Example

## First request

<RequestEndpoint method="GET" path="/projects" />
```

## Add the public assets

Copy the contents of the theme's `public/` directory into `docs/public/`. This command keeps existing files.

```sh
node -e "require('node:fs').cpSync('node_modules/@rat.md/vitepress-theme/public', 'docs/public', { recursive: true, force: false })"
```

Check `rat.svg` in the header and `pytesnet.svg` in the default footer. Update the name, icons and colours in `docs/public/manifest.webmanifest` before publishing.

## Run and build

```sh
npx vitepress dev docs
```

Open the URL printed in the terminal. Check the title, the Overview link and the green GET badge. Stop the development server with Ctrl+C, then build and preview the static site.

```sh
npx vitepress build docs
npx vitepress preview docs
```

The build output is in `docs/.vitepress/dist/`. Before deploying, [configure the base path, navigation and page headers](/vitepress/configuration).

::: details The site shows the default VitePress theme
Check that both files are under `docs/.vitepress/` and that the command ends with `docs`. Restart the dev server after changing the theme entry.
:::

::: details The layout loads but icons are missing
Open the logo URL under the configured base path. For a site at `/example/`, the logo should be reachable at `/example/rat.svg`. Check that the copied files are directly inside `docs/public/`.
:::
