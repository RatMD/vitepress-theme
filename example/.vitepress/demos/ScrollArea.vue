<template>
    <ScrollArea shadows style="height: 160px" label="Release history">
        <div v-for="n in 24" :key="n" class="p-2">Release {{ 25 - n }}</div>
    </ScrollArea>
</template>

<script lang="ts" setup>
import { ScrollArea } from '@rat.md/fur';
</script>
