<template>
    <SourceTabs v-model="active">
        <TabsList label="Package manager">
            <TabsTrigger v-for="(_, id) in commands" :key="id" :value="id">{{ id }}</TabsTrigger>
            <template #actions>
                <SourceTabsActions>
                    sh
                    <CopyButton :source="commands[active]" label="command" />
                </SourceTabsActions>
            </template>
        </TabsList>
        <TabsContent v-for="(command, id) in commands" :key="id" :value="id">
            <Source :source="command" language="sh" flush />
        </TabsContent>
    </SourceTabs>
</template>

<script lang="ts" setup>
import {
    SourceTabs,
    SourceTabsActions,
    TabsList,
    TabsTrigger,
    TabsContent,
    Source,
    CopyButton,
} from '@rat.md/fur';
import { ref } from 'vue';
const commands: Record<string, string> = {
    npm: 'npm install @rat.md/fur',
    pnpm: 'pnpm add @rat.md/fur',
};
const active = ref('npm');
</script>
