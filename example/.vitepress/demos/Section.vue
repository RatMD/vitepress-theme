<template>
    <div style="padding-block: 36px; --section-edge-height: 32px">
        <Section variant="ink" edge-top class="py-6">
            A section with two edges
            <SectionEdge position="bottom" outline />
        </Section>
    </div>
</template>

<script lang="ts" setup>
import { Section, SectionEdge } from '@rat.md/fur';
</script>
