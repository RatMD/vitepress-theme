---
pageHeader:
    eyebrow: Branding
    description: Compare Fur variants and brand colours in the current colour scheme.
---

<script setup>
import { brands, variants, Badge as FurBadge } from '@rat.md/fur'
</script>

# Colors

## Interface

Pass the name of a variant to a component such as a [Badge](/fur/badge) or [Button](/fur/button). Switch between light and dark mode in the header to compare `default` and `invert`.

<div class="flex flex-wrap gap-3">
    <FurBadge v-for="name in variants" :key="name" :variant="name">{{ name }}</FurBadge>
</div>

```vue
<Badge variant="success">Published</Badge>
```

## Brands

These swatches use the brand tokens directly. Use a brand token for a fixed identity colour and a variant such as `primary` for an action that should follow the app palette.

<ul>
    <li v-for="name in brands" :key="name">
        <span aria-hidden="true" :style="{display:'inline-block',width:'1em',height:'1em',background:'var(--color-' + name + ')',border:'1px solid var(--border)'}"></span>
        <code>--color-{{ name }}</code>
    </li>
</ul>

[Configure a custom palette](/guide/fur-configuration) or [try colours in Storybook](https://fur.rat.md/).
