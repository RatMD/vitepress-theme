import type { App, ComputedRef, InjectionKey, Ref } from 'vue';
import { useData } from 'vitepress';
import { computed, inject, ref } from 'vue';

export type ExampleAppearance = 'site' | 'light' | 'dark';

export interface ExampleSettings {
    theme: Ref<string>;
    appearance: Ref<ExampleAppearance>;
}

// Vite can prebundle the provider while loading the Vue layout as a separate module.
// Share only the injection key across module instances, never the application's refs.
const key: InjectionKey<ExampleSettings> = Symbol.for(
    '@rat.md/vitepress-theme/rat-example-settings',
);

/**
 * Create isolated example settings for each rendered VitePress application.
 * @param app
 */
export function provideExampleSettings(app: App): void {
    app.provide(key, { theme: ref('rat'), appearance: ref<ExampleAppearance>('site') });
}

/**
 * Access shared example preferences and the effective color scheme.
 * @returns
 * @throws {Error}
 */
export function useExampleSettings(): ExampleSettings & {
    colorScheme: ComputedRef<'light' | 'dark'>;
} {
    const settings = inject(key);
    if (!settings) {
        throw new Error(
            'Example components must be mounted inside the rat.md documentation theme.',
        );
    }
    const { isDark } = useData();
    return {
        ...settings,
        colorScheme: computed(() =>
            settings.appearance.value === 'site'
                ? isDark.value
                    ? 'dark'
                    : 'light'
                : settings.appearance.value,
        ),
    };
}
