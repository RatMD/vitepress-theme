<template>
    <div class="flex flex-wrap gap-3">
        <Button @click="count++">Clicks: {{ count }}</Button>
        <Button variant="secondary" loading>Saving</Button>
        <Button disabled>Disabled</Button>
    </div>
</template>

<script lang="ts" setup>
import { Button } from '@rat.md/fur';
import { ref } from 'vue';
const count = ref(0);
</script>
