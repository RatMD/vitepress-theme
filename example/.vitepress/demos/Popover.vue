<template>
    <PopoverRoot v-model:open="open">
        <PopoverTrigger as-child><Button>Release settings</Button></PopoverTrigger>
        <PopoverPortal>
            <PopoverContent label="Release settings">
                <div class="grid gap-4">
                    <div>
                        <strong class="block text-lg font-bold">Release settings</strong>
                        <span class="text-[color:var(--foreground-muted)]">
                            Choose which updates to receive.
                        </span>
                    </div>
                    <div class="grid gap-1">
                        <label class="font-semibold" for="release-channel">Update channel</label>
                        <Select id="release-channel" v-model="channel">
                            <option>Stable</option>
                            <option>Preview</option>
                        </Select>
                        <span class="text-xs leading-5 text-[color:var(--foreground-muted)]">
                            {{
                                channel === 'Stable'
                                    ? 'Only tested releases.'
                                    : 'Try new features before release.'
                            }}
                        </span>
                    </div>
                    <PopoverClose as-child>
                        <Button size="sm" class="w-full">Done</Button>
                    </PopoverClose>
                </div>
                <PopoverArrow />
            </PopoverContent>
        </PopoverPortal>
    </PopoverRoot>
    <output>Selected channel: {{ channel }}</output>
</template>

<script lang="ts" setup>
import {
    Button,
    PopoverRoot,
    PopoverTrigger,
    PopoverPortal,
    PopoverContent,
    PopoverArrow,
    PopoverClose,
    Select,
} from '@rat.md/fur';
import { ref } from 'vue';
const open = ref(false);
const channel = ref('Stable');
</script>
