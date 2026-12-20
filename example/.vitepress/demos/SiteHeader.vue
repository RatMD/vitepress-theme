<template>
    <SiteHeader style="--header-height: 72px">
        <SiteHeaderBar unstyled class="p-3">
            <SiteHeaderSelector label="Fur" :items="projects" />
            <SiteHeaderNavigation><NavigationMenu :items="links" /></SiteHeaderNavigation>
            <SiteHeaderActions><SiteHeaderToggle /></SiteHeaderActions>
        </SiteHeaderBar>
        <SiteHeaderMobile>
            <NavigationMenu :items="links" label="Mobile example" />
        </SiteHeaderMobile>
    </SiteHeader>
</template>

<script lang="ts" setup>
import {
    SiteHeader,
    SiteHeaderBar,
    SiteHeaderNavigation,
    SiteHeaderActions,
    SiteHeaderToggle,
    SiteHeaderMobile,
    SiteHeaderSelector,
    NavigationMenu,
} from '@rat.md/fur';
import { withBase } from 'vitepress';
const projects = [
    { id: 'fur', label: 'Fur', href: withBase('/fur/'), description: 'Vue components' },
];
const links = [{ id: 'guide', label: 'Guide', href: withBase('/fur/') }];
</script>
