<template>
    <label>
        Project name
        <Input v-model="project" />
    </label>
    <output>Preview: {{ project }}</output>
</template>

<script lang="ts" setup>
import { Input } from '@rat.md/fur';
import { ref } from 'vue';
const project = ref('Fur');
</script>
