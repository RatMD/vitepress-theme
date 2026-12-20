<template>
    <div
        style="
            min-height: 260px;
            background: white;
            color: #202628;
            padding: 12px;
            --header-accent: #08775b;
            --header-light-accent: #08775b;
            --header-hover-surface: #eef4f1;
        ">
        <NavigationMenu label="Example menu">
            <NavigationMenuItem>
                <NavigationMenuTrigger>Guides</NavigationMenuTrigger>
                <NavigationMenuContent>
                    <NavigationMenuGroup>
                        <NavigationMenuTitle>Components</NavigationMenuTitle>
                        <NavigationMenuLink :href="withBase('/fur/button')">
                            Button
                        </NavigationMenuLink>
                        <NavigationMenuLink :href="withBase('/fur/input')">
                            Input
                        </NavigationMenuLink>
                    </NavigationMenuGroup>
                    <NavigationMenuFooter>Vue3</NavigationMenuFooter>
                </NavigationMenuContent>
            </NavigationMenuItem>
        </NavigationMenu>
    </div>
</template>

<script lang="ts" setup>
import {
    NavigationMenu,
    NavigationMenuItem,
    NavigationMenuTrigger,
    NavigationMenuContent,
    NavigationMenuGroup,
    NavigationMenuTitle,
    NavigationMenuLink,
    NavigationMenuFooter,
} from '@rat.md/fur';
import { withBase } from 'vitepress';
</script>
