<template>
    <Content v-if="frontmatter.layout === 'framework-example'" />
    <DefaultTheme.Layout
        v-else
        :class="{
            'rat-page-layout': hasPageHeader || page.isNotFound,
            'rat-docs-layout': hasDocumentationLayout || page.isNotFound,
        }">
        <template #layout-top>
            <PageHeader
                v-if="page.isNotFound"
                title="Off the grid."
                section="404 / Signal lost"
                description="A wrong turn in the right place. Let's get you back on the network." />
            <PageHeader v-else-if="hasPageHeader" />
        </template>
        <template #layout-bottom>
            <SearchHint />
            <CodeCopyFeedback />
        </template>
        <template #not-found><NotFound /></template>
    </DefaultTheme.Layout>
</template>

<script lang="ts" setup>
import type { RatThemeConfig } from './config';
import type { ExampleAppearance } from './useExampleSettings';
import { useData } from 'vitepress';
import { Content } from 'vitepress';
import DefaultTheme from 'vitepress/theme-without-fonts';
import { computed, onMounted, watch } from 'vue';
import CodeCopyFeedback from './components/DocsCodeCopyFeedback.vue';
import NotFound from './components/DocsNotFound.vue';
import PageHeader from './components/DocsPageHeader.vue';
import SearchHint from './components/DocsSearchHint.vue';
import { useExampleSettings } from './useExampleSettings';

const { theme: site, frontmatter, page } = useData<RatThemeConfig>();
const { theme, appearance } = useExampleSettings();
const hasPageHeader = computed(
    () =>
        !page.value.isNotFound &&
        frontmatter.value.pageHeader !== false &&
        (!frontmatter.value.layout ||
            frontmatter.value.layout === 'doc' ||
            (frontmatter.value.layout === 'page' && !!frontmatter.value.pageHeader)),
);
const hasDocumentationLayout = computed(
    () =>
        hasPageHeader.value &&
        frontmatter.value.layout !== 'page' &&
        frontmatter.value.sidebar !== false &&
        Boolean(site.value.sidebar),
);

onMounted(() => {
    try {
        const storedTheme = localStorage.getItem('rat-docs-example-theme');
        const storedAppearance = localStorage.getItem('rat-docs-example-appearance');
        if (site.value.rat.exampleThemes.some((entry) => entry.id === storedTheme)) {
            theme.value = storedTheme!;
        }
        if (['site', 'light', 'dark'].includes(storedAppearance ?? '')) {
            appearance.value = storedAppearance as ExampleAppearance;
        }
    } catch {
        // Preferences remain usable when browser storage is unavailable.
    }
});

watch([theme, appearance], () => {
    try {
        localStorage.setItem('rat-docs-example-theme', theme.value);
        localStorage.setItem('rat-docs-example-appearance', appearance.value);
    } catch {
        // Private or restricted browser contexts may deny storage access.
    }
});
</script>
