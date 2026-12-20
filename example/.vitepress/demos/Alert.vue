<template>
    <div class="grid gap-3">
        <Alert title="Note" variant="note">Release notes include the latest changes.</Alert>
        <Alert title="Release ready" variant="success">All checks passed.</Alert>
        <Alert title="Preview only" variant="warning">This version is not public yet.</Alert>
    </div>
</template>

<script lang="ts" setup>
import { Alert } from '@rat.md/fur';
</script>
