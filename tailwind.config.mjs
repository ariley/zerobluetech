/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./node_modules/flowbite/**/*.js",
        './src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'
    ],
    darkMode: 'class',
    theme: {
        extend: {
            colors: {
                slate: { 50: 'rgb(var(--zb-tone-50, 248 250 252) / <alpha-value>)', 100: 'rgb(var(--zb-tone-100, 241 245 249) / <alpha-value>)', 200: 'rgb(var(--zb-tone-200, 226 232 240) / <alpha-value>)', 300: 'rgb(var(--zb-tone-300, 203 213 225) / <alpha-value>)', 400: 'rgb(var(--zb-tone-400, 148 163 184) / <alpha-value>)', 500: 'rgb(var(--zb-tone-500, 100 116 139) / <alpha-value>)', 600: 'rgb(var(--zb-tone-600, 71 85 105) / <alpha-value>)', 700: 'rgb(var(--zb-tone-700, 51 65 85) / <alpha-value>)', 800: 'rgb(var(--zb-tone-800, 30 41 59) / <alpha-value>)', 900: 'rgb(var(--zb-tone-900, 15 23 42) / <alpha-value>)', 950: 'rgb(var(--zb-tone-950, 2 6 23) / <alpha-value>)' },
                zinc: { 50: 'rgb(var(--zb-tone-50, 250 250 250) / <alpha-value>)', 100: 'rgb(var(--zb-tone-100, 244 244 245) / <alpha-value>)', 200: 'rgb(var(--zb-tone-200, 228 228 231) / <alpha-value>)', 300: 'rgb(var(--zb-tone-300, 212 212 216) / <alpha-value>)', 400: 'rgb(var(--zb-tone-400, 161 161 170) / <alpha-value>)', 500: 'rgb(var(--zb-tone-500, 113 113 122) / <alpha-value>)', 600: 'rgb(var(--zb-tone-600, 82 82 91) / <alpha-value>)', 700: 'rgb(var(--zb-tone-700, 63 63 70) / <alpha-value>)', 800: 'rgb(var(--zb-tone-800, 39 39 42) / <alpha-value>)', 900: 'rgb(var(--zb-tone-900, 24 24 27) / <alpha-value>)', 950: 'rgb(var(--zb-tone-950, 9 9 11) / <alpha-value>)' },
                primary: {
                    DEFAULT: '#71717a', // zinc-500 - mid-tone that works on both light and dark
                    50: '#fafafa',
                    100: '#f4f4f5',
                    200: '#e4e4e7',
                    300: '#d4d4d8',
                    400: '#a1a1aa',
                    500: '#71717a',
                    600: '#52525b',
                    700: '#3f3f46',
                    800: '#27272a',
                    900: '#18181b',
                    950: '#09090b',
                },
                sky: Object.fromEntries([
                    [50, 4], [100, 8], [200, 16], [300, 28], [400, 47], [500, 71],
                    [600, 100], [700, 100], [800, 100], [900, 100], [950, 100],
                ].map(([shade, weight]) => [shade,
                    weight === 100 ? 'rgb(var(--zb-brand) / <alpha-value>)' :
                        `color-mix(in srgb, rgb(var(--zb-brand) / <alpha-value>) ${weight}%, rgb(255 255 255 / <alpha-value>))`
                ])),
            },
            fontFamily: {
                sans: ['Inter', 'ui-sans-serif', 'system-ui', '-apple-system', 'sans-serif'],
                heading: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
            },
        },
    },
    plugins: [
        require('flowbite/plugin'),
        require('@tailwindcss/typography'),
    ],
}

