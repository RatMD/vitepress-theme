import type { Theme } from 'vitepress';
import {
    Accordion,
    AccordionRoot,
    AccordionItem,
    AccordionHeader,
    AccordionTrigger,
    AccordionContent,
    Button as SiteButton,
    createFur,
    Eyebrow as EyebrowText,
    Floating,
    FloatingArrow,
    FloatingPortal,
    PageHeader,
    PageHeaderDescription,
    PageHeaderTitle,
    Popover,
    PopoverRoot,
    PopoverTrigger,
    PopoverPortal,
    PopoverContent,
    PopoverArrow,
    PopoverClose,
    Tooltip,
    TooltipProvider,
    TooltipRoot,
    TooltipTrigger,
    TooltipPortal,
    TooltipContent,
    TooltipArrow,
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
                /**
                 * Load the shared Fur highlighter on demand.
                 * @param source Raw snippet.
                 * @param language Syntax identifier.
                 * @returns The highlighted HTML.
                 */
                async sourceCode(source, language) {
                    const { highlightSource } = await import('@rat.md/fur/highlighter');
                    return highlightSource(source, language);
                },
            }),
        );
        provideExampleSettings(app);
        app.component('Accordion', Accordion);
        app.component('AccordionRoot', AccordionRoot);
        app.component('AccordionItem', AccordionItem);
        app.component('AccordionHeader', AccordionHeader);
        app.component('AccordionTrigger', AccordionTrigger);
        app.component('AccordionContent', AccordionContent);
        app.component('Floating', Floating);
        app.component('FloatingArrow', FloatingArrow);
        app.component('FloatingPortal', FloatingPortal);
        app.component('Popover', Popover);
        app.component('PopoverRoot', PopoverRoot);
        app.component('PopoverTrigger', PopoverTrigger);
        app.component('PopoverPortal', PopoverPortal);
        app.component('PopoverContent', PopoverContent);
        app.component('PopoverArrow', PopoverArrow);
        app.component('PopoverClose', PopoverClose);
        app.component('Tooltip', Tooltip);
        app.component('TooltipProvider', TooltipProvider);
        app.component('TooltipRoot', TooltipRoot);
        app.component('TooltipTrigger', TooltipTrigger);
        app.component('TooltipPortal', TooltipPortal);
        app.component('TooltipContent', TooltipContent);
        app.component('TooltipArrow', TooltipArrow);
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
