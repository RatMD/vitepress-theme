<template>
    <Switch v-model="preview">Show preview releases</Switch>
    <output>{{ preview ? 'All versions' : 'Stable versions only' }}</output>
</template>

<script lang="ts" setup>
import { Switch } from '@rat.md/fur';
import { ref } from 'vue';
const preview = ref(false);
</script>
