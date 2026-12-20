<template>
    <ExamplePreview label="Interactive API documentation" :source="source" language="vue">
        <Projects />
    </ExamplePreview>
</template>

<script lang="ts" setup>
import ExamplePreview from './ExamplePreview.vue';
import Projects from './Projects.vue';
import source from './Projects.vue?raw';
</script>
