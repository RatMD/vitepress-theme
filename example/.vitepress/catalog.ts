export const groups = [
    {
        text: 'Branding',
        items: [
            { ...entry('Colors', 'Compare the interface and brand palettes.'), staticPage: true },
            entry('Logo', 'Render the rat.md or pytesNET mark at a chosen size and colour.'),
            entry(
                'LogoLink BrandName',
                'Link a logo and its name to a project. Use BrandName alone when space is limited.',
            ),
        ],
    },
    {
        text: 'Components',
        items: [
            entry(
                'Accordion AccordionRoot AccordionItem AccordionHeader AccordionTrigger AccordionContent',
                'Compose an accordion from items, triggers and content, or use Accordion for a single disclosure.',
            ),
            entry('Alert', 'Give a message a title and a colour that reflects its severity.'),
            entry(
                'Badge',
                'Mark a status or display a count. Compare solid badges with softer backgrounds.',
            ),
            entry(
                'Button',
                'Trigger an action or follow a link. Try the counter and compare the loading and disabled states.',
            ),
            entry(
                'ButtonGroup',
                'Group related actions under one accessible label. Choose a view to change the selected button.',
            ),
            entry(
                'Card CardHeader CardIcon CardTitle CardDescription CardContent CardAction CardFooter',
                'Combine a title, description and actions in a panel. Hover over the card to reveal its shadow.',
            ),
            entry(
                'ColorToggle',
                'Switch between light and dark states. This control is independent of the site theme.',
            ),
            entry(
                'CopyButton',
                'Copy a string without adding a code block. The label identifies the content for screen readers.',
            ),
            entry(
                'Divider',
                'Separate blocks vertically or place a divider between adjacent controls.',
            ),
            entry(
                'Eyebrow',
                'Introduce a section with a short label. Replace the default mark or hide it.',
            ),
            entry(
                'Features Feature FeatureIcon FeatureContent FeatureTitle FeatureDescription',
                'Arrange related features in a responsive grid. Each item combines an icon, a title and a description.',
            ),
            entry(
                'Floating FloatingArrow FloatingPortal',
                'Position a panel beside an element. Choose a preferred side and toggle the panel to see where it fits.',
            ),
            entry(
                'NavigationMenu NavigationMenuItem NavigationMenuTrigger NavigationMenuContent NavigationMenuGroup NavigationMenuTitle NavigationMenuLink NavigationMenuFooter',
                'Open the menu to browse grouped links. Use the down arrow to focus the first link and Escape to close.',
            ),
            entry(
                'Popover PopoverRoot PopoverTrigger PopoverPortal PopoverContent PopoverArrow PopoverClose',
                'Open an interactive panel beside a button. Change the release channel, then close with Done, Escape or an outside click.',
            ),
            entry(
                'Preview PreviewHeader PreviewTitle PreviewActions PreviewTabs PreviewContent PreviewSource PreviewSettings',
                'Switch between the live example and its Vue source. Use the settings panel to change the badge colour.',
            ),
            entry(
                'RequestEndpoint',
                'Pair an HTTP method with a path. Pass the path as a prop or use the default slot.',
            ),
            entry(
                'ScrollArea',
                'Keep long content inside a fixed area. Scroll the list with a pointer or focus it and use the arrow keys.',
            ),
            entry(
                'Source',
                'Display a highlighted snippet with optional line numbers. The container variant includes a copy button.',
            ),
            entry(
                'SourceCard SourceCardHeader SourceCardTitle SourceCardActions SourceCardFooter SourceCommand',
                'Frame a snippet with a filename and a separate installation command. Each copy button targets its own text.',
            ),
            entry(
                'SourceTabs SourceTabsActions',
                'Offer the same command for several package managers. The copy button follows the active tab.',
            ),
            entry(
                'Tabs TabsList TabsTrigger TabsActions TabsContent',
                'Switch between panels with a click or the arrow keys. The action area stays visible beside the tabs.',
            ),
            entry(
                'TextLink',
                'Add a text link with an animated underline. Tab to it to see the focus state.',
            ),
            entry(
                'Tooltip TooltipProvider TooltipRoot TooltipTrigger TooltipPortal TooltipContent TooltipArrow',
                'Explain a control on hover or keyboard focus. Press Escape to dismiss the hint.',
            ),
        ],
    },
    {
        text: 'Form',
        items: [
            entry(
                'Checkbox',
                'Bind a single choice to a boolean. The label is part of the clickable area.',
            ),
            entry(
                'Input',
                'Bind a text field to a string. Edit the project name to update the preview.',
            ),
            entry(
                'RadioBox',
                'Give related choices the same name and model. Only the selected value is stored.',
            ),
            entry('Select', 'Choose one release channel from a list of native options.'),
            entry('Switch', 'Turn a setting on or off. The example changes only its local state.'),
            entry('Textarea', 'Collect a longer message and show a live character count.'),
        ],
    },
    {
        text: 'Partials',
        items: [
            entry(
                'CallToAction CallToActionContent CallToActionTitle CallToActionDescription',
                'Pair a short invitation with a single action. The content stacks on narrow screens.',
            ),
            entry(
                'PageHeader PageHeaderTitle PageHeaderDescription',
                'Introduce a page with a prominent title and a short summary.',
            ),
            entry(
                'Section',
                'Group content on a shared background. Use the edge props to connect adjacent sections.',
            ),
            entry(
                'SectionEdge',
                'Place an angled edge above or below a section. Toggle the outline to see its border.',
            ),
            entry(
                'SiteFooter SiteFooterMain SiteFooterBrand SiteFooterNavigation SiteFooterGroup SiteFooterTitle SiteFooterLink SiteFooterRow SiteFooterBottom',
                'Arrange brand information, grouped links and a closing row at the end of a page.',
            ),
            entry(
                'SiteHeader SiteHeaderBar SiteHeaderNavigation SiteHeaderActions SiteHeaderToggle SiteHeaderMobile SiteHeaderSelector',
                'Combine a project selector, navigation and actions. Open the selector or try the compact menu on a smaller screen.',
            ),
            entry(
                'SiteLogo',
                'Position the brand inside its triangular background. The parent provides the logo width and positioning context.',
            ),
        ],
    },
];

export const components = groups.flatMap((group) => group.items).filter((item) => !item.staticPage);

/**
 * Group related components on one reference page.
 * @param names Space-separated names, starting with the main component.
 * @param description Short introduction for the page.
 * @returns The reference entry and its route.
 */
function entry(names: string, description: string) {
    const [name, ...parts] = names.split(' ');
    const slug = name.replace(
        /[A-Z]/g,
        (letter, index) => (index ? '-' : '') + letter.toLowerCase(),
    );
    return { name, parts, description, slug, link: '/fur/' + slug, staticPage: false };
}
