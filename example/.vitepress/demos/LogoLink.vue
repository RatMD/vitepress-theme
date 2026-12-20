<template>
    <div class="grid gap-4">
        <LogoLink href="https://rat.md" label="rat.md" />
        <BrandName
            label="rat.md"
            :parts="[
                { text: 'rat', weight: 'strong' },
                { text: '.md', weight: 'light' },
            ]" />
    </div>
</template>

<script lang="ts" setup>
import { LogoLink, BrandName } from '@rat.md/fur';
</script>
