import type { HeadConfig } from 'vitepress';
import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import metadata from '../../package.json' with { type: 'json' };
import { createRatConfig } from '../../theme/config.ts';
import { groups } from './catalog.ts';

const deployment = process.env.DOCS_SITE_URL ? new URL(process.env.DOCS_SITE_URL) : undefined;
const canonical = new URL(process.env.DOCS_CANONICAL || 'https://docs.rat.md/vitepress-theme/');
if (!canonical.pathname.endsWith('/')) {
    canonical.pathname += '/';
}

// During local development, load Fur's components and Tailwind utilities from the same checkout.
const fur = fileURLToPath(new URL('../../../fur/src/', import.meta.url)).replaceAll('\\', '/');
const config = createRatConfig({
    vitePlugins: existsSync(fur + 'index.ts')
        ? [
              {
                  name: 'example-local-fur',
                  apply: 'serve',
                  config: () => ({
                      resolve: {
                          dedupe: ['@tabler/icons-vue'],
                          alias: [
                              { find: /^@rat\.md\/fur$/, replacement: fur + 'index.ts' },
                              {
                                  find: '@rat.md/fur/styles.css',
                                  replacement: fur + 'styles/library.css',
                              },
                              {
                                  find: '@rat.md/fur/tokens.css',
                                  replacement: fur + 'styles/tokens.css',
                              },
                              {
                                  find: /^@rat\.md\/fur\/([a-z-]+)$/,
                                  replacement: fur + 'components/$1/index.ts',
                              },
                          ],
                      },
                  }),
              },
          ]
        : [],
    project: 'vitepress-theme',
    title: 'Fur & VitePress',
    selector: {
        label: 'fur + vitepress',
        mark: '/',
        footerLinks: [
            { label: 'All documentation', href: 'https://docs.rat.md/' },
            { label: 'All projects', href: 'https://rat.md/projects' },
        ],
    },
    pageSections: {
        'vitepress/': 'VitePress Theme',
        'components.md': 'VitePress Theme',
        'code.md': 'VitePress Theme',
        '*': 'References',
    },
    projectIcons: {
        fur: 'components',
        'theme-installation': 'book',
        storybook: 'book',
    },
    projects: [
        {
            id: 'fur',
            label: 'Fur',
            href: '/fur/',
            description: 'Vue components, props and live examples.',
        },
        {
            id: 'theme-installation',
            label: 'VitePress Theme',
            href: '/vitepress/installation',
            description: 'Set up the rat.md theme for your documentation.',
        },
        {
            id: 'storybook',
            label: 'Storybook',
            href: 'https://fur.rat.md/',
            description: 'Try Fur components with interactive controls.',
        },
    ],
    socials: [
        {
            label: 'rat.md on npm',
            href: 'https://www.npmjs.com/org/rat.md',
            icon: 'npm',
            colour: '#cb3837',
        },
        {
            label: 'rat.md on GitHub',
            href: 'https://github.com/RatMD',
            icon: 'github',
            colour: '#0969da',
        },
        {
            label: 'Fur on Storybook',
            href: 'https://fur.rat.md/',
            icon: 'storybook',
            colour: '#ff4785',
        },
    ],
    packageName: metadata.name,
    version: metadata.version,
    description: 'Vue components and a VitePress theme for rat.md projects.',
    base:
        process.env.DOCS_BASE ||
        deployment?.pathname ||
        (process.env.NODE_ENV === 'production' ? canonical.pathname : '/'),
    sidebar: {
        '/fur/': [
            { text: 'Welcome', link: '/fur/' },
            ...groups.map(({ text, items }) => ({
                text,
                items: items.map(({ name, link }) => ({ text: name, link })),
            })),
        ],
        '/': [
            { text: 'Getting Started', link: '/overview' },
            {
                text: 'Fur',
                items: [
                    { text: 'Installation', link: '/guide/fur' },
                    { text: 'Configuration', link: '/guide/fur-configuration' },
                ],
            },
            {
                text: 'VitePress Theme',
                items: [
                    { text: 'Installation', link: '/vitepress/installation' },
                    { text: 'Configuration', link: '/vitepress/configuration' },
                    { text: 'Native Components', link: '/components' },
                    { text: 'Examples', link: '/code' },
                    { text: 'Layouts', link: '/vitepress/layouts' },
                ],
            },
        ],
    },
    navigation: [
        {
            id: 'guide',
            label: 'Guide',
            activeMatch: '^/(overview|guide/|vitepress/|components|code|questions|home|team)',
            items: [
                { label: 'Getting Started', href: '/overview' },
                { label: 'Install Fur', href: '/guide/fur' },
                { label: 'Install VitePress', href: '/vitepress/installation' },
                { label: 'Configure the theme', href: '/vitepress/configuration' },
                { label: 'Layouts', href: '/vitepress/layouts' },
            ],
        },
        { id: 'components', label: 'Components', href: '/fur/', activeMatch: '^/fur/' },
    ],
});

if (process.env.NODE_ENV === 'production') {
    config.head?.push([
        'script',
        {
            defer: 'defer',
            src: 'https://sys.pytes.net/script.js',
            'data-website-id': '4919e1a6-ff21-4f34-b878-014aa91fad01',
            'data-domains': 'docs.rat.md,ratmd.github.io',
        },
    ]);
}

const themeHead = config.transformHead;
config.transformHead = async (ctx): Promise<HeadConfig[]> => {
    const head = (await themeHead?.(ctx)) ?? [];
    const { pageData, siteData } = ctx;
    if (pageData.isNotFound || config.base?.endsWith('/~next/')) {
        return head;
    }

    const path = pageData.relativePath.replace(/(^|\/)index\.md$/, '$1').replace(/\.md$/, '');
    const isFur = path.startsWith('fur/') || /^guide\/fur(?:-|$)/.test(path);
    const name = isFur ? 'fur' : 'vitepress-theme';
    const image = new URL(`social/rat-${name}-`, canonical).href;
    const alt = isFur
        ? 'Fur Components — @rat.md/fur'
        : 'VitePress Theme — @rat.md/vitepress-theme';
    const title = pageData.title ? `${pageData.title} | ${siteData.title}` : siteData.title;
    const description =
        pageData.description ||
        pageData.frontmatter.pageHeader?.description ||
        siteData.description;
    const url = new URL(path, canonical).href;
    if (!head.some(([tag, attrs]) => tag === 'link' && attrs.rel === 'canonical')) {
        head.push(['link', { rel: 'canonical', href: url }]);
    }
    return [
        ...head,
        ['meta', { property: 'og:type', content: 'website' }],
        ['meta', { property: 'og:site_name', content: siteData.title }],
        ['meta', { property: 'og:title', content: title }],
        ['meta', { property: 'og:description', content: description }],
        ['meta', { property: 'og:url', content: url }],
        ['meta', { property: 'og:image', content: `${image}og-1200x630.jpg` }],
        ['meta', { property: 'og:image:type', content: 'image/jpeg' }],
        ['meta', { property: 'og:image:width', content: '1200' }],
        ['meta', { property: 'og:image:height', content: '630' }],
        ['meta', { property: 'og:image:alt', content: alt }],
        ['meta', { name: 'twitter:card', content: 'summary_large_image' }],
        ['meta', { name: 'twitter:title', content: title }],
        ['meta', { name: 'twitter:description', content: description }],
        ['meta', { name: 'twitter:image', content: `${image}twitter-1200x600.jpg` }],
        ['meta', { name: 'twitter:image:alt', content: alt }],
    ];
};

// Headings contain linked badges that would otherwise become links inside TOC links.
const configureMarkdown = config.markdown?.config;
config.markdown = {
    ...config.markdown,
    toc: { format: (title) => title.split('<DocRef')[0]!.trim() },
    /**
     * Register the Markdown rule for live component previews.
     * @param md Markdown renderer configured by VitePress.
     */
    config(md) {
        configureMarkdown?.(md);
        // Keep the full snippet for copying. The page already imports the live demo bindings.
        md.core.ruler.before('block', 'example-preview', (state) => {
            state.src = state.src.replace(
                /^:::: preview (.+)\n([^]*?)^::::$/gm,
                (_, title: string, snippet: string) => {
                    const source = snippet.trim();
                    const body = source.replace(/^<script setup>[^]*?<\/script>\s*/, '');
                    const escaped = md.utils.escapeHtml(source).replaceAll('\n', '&#10;');
                    const label = md.utils.escapeHtml(title);
                    return `<ExamplePreview label="${label}" source="${escaped}">\n\n${body}\n\n</ExamplePreview>`;
                },
            );
        });
    },
};

const rat = config.themeConfig?.rat;
if (rat) {
    rat.projectCatalog = false;
    rat.versionIndex = Boolean(process.env.DOCS_BASE && deployment?.hostname !== 'ratmd.github.io');
}
if (rat?.footer) {
    rat.footer.socials = rat.socials;
}

export default {
    ...config,
    vite: {
        ...config.vite,
        publicDir: fileURLToPath(new URL('../../public', import.meta.url)),
    },
};
