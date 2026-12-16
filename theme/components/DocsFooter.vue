<template>
    <SiteFooter class="VPFooter">
        <SiteFooterMain :layout="full ? 'grid' : 'row'">
            <SiteFooterBrand>
                <LogoLink
                    class="text-white"
                    :href="settings.brand.href"
                    :label="settings.brand.label"
                    :src="settings.brand.logo"
                    :colour="settings.brand.logoColour"
                    :logo-hover-colour="settings.brand.logoHoverColour"
                    :hover-colour="settings.brand.textHoverColour"
                    :parts="settings.brand.labelParts" />
                <p v-if="settings.brand.description">{{ settings.brand.description }}</p>
                <DocsSocialButtons v-if="full" :links="theme.rat.footer.socials" />
            </SiteFooterBrand>
            <SiteFooterNavigation
                v-if="full"
                aria-label="Footer"
                :columns="settings.navigation.length">
                <SiteFooterGroup v-for="group in settings.navigation" :key="group.title">
                    <SiteFooterTitle>{{ group.title }}</SiteFooterTitle>
                    <SiteFooterLink v-for="item in group.items" :key="item.href" :href="item.href">
                        {{ item.label }}
                    </SiteFooterLink>
                </SiteFooterGroup>
            </SiteFooterNavigation>
            <DocsSocialButtons v-if="!full" :links="theme.rat.footer.socials" />
        </SiteFooterMain>
        <SiteFooterRow v-if="settings.originText || settings.sponsor" bordered>
            <p v-if="settings.originText">{{ settings.originText }}</p>
            <LogoLink
                v-if="settings.sponsor"
                class="text-white"
                :variant="settings.sponsor.eyebrow ? 'pytes-initiative' : 'pytes'"
                :href="settings.sponsor.href"
                :src="settings.sponsor.logo"
                :label="settings.sponsor.label"
                :parts="settings.sponsor.labelParts"
                :eyebrow="settings.sponsor.eyebrow"
                :hover-colour="settings.sponsor.hoverColour" />
        </SiteFooterRow>
        <SiteFooterBottom v-if="settings.copyright || settings.note">
            <span v-if="settings.copyright">{{ settings.copyright }}</span>
            <span class="rat-footer-note" v-if="settings.note">
                <IconCode :size="16" aria-hidden="true" />
                {{ settings.note }}
            </span>
        </SiteFooterBottom>
    </SiteFooter>
</template>

<script lang="ts" setup>
import type { RatThemeConfig } from '../config';
import {
    SiteFooter,
    SiteFooterMain,
    SiteFooterRow,
    SiteFooterBottom,
    LogoLink,
    SiteFooterBrand,
    SiteFooterNavigation,
    SiteFooterGroup,
    SiteFooterTitle,
    SiteFooterLink,
} from '@rat.md/fur';
import { IconCode } from '@tabler/icons-vue';
import { useData, withBase } from 'vitepress';
import { computed } from 'vue';
import DocsSocialButtons from './DocsSocialButtons.vue';

const { theme } = useData<RatThemeConfig>();
const settings = computed(() => {
    const footer = theme.value.rat.footer;
    return {
        ...footer,

        brand: {
            ...footer.brand,
            logo: withBase(footer.brand.logo),
            href: withBase(footer.brand.href),
        },
        ...(footer.sponsor
            ? { sponsor: { ...footer.sponsor, logo: withBase(footer.sponsor.logo) } }
            : {}),
        navigation:
            footer.navigation?.map((group) => ({
                ...group,
                items: group.items.map((item) => ({ ...item, href: withBase(item.href) })),
            })) ?? [],
    };
});
const full = computed(
    () => settings.value.variant === 'full' && settings.value.navigation.length > 0,
);
</script>
