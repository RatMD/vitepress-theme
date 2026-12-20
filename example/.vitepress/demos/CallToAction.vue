<template>
    <CallToAction>
        <CallToActionContent>
            <CallToActionTitle>Try Fur</CallToActionTitle>
            <CallToActionDescription>Start with a single control.</CallToActionDescription>
        </CallToActionContent>
        <Button variant="secondary" :href="withBase('/fur/button')">View button</Button>
    </CallToAction>
</template>

<script lang="ts" setup>
import {
    CallToAction,
    CallToActionContent,
    CallToActionTitle,
    CallToActionDescription,
} from '@rat.md/fur';
import { withBase } from 'vitepress';
</script>
