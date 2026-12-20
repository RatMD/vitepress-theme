<template>
    <label>
        <input v-model="outline" type="checkbox" />
        Show outline
    </label>
    <div style="padding-block: 36px; --section-edge-height: 32px">
        <Section variant="muted" class="py-6">
            <SectionEdge position="top" :outline="outline" />
            A section with a sloping top edge
        </Section>
    </div>
</template>

<script lang="ts" setup>
import { Section, SectionEdge } from '@rat.md/fur';
import { ref } from 'vue';
const outline = ref(true);
</script>
