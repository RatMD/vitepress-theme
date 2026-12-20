---
pageHeader:
    eyebrow: Fur
    description: Choose a brand, customise component colours and add syntax highlighting to code examples.
---

# Configuration

Fur works with its default colours after [installation](/guide/fur). To share settings across your Vue3 app, register `createFur()` once in `src/main.ts` before mounting the app.

```ts
import { createApp } from 'vue'
import { createFur } from '@rat.md/fur'
import '@rat.md/fur/styles.css'
import App from './App.vue'

const app = createApp(App)
app.use(createFur({
    brand: 'rat',
    colors: {
        primary: '#53d7bd',
        tertiary: { background: '#593fa3', foreground: '#fff' }
    }
}))
app.mount('#app')
```

This changes the primary background and adds a variant you can use on a [Button](/fur/button) or [Badge](/fur/badge).

```vue
<Button variant="tertiary">Save changes</Button>
```

## Options

All four properties of `FurOptions` are optional.

| Option | Default | What it does |
| --- | --- | --- |
| `brand` | Unset | Choose `'rat'` or `'pytes'` for the primary and secondary colours. Leave it unset to follow the stylesheet. |
| `colors` | `{}` | Override individual colours or add named variants. Your settings take precedence over the brand. |
| `extendColors` | `true` | Keep the built-in variants. Set it to `false` to use only your own palette. |
| `sourceCode` | Unset | Provide a syntax highlighter for [Source](/fur/source). By default, Fur displays plain text. |

## Colour values

Use a hex code for a fixed colour or a CSS variable for a colour that changes with the theme. A single colour sets the background only. Set `foreground` as well if the text needs more contrast.

```ts
createFur({
    colors: {
        primary: '#53d7bd',
        secondary: 'var(--app-accent, #f9e520)',
        tertiary: '--app-tertiary'
    }
})
```

The spelling matters. `var(--app-accent)` reads **one variable**. A bare name such as `'--app-tertiary'` tells Fur to use it as a **prefix** for the whole variant.

### CSS variables

Define the variables in your stylesheet. You can override them on `.dark` or on a section of the page without registering the plugin again.

```css
:root {
    --app-tertiary-background: #593fa3;
    --app-tertiary-background-hover: #49318b;
    --app-tertiary-background-active: #38256e;
    --app-tertiary-foreground: #fff;
}

.dark {
    --app-tertiary-background: #d3c4ff;
    --app-tertiary-background-hover: #e2d9ff;
    --app-tertiary-background-active: #bca7ff;
    --app-tertiary-foreground: #241742;
}
```

### Individual states

Use a `FurColor` object to mix hex codes and CSS variables. Within a property, a bare variable name refers to that exact variable.

```ts
createFur({
    colors: {
        tertiary: {
            background: '--app-tertiary-background',
            backgroundHover: '#49318b',
            backgroundActive: '#38256e',
            foreground: '#fff'
        }
    }
})
```

| Colour | Rest | Hover | Active |
| --- | --- | --- | --- |
| Background | `background` | `backgroundHover` | `backgroundActive` |
| Text and icons | `foreground` | `foregroundHover` | `foregroundActive` |
| Border | `border` | `borderHover` | `borderActive` |

The CSS prefix supports the same nine values. For example, `borderHover` maps to `--app-tertiary-border-hover`. When you supply a background, it replaces the brand’s hover and active colours too. Omitted hover values reuse the base colour, and active values fall back to hover.

## Replace the palette

Fur includes `primary`, `secondary`, `success`, `warning`, `danger`, `info`, `light`, `dark`, `default` and `invert`. [Compare the colours](/fur/colors).

Set `extendColors: false` to skip the built-in variants and brand presets. Supply at least one colour.

```ts
createFur({
    extendColors: false,
    colors: {
        primary: { background: '#164b42', foreground: '#fff' }
    }
})
```

Start each name with a letter (A–Z or a–z). Subsequent characters may also be digits, hyphens or underscores. Unknown variants fall back to `primary` or, if absent, the first colour in your palette.

In Vue setup, `useFur()` returns the original options. Use `const colour = useColor()` and `colour('primary')` to get the CSS variables for your own elements.

## Syntax highlighting

`sourceCode` receives the raw source and language. Return trusted HTML or `null` for plain text, either directly or via a promise. To use the same light and dark themes as these docs, install the optional `shiki@^4.6.0` dependency and import the Fur highlighter.

```ts
import { createFur } from '@rat.md/fur'
import { highlightSource } from '@rat.md/fur/highlighter'

createFur({ sourceCode: highlightSource })
```

It supports Vue, TypeScript, JavaScript, HTML, shell scripts and Markdown. You can also supply your own callback. The highlighter must escape the source before adding markup. If it throws or rejects, Fur displays plain text. Set `plain` on an individual `Source` to skip highlighting.
