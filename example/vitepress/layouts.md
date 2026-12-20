---
pageHeader:
    description: Choose the page structure that fits your content and try it in a Markdown file.
---

# Layouts

Set `layout` in the frontmatter at the top of a Markdown file. For a guide like this one, leave it out. VitePress uses the documentation layout with a sidebar, a page outline and previous and next links.

| Page | Layout | Where the content comes from |
| --- | --- | --- |
| [Custom homepage](#custom-homepage) | `page` | Your Vue template and Fur components |
| [VitePress homepage](#vitepress-homepage) | `home` | The `hero` and `features` fields |
| [Team page](#team-page) | `page` | VitePress team components and member data |

## Custom homepage

Use `layout: page` when you want to control the order and width of sections. The theme keeps its header and footer. Set `sidebar: false` so the navigation for your guides stays off the landing page.

Create `docs/index.md`. This example uses Fur to place a dark introduction above a section with a sloping edge. The link assumes you have created `docs/guide.md` as shown in [Configuration](/vitepress/configuration).

```md
---
layout: page
sidebar: false
title: Project docs
---

<script setup>
import { Section, Button } from '@rat.md/fur'
import { withBase } from 'vitepress'
</script>

<Section variant="ink" style="padding: 5rem 0 8rem">
    <h1>Project docs</h1>
    <Button :href="withBase('/guide')">Get started</Button>
</Section>

<Section edge-top style="padding: 3rem 0">
    <h2>What's new</h2>
    <p>Explore the latest components.</p>
</Section>
```

For a larger page, move the sections into a Vue file such as `docs/.vitepress/home/RatHome.vue`. Import it in the same script block and render `<RatHome />` below it. This keeps the page metadata in Markdown and the illustration, styles and interactions together in Vue.

[View the custom Fur and VitePress homepage](/)

## VitePress homepage

Use `layout: home` for a title, a short introduction and a feature grid. VitePress renders the hero and features from frontmatter. The theme places the hero in a dark Fur section and styles each feature as a card. Add `VPHomeSponsors` below the features for an angled divider on the same background. Put additional Markdown or Vue components below the closing `---`.

Save this as `docs/home.md` to compare it with your custom homepage at `/`. To make it the default, use the same content in `docs/index.md`.

```yaml
---
layout: home
title: Project docs
hero:
    name: My project
    text: Build your first page
    tagline: A short guide to the tools we use.
    actions:
        - theme: brand
          text: Get started
          link: /guide
features:
    - title: Installation
      details: Set up a local project.
      link: /guide
    - title: Team
      details: Meet the maintainers.
      link: /team
---
```

[View the VitePress homepage with features and sponsors](/home)

## Team page

For profiles, use `layout: page` with the VitePress team components. Add `pageHeader` to show the title and description in the dark header above the profiles. Each section groups a list of members, so you can give contributors and maintainers their own headings.

Create `docs/team.md` and put a square portrait in `docs/public/alex.png`. Use `withBase` for local image paths so they also work when the site is deployed under a subdirectory.

```md
---
layout: page
sidebar: false
title: Our team
pageHeader:
    eyebrow: Project
    description: Meet the people who maintain this project.
---

<script setup>
import { withBase } from 'vitepress'
import {
    VPTeamPage, VPTeamPageSection, VPTeamMembers
} from 'vitepress/theme-without-fonts'

const members = [
    { name: 'Alex', title: 'Maintainer', avatar: withBase('/alex.png') }
]
</script>

<VPTeamPage>
    <VPTeamPageSection>
        <template #title>Maintainers</template>
        <template #members><VPTeamMembers :members="members" /></template>
    </VPTeamPageSection>
</VPTeamPage>
```

Add another object to `members` for each person. To show a second group, repeat `VPTeamPageSection` with its own heading and array.

[View the team page with sample profiles](/team)
