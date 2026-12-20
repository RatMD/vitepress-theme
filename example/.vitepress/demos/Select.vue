<template>
    <label>
        Release channel
        <Select v-model="channel">
            <option value="stable">Stable</option>
            <option value="beta">Beta</option>
        </Select>
    </label>
    <output>npm install @rat.md/fur@{{ channel }}</output>
</template>

<script lang="ts" setup>
import { Select } from '@rat.md/fur';
import { ref } from 'vue';
const channel = ref('beta');
</script>
