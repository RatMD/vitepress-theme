<template>
    <svg
        viewBox="0 0 620 460"
        class="stack"
        role="img"
        aria-label="Fur and VitePress built with Vue3, Vite and TypeScript">
        <defs>
            <pattern id="stack-grid" width="72" height="38" patternUnits="userSpaceOnUse">
                <path
                    d="M0 19 36 0 72 19 36 38Z"
                    stroke="#88ebda"
                    stroke-opacity=".15"
                    fill="none" />
            </pattern>
            <radialGradient id="stack-glow">
                <stop stop-color="#55d6bf" stop-opacity=".2" />
                <stop offset="1" stop-color="#55d6bf" stop-opacity="0" />
            </radialGradient>
            <radialGradient id="stack-fade">
                <stop offset=".48" stop-color="white" />
                <stop offset="1" stop-color="white" stop-opacity="0" />
            </radialGradient>
            <mask id="stack-mask"><rect width="620" height="460" fill="url(#stack-fade)" /></mask>
            <linearGradient id="stack-top" x2="1" y2="1">
                <stop stop-color="#afffea" />
                <stop offset="1" stop-color="#34c6b0" />
            </linearGradient>
            <linearGradient id="stack-vite" x2=".8" y2="1">
                <stop stop-color="#4ddaff" />
                <stop offset="1" stop-color="#ad46ff" />
            </linearGradient>
            <g id="stack-base" stroke-linejoin="round">
                <path d="M-145 0 0 76 145 0v16L0 92l-145-76Z" fill="#152e2d" />
                <path d="M0 76 145 0v16L0 92Z" fill="#10201f" />
                <path d="M0-76 145 0 0 76-145 0Z" fill="#223635" />
            </g>
            <g id="stack-node">
                <path d="M-60 0 0 32 60 0v10L0 42l-60-32Z" fill="#122523" stroke="currentColor" />
                <path d="M-60 0 0-32 60 0 0 32Z" fill="#263537" stroke="currentColor" />
                <path d="M0 32v10" stroke="currentColor" />
            </g>
        </defs>
        <ellipse cx="310" cy="215" rx="300" ry="205" fill="url(#stack-glow)" />
        <rect width="620" height="460" fill="url(#stack-grid)" mask="url(#stack-mask)" />
        <g stroke="#79cabb" stroke-width="1.5" fill="none">
            <path v-for="line in paths" :key="line" :d="line" opacity=".38" />
            <path
                v-for="line in paths"
                :key="'pulse' + line"
                :d="line"
                class="pulse"
                stroke="#9cffe8"
                stroke-width="3" />
        </g>
        <g fill="none" stroke="#73bfb2">
            <path d="M187 58h12m-6-6v12M437 66h12m-6-6v12M65 298h12m-6-6v12M535 303h12m-6-6v12" />
            <path d="M172 144v120m276-120v120M310 23v86" stroke-dasharray="3 5" />
        </g>
        <path d="m310 193 145 76-145 76-145-76Z" fill="#081e1c" opacity=".5" />
        <use href="#stack-base" x="310" y="238" stroke="#4aa997" />
        <use href="#stack-base" x="310" y="197" stroke="#6de6d1" />
        <g class="float">
            <g transform="translate(310 148)" stroke-linejoin="round">
                <path d="M-145 0 0 76 145 0v17L0 93l-145-76Z" fill="#2c998c" stroke="#86fbe6" />
                <path d="M0 76 145 0v17L0 93Z" fill="#15796e" stroke="#86fbe6" />
                <path d="M0-76 145 0 0 76-145 0Z" fill="url(#stack-top)" stroke="#b6ffef" />
                <image
                    :href="withBase('/rat.svg')"
                    width="128"
                    height="104"
                    transform="matrix(1 .52 -1 .52 -12 -60)" />
            </g>
        </g>
        <g transform="translate(88 163)" color="#51d7a0">
            <use href="#stack-node" />
            <g class="float logo">
                <path fill="#42d392" d="M-33-52H33L0 5Z" />
                <path fill="#39516c" d="M-20-52H20L0-17Z" />
                <path fill="#213032" d="M-10-52H10L0-35Z" />
            </g>
            <text y="69">Vue3</text>
        </g>
        <g transform="translate(532 163)" color="#b293ff">
            <use href="#stack-node" />
            <g class="float logo">
                <path d="M-33-51 0-45 33-51 0 6Z" fill="url(#stack-vite)" />
                <path d="M-6-56 14-60 6-37 18-40-5-7 0-28-12-25Z" fill="#ffda38" />
            </g>
            <text y="69">Vite</text>
        </g>
        <g transform="translate(310 375)" color="#68b8ff">
            <use href="#stack-node" />
            <g class="float logo">
                <rect x="-24" y="-48" width="48" height="48" rx="3" fill="#3178c6" />
                <text x="2" y="-5" class="ts">TS</text>
            </g>
            <text y="69">TypeScript</text>
        </g>
    </svg>
</template>

<script lang="ts" setup>
import { withBase } from 'vitepress';

const paths = [
    'M88 163v42l109 57 50-26',
    'M532 163v42l-109 57-50-26',
    'M310 375 166 299v-58',
    'M310 375 454 299v-58',
];
</script>

<style scoped>
.stack {
    width: 100%;
    display: block;
    overflow: visible;
}
text {
    font: 600 15px var(--font-mono);
    text-anchor: middle;
    fill: currentColor;
}
.ts {
    font:
        800 26px Arial,
        sans-serif;
    fill: white;
}
.pulse {
    stroke-dasharray: 12 270;
}
@media (prefers-reduced-motion: no-preference) {
    .float {
        animation: lift 5s ease-in-out infinite;
    }
    .logo {
        animation-delay: -2.5s;
    }
    .pulse {
        animation: signal 3.8s linear infinite;
    }
    .pulse:nth-child(even) {
        animation-delay: -1.9s;
    }
}
@keyframes lift {
    50% {
        transform: translateY(-10px);
    }
}
@keyframes signal {
    to {
        stroke-dashoffset: -282;
    }
}
</style>
