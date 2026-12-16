<template>
    <UiPageHeader v-if="frontmatter.pageHeader !== false" :heading-id="frontmatter.pageHeadingId">
        <Eyebrow v-if="eyebrow" class="text-[#b6c6bf] mb-3">{{ eyebrow }}</Eyebrow>
        <PageHeaderTitle :dot="dot">
            <slot name="title">{{ dot ? title.replace(/\.$/u, '') : title }}</slot>
        </PageHeaderTitle>
        <PageHeaderDescription v-if="description">{{ description }}</PageHeaderDescription>
    </UiPageHeader>
</template>

<script lang="ts">
export type DocsPageHeaderProps = {
    title?: string;
    section?: string;
    description?: string;
    dot?: boolean | undefined;
};
export type DocsPageHeaderSlots = { title?: () => unknown };
</script>

<script lang="ts" setup>
import { Eyebrow } from '@rat.md/fur/eyebrow';
import {
    PageHeader as UiPageHeader,
    PageHeaderTitle,
    PageHeaderDescription,
} from '@rat.md/fur/page-header';
import { useData } from 'vitepress';
import { computed } from 'vue';

const props = withDefaults(defineProps<DocsPageHeaderProps>(), { dot: undefined });
defineSlots<DocsPageHeaderSlots>();

const { frontmatter, page } = useData();
const settings = computed(() => {
    const header = frontmatter.value.pageHeader;
    return typeof header === 'object' && header !== null ? header : {};
});
const defaultSection = computed(() => {
    const path = page.value.relativePath;
    if (
        [
            'guide/getting-started.md',
            'guide/installation.md',
            'guide/configuration.md',
            'guide/usage.md',
        ].includes(path)
    ) {
        return 'Getting Started';
    }
    if (path.startsWith('demo/')) {
        return 'Live demo';
    }
    if (path.startsWith('theming/')) {
        return 'Theming';
    }
    if (path.startsWith('plugins/')) {
        return 'Plugins';
    }
    if (path.startsWith('guide/integrations/')) {
        return 'Integrations';
    }
    if (path.startsWith('releases/') || path === 'changelog.md') {
        return 'Project updates';
    }
    if (['guide/deployment.md', 'guide/docs-theme.md'].includes(path)) {
        return 'Project guides';
    }
    return 'References';
});

const title = computed(() => props.title ?? settings.value.title ?? page.value.title);
const dot = computed(() => props.dot ?? settings.value.dot ?? true);
const eyebrow = computed(() => props.section ?? settings.value.eyebrow ?? defaultSection.value);
const description = computed(
    () => props.description ?? settings.value.description ?? frontmatter.value.description,
);
</script>
