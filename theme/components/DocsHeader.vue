<template>
    <SiteHeader v-if="frontmatter.navbar !== false" class="VPNav" :route-key="route.path">
        <SiteHeaderBar>
            <SiteLogo
                :src="withBase('/rat.svg')"
                :href="withBase('/')"
                :label="site.title + ' home'" />
            <div v-if="selector" class="min-w-0">
                <SiteHeaderSelector v-bind="selector" class="z-5 max-w-full" />
                <DocsVersions v-if="theme.rat.versions !== false" />
            </div>
            <SiteHeaderNavigation><NavigationMenu :items="navigation" /></SiteHeaderNavigation>
            <SiteHeaderActions>
                <div
                    v-if="theme.rat.socials.length"
                    class="rat-header-socials hidden min-[1051px]:flex items-center gap-3">
                    <Divider orientation="vertical" />
                    <DocsSocialButtons :links="theme.rat.socials" />
                    <Divider orientation="vertical" />
                </div>
                <ColorToggle v-model="isDark" />
                <VPNavBarSearch />
                <SiteHeaderToggle v-if="navigation.length" />
            </SiteHeaderActions>
        </SiteHeaderBar>
        <SiteHeaderMobile>
            <NavigationMenu :items="navigation" label="Mobile navigation" />
        </SiteHeaderMobile>
    </SiteHeader>
</template>

<script lang="ts" setup>
import type { ProjectIcon, RatThemeConfig } from '../config';
import type { HeaderItem, HeaderLink, HeaderSelector } from '@rat.md/fur/header';
import {
    SiteHeader,
    SiteHeaderBar,
    SiteLogo,
    SiteHeaderSelector,
    SiteHeaderNavigation,
    SiteHeaderActions,
    SiteHeaderMobile,
    SiteHeaderToggle,
    NavigationMenu,
    Divider,
    ColorToggle,
} from '@rat.md/fur';
import {
    IconBook,
    IconBrandGithubFilled,
    IconComponents,
    IconCalendarEvent,
    IconCode,
    IconForms,
    IconWriting,
} from '@tabler/icons-vue';
import { useData, useRoute, withBase } from 'vitepress';
import VPNavBarSearch from 'vitepress/dist/client/theme-default/components/VPNavBarSearch.vue';
import { computed, onMounted, ref } from 'vue';
import DocsSocialButtons from './DocsSocialButtons.vue';
import DocsVersions from './DocsVersions.vue';

const { theme, site, isDark, frontmatter } = useData<RatThemeConfig>();
const route = useRoute();
const base = site.value.base;
const root = base.replace(/~(?:next|v[0-9]+)\/$/, '');
const catalog = ref<RatThemeConfig['rat']['projects']>([]);
onMounted(() => {
    if (root === '/') {
        return;
    }
    if (theme.value.rat.projectCatalog !== false) {
        void fetch('/projects.json')
            .then((r) => r.json())
            .then((data) => {
                catalog.value = data.projects.map(
                    (p: {
                        slug: string;
                        title: string;
                        description: string;
                        documentation: { path?: string; url: string };
                    }) => ({
                        id: p.documentation.path ?? p.slug,
                        label: p.title,
                        description: p.description,
                        href: p.documentation.url,
                    }),
                );
            })
            .catch(() => {});
    }
});
const icons = {
    book: IconBook,
    calendar: IconCalendarEvent,
    code: IconCode,
    components: IconComponents,
    forms: IconForms,
    writing: IconWriting,
} satisfies Record<ProjectIcon, typeof IconCode>;

/**
 * Normalise a page URL for comparison with the current route.
 * @param path URL or route to compare.
 * @returns The path without the extension, fragment or query.
 */
function normalisePath(path: string): string {
    return (
        path
            .split(/[?#]/u)[0]!
            .replace(/\.html$/u, '')
            .replace(/\/$/u, '') || '/'
    );
}

/**
 * Resolve a navigation link against the site base.
 * @param link Header link configuration.
 * @returns The link with its resolved destination.
 */
function resolveLink(link: HeaderLink): HeaderLink {
    return {
        ...link,
        href: withBase(link.href),
        current: link.current ?? normalisePath(withBase(link.href)) === normalisePath(route.path),
        ...(link.href.includes('github.com') ? { icon: IconBrandGithubFilled } : {}),
    };
}

const navigation = computed<HeaderItem[]>(() => {
    const path = route.path.startsWith(base) ? '/' + route.path.slice(base.length) : route.path;
    return theme.value.rat.navigation.map((item) => ({
        ...item,
        ...(item.href ? { href: withBase(item.href) } : {}),
        active: item.activeMatch ? new RegExp(item.activeMatch).test(path) : item.href === path,
        ...(item.items ? { items: item.items.map(resolveLink) } : {}),
        ...(item.columns ? { columns: item.columns.map((column) => column.map(resolveLink)) } : {}),
    }));
});
const selector = computed<HeaderSelector | undefined>(() => {
    const settings = theme.value.rat.selector;
    if (!settings) {
        return undefined;
    }
    return {
        ...settings,
        footerLinks: [
            ...(root !== '/' && theme.value.rat.projectCatalog !== false
                ? [{ label: 'All documentation', href: '/' }]
                : []),
            ...settings.footerLinks.map(resolveLink),
        ],
        items: (catalog.value.length ? catalog.value : theme.value.rat.projects)
            .filter((project) => project.id !== 'home')
            .map((project) => ({
                ...project,
                href:
                    project.id === theme.value.rat.project ? withBase('/') : withBase(project.href),
                current: project.id === theme.value.rat.project,
                icon:
                    icons[project.icon ?? theme.value.rat.projectIcons[project.id] ?? 'code'] ??
                    IconCode,
            })),
    };
});
</script>
