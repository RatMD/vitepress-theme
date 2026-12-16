import { fileURLToPath } from 'node:url';
import metadata from '../../package.json' with { type: 'json' };
import { createRatConfig } from '../../theme/config.ts';

const config = createRatConfig({
    project: 'vitepress-theme',
    title: 'VitePress Theme',
    packageName: metadata.name,
    version: metadata.version,
    description: 'Shared documentation components for rat.md projects.',
    base: '/',
    sidebar: [{ text: 'Overview', link: '/' }],
    navigation: [{ id: 'guide', label: 'Guide', href: '/' }],
});

export default {
    ...config,
    vite: {
        ...config.vite,
        publicDir: fileURLToPath(new URL('../../public', import.meta.url)),
    },
};
