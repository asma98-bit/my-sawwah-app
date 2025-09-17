import defaultTheme from 'tailwindcss/defaultTheme';
import forms from '@tailwindcss/forms';

const rtl = require('tailwindcss-rtl');

/** @type {import('tailwindcss').Config} */
export default {
    content: [
        './vendor/laravel/framework/src/Illuminate/Pagination/resources/views/*.blade.php',
        './storage/framework/views/*.php',
        './resources/views/**/*.blade.php',
    ],

    theme: {
        extend: {
            fontFamily: {
                sans: ['Figtree', ...defaultTheme.fontFamily.sans],
            },

            colors: {
                dark: {
                    50: '#F3F2F3',
                    100: '#E0DEE0',
                    200: '#C1BEC2',
                    300: '#A19FA4',
                    400: '#827F86',
                    500: '#635F68',
                    600: '#4F4A53',
                    700: '#3D303C',
                    800: '#2F262E',
                    900: '#211C21',
                },
                primary: {
                    50: '#F8F6F5',
                    100: '#EEEAE8',
                    200: '#DDD3D0',
                    300: '#CBBDB9',
                    400: '#C9BCB7',
                    500: '#AFA19C',
                    600: '#948782',
                    700: '#7A6D69',
                    800: '#605351',
                    900: '#463A39',
                },
                light: {
                    50: '#FFFFFF',
                    100: '#FAFAFA',
                    200: '#F7F7F7',
                    300: '#F5F5F5',
                    400: '#E2E2E2',
                    500: '#CFCFCF',
                    600: '#BDBDBD',
                    700: '#AAAAAA',
                    800: '#989898',
                    900: '#858585',
                },
            },

        },
    },

    plugins: [
        forms,
          rtl,
    ],
};
