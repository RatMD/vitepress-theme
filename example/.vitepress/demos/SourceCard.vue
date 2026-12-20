<template>
    <SourceCard>
        <SourceCardHeader>
            <SourceCardTitle>main.ts</SourceCardTitle>
            <SourceCardActions><CopyButton :source="snippet" label="main.ts" /></SourceCardActions>
        </SourceCardHeader>
        <Source :source="snippet" language="ts" flush />
        <SourceCardFooter><SourceCommand source="npm install @rat.md/fur" /></SourceCardFooter>
    </SourceCard>
</template>

<script lang="ts" setup>
import {
    SourceCard,
    SourceCardHeader,
    SourceCardTitle,
    SourceCardActions,
    SourceCardFooter,
    SourceCommand,
    Source,
    CopyButton,
} from '@rat.md/fur';
const snippet = "import '@rat.md/fur/styles.css'";
</script>
