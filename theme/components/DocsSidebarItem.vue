<template>
    <div class="VPSidebarItem" :class="{ 'is-active': active }">
        <component
            :is="item.link ? 'a' : collapsible ? 'button' : 'p'"
            :type="collapsible && !item.link ? 'button' : undefined"
            :aria-expanded="collapsible && !item.link ? !collapsed : undefined"
            :aria-controls="collapsible ? childrenId : undefined"
            @click="!item.link && collapsible && (collapsed = !collapsed)"
            :href="item.link ? withBase(item.link) : undefined"
            :target="item.target"
            :rel="item.rel"
            :aria-current="active ? 'page' : undefined"
            class="item flex w-full items-center justify-between bg-transparent text-start border-s-2 border-transparent py-1.5 pe-2 text-sm leading-5 no-underline transition-colors hover:text-[var(--vp-c-brand-1)]"
            :class="[
                depth === 0 && item.items
                    ? 'mb-2 font-bold text-[var(--vp-c-text-1)]'
                    : 'font-medium text-[var(--vp-c-text-2)]',
                active
                    ? 'border-s-[var(--vp-c-brand-1)]! ps-2.5 text-[var(--vp-c-brand-1)]!'
                    : 'ps-0',
            ]">
            <span>{{ item.text }}</span>
            <svg
                v-if="collapsible"
                aria-hidden="true"
                viewBox="0 0 16 16"
                class="size-3 transition-transform"
                :class="{ '-rotate-90': collapsed }">
                <path d="m4 6 4 4 4-4" fill="none" stroke="currentColor" stroke-width="1.5" />
            </svg>
        </component>
        <div
            v-if="item.items"
            v-show="!collapsed"
            :id="childrenId"
            :class="depth > 0 ? 'ps-3' : ''">
            <DocsSidebarItem
                v-for="(child, index) in item.items"
                :key="index"
                :item="child"
                :depth="depth + 1" />
        </div>
    </div>
</template>

<script lang="ts">
import type { DefaultTheme } from 'vitepress';

export type DocsSidebarItemProps = { item: DefaultTheme.SidebarItem; depth?: number };
</script>

<script lang="ts" setup>
import { useRoute, withBase } from 'vitepress';
import { computed, ref, useId } from 'vue';

const props = withDefaults(defineProps<DocsSidebarItemProps>(), { depth: 0 });
const route = useRoute();
const childrenId = useId();
const collapsible = computed(() => typeof props.item.collapsed === 'boolean');
const collapsed = ref(props.item.collapsed ?? false);
const active = computed(() =>
    Boolean(
        props.item.link &&
        route.path.replace(/\.html$/, '').replace(/\/$/, '') ===
            withBase(props.item.link)
                .replace(/\.html$/, '')
                .replace(/\/$/, ''),
    ),
);
</script>
