<template>
    <ButtonGroup
        v-if="links?.length"
        role="navigation"
        label="Social links"
        class="rat-social-list flex-nowrap gap-[var(--social-gap,6px)]">
        <Button
            v-for="link in links"
            :key="link.href"
            v-bind="
                socialButton({
                    ...link,
                    icon: link.icon ? icons[link.icon] : undefined,
                    image: link.image ? withBase(link.image) : undefined,
                })
            "
            class="rat-social [&_.glyph_svg]:size-[21px]"
            variant="ghost"
            size="sm"
            icon-only />
    </ButtonGroup>
</template>

<script lang="ts">
import type { DocsSocialLink } from '../config';

export type DocsSocialButtonsProps = { links?: DocsSocialLink[] };
</script>

<script lang="ts" setup>
import { Button, ButtonGroup, socialButton } from '@rat.md/fur';
import {
    IconBrandGithubFilled,
    IconBrandNpm,
    IconBrandStorybook,
    IconRss,
} from '@tabler/icons-vue';
import { withBase } from 'vitepress';

defineProps<DocsSocialButtonsProps>();

const icons = {
    npm: IconBrandNpm,
    github: IconBrandGithubFilled,
    rss: IconRss,
    storybook: IconBrandStorybook,
};
</script>
