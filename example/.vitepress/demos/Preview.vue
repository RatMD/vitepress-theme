<template>
    <Preview :source="source ?? badgeSource" label="Preview example">
        <div class="p-6"><Badge :variant="variant">Beta</Badge></div>
        <template #settings>
            <PreviewSettings label="Badge colour">
                <Select v-model="variant" aria-label="Badge colour">
                    <option>primary</option>
                    <option>secondary</option>
                </Select>
            </PreviewSettings>
        </template>
    </Preview>
</template>

<script lang="ts">
type PreviewProps = { source?: string };
</script>

<script lang="ts" setup>
import { Preview, PreviewSettings, Badge, Select } from '@rat.md/fur';
import { ref, computed } from 'vue';
defineProps<PreviewProps>();
const variant = ref('primary' as 'primary' | 'secondary');
const badgeSource = computed(() => '<Badge variant="' + variant.value + '">Beta</Badge>');
</script>
