<template>
    <Teleport v-if="target" :to="target">
        <div :id="hintId" class="rat-search-empty [order:1] [padding:28px_16px] text-center">
            <span class="rat-search-empty-icon" aria-hidden="true">
                <IconSearch :size="22" :stroke-width="1.6" />
            </span>
            <strong>Search the documentation</strong>
            <p>Start typing to find guides, options and API methods.</p>
        </div>
    </Teleport>
</template>

<script lang="ts" setup>
import { IconSearch } from '@tabler/icons-vue';
import { onBeforeUnmount, onMounted, shallowRef, useId } from 'vue';

const target = shallowRef<HTMLElement | null>(null);
const hintId = useId();
let observer: MutationObserver | undefined;
let input: HTMLInputElement | null = null;

/**
 * Remove the hint from the search input's description.
 */
function disconnectInput(): void {
    if (input) {
        const descriptions = (input.getAttribute('aria-describedby') ?? '')
            .split(' ')
            .filter((id) => id && id !== hintId);
        if (descriptions.length) {
            input.setAttribute('aria-describedby', descriptions.join(' '));
        } else {
            input.removeAttribute('aria-describedby');
        }
        input = null;
    }
}

/**
 * Attach the empty-state hint to VitePress's active search dialog.
 */
function syncDialog(): void {
    const shell = document.querySelector<HTMLElement>('.VPLocalSearchBox .shell');
    if (shell === target.value) {
        return;
    }

    disconnectInput();
    target.value = shell;
    input = shell?.querySelector<HTMLInputElement>('.search-input') ?? null;
    if (input) {
        const descriptions = input.getAttribute('aria-describedby');
        input.setAttribute('aria-describedby', [descriptions, hintId].filter(Boolean).join(' '));
    }
}

onMounted(() => {
    observer = new MutationObserver(syncDialog);
    observer.observe(document.body, { childList: true });
    syncDialog();
});

onBeforeUnmount(() => {
    observer?.disconnect();
    disconnectInput();
});
</script>
