<template>
    <div v-if="hasSidebar" class="rat-sidebar-boundary contents">
        <aside
            class="VPSidebar fixed inset-y-0 start-0 z-[60] w-[calc(100vw-64px)] max-w-80 bg-[var(--vp-c-bg)] p-8 shadow-xl transition-[transform,opacity] duration-250 min-[960px]:z-10 min-[960px]:visible min-[960px]:translate-x-0 min-[960px]:opacity-100 min-[960px]:shadow-none motion-reduce:transition-none"
            :class="
                open
                    ? 'open visible translate-x-0 opacity-100'
                    : 'max-[959px]:invisible max-[959px]:-translate-x-full max-[959px]:opacity-0'
            "
            @click.stop>
            <ScrollArea
                ref="area"
                shadows
                class="h-full"
                label="Documentation navigation"
                viewport-class="pr-4 py-2"
                :tabindex="-1">
                <nav
                    id="VPSidebarNav"
                    :aria-label="theme.sidebarMenuLabel ?? 'Documentation navigation'">
                    <slot name="sidebar-nav-before" />
                    <section
                        v-for="(group, index) in sidebarGroups"
                        :key="index"
                        class="border-b border-[var(--vp-c-divider)] py-5 first:pt-0 last:border-0">
                        <SidebarItem :item="group" />
                    </section>
                    <slot name="sidebar-nav-after" />
                </nav>
            </ScrollArea>
        </aside>
    </div>
</template>

<script lang="ts">
export type DocsSidebarProps = { open: boolean };
export type DocsSidebarSlots = {
    'sidebar-nav-before'?: () => unknown;
    'sidebar-nav-after'?: () => unknown;
};
</script>

<script lang="ts" setup>
import { ScrollArea } from '@rat.md/fur/scroll-area';
import { useData, useRoute } from 'vitepress';
import { useLayout } from 'vitepress/theme';
import { onBeforeUnmount, onMounted, ref, watch } from 'vue';
import SidebarItem from './DocsSidebarItem.vue';

const props = defineProps<DocsSidebarProps>();
defineSlots<DocsSidebarSlots>();

const { hasSidebar, sidebarGroups } = useLayout();
const { theme } = useData();
const route = useRoute();
const area = ref<InstanceType<typeof ScrollArea>>();
let previousOverflow: string | undefined;

/**
 * Restore the document scroll state after closing mobile navigation.
 */
function unlock(): void {
    if (previousOverflow !== undefined) {
        document.body.style.overflow = previousOverflow;
        previousOverflow = undefined;
    }
}

/**
 * Lock page scrolling only while mobile navigation covers the content.
 */
function syncScrollLock(): void {
    if (typeof window === 'undefined') {
        return;
    }
    if (props.open && window.matchMedia('(max-width: 959px)').matches) {
        previousOverflow ??= document.body.style.overflow;
        document.body.style.overflow = 'hidden';
    } else {
        unlock();
    }
}

watch(
    () => props.open,
    (open) => {
        syncScrollLock();
        if (open) {
            area.value?.viewport?.focus();
        }
    },
    { flush: 'post' },
);

watch(
    () => route.path,
    () => {
        const viewport = area.value?.viewport;
        const active = viewport?.querySelector('[aria-current="page"]');
        if (viewport && active) {
            const bounds = viewport.getBoundingClientRect();
            const target = active.getBoundingClientRect();
            if (target.top < bounds.top) {
                viewport.scrollTop += target.top - bounds.top;
            } else if (target.bottom > bounds.bottom) {
                viewport.scrollTop += target.bottom - bounds.bottom;
            }
        }
    },
    { flush: 'post' },
);

onMounted(() => window.addEventListener('resize', syncScrollLock));
onBeforeUnmount(() => {
    window.removeEventListener('resize', syncScrollLock);
    unlock();
});
</script>
