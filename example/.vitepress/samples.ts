import { withBase } from 'vitepress';

export const sponsors = [
    { name: 'rat.md', img: withBase('/rat.svg'), url: 'https://rat.md/' },
    { name: 'pytesNET', img: withBase('/pytesnet.svg'), url: 'https://pytes.net/' },
];

export const icon = {
    svg: '<svg viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" aria-hidden="true"><g fill="none"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3q-8 9 0 18M12 3q8 9 0 18"/></g></svg>',
};
export const links = sponsors.map(({ name, url }) => ({ icon, link: url, ariaLabel: name }));
