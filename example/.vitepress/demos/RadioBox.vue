<template>
    <div class="grid gap-3" role="radiogroup" aria-label="Delivery">
        <RadioBox
            v-for="mode in ['Weekly', 'Monthly']"
            :key="mode"
            name="delivery"
            v-model="delivery"
            :value="mode">
            {{ mode }}
        </RadioBox>
        <output>Delivery: {{ delivery }}</output>
    </div>
</template>

<script lang="ts" setup>
import { RadioBox } from '@rat.md/fur';
import { ref } from 'vue';
const delivery = ref('Weekly');
</script>
