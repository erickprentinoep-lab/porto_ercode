/** @type {import('tailwindcss').Config} */
module.exports = {
    content: ["./**/*.{html,js}"],
    theme: {
        extend: {
            colors: {
                dark: '#020617', // Slate 950 (Deep Cool Black)
                darker: '#0F172A', // Slate 900 (Slightly Lighter for contrast)
                accent: '#10B981', // Emerald 500 (Growth/Fintech Green)
                secondary: '#1E293B', // Slate 800
            },
            fontFamily: {
                sans: ['Space Grotesk', 'sans-serif'],
                display: ['Syncopate', 'sans-serif'],
                outfit: ['Outfit', 'sans-serif'],
            },
            animation: {
                'float': 'float 6s ease-in-out infinite',
                'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
                'spin-slow': 'spin 3s linear infinite',
            },
            keyframes: {
                float: {
                    '0%, 100%': { transform: 'translateY(0)' },
                    '50%': { transform: 'translateY(-20px)' },
                }
            }
        }
    },
    plugins: [],
}
