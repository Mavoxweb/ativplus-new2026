/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                // Paleta ATIVPLUS
                brand: {
                    yellow: '#F5C518',
                    yellowLight: '#FFD740',
                    yellowDark: '#C9A000',
                    blue: '#0D2B6B',
                    blueMid: '#1A4BA8',
                    blueLight: '#2563EB',
                    red: '#E01E27',
                    redDark: '#B81018',
                    dark: '#0A0D14',
                    darker: '#060810',
                    gray: '#1C2336',
                    grayLight: '#2E3A52',
                    offWhite: '#F5F7FF',
                },
            },
            fontFamily: {
                sans: ['Inter', 'system-ui', 'sans-serif'],
                display: ['Bebas Neue', 'Impact', 'sans-serif'],
            },
            backgroundImage: {
                'gradient-brand': 'linear-gradient(135deg, #0A0D14 0%, #0D2B6B 60%, #0A0D14 100%)',
                'gradient-hero': 'linear-gradient(180deg, rgba(10,13,20,0) 0%, rgba(10,13,20,0.8) 60%, #0A0D14 100%)',
                'gradient-yellow': 'linear-gradient(90deg, #F5C518 0%, #FFD740 100%)',
                'gradient-card': 'linear-gradient(145deg, #1C2336 0%, #0D2B6B 100%)',
            },
            boxShadow: {
                'glow-yellow': '0 0 30px rgba(245,197,24,0.35)',
                'glow-blue': '0 0 30px rgba(37,99,235,0.35)',
                'glow-red': '0 0 30px rgba(224,30,39,0.35)',
                'card': '0 8px 32px rgba(0,0,0,0.4)',
                'card-hover': '0 16px 48px rgba(0,0,0,0.6)',
            },
            animation: {
                'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
                'float': 'float 6s ease-in-out infinite',
                'shimmer': 'shimmer 2.5s linear infinite',
            },
            keyframes: {
                float: {
                    '0%, 100%': { transform: 'translateY(0px)' },
                    '50%': { transform: 'translateY(-12px)' },
                },
                shimmer: {
                    '0%': { backgroundPosition: '-1000px 0' },
                    '100%': { backgroundPosition: '1000px 0' },
                },
            },
        },
    },
    plugins: [],
}
