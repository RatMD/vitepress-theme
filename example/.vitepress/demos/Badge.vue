<template>
    <div class="flex flex-wrap gap-2">
        <Badge variant="success">Published</Badge>
        <Badge variant="warning" soft>Draft</Badge>
        <Badge :counter="3">Updates</Badge>
    </div>
</template>

<script lang="ts" setup>
import { Badge } from '@rat.md/fur';
</script>
