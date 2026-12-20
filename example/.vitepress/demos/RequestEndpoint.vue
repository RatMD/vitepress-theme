<template>
    <RequestEndpoint method="GET" path="/projects" />
    <RequestEndpoint method="POST">/projects/{id}/releases</RequestEndpoint>
</template>

<script lang="ts" setup>
import { RequestEndpoint } from '@rat.md/fur';
</script>
