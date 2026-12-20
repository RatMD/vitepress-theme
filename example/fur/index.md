---
pageHeader:
    eyebrow: Component reference
    description: Explore the Vue components in @rat.md/fur. Each example includes its source and the public API of its parts.
---

<script setup>
import { withBase } from 'vitepress'
import { groups } from '../.vitepress/catalog'
</script>

# Fur components

New to Fur? [Install Fur](/guide/fur) and [configure its colours](/guide/fur-configuration) before trying the examples.

Choose a component below. Required props are marked in the Default column. In the API tables, a dash means the component declares no explicit default. Bind `modelValue` with `v-model` for two-way updates.

<section v-for="group in groups" :key="group.text">
    <h2>{{ group.text }}</h2>
    <ul>
        <li v-for="item in group.items" :key="item.slug">
            <a :href="withBase(item.link)">{{ item.name }}</a> — {{ item.description.split('. ')[0].replace(/\.$/, '') }}.
        </li>
    </ul>
</section>
