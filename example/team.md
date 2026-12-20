---
layout: page
title: Team page
pageHeader:
    eyebrow: VitePress Theme
    description: Sample profiles with and without social links.
sidebar: false
---

<script setup>
import { VPTeamPage, VPTeamPageSection, VPTeamMembers, VPButton } from 'vitepress/theme-without-fonts'
import { withBase } from 'vitepress'
import { links } from './.vitepress/samples'
const members = [
    { name: 'Alex', avatar: withBase('/icon-192.png'), title: 'Maintainer', desc: 'Reviews releases and package changes.', links },
    { name: 'Robin', avatar: withBase('/apple-touch-icon.png'), title: 'Writer', desc: 'Tests examples and maintains the guides.' },
]
</script>

<VPTeamPage>
    <VPTeamPageSection>
        <template #title>Contributors</template>
        <template #members><VPTeamMembers :members="members" /></template>
    </VPTeamPageSection>
    <div style="text-align: center; margin: 2rem">
        <VPButton href="/components" text="Back to components" />
    </div>
</VPTeamPage>
