---
pageHeader:
    eyebrow: Fur
    description: Install the library, import its styles and render a button in Vue.
---

# Installation

Use this guide for a Vue app. For a documentation site, follow the [VitePress installation guide](/vitepress/installation). The theme already includes Fur.

## Install the packages

Use a Vue3 project running version 3.5 or later in the 3.x series. Install Fur and its icon library.

```sh
npm install @rat.md/fur @tabler/icons-vue@^3.55.0
```

Import the stylesheet once in `src/main.ts`.

```ts
import '@rat.md/fur/styles.css'
```

## Your first component

Import the components you need in a Vue file. The default colours work without a plugin.

```vue
<script setup lang="ts">
import { Button } from '@rat.md/fur/button'
</script>

<template>
    <Button href="/projects">View projects</Button>
</template>
```

See the [Button reference](/fur/button) for variants, props and interactive examples.

[Configure the colour palette](/guide/fur-configuration) or [browse all components](/fur/).
