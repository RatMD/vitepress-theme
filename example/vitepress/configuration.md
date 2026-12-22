---
pageHeader:
    description: Connect your pages to the sidebar and header, customise the footer and prepare the site for deployment.
---

# Configuration

Start with the [installation guide](/vitepress/installation). Keep the theme entry in `docs/.vitepress/theme/index.ts`. All site-wide settings below belong in **docs/.vitepress/config.ts**.

## Add a guide page

Create **docs/guide.md**. The first heading supplies the page title. The second heading becomes a link in the page outline.

```md
---
pageHeader:
    eyebrow: Getting started
    description: Make your first request.
    dot: false
---

# Guide

## List projects

<RequestEndpoint method="GET" path="/projects" />
```

Set `pageHeader.title` to override the visible title. Use `pageHeader: false` to keep the Markdown heading in the body instead. Set `sidebar: false` on a page that needs the full content area.

## Configure navigation

Replace the minimal configuration with this two-page site. Both the sidebar and the Guide dropdown link to real files. The footer uses the logo copied during installation.

```ts
import { createRatConfig } from '@rat.md/vitepress-theme/config';

export default createRatConfig({
    project: 'example',
    title: 'Example',
    packageName: 'example',
    version: '1.0.0',
    description: 'Documentation for Example.',
    base: '/',
    sidebar: [
        {
            text: 'Getting started',
            items: [
                { text: 'Overview', link: '/' },
                { text: 'Guide', link: '/guide' },
            ],
        },
    ],
    navigation: [
        {
            id: 'guide',
            label: 'Guide',
            items: [
                { label: 'Overview', href: '/' },
                { label: 'List projects', href: '/guide#list-projects' },
            ],
        },
        { id: 'api', label: 'API', href: '/guide' },
    ],
    selector: false,
    socials: [],
    footer: {
        variant: 'full',
        brand: { label: 'Example', href: '/', logo: '/rat.svg' },
        navigation: [
            { title: 'Docs', items: [{ label: 'Guide', href: '/guide' }] },
        ],
        copyright: '© Example',
    },
});
```

Sidebar entries use `text` and `link`. Header entries use `id` and `label`. Give a header entry an `href` for a direct link or an `items` array for a dropdown. Use `activeMatch` to match a group of routes with a regular expression.

## Theme options

| Option | What it controls |
| --- | --- |
| `project` | Required project identifier. Use the same ID in the project picker. |
| `packageName`, `version` | Required package metadata. The default npm link uses the package name. |
| `title`, `description` | The title defaults to `rat.<project>`. The site description is required. |
| `base` | Required deployment path with leading and trailing slashes. |
| `sidebar` | Required VitePress sidebar. Its order also determines previous and next links. |
| `navigation` | Links and dropdown menus for desktop and mobile. |
| `selector`, `projects` | Project picker settings and project entries. Set `selector: false` for a standalone site. |
| `versions` | Supply release links or a function that returns them. Set `false` to hide the picker. |
| `projectIcons` | Map project IDs to icons in the project picker. |
| `pageSections` | Choose the label above each page title by source path. |
| `socials` | Header links with an npm, GitHub, Storybook or RSS icon. An empty array hides them. |
| `footer` | Custom brand, links and credits. Use `full` with navigation groups or `compact` for a single row. |
| `exampleThemes` | Theme choices for custom interactive examples. Each entry has an ID, a label and an optional group. |
| `vitePlugins` | Extra Vite plugins to run alongside Tailwind CSS. |

## Project icons

Add these options to `createRatConfig()`. Keep the project picker enabled by omitting `selector: false`.

```ts
projectIcons: {
    toolkit: 'components',
    handbook: 'book',
},
```

Choose `book`, `calendar`, `code`, `components`, `forms` or `writing`. Keys match the project ID, including projects loaded from `/projects.json`. For a local entry in `projects`, you can also set `icon` directly. This takes precedence over the map.

Omit the map to keep the Select, Datetime and Writer icons. A custom map replaces those defaults. Unmatched projects use `code`.

## Documentation versions

Keep the project selector enabled in `createRatConfig()`. Setting `selector: false` hides the project name and the version beneath it.

### Version badge

Set `version` and omit `versions` to show a plain badge without a dropdown, caret or keyboard stop.

```ts
version: '2.4.1',
```

This displays **v2.4.1**. Use `version: pkg.version` to follow the installed package metadata. The badge shows the configured build version and makes no release request. Set `versions: false` to hide both the badge and the picker.

### Manual links

List releases in display order. Static lists are available during server rendering and require no data request.

```ts
versions: [
    { label: 'Stable', version: '2.4.1', href: '/guide/' },
    { label: 'Preview', href: '/preview/' },
    { label: 'v1.x', version: '1.9.3', href: '/archive/v1/', preservePath: true },
],
```

| Field | Purpose |
| --- | --- |
| `label` | Required menu text. |
| `href` | Required root-relative path or absolute HTTP(S) URL. Include the deployment prefix. |
| `version` | Optional release text. The button uses the configured package version if omitted. |
| `current` | Set `true` to select an entry explicitly. Otherwise the picker matches `href` against the site base. |
| `preservePath` | Set `true` for a release root to keep the page, query and fragment. The picker checks the page with a HEAD request and falls back to the root. Direct links are the default. |

### Load links in the browser

A synchronous or asynchronous function receives `base`, `project` and `version` when the picker mounts. Return the same array of links from any source. This example reads a plain text file with one release number per line.

```ts
versions: async ({ project, base }) => {
    const response = await fetch('/releases/' + project + '.txt');
    if (!response.ok) return [];

    return (await response.text()).split(/\r?\n/).map(line => line.trim()).filter(Boolean)
        .map(version => {
            const href = '/' + project + '/' + encodeURIComponent(version) + '/';
            return { label: 'Release ' + version, version, href, current: href === base };
        });
},
```

VitePress serialises the function for the browser. Keep it self-contained and use its arguments, local variables and browser APIs. Imports, variables from the surrounding config and Node.js APIs are unavailable inside the callback. Keep secrets out of client code. For build-time data, resolve the list in the config and pass the resulting array.

While loading, or if the function fails or returns an empty list, the static badge shows the configured version. Cross-origin requests need permission from the destination server.

Our rat.md site supplies its own loader for `latest`, `next` and published major releases. It reads the publication index from `docs.rat.md` on GitHub Pages and opens the selected version there.

## Page header labels

Use Markdown paths relative to the source directory. Include the file extension for a single page and a trailing slash for a directory.

```ts
pageSections: {
    'guide/': 'Guide',
    'guide/api/': 'API',
    'guide/api/auth.md': 'Authentication',
    '*': 'References',
},
```

The page's `pageHeader.eyebrow` takes priority, followed by the exact file, the most specific directory and finally `*`. Omit `*` to leave unmatched pages without a label. An empty string hides the label for a matching rule.

Omit `pageSections` to keep the rat.md defaults. Pass `{}` to rely on frontmatter alone.

## Shared example settings

Use `useExampleSettings()` in custom Vue examples that should share a theme and colour scheme across pages.

```ts
import { useExampleSettings } from '@rat.md/vitepress-theme/settings';

const { theme, appearance, colorScheme } = useExampleSettings();
```

Bind your controls to `theme` and `appearance`. The theme starts as `rat`. List available IDs in `exampleThemes` so the site can restore a saved choice. Set `appearance` to `site`, `light` or `dark`. The read-only `colorScheme` resolves `site` to the current VitePress colour scheme. The layout saves both preferences in local storage when available.

## Extend VitePress defaults

The helper enables local search, clean URLs, line numbers and an outline for headings at levels two and three. The site starts in dark mode. To change VitePress settings, assign the result of `createRatConfig(...)` to `config` and export a merged object.

```ts
export default {
    ...config,
    lang: 'de-DE',
    lastUpdated: true,
    themeConfig: {
        ...config.themeConfig,
        outline: { level: 2, label: 'Auf dieser Seite' },
        docFooter: { prev: 'Zurück', next: 'Weiter' },
    },
};
```

Keep the nested spread so that the layout still receives `themeConfig.rat`. When changing `vite` or `markdown`, also preserve the existing plugins, aliases and Markdown hooks. The language setting changes the document language. Translate interface labels separately.

## Deploy under a subpath

For a site at `https://docs.example.org/example/`, set `base: '/example/'`. Keep internal links such as `/guide` relative to the site root. The theme adds the base path. Configure the host to serve `guide.html` at `/example/guide` and test a direct reload of that URL.

- Set `DOCS_CANONICAL` to the complete public base URL, including the trailing slash, to generate canonical links.
- A base ending in `/~next/` adds a `noindex` robots directive to preview pages.
- On a project path, the header can read the optional `/projects.json` catalogue. Your `versions` function controls any release requests.

After building, verify the [native VitePress components](/components) and compare the [Fur examples](/fur/) with your own pages.
