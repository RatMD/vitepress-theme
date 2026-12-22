@rat.md/vitepress-theme / Changelog
===================================

## Version 0.2.1 (Beta)
- Add: Configure the version picker with manual links or a synchronous or asynchronous loader.
- Add: Load published rat.md releases in the example site and link GitHub Pages to docs.rat.md.
- Add: Show a static version badge when no release links are available.
- Update: Style the version picker with a filled caret, a persistent tag to the left and more space above the dropdown.
- Fix: Keep the project name above the open menu.

## Version 0.2.0 (Beta)
- Add: Configure project icons by ID and page header labels by source path.
- Add: Support optional page headers on the page layout.
- Add: Register Fur accordion, floating, popover and tooltip components and their primitives.
- Add: Animate the arrows on previous and next links.
- Add: Show Fur scroll shadows when more sidebar links are available above or below.
- Add: Support a Storybook icon in social links.
- Add: Introduce both packages on a shared landing page with an animated illustration, installation links and licence details.
- Add: Document Fur installation and all createFur options, including hex colours, CSS variables and syntax highlighting.
- Add: Explain theme installation, VitePress configuration and shared example settings.
- Add: Document custom home, native home and team layouts with working examples.
- Add: Organise Fur component guides by Storybook category and order, with live examples and API tables.
- Add: Demonstrate Fur colours, SectionEdge, accordion variants, floating placements and popover controls.
- Add: Show VitePress and Fur reference badges beside headings on the Native Components page.
- Add: Combine live Fur and native examples with source, copy, theme and colour controls in the Fur preview toolbar.
- Add: Demonstrate Markdown styles, code tabs, copying, accordions, tooltips and an interactive API preview in the Examples guide.
- Add: Deploy the documentation to GitHub Pages and docs.rat.md with Pytes Analytics on both hosts.
- Update: Use @rat.md/fur 0.2.0 and match its Vue and function documentation style.
- Update: Build the documentation from the repository root and keep theme packaging separate.
- Update: Introduce both packages, Fur’s MIT licence and rat.md branding in Getting Started.
- Update: Separate setup guides from Components and link Storybook after GitHub in the header and footer.
- Update: Give the home layout a dark hero, Fur feature cards and an angled divider above sponsors.
- Update: Show the team title and introduction in the shared page header.
- Update: Match the mobile navigation height to the Fur header.
- Update: Match native badges, buttons and animated text links to Fur.
- Update: Use grey for Markdown note containers and GitHub note alerts.
- Update: Use grey panels and +/− icons for accordions and Markdown details. Animate details where supported.
- Update: Match Markdown code fonts, spacing, line numbers and active tabs to Fur.
- Update: Use Fur clipboard icons and show “Code copied” above each copy button.
- Fix: Keep code copy buttons visible on touch screens.
- Fix: Highlight Markdown in the source view of native previews.
- Fix: Resolve examples, images and active navigation under versioned documentation paths.
- Fix: Keep LogoLink text free of Markdown link colours and underlines.
- Fix: Count component guides without counting their individual parts.
- Fix: Render outlined example icons without a solid fill.
- Fix: Load matching Fur components and styles when running the example beside a local Fur checkout.
- Fix: Give keyboard focus a visible outline in Markdown code groups.
- Remove: Drop redundant code block styles, duplicate link animations, obsolete selectors and the old colour toggle workaround.
- Remove: Drop Examples and Storybook from the Guide dropdown. Keep Examples in the sidebar.
- Remove: Drop rounded corners from features, team cards, page navigation and code blocks.
- Remove: Drop rounded corners from sponsor grids while retaining native panels and hover effects.
- Remove: Trim excess space above and below sidebar links.

## Version 0.1.2 (Alpha)
- Update: @rat.md/fur dependency.
- Fix: VitePress alert design.

## Version 0.1.1 (Alpha)
- Info: Test-Release

## Version 0.1.0 (Alpha)
- Initial Release
