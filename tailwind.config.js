/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            fontFamily: {
                sans: ['Segoe UI', 'Tahoma', 'Geneva', 'Verdana', 'sans-serif'], // Better Arabic support defaults
            },
            colors: {
                egypt: {
                    red: '#ce1126',
                    white: '#ffffff',
                    black: '#000000'
                }
            }
        },
    },
    plugins: [],
}
