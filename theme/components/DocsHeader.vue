<template>
    <SiteHeader v-if="frontmatter.navbar !== false" class="VPNav" :route-key="route.path">
        <SiteHeaderBar>
            <SiteLogo
                :src="withBase('/rat.svg')"
                :href="withBase('/')"
                :label="site.title + ' home'" />
            <SiteHeaderSelector v-if="selector" v-bind="selector" />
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
                <select
                    v-if="versions.length"
                    class="rat-versions max-w-36 cursor-pointer bg-(--vp-c-bg) font-[family-name:inherit] text-[13px] text-(--vp-c-text-1)"
                    aria-label="Documentation version"
                    :value="base"
                    @change="switchVersion">
                    <option v-for="v in versions" :key="v.path" :value="v.path">
                        {{ v.label }}
                    </option>
                </select>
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

const { theme, site, isDark, frontmatter } = useData<RatThemeConfig>();
const route = useRoute();
const base = site.value.base;
const root = base.replace(/~(?:next|v[0-9]+)\/$/, '');
const versions = ref<{ label: string; path: string }[]>([]);
const catalog = ref<RatThemeConfig['rat']['projects']>([]);
onMounted(async () => {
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
    if (theme.value.rat.versionIndex === false) {
        return;
    }
    try {
        const data = await (await fetch(root + 'versions.json')).json();
        versions.value = [
            ...(data.latest ? [{ label: data.latest + ' · Latest', path: root }] : []),
            ...data.versions.map((v: { version: string; path: string }) => ({
                label: v.version,
                path: v.path,
            })),
            ...(data.next ? [{ label: 'Next', path: data.next }] : []),
        ];
    } catch {
        /* Standalone builds have no version index. */
    }
});
/**
 * Open the matching page in another documentation version if it exists.
 * @param event Version selector change.
 * @returns A promise that resolves after requesting navigation.
 */
async function switchVersion(event: Event) {
    const target = (event.target as HTMLSelectElement).value;
    if (!target.startsWith(root)) {
        return;
    }
    const url = target + location.pathname.slice(base.length);
    const exists = await fetch(url, { method: 'HEAD' })
        .then((r) => r.ok)
        .catch(() => false);
    location.assign(exists ? url + location.search + location.hash : target);
}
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
