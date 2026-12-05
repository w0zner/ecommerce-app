import defaultTheme from 'tailwindcss/defaultTheme';
import forms from '@tailwindcss/forms';
import typography from '@tailwindcss/typography';

/** @type {import('tailwindcss').Config} */
export default {
    darkMode: 'class',
    content: [
        './vendor/laravel/framework/src/Illuminate/Pagination/resources/views/*.blade.php',
        './vendor/laravel/jetstream/**/*.blade.php',
        './storage/framework/views/*.php',
        './resources/views/**/*.blade.php',

        //Datatables
        //https://rappasoft.com/index.php/docs/laravel-livewire-tables/v3/start/configuration
        './vendor/rappasoft/laravel-livewire-tables/resources/views/**/*.blade.php',
    ],
    theme: {
        extend: {
            fontFamily: {
                sans: ['Figtree', ...defaultTheme.fontFamily.sans],
            },
        },
    },

    /* Configuración DaisyUI */
    plugins: [forms, typography, require('daisyui')],
    daisyui: {
        themes: ["corporate", "bumblebee", "dark", "fantasy", "acid", "cmyk",  "cupcake", "light"], // El primero de la lista será el por defecto
    },
};
