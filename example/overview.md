---
pageHeader:
    eyebrow: Guide
    description: Explore Fur for Vue3 interfaces and the VitePress theme for documentation. Choose the package that fits your project.
---

# Getting Started

We built `@rat.md/fur` and `@rat.md/vitepress-theme` specifically for rat.md projects, their websites and their documentation.

You’re welcome to use Fur in your own projects under the [MIT License](https://github.com/RatMD/fur/blob/HEAD/LICENSE.md). Most components work well across projects, though the [logos](/fur/logo) and [site header](/fur/site-header) are designed around the rat.md brand.

## Fur

`@rat.md/fur` is a Vue3 component library. Use it to build an interface from individual controls, such as a [Button](/fur/button) or [Select](/fur/select), or combine larger pieces such as a [SiteHeader](/fur/site-header) and [SiteFooter](/fur/site-footer). Import the stylesheet once and use the components you need.

[Install Fur](/guide/fur) · [Configure Fur](/guide/fur-configuration) · [Browse components](/fur/)

## VitePress Theme

`@rat.md/vitepress-theme` brings Fur to a VitePress documentation site. It provides the navigation, sidebar, search and footer you see here. Write pages in Markdown and add live Vue examples alongside the text.

The theme includes Fur. If you also import Fur components directly in your own Vue files, declare `@rat.md/fur` as a direct dependency.

[Install the theme](/vitepress/installation) · [Configure navigation](/vitepress/configuration) · [Choose a layout](/vitepress/layouts)
