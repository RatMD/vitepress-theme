---
pageHeader:
    description: Combine Markdown, Vue components and source code to document an API.
---

<script setup>
import { ref } from 'vue'
import ProjectPreview from './.vitepress/ProjectPreview.vue'
import { SourceTabs, SourceTabsActions, TabsList, TabsTrigger, TabsContent, Source, CopyButton } from '@rat.md/fur'
const commands = { npm: 'npm install @rat.md/fur', pnpm: 'pnpm add @rat.md/fur', yarn: 'yarn add @rat.md/fur' }
const active = ref('npm')
</script>

# Examples

Use Fur tabs when you need custom actions such as copying the selected command. Use a Markdown code group to show the same request in several languages. [Try the keyboard and clipboard controls](/questions).

## Package managers

Select a package manager, then copy its command.

<SourceTabs v-model="active" v-slot="{ visible }">
    <TabsList label="Package manager">
        <TabsTrigger v-for="(_, id) in commands" :key="id" :value="id">{{ id }}</TabsTrigger>
        <template #actions>
            <SourceTabsActions>sh <CopyButton :source="commands[active]" label="install command" /></SourceTabsActions>
        </template>
    </TabsList>
    <TabsContent v-for="(command, id) in commands" :key="id" :value="id">
        <Source :source="command" language="sh" :plain="!visible" flush />
    </TabsContent>
</SourceTabs>

## Fetch a project

::: code-group

```js [JavaScript]
const response = await fetch('/projects/docs')
const project = await response.json()
console.log(project.name)
```

```sh [Shell]
curl http://localhost:3000/projects/docs
```

:::

## Handle errors

Check the HTTP status before reading the response body.

```ts{2}
const response = await fetch('/projects/docs')
if (!response.ok) {
    throw new Error('Unable to load project documentation. Check your connection and try again.')
}
const project = await response.json()
```

## Interactive preview

Switch between the rendered component and its Vue source. Expand **Example response** to inspect the JSON, or copy the component with the clipboard button.

<ProjectPreview />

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

## Response format

| Field | Type | Example |
| --- | --- | --- |
| id | String | docs |
| name | String | Documentation |
| versions | Number | 3 |

::: details Which version does the endpoint return?
The endpoint returns the latest published version. [Compare client examples](#fetch-a-project) to see how to read the response.
:::
