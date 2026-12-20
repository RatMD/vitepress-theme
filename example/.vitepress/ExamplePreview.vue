<template>
    <div class="showcase">
        <Preview :label="label" :source="source" :language="language">
            <div class="sample"><slot /></div>
        </Preview>
    </div>
</template>

<script lang="ts">
type ExamplePreviewProps = { label: string; source: string; language?: string };
</script>

<script lang="ts" setup>
import { Preview } from '@rat.md/fur';

withDefaults(defineProps<ExamplePreviewProps>(), {
    language: 'md',
});
</script>

<style scoped>
.showcase {
    min-width: 0;
    margin-block: 1.5rem;
}
.showcase :deep(.rat-browser) {
    --vp-c-bg: var(--browser-bg);
    --vp-c-bg-alt: var(--browser-chrome);
    --vp-c-bg-soft: var(--browser-chrome);
    --vp-c-text-1: var(--browser-text);
    --vp-c-text-2: var(--browser-muted);
    --vp-c-divider: var(--browser-divider);
    --vp-c-brand-1: var(--browser-accent);
    --rat-accordion-bg: var(--browser-chrome);
}
/* Native VitePress styles normally read the theme from the document root. */
.showcase :deep([data-browser-scheme='light'] .sample .shiki .line span) {
    color: var(--shiki-light) !important;
}
.showcase :deep([data-browser-scheme='dark'] .sample .shiki .line span) {
    color: var(--shiki-dark) !important;
}
.showcase :deep([data-browser-scheme='light'] .vp-sponsor-grid-item:not(:hover) img) {
    filter: grayscale(1);
}
.showcase :deep([data-browser-scheme='dark'] .vp-sponsor-grid-item:not(:hover) img) {
    filter: grayscale(1) invert(1);
}
.showcase :deep([data-browser-scheme='dark'] .vp-sponsor-grid-item:not(.empty):hover) {
    background: white;
}
.sample {
    padding: clamp(16px, 2.4vw, 36px);
}
</style>
