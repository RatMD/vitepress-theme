---
pageHeader:
    eyebrow: Theme preview
    description: A working example of the layout, navigation and Markdown components.
---

# VitePress Theme

## Request endpoints

Use the method and path together to describe a request.

<RequestEndpoint method="GET" path="/projects/docs" />

<RequestEndpoint method="POST">/projects/{projectId}/versions</RequestEndpoint>

## Alerts

> [!IMPORTANT]
> Use sandbox credentials when testing the [request endpoints](#request-endpoints).

::: tip Versioned documentation
Use `~next` to preview changes before the next release.
:::

## Source code

```ts
const response = await fetch('/projects/docs');
const projects = await response.json();
```

<SiteButton href="https://docs.rat.md/" variant="primary">Browse the docs</SiteButton>
