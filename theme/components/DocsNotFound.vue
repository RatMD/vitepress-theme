<template>
    <main
        class="rat-not-found relative isolate m-0 w-full overflow-hidden bg-(--vp-c-bg) pt-8 pb-12 text-(--vp-c-text-1) md:py-16"
        aria-labelledby="recovery-title">
        <section
            class="relative mx-auto w-[min(var(--rat-content-width),calc(100%_-_2_*_var(--rat-content-gutter)))]">
            <div
                class="relative flex justify-between gap-4 font-mono text-[10px] tracking-[0.12em] text-(--vp-c-text-2)"
                aria-hidden="true">
                <span class="inline-flex items-center gap-[9px]">
                    <span
                        class="size-1.5 bg-(--recovery-accent) shadow-[0_0_10px_color-mix(in_srgb,var(--recovery-accent)_25%,transparent)]" />
                    CONNECTION INTERRUPTED
                </span>
                <span class="hidden md:inline">SECTOR / UNKNOWN</span>
            </div>
            <div
                class="relative grid grid-cols-1 items-center gap-6 pt-6 pb-8 md:grid-cols-[1fr_1.1fr] md:gap-12 md:py-12">
                <div
                    class="relative grid min-h-[220px] place-content-center text-center md:min-h-[300px]"
                    aria-hidden="true">
                    <div class="signal-orbit" />
                    <div class="signal-orbit orbit-inner" />
                    <span
                        class="absolute top-[10%] left-[12%] font-mono text-(--recovery-accent)/60">
                        +
                    </span>
                    <span
                        class="absolute right-[12%] bottom-[10%] font-mono text-(--recovery-accent)/60">
                        +
                    </span>
                    <div
                        class="glitch-code relative font-mono text-[clamp(96px,16vw,184px)] leading-[1.1] font-[850] tracking-[-0.09em] text-(--recovery-accent)"
                        data-text="404">
                        404
                    </div>
                    <span
                        class="relative mt-5 font-mono text-[10px] tracking-[0.12em] text-(--vp-c-text-2)">
                        NO MATCH FOUND
                        <span class="signal-cursor text-(--recovery-accent)">_</span>
                    </span>
                </div>
                <div>
                    <p
                        class="mb-4 font-mono text-[10px] tracking-[0.12em] text-(--recovery-accent)">
                        RECOVERY PROTOCOL / 01
                    </p>
                    <h2
                        class="m-0 text-[clamp(28px,3.2vw,42px)] leading-[1.15] font-[850] tracking-[-0.04em]"
                        id="recovery-title">
                        Even good links
                        <br />
                        go rogue.
                    </h2>
                    <p class="my-6 max-w-[46ch] text-[15px] leading-[1.8] text-(--vp-c-text-2)">
                        We checked the mainframe. We checked behind the sofa. This page is nowhere
                        to be found. Best put the kettle on and choose another route.
                    </p>
                    <div class="flex flex-wrap gap-3">
                        <SiteButton :href="withBase('/')">
                            Back to base
                            <IconArrowRight :size="17" aria-hidden="true" />
                        </SiteButton>
                        <SiteButton
                            :href="withBase('/guide/getting-started')"
                            variant="ghost"
                            class="border-(--vp-c-border) text-(--vp-c-text-1) hover:bg-(--vp-c-brand-soft) hover:text-(--recovery-accent) focus-visible:bg-(--vp-c-brand-soft) focus-visible:text-(--recovery-accent)">
                            Find the docs
                        </SiteButton>
                    </div>
                    <p class="mt-4.5 text-[12px] text-(--vp-c-text-2)">
                        The rest of the documentation is still here.
                    </p>
                </div>
            </div>
            <div
                class="relative flex flex-col flex-wrap justify-between gap-4 pt-6 md:flex-row md:gap-5 font-mono text-[10px] tracking-[0.12em] [&>span]:flex [&>span]:flex-wrap [&>span]:gap-3 max-md:[&>span]:justify-between [&_strong]:font-medium"
                aria-label="Recovery status">
                <span>
                    <span class="text-(--vp-c-text-2)">PAGE SIGNAL</span>
                    <strong class="text-(--recovery-accent)">NOT FOUND</strong>
                </span>
                <span>
                    <span class="text-(--vp-c-text-2)">COFFEE LEVEL</span>
                    <strong class="text-(--recovery-warning)">CRITICAL</strong>
                </span>
                <span>
                    <span class="text-(--vp-c-text-2)">WAY HOME</span>
                    <strong class="text-(--recovery-accent)">STILL ONLINE</strong>
                </span>
            </div>
        </section>
        <p
            class="relative mx-auto w-[min(var(--rat-content-width),calc(100%_-_2_*_var(--rat-content-gutter)))] mt-8 mb-0 text-center text-[12px] text-(--vp-c-text-2)">
            A tiny glitch in the matrix. A perfectly good excuse to explore.
        </p>
    </main>
</template>

<script lang="ts" setup>
import { Button as SiteButton } from '@rat.md/fur/button';
import { IconArrowRight } from '@tabler/icons-vue';
import { withBase } from 'vitepress';
</script>

<style scoped>
.rat-not-found {
    --recovery-accent: var(--vp-c-brand-1);
    --recovery-warning: #c62828;
}
.dark .rat-not-found {
    --recovery-warning: #ff6b6b;
}
.rat-not-found::before {
    position: absolute;
    z-index: -1;
    inset: 0;
    content: '';
    pointer-events: none;
    background-image:
        linear-gradient(
            color-mix(in srgb, var(--recovery-accent) 8%, transparent) 1px,
            transparent 1px
        ),
        linear-gradient(
            90deg,
            color-mix(in srgb, var(--recovery-accent) 8%, transparent) 1px,
            transparent 1px
        );
    background-size: 32px 32px;
    mask-image: linear-gradient(180deg, transparent, #000 20%, #000 80%, transparent);
}
.rat-not-found::after {
    position: absolute;
    inset: 0;
    content: '';
    pointer-events: none;
    background: linear-gradient(
        transparent calc(50% - 1px),
        color-mix(in srgb, var(--recovery-accent) 30%, transparent) 50%,
        transparent calc(50% + 1px)
    );
    animation: signal-scan 9s linear infinite;
}
.signal-orbit {
    position: absolute;
    top: 50%;
    left: 50%;
    width: min(100%, 300px);
    aspect-ratio: 1;
    border: 1px dashed color-mix(in srgb, var(--recovery-accent) 25%, transparent);
    border-radius: 50%;
    transform: translate(-50%, -50%) rotate(-24deg) scaleY(0.65);
}
.orbit-inner {
    width: min(85%, 250px);
    border-style: solid;
    border-color: color-mix(in srgb, var(--recovery-accent) 12%, transparent);
    transform: translate(-50%, -50%) rotate(24deg) scaleY(0.65);
}
.glitch-code {
    text-shadow: 0 0 32px color-mix(in srgb, var(--recovery-accent) 12%, transparent);
}
.glitch-code::before,
.glitch-code::after {
    position: absolute;
    inset: 0;
    content: attr(data-text);
    opacity: 0;
    pointer-events: none;
}
.glitch-code::before {
    color: var(--recovery-accent);
    animation: signal-glitch 7s infinite;
}
.glitch-code::after {
    color: #ed83bd;
    animation: signal-glitch 7s 0.12s reverse infinite;
}
.signal-cursor {
    animation: signal-cursor 1.6s steps(1) infinite;
}
@keyframes signal-glitch {
    0%,
    88%,
    92%,
    100% {
        opacity: 0;
        transform: translateX(0);
        clip-path: inset(0);
    }
    89% {
        opacity: 0.8;
        transform: translateX(-6px);
        clip-path: inset(18% 0 58%);
    }
    90% {
        opacity: 0.8;
        transform: translateX(5px);
        clip-path: inset(62% 0 15%);
    }
    91% {
        opacity: 0.6;
        transform: translateX(-3px);
        clip-path: inset(40% 0 35%);
    }
}
@keyframes signal-scan {
    from {
        transform: translateY(-50%);
    }
    to {
        transform: translateY(50%);
    }
}
@keyframes signal-cursor {
    0%,
    60% {
        opacity: 1;
    }
    61%,
    100% {
        opacity: 0;
    }
}
@media (prefers-reduced-motion: reduce) {
    .rat-not-found::after,
    .glitch-code::before,
    .glitch-code::after,
    .signal-cursor {
        animation: none;
    }
}
</style>
