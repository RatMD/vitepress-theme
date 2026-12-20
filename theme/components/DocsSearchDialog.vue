<template>
    <NativeSearchDialog @close="close" />
</template>

<script lang="ts">
export type DocsSearchDialogEmits = { close: [] };
</script>

<script lang="ts" setup>
import NativeSearchDialog from 'vitepress/dist/client/theme-default/components/VPLocalSearchBox.vue';
import { onBeforeUnmount, onMounted } from 'vue';

const emit = defineEmits<DocsSearchDialogEmits>();
let dialog: HTMLElement | null = null;
let closing = false;
let finished = false;
let timer: ReturnType<typeof setTimeout> | undefined;

/**
 * Release the native dialog after its exit animation has completed.
 */
function finish(): void {
    if (finished) {
        return;
    }

    finished = true;
    clearTimeout(timer);
    emit('close');
}

/**
 * Keep native search mounted while the backdrop and panel fade away together.
 */
function close(): void {
    if (closing) {
        return;
    }

    closing = true;
    if (!dialog || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        finish();
        return;
    }

    dialog.classList.add('is-closing');
    timer = setTimeout(finish, 240);
}

/**
 * Complete dismissal when the backdrop finishes its exit animation.
 * @param event Animation end event.
 */
function onAnimationEnd(event: AnimationEvent): void {
    if (closing && event.animationName === 'rat-search-backdrop-out') {
        finish();
    }
}

onMounted(() => {
    // VitePress teleports the native dialog to body rather than exposing its root element.
    dialog = document.querySelector<HTMLElement>('.VPLocalSearchBox');
    dialog?.addEventListener('animationend', onAnimationEnd);
});

onBeforeUnmount(() => {
    clearTimeout(timer);
    dialog?.removeEventListener('animationend', onAnimationEnd);
});
</script>
