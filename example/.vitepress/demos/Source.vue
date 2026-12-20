<template>
    <Source variant="container" language="ts" :source="snippet" />
</template>

<script lang="ts" setup>
import { Source } from '@rat.md/fur';
const snippet = "import { Button } from '@rat.md/fur'\nimport '@rat.md/fur/styles.css'";
</script>
