<template>
    <div class="rat-home">
        <Section variant="ink" class="intro">
            <div class="hero">
                <div class="pitch">
                    <Eyebrow>UPDATE YOUR VITEPRESS DOCS</Eyebrow>
                    <h1>
                        Write your
                        <span>docs.</span>
                        <br />
                        Present it the
                        <em>RAT way.</em>
                    </h1>
                    <p class="lead">
                        The @rat.md/vitepress-theme is based on @rat.md/fur and especially designed
                        for our own projects and documentations.
                    </p>
                    <div class="actions">
                        <Button :href="withBase('/fur/')" :icon-left="IconComponents">
                            Explore Components
                        </Button>
                        <Button
                            :href="withBase('/vitepress/installation')"
                            variant="outline"
                            :icon-left="IconBrandVite">
                            Set up VitePress
                        </Button>
                    </div>
                    <a class="storybook" href="https://fur.rat.md/">
                        <IconBrandStorybook :size="21" color="#ff4785" aria-hidden="true" />
                        Visit our Storybook
                        <IconArrowUpRight :size="16" aria-hidden="true" />
                    </a>
                    <p class="footnote">
                        Written in TypeScript. Zero dependencies. Free/To/Use - MIT.
                    </p>
                </div>
                <StackArt class="art" />
            </div>
        </Section>

        <Section edge-top class="resources" aria-label="Documentation and examples">
            <div class="paths">
                <Card v-for="item in paths" :key="item.title" :colour="item.colour" shadow="hover">
                    <CardIcon>
                        <component :is="item.icon" :size="31" :stroke-width="1.6" />
                    </CardIcon>
                    <CardHeader>
                        <Eyebrow :mark="false">{{ item.label }}</Eyebrow>
                        <CardTitle as="h2">{{ item.title }}</CardTitle>
                        <CardDescription>{{ item.description }}</CardDescription>
                    </CardHeader>
                    <CardFooter>
                        <Button
                            :href="withBase(item.href)"
                            :colour="item.colour"
                            soft
                            size="sm"
                            :icon-right="IconArrowRight">
                            {{ item.action }}
                        </Button>
                    </CardFooter>
                </Card>
            </div>

            <div class="install">
                <div>
                    <Eyebrow>Quick start</Eyebrow>
                    <h2>Pick your package.</h2>
                    <p>
                        Want to look like a rat, too? Install @rat.md/fur. Writing docs anyway? Use
                        @rat.md/vitepress-theme.
                    </p>
                </div>
                <div class="commands">
                    <div v-for="item in packages" :key="item.name">
                        <TextLink :href="withBase(item.href)">{{ item.name }}</TextLink>
                        <SourceCommand
                            :source="item.command"
                            :label="item.name + ' install command'" />
                    </div>
                </div>
            </div>
        </Section>
    </div>
</template>

<script lang="ts" setup>
import {
    Button,
    Card,
    CardDescription,
    CardFooter,
    CardHeader,
    CardIcon,
    CardTitle,
    Eyebrow,
    Section,
    SourceCommand,
    TextLink,
} from '@rat.md/fur';
import {
    IconArrowRight,
    IconArrowUpRight,
    IconBook2,
    IconBrandStorybook,
    IconBrandVite,
    IconComponents,
    IconSettings,
} from '@tabler/icons-vue';
import { withBase } from 'vitepress';
import { components } from '../catalog';
import StackArt from './StackArt.vue';

const paths = [
    {
        icon: IconComponents,
        colour: '#16977e',
        label: 'Vue3',
        title: 'Fur components',
        description:
            components.length +
            ' component guides with live demos, Vue source and API tables. Try form controls, tabs and code previews.',
        href: '/fur/',
        action: 'Browse components',
    },
    {
        icon: IconSettings,
        colour: '#9464d2',
        label: 'VitePress',
        title: 'Theme configuration',
        description:
            'Set up the header, organise the sidebar and customise page titles, project links and the footer.',
        href: '/vitepress/configuration',
        action: 'Configure the theme',
    },
    {
        icon: IconBook2,
        colour: '#3987cb',
        label: 'Markdown',
        title: 'Markdown examples',
        description:
            'Compare alerts, badges and interactive code groups. See how each one looks in light and dark mode.',
        href: '/components',
        action: 'View examples',
    },
];
const packages = [
    {
        name: '@rat.md/fur',
        command: 'npm install @rat.md/fur @tabler/icons-vue',
        href: '/guide/fur',
    },
    {
        name: '@rat.md/vitepress-theme',
        command: 'npm install -D @rat.md/vitepress-theme',
        href: '/vitepress/installation',
    },
];
</script>

<style scoped>
.intro {
    --eyebrow-accent: var(--rat-teal);
}
.hero {
    display: grid;
    grid-template-columns: minmax(0, 1.08fr) minmax(0, 1fr);
    align-items: center;
    gap: clamp(34px, 5vw, 74px);
    padding: clamp(54px, 5vw, 94px) 0 140px;
}
.pitch .eyebrow {
    color: #ced6d5;
}
h1 {
    margin: 24px 0;
    font-size: clamp(36px, 3.85vw, 54px);
    font-weight: 850;
    line-height: 1.09;
    letter-spacing: -0.06em;
}
h1 span {
    color: var(--rat-teal);
}
h1 em {
    display: inline-block;
    transform: rotate(4deg);
    color: var(--rat-yellow);
    font-style: normal;
}
.lead {
    max-width: 510px;
    font-size: clamp(16px, 1.3vw, 18px);
    line-height: 1.8;
    color: #bac6c0;
}
.actions,
.storybook {
    display: flex;
    align-items: center;
    gap: 12px;
}
.actions {
    flex-wrap: wrap;
    margin-top: 30px;
}
.storybook {
    width: fit-content;
    margin-top: 24px;
    gap: 8px;
    color: #f2f5f2;
    font-size: 14px;
    font-weight: 650;
    transition: color 200ms;
}
.storybook:is(:hover, :focus-visible) {
    color: #ff95b9;
}
.footnote {
    margin-top: 18px;
    color: #aab8b4;
    font-size: 12px;
    line-height: 1.6;
}
.paths {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 20px;
    padding: 64px 0 72px;
}
.paths .eyebrow {
    color: var(--card-muted);
}
.install {
    border-top: 1px solid var(--border);
    padding: 68px 0 80px;
    display: grid;
    grid-template-columns: 1fr 1.15fr;
    align-items: center;
    gap: 6vw;
}
.install h2 {
    font-size: clamp(34px, 3vw, 46px);
    font-weight: 850;
    letter-spacing: -0.045em;
    line-height: 1.12;
    margin: 0 0 16px;
}
.install p {
    color: var(--foreground-muted);
    line-height: 1.8;
    max-width: 460px;
}
.commands {
    display: grid;
    gap: 22px;
    min-width: 0;
}
.commands > div {
    min-width: 0;
    font-weight: 650;
}
.commands .command {
    margin-top: 8px;
    padding: 8px 10px 8px 16px;
    background: var(--surface-muted);
    font-size: 13px;
}
@media (max-width: 950px) {
    .hero,
    .paths,
    .install {
        grid-template-columns: minmax(0, 1fr);
    }
    .hero {
        gap: 46px;
        padding: 48px 0 112px;
    }
    .art {
        width: min(100%, 600px);
        margin-inline: auto;
    }
    h1 {
        font-size: clamp(36px, 8vw, 58px);
    }
    .paths {
        padding: 34px 0 46px;
    }
    .install {
        padding: 45px 0 64px;
    }
}
@media (max-width: 480px) {
    .actions {
        display: grid;
    }
}
</style>
