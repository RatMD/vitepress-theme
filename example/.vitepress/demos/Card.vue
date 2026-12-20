<template>
    <Card shadow="hover">
        <CardHeader>
            <CardIcon><Logo :size="24" /></CardIcon>
            <CardTitle as="div">Fur</CardTitle>
            <CardDescription>Vue components</CardDescription>
            <CardAction><Badge soft>Beta</Badge></CardAction>
        </CardHeader>
        <CardContent>Build a consistent interface with shared controls.</CardContent>
        <CardFooter>
            <Button size="sm" :href="withBase('/fur/')">Browse components</Button>
        </CardFooter>
    </Card>
</template>

<script lang="ts" setup>
import {
    Card,
    CardHeader,
    CardIcon,
    CardTitle,
    CardDescription,
    CardContent,
    CardAction,
    CardFooter,
    Logo,
    Badge,
    Button,
} from '@rat.md/fur';
import { withBase } from 'vitepress';
</script>
