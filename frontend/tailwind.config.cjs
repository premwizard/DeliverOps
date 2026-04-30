/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    darkMode: 'class',
    theme: {
        extend: {
            colors: {
                primary: '#2563EB',
                success: '#10B981',
                danger: '#EF4444',
                warning: '#F59E0B',
                neutral: {
                    50: '#F7F8FA',
                    100: '#F3F4F6',
                    200: '#E5E7EB',
                    700: '#374151',
                    800: '#1F2937',
                    900: '#0B1220'
                },
            },
            fontFamily: {
                sans: ['Inter', 'sans-serif'],
            },
            borderRadius: {
                lg: '12px',
                xl: '16px'
            },
            boxShadow: {
                soft: '0 6px 18px rgba(16,24,40,0.06)',
                float: '0 12px 40px rgba(2,6,23,0.35)'
            }
        },
    },
    plugins: [],
}
