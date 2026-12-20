<template>
    <SiteFooter :edge="false">
        <SiteFooterMain layout="stack">
            <SiteFooterBrand>rat.md</SiteFooterBrand>
            <SiteFooterNavigation :columns="1">
                <SiteFooterGroup>
                    <SiteFooterTitle>Resources</SiteFooterTitle>
                    <SiteFooterLink :href="withBase('/fur/')">Fur components</SiteFooterLink>
                    <SiteFooterLink :href="withBase('/code')">Examples</SiteFooterLink>
                </SiteFooterGroup>
            </SiteFooterNavigation>
        </SiteFooterMain>
        <SiteFooterRow bordered>Built with Vue</SiteFooterRow>
        <SiteFooterBottom>MIT license</SiteFooterBottom>
    </SiteFooter>
</template>

<script lang="ts" setup>
import {
    SiteFooter,
    SiteFooterMain,
    SiteFooterBrand,
    SiteFooterNavigation,
    SiteFooterGroup,
    SiteFooterTitle,
    SiteFooterLink,
    SiteFooterRow,
    SiteFooterBottom,
} from '@rat.md/fur';
import { withBase } from 'vitepress';
</script>
