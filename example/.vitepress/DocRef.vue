<template>
    <a
        class="doc-ref ignore-header no-icon"
        :href="withBase(href)"
        :aria-label="label"
        :title="label"
        :target="external ? '_blank' : undefined"
        :rel="external ? 'noopener' : undefined">
        <VPBadge :type="external ? 'info' : 'tip'">
            {{
                external
                    ? label.startsWith('VitePress')
                        ? 'VitePress'
                        : label
                    : href === '/home'
                      ? 'Home demo'
                      : label
            }}
            <IconArrowUpRight v-if="external" :size="13" aria-hidden="true" />
            <IconArrowRight v-else :size="13" aria-hidden="true" />
        </VPBadge>
    </a>
</template>

<script lang="ts">
type DocRefProps = { href: string; label: string };
</script>

<script lang="ts" setup>
import { IconArrowRight, IconArrowUpRight } from '@tabler/icons-vue';
import { withBase } from 'vitepress';
import { VPBadge } from 'vitepress/theme-without-fonts';
import { computed } from 'vue';

const props = defineProps<DocRefProps>();
const external = computed(() => props.href.startsWith('https://'));
</script>

<style scoped>
.vp-doc .doc-ref {
    display: inline-flex;
    vertical-align: middle;
    text-decoration: none;
    letter-spacing: normal;
}
.doc-ref .VPBadge {
    gap: 4px;
    margin: 0;
    transition: box-shadow 180ms ease;
}
.doc-ref:is(:hover, :focus-visible) .VPBadge {
    box-shadow: inset 0 0 0 1px currentColor;
}
</style>
