<template>
    <Button
        v-bind="$attrs"
        class="rat-search-trigger"
        label="Search"
        size="sm"
        variant="secondary"
        compact-on-mobile
        :icon="IconSearch"
        shortcut="Ctrl + K" />
</template>

<script lang="ts">
export type DocsSearchButtonProps = { text?: string };
</script>

<script lang="ts" setup>
import { Button } from '@rat.md/fur/button';
import { IconSearch } from '@tabler/icons-vue';

defineProps<DocsSearchButtonProps>();
defineOptions({ inheritAttrs: false });
</script>
