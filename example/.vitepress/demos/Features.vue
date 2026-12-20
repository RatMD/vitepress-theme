<template>
    <Features layout="grid" :columns="2">
        <Feature v-for="item in items" :key="item.title">
            <FeatureIcon><Logo :size="24" /></FeatureIcon>
            <FeatureContent>
                <FeatureTitle as="div">{{ item.title }}</FeatureTitle>
                <FeatureDescription>{{ item.text }}</FeatureDescription>
            </FeatureContent>
        </Feature>
    </Features>
</template>

<script lang="ts" setup>
import {
    Features,
    Feature,
    FeatureIcon,
    FeatureContent,
    FeatureTitle,
    FeatureDescription,
    Logo,
} from '@rat.md/fur';
const items = [
    { title: 'Forms', text: 'Bind controls with v-model.' },
    { title: 'Code', text: 'Display and copy a snippet.' },
];
</script>
