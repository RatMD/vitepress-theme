<template>
    <div class="grid gap-3">
        <Eyebrow>Getting started</Eyebrow>
        <Eyebrow mark="/">Reference</Eyebrow>
        <Eyebrow :mark="false">Release notes</Eyebrow>
    </div>
</template>

<script lang="ts" setup>
import { Eyebrow } from '@rat.md/fur';
</script>
