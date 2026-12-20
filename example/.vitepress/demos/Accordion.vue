<template>
    <div class="grid gap-6">
        <div>
            <strong class="mb-2 block">Panel · multiple</strong>
            <AccordionRoot type="multiple" variant="panel" :default-value="['install']">
                <AccordionItem v-for="item in items" :key="item.id" :value="item.id">
                    <AccordionHeader>
                        <AccordionTrigger>{{ item.question }}</AccordionTrigger>
                    </AccordionHeader>
                    <AccordionContent>{{ item.answer }}</AccordionContent>
                </AccordionItem>
            </AccordionRoot>
        </div>
        <div>
            <strong class="mb-2 block">Plain · single</strong>
            <AccordionRoot type="single" variant="plain">
                <AccordionItem v-for="item in items" :key="item.id" :value="item.id">
                    <AccordionHeader>
                        <AccordionTrigger>{{ item.question }}</AccordionTrigger>
                    </AccordionHeader>
                    <AccordionContent>{{ item.answer }}</AccordionContent>
                </AccordionItem>
            </AccordionRoot>
        </div>
    </div>
</template>

<script lang="ts" setup>
import {
    AccordionRoot,
    AccordionItem,
    AccordionHeader,
    AccordionTrigger,
    AccordionContent,
} from '@rat.md/fur';

const items = [
    {
        id: 'install',
        question: 'Which version is installed?',
        answer: 'Check the resolved version in your lockfile.',
    },
    { id: 'update', question: 'How do I update?', answer: 'Run npm update @rat.md/fur.' },
];
</script>
