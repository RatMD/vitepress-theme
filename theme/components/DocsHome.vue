<template>
    <div class="VPHome rat-home" :class="{ 'external-link-icon-enabled': theme.externalLinkIcon }">
        <slot name="home-hero-before" />
        <Section v-if="frontmatter.hero" variant="ink" :container="false" class="home-intro">
            <VPHomeHero>
                <template v-for="name in heroSlots" #[name]><slot :name="name" /></template>
            </VPHomeHero>
        </Section>
        <slot name="home-hero-after" />
        <Section :container="false" :edge-top="!!frontmatter.hero" as="div" class="home-body">
            <slot name="home-features-before" />
            <VPHomeFeatures />
            <slot name="home-features-after" />
            <Section
                as="div"
                :container="false"
                class="home-content"
                :edge-top="!!frontmatter.features?.length"
                edge-outline>
                <VPHomeContent v-if="frontmatter.markdownStyles !== false">
                    <Content />
                </VPHomeContent>
                <Content v-else />
            </Section>
        </Section>
    </div>
</template>

<script lang="ts" setup>
import { Section } from '@rat.md/fur/section';
import { Content, useData } from 'vitepress';
import { VPHomeHero, VPHomeFeatures, VPHomeContent } from 'vitepress/theme-without-fonts';

const { frontmatter, theme } = useData();
const heroSlots = [
    'home-hero-info-before',
    'home-hero-info',
    'home-hero-info-after',
    'home-hero-actions-before-actions',
    'home-hero-actions-after',
    'home-hero-image',
] as const;
</script>

<style scoped>
.rat-home {
    --section-edge-height: clamp(26px, 4vw, 56px);
    overflow-x: clip;
    padding-bottom: clamp(4rem, 7vw, 8rem);
}
.home-intro {
    --vp-c-text-1: #f2f5f2;
    --vp-c-text-2: #bac6c0;
    --vp-home-hero-name-color: var(--color-rat-teal);
    padding-bottom: var(--section-edge-height);
}
.home-intro :deep(.VPHomeHero) {
    margin-top: 0;
    padding-top: clamp(3rem, 6vw, 5rem);
}
.home-intro :deep(.heading) {
    font-family: var(--font-display, var(--font-sans));
    letter-spacing: -0.035em;
}
.home-intro :deep(.heading > span) {
    font-weight: 850;
    letter-spacing: inherit;
}
.home-body :deep(.VPHomeFeatures) {
    padding-top: clamp(2.5rem, 5vw, 4.5rem);
}
.home-body :deep(.VPFeature) {
    background: var(--surface);
    color: var(--foreground);
    transition:
        border-color 200ms,
        box-shadow 200ms;
}
.home-body :deep(a.VPFeature:is(:hover, :focus-visible)) {
    box-shadow: 7px 7px var(--card-shadow-blur)
        color-mix(in srgb, var(--accent-readable) 15%, transparent);
}
.home-body :deep(.VPFeature .box) {
    padding: var(--card-padding, 26px);
}
.home-body :deep(.VPFeature .title) {
    font-size: 1.5rem;
    font-weight: 800;
    line-height: 1.2;
    letter-spacing: -0.8px;
    overflow-wrap: anywhere;
}
.home-body :deep(.VPFeature .details) {
    color: var(--foreground-muted);
}
.home-body :deep(.VPFeature .link-text) {
    padding-top: 1.5rem;
}
.home-body :deep(.VPFeature .link-text-value) {
    display: inline-flex;
    padding: 8px 14px;
    font-weight: 700;
    color: var(--accent-readable);
    background: color-mix(in srgb, var(--color-primary) 12%, transparent);
}
@media (min-width: 640px) and (max-width: 959px) {
    .home-intro :deep(.VPHomeHero) {
        padding-top: 5.5rem;
    }
    .home-body :deep(.VPFeature .box) {
        padding: 18px;
    }
    .home-body :deep(.VPFeature .link-text-value) {
        padding-inline: 8px;
    }
}
.rat-home :deep(.home-content:not(:has(.VPHomeSponsors)) > .rat-section-edge) {
    display: none;
}
.home-content:has(.VPHomeSponsors) {
    margin-top: calc(var(--section-edge-height) + clamp(3rem, 6vw, 6rem));
}
.home-content :deep(.VPHomeSponsors) {
    border-top: 0;
    margin-block: 0;
    padding-top: clamp(2rem, 4vw, 4rem) !important;
}
.home-content :deep(.VPHomeSponsors .message) {
    border-top: 0;
    margin: 0 auto;
    padding-top: 0.625rem;
}
</style>
