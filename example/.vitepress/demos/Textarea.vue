<template>
    <label>
        Release notes
        <Textarea v-model="notes" :rows="3" maxlength="160" />
    </label>
    <output>{{ notes.length }} / 160</output>
</template>

<script lang="ts" setup>
import { Textarea } from '@rat.md/fur';
import { ref } from 'vue';
const notes = ref('Added a component reference.');
</script>
