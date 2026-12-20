<template>
    <Checkbox v-model="enabled">Send release notes</Checkbox>
    <output>{{ enabled ? 'Subscribed' : 'Unsubscribed' }}</output>
</template>

<script lang="ts" setup>
import { Checkbox } from '@rat.md/fur';
import { ref } from 'vue';
const enabled = ref(true);
</script>
