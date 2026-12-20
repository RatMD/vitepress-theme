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
import type { RatThemeConfig } from '../config';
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

const { frontmatter, page, theme } = useData<RatThemeConfig>();
const settings = computed(() => {
    const header = frontmatter.value.pageHeader;
    return typeof header === 'object' && header !== null ? header : {};
});
const defaultSection = computed(() => {
    const sections = theme.value.rat.pageSections;
    const path = page.value.relativePath;
    const directory = Object.keys(sections)
        .filter((key) => key.endsWith('/') && path.startsWith(key))
        .sort((a, b) => b.length - a.length)[0];
    return sections[path] ?? (directory ? sections[directory] : sections['*']);
});

const title = computed(() => props.title ?? settings.value.title ?? page.value.title);
const dot = computed(() => props.dot ?? settings.value.dot ?? true);
const eyebrow = computed(() => props.section ?? settings.value.eyebrow ?? defaultSection.value);
const description = computed(
    () => props.description ?? settings.value.description ?? frontmatter.value.description,
);
</script>
