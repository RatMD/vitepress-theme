<template>
    <nav v-if="hasLocalNav" class="VPDocAsideOutline has-outline" :aria-labelledby="titleId">
        <div
            :id="titleId"
            class="mb-2 border-s border-[var(--vp-c-divider)] ps-4 text-sm leading-8 font-semibold">
            {{ title }}
        </div>
        <ScrollArea
            ref="area"
            class="max-h-[calc(100dvh-100px)]"
            viewport-class="overscroll-auto!"
            label="Page contents"
            :tabindex="-1">
            <ul class="m-0 list-none border-s border-[var(--vp-c-divider)] p-0">
                <li v-for="row in rows" :key="row.link">
                    <a
                        :href="row.link"
                        :title="row.title"
                        class="outline-link block border-s-2 border-transparent py-1.5 pe-3 text-sm leading-5 text-[var(--vp-c-text-2)] no-underline hover:text-[var(--vp-c-text-1)]"
                        :class="{
                            'active border-[var(--vp-c-brand-1)]! text-[var(--vp-c-brand-1)]!':
                                active === row.link,
                        }"
                        :style="{ paddingInlineStart: `${15 + row.depth * 12}px` }"
                        :aria-current="active === row.link ? 'location' : undefined">
                        <bdi>{{ row.title }}</bdi>
                    </a>
                </li>
            </ul>
        </ScrollArea>
    </nav>
</template>

<script lang="ts" setup>
import type { DefaultTheme } from 'vitepress';
import { ScrollArea } from '@rat.md/fur/scroll-area';
import { useData } from 'vitepress';
import { useLayout } from 'vitepress/theme';
import { computed, nextTick, onBeforeUnmount, onMounted, ref, useId, watch } from 'vue';

const { theme, frontmatter } = useData();
const { headers, hasLocalNav } = useLayout();
const titleId = useId();
const area = ref<InstanceType<typeof ScrollArea>>();
const active = ref<string | null>(null);
const title = computed(() => {
    const outline = frontmatter.value.outline ?? theme.value.outline;
    return typeof outline === 'object' && !Array.isArray(outline)
        ? (outline.label ?? 'On this page')
        : 'On this page';
});
let frame = 0;

/**
 * Retain heading order and indentation for the current page outline.
 * @param items
 * @param depth
 * @returns
 */
function flatten(
    items: readonly DefaultTheme.OutlineItem[],
    depth = 0,
): { title: string; link: string; depth: number }[] {
    return items.flatMap((item) => [
        { title: item.title, link: item.link, depth },
        ...flatten(item.children ?? [], depth + 1),
    ]);
}
const rows = computed(() => flatten(headers.value));

/**
 * Mark the current section without moving document scroll or focus.
 */
function update(): void {
    if (!window.matchMedia('(min-width: 80rem)').matches) {
        return;
    }
    const bottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
    let current: string | null = null;
    for (const row of rows.value) {
        const heading = document.getElementById(decodeURIComponent(row.link.slice(1)));
        if (!heading) {
            continue;
        }
        const margin = Number.parseFloat(getComputedStyle(heading).scrollMarginTop) || 0;
        if (bottom || heading.getBoundingClientRect().top <= margin + 4) {
            current = row.link;
        }
    }
    active.value = current;
}

/**
 * Coalesce page scroll and outline updates into one animation frame.
 */
function schedule(): void {
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(update);
}

watch(active, async (link) => {
    await nextTick();
    const viewport = area.value?.viewport;
    const target = Array.from(viewport?.querySelectorAll<HTMLAnchorElement>('a') ?? []).find(
        (anchor) => anchor.getAttribute('href') === link,
    );
    if (!viewport || !target || !viewport.clientHeight) {
        return;
    }
    const bounds = viewport.getBoundingClientRect();
    const item = target.getBoundingClientRect();
    if (item.top < bounds.top) {
        viewport.scrollTop += item.top - bounds.top;
    } else if (item.bottom > bounds.bottom) {
        viewport.scrollTop += item.bottom - bounds.bottom;
    }
});
watch(
    rows,
    () => {
        active.value = null;
        schedule();
    },
    { flush: 'post' },
);
onMounted(() => {
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    schedule();
});
onBeforeUnmount(() => {
    cancelAnimationFrame(frame);
    window.removeEventListener('scroll', schedule);
    window.removeEventListener('resize', schedule);
});
</script>
