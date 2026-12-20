---
layout: home
title: Home layout
hero:
    name: VitePress
    text: Home layout
    tagline: Compare the native hero, feature grid and sponsor section with the documentation layout.
    image:
        src: /icon-192.png
        alt: rat.md
    actions:
        - theme: brand
          text: View components
          link: /components
        - theme: alt
          text: Team page
          link: /team
features:
    - title: Markdown
      details: Compare alerts, badges and collapsible details.
      link: /components
      linkText: View components
    - title: Code
      details: Switch languages and copy a highlighted example.
      link: /code
      linkText: Try code groups
    - title: Keyboard navigation
      details: Open an accordion with Enter or Space.
      link: /questions
      linkText: Try the controls
---

<script setup>
import { VPHomeSponsors } from 'vitepress/theme-without-fonts'
import { sponsors } from './.vitepress/samples'
</script>

<VPHomeSponsors message="Sample sponsor grid" :data="sponsors" action-text="Compare sponsor layouts" action-link="/components#sponsors" />
