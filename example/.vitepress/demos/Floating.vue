<template>
    <div>
        <label class="flex items-center justify-center gap-3">
            Preferred side
            <Select v-model="side" aria-label="Preferred side">
                <option v-for="value in sides" :key="value">{{ value }}</option>
            </Select>
        </label>
        <div class="flex justify-center py-18">
            <button
                ref="anchor"
                type="button"
                class="bg-primary px-4 py-2 font-bold text-on-primary"
                :aria-expanded="open"
                @click="open = !open"
                @keydown.esc="open = false">
                Toggle panel
            </button>
        </div>
        <FloatingPortal>
            <Floating
                :anchor="anchor"
                :open="open"
                :side="side"
                :side-offset="14"
                class="bg-[var(--surface)] px-3 py-2 text-[color:var(--foreground)] shadow-lg"
                @anchor-lost="open = false"
                v-slot="{ side: placement }">
                <FloatingArrow />
                {{ placement }}
            </Floating>
        </FloatingPortal>
    </div>
</template>

<script lang="ts">
import type { FloatingSide } from '@rat.md/fur';
</script>

<script lang="ts" setup>
import { Floating, FloatingArrow, FloatingPortal, Select } from '@rat.md/fur';
import { ref, useTemplateRef } from 'vue';

const sides: FloatingSide[] = ['top', 'right', 'bottom', 'left'];
const anchor = useTemplateRef<HTMLButtonElement>('anchor');
const open = ref(false);
const side = ref<FloatingSide>('top');
</script>
