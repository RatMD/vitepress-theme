import type { FooterBrand, FooterGroup, FooterSponsor } from '@rat.md/fur/footer';
import type { HeaderItem, HeaderLink } from '@rat.md/fur/header';
import type { PluginOption } from 'vite';
import type { DefaultTheme, UserConfig } from 'vitepress';
import { fileURLToPath } from 'node:url';
import tailwindcss from '@tailwindcss/vite';

export interface DocsNavigationItem extends HeaderItem {
    activeMatch?: string;
}
export interface DocsSocialLink {
    label: string;
    href: string;
    icon?: 'npm' | 'github' | 'rss' | 'storybook';
    image?: string;
    colour?: string;
}

export interface DocsFooterOptions {
    variant?: 'full' | 'compact';
    brand: FooterBrand;
    socials?: DocsSocialLink[];
    navigation?: FooterGroup[];
    originText?: string;
    sponsor?: FooterSponsor;
    copyright?: string;
    note?: string;
}

export type ProjectIcon = 'code' | 'forms' | 'calendar' | 'writing' | 'book' | 'components';

export interface RatProject {
    id: string;
    label: string;
    href: string;
    description: string;
    icon?: ProjectIcon;
}

export interface DocsVersion {
    label: string;
    href: string;
    version?: string;
    current?: boolean;
    preservePath?: boolean;
}

export interface DocsVersionContext {
    base: string;
    project: string;
    version: string;
}

export type DocsVersions =
    | false
    | readonly DocsVersion[]
    | ((context: DocsVersionContext) => readonly DocsVersion[] | Promise<readonly DocsVersion[]>);

export interface RatThemeConfig extends DefaultTheme.Config {
    rat: {
        project: string;
        packageName: string;
        version: string;
        projects: RatProject[];
        projectIcons: Record<string, ProjectIcon>;
        pageSections: Record<string, string>;
        projectCatalog?: boolean;
        versions?: DocsVersions;
        navigation: DocsNavigationItem[];
        socials: DocsSocialLink[];
        selector: { label: string; mark: string; footerLinks: HeaderLink[] } | false;
        footer: DocsFooterOptions;
        exampleThemes: { id: string; label: string; group?: string }[];
    };
}

export interface RatSiteOptions {
    title?: string;
    project: string;
    packageName: string;
    version: string;
    description: string;
    base: string;
    sidebar: DefaultTheme.Sidebar;
    exampleThemes?: RatThemeConfig['rat']['exampleThemes'];
    navigation?: DocsNavigationItem[];
    socials?: DocsSocialLink[];
    projects?: RatProject[];
    versions?: DocsVersions;
    projectIcons?: RatThemeConfig['rat']['projectIcons'];
    pageSections?: RatThemeConfig['rat']['pageSections'];
    selector?: { label: string; mark: string; footerLinks: HeaderLink[] } | false;
    footer?: DocsFooterOptions;
    vitePlugins?: PluginOption[];
}

/**
 * Create the common rat.md documentation shell for an individual project.
 * @param options
 * @returns
 */
export function createRatConfig(options: RatSiteOptions): UserConfig<RatThemeConfig> {
    return {
        title: options.title ?? `rat.${options.project}`,
        description: options.description,
        lang: 'en-GB',
        base: options.base,
        cleanUrls: true,
        appearance: { initialValue: 'dark', disableTransition: false },
        vite: {
            // The async examples load different Fur entry points. Keep them in one module graph.
            optimizeDeps: {
                exclude: ['@rat.md/fur', '@rat.md/vitepress-theme'],
                include: ['@tabler/icons-vue'],
            },
            ssr: { noExternal: ['@rat.md/vitepress-theme'] },
            plugins: [tailwindcss(), ...(options.vitePlugins ?? [])],
            resolve: {
                dedupe: ['vue'],
                alias: [
                    {
                        find: /^\.\/VPHome\.vue$/,
                        replacement: fileURLToPath(
                            new URL('./components/DocsHome.vue', import.meta.url),
                        ),
                    },
                    {
                        find: /^\.\/VPLocalSearchBox\.vue$/,
                        replacement: fileURLToPath(
                            new URL('./components/DocsSearchDialog.vue', import.meta.url),
                        ),
                    },
                    {
                        find: /^\.\/components\/VPNav\.vue$/,
                        replacement: fileURLToPath(
                            new URL('./components/DocsHeader.vue', import.meta.url),
                        ),
                    },
                    {
                        find: /^\.\/VPNavBarSearchButton\.vue$/,
                        replacement: fileURLToPath(
                            new URL('./components/DocsSearchButton.vue', import.meta.url),
                        ),
                    },
                    {
                        find: /^\.\/VPDocAsideOutline\.vue$/,
                        replacement: fileURLToPath(
                            new URL('./components/DocsOutline.vue', import.meta.url),
                        ),
                    },
                    {
                        find: /^\.\/components\/VPFooter\.vue$/,
                        replacement: fileURLToPath(
                            new URL('./components/DocsFooter.vue', import.meta.url),
                        ),
                    },
                    {
                        find: /^\.\/components\/VPSidebar\.vue$/,
                        replacement: fileURLToPath(
                            new URL('./components/DocsSidebar.vue', import.meta.url),
                        ),
                    },
                ],
            },
            server: { host: '127.0.0.1', port: 5173 },
        },
        lastUpdated: false,
        /**
         * Build metadata for the current documentation page.
         * @param context VitePress page data.
         * @returns Additional head entries.
         */
        transformHead({ pageData }) {
            if (options.base.endsWith('/~next/')) {
                return [['meta', { name: 'robots', content: 'noindex' }]];
            }
            const origin = process.env.DOCS_CANONICAL;
            if (origin && !pageData.isNotFound) {
                const path = pageData.relativePath
                    .replace(/(?:^|\/)index\.md$/, (match) => (match.startsWith('/') ? '/' : ''))
                    .replace(/\.md$/, '');
                return [['link', { rel: 'canonical', href: new URL(path, origin).href }]];
            }
            return [];
        },
        head: [
            ['link', { rel: 'icon', href: `${options.base}favicon.ico`, sizes: '32x32' }],
            ['link', { rel: 'icon', href: `${options.base}icon.svg`, type: 'image/svg+xml' }],
            [
                'link',
                {
                    rel: 'apple-touch-icon',
                    href: `${options.base}apple-touch-icon.png`,
                    sizes: '180x180',
                },
            ],
            ['link', { rel: 'manifest', href: `${options.base}manifest.webmanifest` }],
            ['meta', { name: 'theme-color', content: '#202628' }],
        ],
        markdown: {
            lineNumbers: true,
            codeCopyButton: { tooltipText: 'Copy code', copiedText: 'Code copied' },
            /**
             * Render page titles in the shared header while retaining Markdown source headings.
             * @param md
             */
            config(md) {
                md.core.ruler.push('rat-accordion', ({ tokens }) => {
                    for (const token of tokens) {
                        if (token.type === 'container_details_open') {
                            token.attrJoin('class', 'rat-accordion');
                        }
                    }
                });
                md.core.ruler.push('rat-page-heading', (state) => {
                    const frontmatter = state.env.frontmatter ?? {};
                    if (
                        !state.env.realPath ||
                        frontmatter.pageHeader === false ||
                        (frontmatter.layout && frontmatter.layout !== 'doc')
                    ) {
                        return;
                    }
                    const heading = state.tokens.findIndex(
                        (token) => token.type === 'heading_open' && token.tag === 'h1',
                    );
                    if (heading >= 0) {
                        // VitePress infers the page title during rendering, after this heading is removed.
                        frontmatter.title ??= state.tokens[heading + 1]?.content;
                        frontmatter.pageHeadingId = state.tokens[heading]!.attrGet('id');
                        state.tokens.splice(heading, 3);
                    }
                });
            },
        },
        themeConfig: {
            logoLink: options.base,
            siteTitle: false,
            nav: [],
            sidebar: options.sidebar,
            outline: { level: [2, 3], label: 'On this page' },
            search: {
                provider: 'local',
                options: {
                    translations: {
                        button: {
                            buttonText: 'Search',
                            buttonAriaLabel: 'Search the documentation',
                        },
                    },
                },
            },
            socialLinks: [],
            docFooter: { prev: 'Previous', next: 'Next' },
            sidebarMenuLabel: 'Navigation',
            returnToTopLabel: 'Back to top',
            darkModeSwitchLabel: 'Site colour scheme',
            lightModeSwitchTitle: 'Use the light site theme',
            darkModeSwitchTitle: 'Use the dark site theme',
            footer: {
                message: 'Independent minds. Open source.',
                copyright: 'rat.md · An open-source initiative by pytesNET.',
            },
            rat: {
                project: options.project,
                packageName: options.packageName,
                version: options.version,
                versions: options.versions,
                exampleThemes: options.exampleThemes ?? [],
                navigation: options.navigation ?? [],
                socials: options.socials ?? [
                    {
                        label: 'npm',
                        href: `https://www.npmjs.com/package/${options.packageName}`,
                        icon: 'npm',
                        colour: '#cb3837',
                    },
                    {
                        label: 'GitHub',
                        href: 'https://github.com/ratmd',
                        icon: 'github',
                        colour: '#0969da',
                    },
                ],
                selector: options.selector ?? {
                    label: options.project,
                    mark: '/',
                    footerLinks: [
                        { label: 'All Projects', href: 'https://rat.md/projects' },
                        {
                            label: 'GitHub',
                            href: 'https://github.com/ratmd',
                            hoverColour: '#0969da',
                        },
                    ],
                },
                footer: options.footer ?? {
                    brand: {
                        label: 'rat.md',
                        href: 'https://rat.md/',
                        logo: '/rat.svg',
                        logoColour: '#f9e520',
                        logoHoverColour: '#fff',
                        textHoverColour: '#f9e520',
                    },
                    socials: [
                        {
                            label: 'rat.md on npm',
                            href: 'https://www.npmjs.com/org/rat.md',
                            icon: 'npm',
                            colour: '#cb3837',
                        },
                        {
                            label: 'rat.md on GitHub',
                            href: 'https://github.com/ratmd',
                            icon: 'github',
                            colour: '#0969da',
                        },
                    ],
                    originText:
                        'rat.md is the open-source initiative of pytesNET.\nIndependent projects. One curious mind behind them.',
                    sponsor: {
                        label: 'pytesNET',
                        href: 'https://www.pytes.net',
                        logo: '/pytesnet.svg',
                        eyebrow: 'An initiative by',
                        labelParts: [
                            { text: 'pytes', weight: 'strong' },
                            { text: 'NET', weight: 'light' },
                        ],
                        hoverColour: '#B6FF43',
                    },
                    copyright: '© 2014–2026 rat.md / © 2012–2026 pytesNET',
                    note: 'Written with a love of TypeScript and coffee. Made to be shared.',
                },
                projectIcons: options.projectIcons ?? {
                    select: 'forms',
                    datetime: 'calendar',
                    writer: 'writing',
                },
                pageSections: options.pageSections ?? {
                    'guide/getting-started.md': 'Getting Started',
                    'guide/installation.md': 'Getting Started',
                    'guide/configuration.md': 'Getting Started',
                    'guide/usage.md': 'Getting Started',
                    'demo/': 'Live demo',
                    'theming/': 'Theming',
                    'plugins/': 'Plugins',
                    'guide/integrations/': 'Integrations',
                    'releases/': 'Project updates',
                    'changelog.md': 'Project updates',
                    'guide/deployment.md': 'Project guides',
                    'guide/docs-theme.md': 'Project guides',
                    '*': 'References',
                },
                projects: options.projects ?? [
                    {
                        id: options.project,
                        label: options.title ?? options.packageName,
                        href: '/',
                        description: options.description,
                    },
                ],
            },
        },
    };
}
