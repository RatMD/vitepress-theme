<template>
    <div
        style="
            position: relative;
            height: 170px;
            background: #202628;
            --rat-logo-width: min(100%, 380px);
        ">
        <SiteLogo :src="withBase('/rat.svg')" :href="withBase('/fur/')" label="Fur components" />
    </div>
</template>

<script lang="ts" setup>
import { SiteLogo } from '@rat.md/fur';
import { withBase } from 'vitepress';
</script>
