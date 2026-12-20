<template>
    <ButtonGroup label="View">
        <Button
            v-for="view in ['List', 'Grid']"
            :key="view"
            :aria-pressed="current === view"
            :variant="current === view ? 'primary' : 'default'"
            @click="current = view">
            {{ view }}
        </Button>
    </ButtonGroup>
</template>

<script lang="ts" setup>
import { ButtonGroup, Button } from '@rat.md/fur';
import { ref } from 'vue';
const current = ref('List');
</script>
