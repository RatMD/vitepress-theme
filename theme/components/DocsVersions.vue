<template>
    <div class="versions relative z-5">
        <IconTag
            class="version-tag pointer-events-none absolute right-full top-1/2 -translate-y-1/2 mr-2 transition-colors duration-280 motion-reduce:transition-none"
            :size="15"
            aria-hidden="true" />
        <span v-if="!items.length" class="version-badge inline-flex items-center">
            {{ current }}
        </span>
        <NavigationMenu v-else label="Documentation version">
            <NavigationMenuItem>
                <NavigationMenuTrigger
                    class="version-trigger"
                    :aria-label="'Documentation version: ' + current">
                    {{ current }}
                    <IconCaretDownFilled
                        class="version-caret transition-transform duration-280 motion-reduce:transition-none"
                        :size="12"
                        aria-hidden="true" />
                </NavigationMenuTrigger>
                <NavigationMenuContent class="version-panel">
                    <div class="max-h-[min(50dvh,360px)] overflow-y-auto" @keydown="navigate">
                        <NavigationMenuLink
                            v-for="item in items"
                            :key="item.href"
                            :href="item.href"
                            target="_self"
                            :aria-current="item === selected ? 'page' : undefined"
                            class="px-4! py-3!"
                            @click="switchVersion($event, item)">
                            <span>{{ item.label }}</span>
                            <IconCheck v-if="item === selected" :size="15" aria-hidden="true" />
                            <span class="ml-auto font-mono text-xs font-normal opacity-75">
                                {{ item.version }}
                            </span>
                        </NavigationMenuLink>
                    </div>
                </NavigationMenuContent>
            </NavigationMenuItem>
        </NavigationMenu>
    </div>
</template>

<script lang="ts" setup>
import type { DocsVersion, RatThemeConfig } from '../config';
import {
    NavigationMenu,
    NavigationMenuContent,
    NavigationMenuItem,
    NavigationMenuLink,
    NavigationMenuTrigger,
} from '@rat.md/fur';
import { IconCaretDownFilled, IconCheck, IconTag } from '@tabler/icons-vue';
import { useData } from 'vitepress';
import { computed, onMounted, shallowRef } from 'vue';

const { site, theme } = useData<RatThemeConfig>();
const base = site.value.base;
const { project, version, versions } = theme.value.rat;
const items = shallowRef<readonly DocsVersion[]>([]);
const selected = computed(
    () =>
        items.value.find((item) => item.current) ??
        items.value.find((item) => item.current !== false && item.href === base),
);
const current = computed(() => {
    const release = selected.value?.version ?? version;
    return /^v?\d/.test(release) ? 'v' + release.replace(/^v/, '') : release;
});

/**
 * Accept documentation roots and absolute web links from the configured source.
 * @param entries Release links in display order.
 */
function setVersions(entries: readonly DocsVersion[]): void {
    items.value = entries.filter(
        (entry) =>
            entry?.label &&
            typeof entry.href === 'string' &&
            /^(?:\/(?![\/\\])|https?:\/\/)/i.test(entry.href),
    );
}

if (typeof versions === 'function') {
    onMounted(async () => {
        try {
            setVersions(await versions({ base, project, version }));
        } catch (error) {
            console.warn('Could not load documentation versions.', error);
        }
    });
} else if (versions) {
    setVersions(versions);
}

/**
 * Keep the current page when available, otherwise open the selected release's home page.
 * @param event Link activation.
 * @param item Selected release.
 * @returns Resolves after checking the destination.
 */
async function switchVersion(event: MouseEvent, item: DocsVersion): Promise<void> {
    if (!item.preservePath || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) {
        return;
    }
    event.preventDefault();
    const target = item.href.endsWith('/') ? item.href : item.href + '/';
    const page = target + location.pathname.slice(base.length);
    const exists =
        page === target ||
        (await fetch(page, { method: 'HEAD' })
            .then((response) => response.ok)
            .catch(() => false));
    location.assign(exists ? page + location.search + location.hash : target);
}

/**
 * Move focus between release links without changing the selected version.
 * @param event Keyboard input inside the dropdown.
 */
function navigate(event: KeyboardEvent): void {
    const links = Array.from((event.currentTarget as HTMLElement).querySelectorAll('a'));
    const index = links.findIndex((link) => link === document.activeElement);
    const positions: Record<string, number> = {
        ArrowDown: (index + 1) % links.length,
        ArrowUp: (index + links.length - 1) % links.length,
        Home: 0,
        End: links.length - 1,
    };
    if (!Object.hasOwn(positions, event.key)) {
        return;
    }
    event.preventDefault();
    links[positions[event.key]]?.focus();
}
</script>

<style scoped>
.versions {
    margin: -4px 0 -20px 45px;
    width: fit-content;
}
.versions .version-badge,
.versions .version-trigger {
    min-height: 26px;
    padding: 0 8px;
    gap: 6px;
    border: 1px solid color-mix(in srgb, var(--header-accent) 24%, transparent);
    background-color: var(--version-background, rgb(0 0 0 / 22%));
    color: var(--header-accent);
    transition-property: background-color, border-color, color;
    font: 600 12px/1.2 var(--vp-font-family-mono);
    white-space: nowrap;
    outline: none;
}
.versions .version-trigger:focus-visible {
    outline: 1px solid currentColor;
    outline-offset: -3px;
}
.version-trigger :deep(.rat-nav-chevron) {
    display: none;
}
.version-trigger[aria-expanded='true'] .version-caret {
    transform: rotate(180deg);
}
.versions .version-tag {
    color: var(--version-tag, #e1e7e4);
}
:global(.rat-header.is-hero-open .versions) {
    --version-background: rgb(0 0 0 / 5%);
    --version-hover-text: white;
    --version-tag: #343c3e;
}
.versions .version-trigger:is(:hover, :focus-visible, [aria-expanded='true']) {
    background-color: var(--header-accent);
    border-color: var(--header-accent);
    color: var(--version-hover-text, #202628);
}
.versions .version-panel {
    position: absolute !important;
    top: calc(100% + 20px);
    width: 196px;
    max-width: calc(100vw - 72px);
    z-index: 10;
    box-shadow: 7px 7px #0003;
}
.version-panel::before {
    display: block;
}
@media (min-width: 768px) and (max-width: 1219px) {
    .versions {
        margin-left: 39px;
    }
}
@media (width < 768px) {
    .versions {
        margin: -9px 0 -5px 24px;
    }
}
</style>
