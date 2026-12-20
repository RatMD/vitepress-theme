import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import * as fur from '@rat.md/fur';
import ts from 'typescript';
import { components } from '../.vitepress/catalog.ts';

const root = dirname(fileURLToPath(import.meta.resolve('@rat.md/fur')));

/**
 * Read public declarations once when generating the component reference.
 * @returns A function that renders the API for one component.
 */
function createReference() {
    const entry = join(root, 'types/index.d.ts');
    const program = ts.createProgram([entry], {
        moduleResolution: ts.ModuleResolutionKind.Bundler,
        module: ts.ModuleKind.ESNext,
        skipLibCheck: true,
    });
    const checker = program.getTypeChecker();
    const module = checker.getSymbolAtLocation(program.getSourceFile(entry)!)!;
    const exports = new Map(
        checker.getExportsOfModule(module).map((symbol) => [symbol.name, symbol]),
    );

    /**
     * Look up the properties of an exported type.
     * @param name Exported type name.
     * @returns Its properties or an empty list if no type is exported.
     */
    function members(name: string) {
        const symbol = exports.get(name);
        return symbol ? checker.getDeclaredTypeOfSymbol(symbol).getProperties() : [];
    }

    return (name: string) => {
        const component = fur[name as keyof typeof fur] as {
            props?: Record<string, { default?: unknown }>;
        };
        if (!component) {
            throw new Error('Unknown Fur component ' + name);
        }
        const props = members(name + 'Props');
        const lines = ['### ' + name, ''];
        let palette = false;
        if (props.length) {
            lines.push('| Prop | Type | Default |', '| --- | --- | --- |');
            for (const prop of props) {
                const node = prop.valueDeclaration;
                if (!node || !ts.isPropertySignature(node) || !node.type) {
                    continue;
                }
                let type = node.type.getText().replace(/\s+/g, ' ');
                palette ||= /Variant/.test(type);
                const declared = checker.getTypeFromTypeNode(node.type);
                if (
                    declared.isTypeParameter() ||
                    type.endsWith('Model') ||
                    ['CardShadow', 'FeatureLayout', 'MenuLayout', 'HttpMethod'].includes(type)
                ) {
                    type = checker.typeToString(
                        declared.getConstraint() ?? declared,
                        node,
                        ts.TypeFormatFlags.InTypeAlias | ts.TypeFormatFlags.NoTruncation,
                    );
                }
                const value = component.props?.[prop.name]?.default;
                /**
                 * Escape a value for a Markdown table cell.
                 * @param text Cell content.
                 * @returns Formatted inline code.
                 */
                const cell = (text: string) => '`' + text.replaceAll('|', '\\|') + '`';
                const fallback = !node.questionToken
                    ? '**Required**'
                    : value === undefined
                      ? '—'
                      : cell(String(value));
                lines.push(['', cell(prop.name), cell(type), fallback, ''].join(' | ').trim());
            }
            lines.push('');
        }
        for (const key of ['Slots', 'Emits']) {
            const names = members(name + key).map((item) => '`' + item.name + '`');
            if (names.length) {
                lines.push('**' + key + '** ' + names.join(', '), '');
            }
        }
        if (palette) {
            lines.push(
                'Built-in colours include ' +
                    fur.variants.map((item) => '`' + item + '`').join(', ') +
                    '.',
                '',
            );
        }
        return lines.join('\n');
    };
}

export default {
    watch: ['../.vitepress/demos/*.vue'],
    /**
     * Build the reference pages and check that all public components are documented.
     * @returns Page parameters and Markdown content for each demo.
     */
    paths() {
        const reference = createReference();
        const documented = new Set(components.flatMap(({ name, parts }) => [name, ...parts]));
        const missing = Object.keys(fur).filter(
            (name) => /^[A-Z]/.test(name) && !documented.has(name),
        );
        if (missing.length) {
            throw new Error('Missing Fur documentation for ' + missing.join(', '));
        }

        return components.map(({ name, slug, description, parts }) => {
            const demo = '../.vitepress/demos/' + name + '.vue';
            const content = [
                '---',
                'title: ' + name,
                'pageHeader:',
                '    eyebrow: "@rat.md/fur"',
                '    description: ' + JSON.stringify(description),
                '---',
                '',
                '<script setup>',
                "import Demo from '" + demo + "'",
                "import source from '" + demo + "?raw'",
                ...(name === 'Preview'
                    ? []
                    : ["import ExamplePreview from '../.vitepress/ExamplePreview.vue'"]),
                '</script>',
                '',
                '# ' + name,
                '',
                ...(name === 'Accordion'
                    ? [
                          'Use `AccordionRoot` to group items. Each `AccordionItem` needs a unique value. Wrap its trigger in `AccordionHeader` and put the expandable body in `AccordionContent`.',
                          '',
                          'Fur defaults to `plain`. The VitePress theme uses `panel` for accordions and Markdown details. Set `variant` explicitly to override the default. Both styles separate adjacent items with a single line.',
                          '',
                          'Bind `v-model` to a string for single selection or an array of strings for multiple selection. Set `:collapsible="false"` to keep the selected item open in single mode. Use the arrow keys, Home and End to move between triggers.',
                          '',
                          'For one native disclosure, use `<Accordion title="More">Content</Accordion>`.',
                          '',
                      ]
                    : []),
                ...(name === 'Floating'
                    ? [
                          'Pass a DOM element as `anchor` and set `open` to control visibility. The panel follows the anchor during scrolling and resizing. The slot exposes the actual `side` if the panel flips to fit the viewport.',
                          '',
                          'Use `FloatingPortal` to avoid clipping and `FloatingArrow` to point at the anchor. For built-in interaction and focus handling, use [Popover](/fur/popover) or [Tooltip](/fur/tooltip).',
                          '',
                      ]
                    : []),
                ...(name === 'Popover'
                    ? [
                          'Use a popover when the panel contains controls. Give PopoverContent a label and pass `as-child` to use an existing button as the trigger or close control. The portal places the panel outside clipping containers.',
                          '',
                          'Use `v-model:open` for controlled visibility or `default-open` for the initial state. The panel moves focus inside when opened. Escape and PopoverClose return focus to the trigger. An outside click keeps focus on its target.',
                          '',
                          'For simple panels, use the Popover wrapper with a default trigger slot and a `#content` slot. For a short hint, use [Tooltip](/fur/tooltip).',
                          '',
                      ]
                    : []),
                ...(name === 'Tooltip'
                    ? [
                          'Use TooltipProvider to share a hover delay in milliseconds. TooltipRoot can override it with `delay-duration`. Keyboard focus shows the hint immediately. Escape dismisses it.',
                          '',
                          'Set `light` on TooltipContent for dark surfaces. Use `side` and `side-offset` to adjust the preferred position. For a hint with no custom markup, wrap a button in `<Tooltip text="Helpful hint">…</Tooltip>`. Use [Popover](/fur/popover) for interactive content.',
                          '',
                      ]
                    : []),
                '## Example',
                '',
                // The Preview demo already supplies the toolbar and its own settings panel.
                name === 'Preview'
                    ? '<div class="fur-demo"><Demo :source="source.trim()" /></div>'
                    : '<ExamplePreview label="' +
                      name +
                      ' example" language="vue" :source="source.trim()"><div class="fur-demo"><Demo /></div></ExamplePreview>',
                '',
                '## API',
                '',
                ...[name, ...parts].map(reference),
            ].join('\n');
            return { params: { component: slug }, content };
        });
    },
};
