<template>
    <div class="flex items-center gap-2">
        <span>{{ command }}</span>
        <CopyButton :source="command" label="install command" />
    </div>
</template>

<script lang="ts" setup>
import { CopyButton } from '@rat.md/fur';
const command = 'npm install @rat.md/fur';
</script>
