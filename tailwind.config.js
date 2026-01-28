/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                'royal-gold': '#D4AF37',
                'royal-gold-light': '#F4D06F',
                'deep-brown': '#2C1810',
                'deep-brown-light': '#3E2723',
                'cream': '#FFFDD0', // Updated per user request
                'cream-dark': '#F5F5DC',
            },
            fontFamily: {
                serif: ['"Playfair Display"', 'serif'],
                sans: ['"Inter"', 'sans-serif'],
            },
            backgroundImage: {
                'royal-pattern': "url('/pattern.png')",
            }
        },
    },
    plugins: [],
}
