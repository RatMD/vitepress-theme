<template>
    <Tooltip :target="button" :feedback="message" />
    <span class="sr-only" role="status">{{ message }}</span>
</template>

<script lang="ts" setup>
import { Tooltip } from '@rat.md/fur';
import { useRoute } from 'vitepress';
import { onBeforeUnmount, onMounted, ref, shallowRef, watch } from 'vue';

const route = useRoute();
const button = shallowRef<HTMLButtonElement>();
const message = ref('');
let observer: MutationObserver | undefined;

/**
 * Stop following the previous button when navigating or switching snippets.
 */
function reset() {
    observer?.disconnect();
    button.value = undefined;
    message.value = '';
}

/**
 * VitePress owns clipboard handling and sets .copied after writing the snippet.
 * Observe only the clicked button for the lifetime of that feedback.
 * @param event
 */
function followCopy(event: MouseEvent) {
    const target = event.target;
    reset();
    if (
        !(target instanceof HTMLButtonElement) ||
        !target.matches('.vp-doc div[class*="language-"] > button.copy')
    ) {
        return;
    }
    button.value = target;
    observer = new MutationObserver(() => {
        if (target.classList.contains('copied')) {
            message.value = target.dataset.copied || 'Code copied';
        } else {
            reset();
        }
    });
    observer.observe(target, { attributes: true, attributeFilter: ['class'] });
}

watch(() => route.path, reset);
onMounted(() => document.addEventListener('click', followCopy, true));
onBeforeUnmount(() => {
    document.removeEventListener('click', followCopy, true);
    reset();
});
</script>
