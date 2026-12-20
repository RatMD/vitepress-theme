<template>
    <div class="grid gap-4">
        <div class="flex items-center gap-3">
            <strong class="text-2xl font-extrabold">List projects</strong>
            <Badge variant="success" soft>Stable</Badge>
        </div>
        <RequestEndpoint method="GET" path="/v1/projects" />
        <Alert variant="info" title="Pagination">
            Each page returns up to 25 projects. Use the cursor to load the next page.
        </Alert>
        <Accordion title="Example response">
            <Source language="json" plain :source="response" />
        </Accordion>
    </div>
</template>

<script lang="ts" setup>
import { Accordion, Alert, Badge, RequestEndpoint, Source } from '@rat.md/fur';

const response = JSON.stringify({ projects: ['fur', 'vitepress-theme'], cursor: null }, null, 2);
</script>
