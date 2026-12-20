<template>
    <div
        class="flex items-center gap-3 p-4"
        :style="{ background: dark ? '#202628' : '#eef2ed', color: dark ? 'white' : '#202628' }">
        <ColorToggle v-model="dark" label="Dark preview" />
        {{ dark ? 'Dark' : 'Light' }} preview
    </div>
</template>

<script lang="ts" setup>
import { ColorToggle } from '@rat.md/fur';
import { ref } from 'vue';
const dark = ref(true);
</script>
