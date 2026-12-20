<template>
    <Tabs v-model="tab">
        <TabsList label="Release">
            <TabsTrigger value="notes">Notes</TabsTrigger>
            <TabsTrigger value="files">Files</TabsTrigger>
            <template #actions>
                <TabsActions><Badge soft>2</Badge></TabsActions>
            </template>
        </TabsList>
        <TabsContent value="notes">Updated the component guide.</TabsContent>
        <TabsContent value="files">README.md and CHANGELOG.md</TabsContent>
    </Tabs>
</template>

<script lang="ts" setup>
import { Tabs, TabsList, TabsTrigger, TabsActions, TabsContent, Badge } from '@rat.md/fur';
import { ref } from 'vue';
const tab = ref('notes');
</script>
