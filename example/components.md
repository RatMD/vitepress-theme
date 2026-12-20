---
pageHeader:
    description: Explore the controls and Markdown features that VitePress provides, with live examples and copyable source.
---

<script setup>
import { VPButton, VPLink, VPImage, VPIcon, VPSocialLinks, VPDocAsideSponsors, VPSponsors } from 'vitepress/theme-without-fonts'
import ExamplePreview from './.vitepress/ExamplePreview.vue'
import DocRef from './.vitepress/DocRef.vue'
import { icon, links, sponsors } from './.vitepress/samples'
</script>

# Native Components

Use these examples in a VitePress Markdown page. Switch between **Preview** and **Source** to inspect the markup and imports. Copy the full example from either view. Each preview has its own palette and light or dark mode. If you combine examples, merge their imports into a single `<script setup>` block.

For full pages, see [Layouts](/vitepress/layouts). For standalone Vue3 components, browse [Fur](/fur/).

## Badges <DocRef href="https://vitepress.dev/reference/default-theme-badge" label="VitePress Badge" /> <DocRef href="/fur/badge" label="Fur Badge" />

Use a badge beside a heading or a version number. Set `type` to choose a status and `text` to give it a short label. VitePress registers `Badge` globally.

:::: preview Badges

<div class="flex flex-wrap gap-2">
    <Badge type="info" text="Info" />
    <Badge type="note" text="Note" />
    <Badge type="tip" text="Tip" />
    <Badge type="important" text="Important" />
    <Badge type="warning" text="Warning" />
    <Badge type="caution" text="Caution" />
    <Badge type="danger" text="Danger" />
</div>

::::

## Buttons <DocRef href="https://vitepress.dev/reference/default-theme-home-page#hero-section" label="VitePress hero actions" /> <DocRef href="/fur/button" label="Fur Button" />

Use `VPButton` for a prominent action. Pass a destination in `href`, choose `theme="alt"` for a secondary action or increase the size with `size="big"`.

:::: preview Buttons

<script setup>
import { VPButton } from 'vitepress/theme-without-fonts'
</script>

<div class="flex flex-wrap items-center gap-3">
    <VPButton text="Home layout" href="/home" />
    <VPButton theme="alt" text="Team page" href="/team" />
    <VPButton size="big" theme="brand" text="Code examples" href="/code" />
</div>

::::

## Links <DocRef href="https://vitepress.dev/guide/markdown#links" label="VitePress links" /> <DocRef href="/fur/text-link" label="Fur TextLink" />

Use `VPLink` inside a Vue template for inline navigation. The external destination gets an indicator. In ordinary Markdown, a standard text link works too.

:::: preview Links

<script setup>
import { VPLink } from 'vitepress/theme-without-fonts'
</script>

<VPLink href="/questions">Keyboard controls</VPLink> · <VPLink href="https://vitepress.dev/">VitePress documentation</VPLink>

::::

## Images <DocRef href="https://vitepress.dev/guide/asset-handling" label="VitePress asset handling" /> <DocRef href="/fur/logo" label="Fur Logo" />

Pass `VPImage` a public asset path and alternative text. Set both dimensions to reserve space before the image loads. This example uses `public/icon-192.png`.

:::: preview Images

<script setup>
import { VPImage } from 'vitepress/theme-without-fonts'
</script>

<VPImage image="/icon-192.png" alt="rat.md" width="64" height="64" />

::::

## Icons <DocRef href="https://vitepress.dev/reference/default-theme-config#sociallinks" label="VitePress custom icons" />

Give `VPIcon` a trusted SVG string in an `icon` object. Here the label carries the meaning, so the decorative globe is hidden from screen readers.

:::: preview Icons

<script setup>
import { VPIcon } from 'vitepress/theme-without-fonts'

const icon = {
    svg: '<svg viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" aria-hidden="true"><g fill="none"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3q-8 9 0 18M12 3q8 9 0 18"/></g></svg>',
}
</script>

<div class="flex items-center gap-2"><VPIcon :icon="icon" /> Project websites</div>

::::

## Social links <DocRef href="https://vitepress.dev/reference/default-theme-config#sociallinks" label="VitePress social links" /> <DocRef href="/fur/button-group" label="Fur ButtonGroup" />

Use `VPSocialLinks` for a row of icon links. Give each destination a distinct `ariaLabel`. Set `me` to false for links to other organisations.

:::: preview Social links

<script setup>
import { VPSocialLinks } from 'vitepress/theme-without-fonts'

const icon = {
    svg: '<svg viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" aria-hidden="true"><g fill="none"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3q-8 9 0 18M12 3q8 9 0 18"/></g></svg>',
}
const links = [
    { icon, link: 'https://rat.md/', ariaLabel: 'rat.md' },
    { icon, link: 'https://pytes.net/', ariaLabel: 'pytesNET' },
]
</script>

<VPSocialLinks :links="links" :me="false" />

::::

## ClientOnly <DocRef href="https://vitepress.dev/reference/runtime-api#clientonly-component" label="VitePress ClientOnly" />

Wrap browser-dependent content in `ClientOnly` to render it after the page loads in the browser. The static HTML omits the wrapped content.

:::: preview ClientOnly

<ClientOnly><small>Rendered on the client after hydration.</small></ClientOnly>

::::

## Containers <DocRef href="https://vitepress.dev/guide/markdown#custom-containers" label="VitePress custom containers" /> <DocRef href="/fur/alert" label="Fur Alert" />

Wrap a paragraph in a container to give it a status and a default heading. Add a title after the container name to replace that heading.

:::: preview Containers

::: info
The preview uses the same content in light and dark mode.
:::

::: note
The navigation stays available on the team page.
:::

::: tip
Use the arrow keys to switch between code tabs.
:::

::: important
Copying requires clipboard access.
:::

::: warning
An unpublished version may change before release.
:::

::: caution
Review the selected project before applying changes.
:::

::: danger
Deleting a version removes its published pages.
:::

::::

## Details <DocRef href="https://vitepress.dev/guide/markdown#custom-title" label="VitePress container titles" /> <DocRef href="/fur/accordion" label="Fur Accordion" />

Use a details container for an optional explanation. The text after `details` becomes the clickable summary.

:::: preview Details

::: details Which controls work with a keyboard?
Use Tab to focus a summary. Press Enter or Space to open or close it.
:::

::::

## GitHub alerts <DocRef href="https://vitepress.dev/guide/markdown#github-flavored-alerts" label="VitePress GitHub-flavored alerts" /> <DocRef href="/fur/alert" label="Fur Alert" />

Start a blockquote with a status marker to share the same Markdown between GitHub and VitePress.

:::: preview GitHub alerts

> [!NOTE]
> A note adds context.

> [!TIP]
> A tip suggests a shortcut.

> [!IMPORTANT]
> Important information affects the result.

> [!WARNING]
> A warning describes a risk.

> [!CAUTION]
> A caution highlights a potential loss.

::::

## Code changes <DocRef href="https://vitepress.dev/guide/markdown#colored-diffs-in-code-blocks" label="VitePress coloured diffs" /> <DocRef href="https://vitepress.dev/guide/markdown#line-highlighting-in-code-blocks" label="Line highlighting" /> <DocRef href="/fur/source" label="Fur Source" />

Mark removed and added lines with diff comments. Highlight the statement that uses the new value.

:::: preview Code changes

```ts
const version = '0.1.2' // [!code --]
const version = '0.2.0' // [!code ++]
console.log(version) // [!code highlight]
```

::::

## Code focus <DocRef href="https://vitepress.dev/guide/markdown#focus-in-code-blocks" label="VitePress code focus" /> <DocRef href="/fur/source" label="Fur Source" />

Draw attention to one line while keeping the surrounding code available. Hover over the snippet to read the other lines.

:::: preview Code focus

```ts
const path = '/projects'
const result = await fetch(path) // [!code focus]
const projects = await result.json()
```

::::

## Errors and warnings <DocRef href="https://vitepress.dev/guide/markdown#errors-and-warnings-in-code-blocks" label="VitePress errors and warnings" /> <DocRef href="/fur/source" label="Fur Source" />

Use warning and error markers to point out potential mistakes in a code sample. The example is displayed without running it.

:::: preview Errors and warnings

```ts
const preview = true // [!code warning]
throw new Error('Missing version') // [!code error]
```

::::

## Sponsors <DocRef href="/home" label="Homepage sponsor example" /> <DocRef href="/fur/site-footer" label="Fur SiteFooter" />

Use `VPSponsors` to display a group of linked logos. Supply a name, image and destination for each organisation. The names provide the alternative text. These sample entries demonstrate the layout.

:::: preview Sponsors

<script setup>
import { withBase } from 'vitepress'
import { VPSponsors } from 'vitepress/theme-without-fonts'

const sponsors = [
    { name: 'rat.md', img: withBase('/rat.svg'), url: 'https://rat.md/' },
    { name: 'pytesNET', img: withBase('/pytesnet.svg'), url: 'https://pytes.net/' },
]
</script>

<VPSponsors tier="Regular grid" :data="sponsors" />

::::

## Sidebar sponsors <DocRef href="https://vitepress.dev/guide/extending-default-theme#layout-slots" label="VitePress layout slots" />

Use `VPDocAsideSponsors` for a narrow column. It accepts the same data as the full grid. This example limits the available width to simulate a documentation aside.

:::: preview Sidebar sponsors

<script setup>
import { withBase } from 'vitepress'
import { VPDocAsideSponsors } from 'vitepress/theme-without-fonts'

const sponsors = [
    { name: 'rat.md', img: withBase('/rat.svg'), url: 'https://rat.md/' },
    { name: 'pytesNET', img: withBase('/pytesnet.svg'), url: 'https://pytes.net/' },
]
</script>

<div style="max-width: 240px">
    <VPDocAsideSponsors tier="Sidebar grid" size="small" :data="sponsors" />
</div>

::::

## Table of contents <DocRef href="https://vitepress.dev/guide/markdown#table-of-contents" label="VitePress table of contents" />

Insert `[[toc]]` on its own line to generate links from the headings on the current page.

:::: preview Table of contents

[[toc]]

::::
