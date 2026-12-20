---
pageHeader:
    eyebrow: Help
    description: Try the controls with a keyboard or touch screen.
---

<script setup>
import { withBase } from 'vitepress'
import { Tooltip, Button } from '@rat.md/fur'
</script>

# Questions

## Keyboard controls

<Accordion title="How do I expand a section?" description="Keyboard and touch" name="keys">
Focus its title and press Enter or Space. On a touch screen, tap the title.
</Accordion>
<Accordion title="How do I switch tabs?" name="keys">
Focus the active tab and press the left or right arrow key.
</Accordion>

## Copying snippets

::: details What gets copied?
Only the selected snippet goes to the clipboard. Line numbers stay on the page.
:::

::: details What if clipboard access is blocked?
Select the code manually and use the copy command on your device.
:::

## Colour schemes

Use the colour switch in the header to change the page theme. Hover over the button or focus it to see the light tooltip.

<div class="bg-rat-ink p-8">
    <Tooltip light text="Return to the code examples"><Button :href="withBase('/code')">View examples</Button></Tooltip>
</div>
