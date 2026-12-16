import type { Theme } from 'vitepress';
import {
    Button as SiteButton,
    createFur,
    Eyebrow as EyebrowText,
    PageHeader,
    PageHeaderDescription,
    PageHeaderTitle,
    RequestEndpoint,
    ScrollArea,
    Section,
} from '@rat.md/fur';
import DefaultTheme from 'vitepress/theme-without-fonts';
import Layout from './Layout.vue';
import { provideExampleSettings } from './useExampleSettings';

// Apply the adapter styles after VitePress defaults in development and production.
import '@rat.md/fur/styles.css';
import '../styles/tailwind.css';
import './styles.css';

export default {
    extends: DefaultTheme,
    Layout,
    /**
     * Register shared UI.
     * @param context
     */
    enhanceApp({ app }) {
        app.use(
            createFur({
                async sourceCode(source, language) {
                    const { highlightSource } = await import('./highlighter');
                    return highlightSource(source, language);
                },
            }),
        );
        provideExampleSettings(app);
        app.component('RequestEndpoint', RequestEndpoint);
        app.component('ResourcePath', RequestEndpoint);
        app.component('SiteButton', SiteButton);
        app.component('EyebrowText', EyebrowText);
        app.component('PageHeader', PageHeader);
        app.component('PageHeaderTitle', PageHeaderTitle);
        app.component('PageHeaderDescription', PageHeaderDescription);
        app.component('ScrollArea', ScrollArea);
        app.component('Section', Section);
    },
} satisfies Theme;
