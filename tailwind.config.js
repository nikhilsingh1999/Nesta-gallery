/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/app/**/*.{js,jsx,ts,tsx}",
    "./src/components/**/*.{js,jsx,ts,tsx}"
  ],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        galleryBg: '#FAF9F7',
        gallerySurface: '#FFFFFF',
        galleryPrimary: '#171615',
        gallerySecondary: '#775A19',
        galleryAccent: '#C5A059',
        galleryText: '#1A1C1B',
        galleryTextSecondary: '#6F6A63',
        galleryBorder: '#E8E1D8',
        galleryBorderDark: '#7E7570',
        galleryError: '#BA1A1A',
        galleryErrorContainer: '#FFDAD6',
        galleryDarkButton: '#181818',
        gallerySurfaceContainerLow: '#F4F3F1',
        gallerySurfaceContainer: '#EFEEEC',
        gallerySurfaceContainerHigh: '#E9E8E6',
        gallerySurfaceContainerHighest: '#E3E2E0',
        gallerySurfaceDim: '#DADAD8',
      },
      fontFamily: {
        serif: ['Georgia', 'serif'],
        sans: ['System', 'sans-serif'],
        'sans-medium': ['System', 'sans-serif-medium'],
        'sans-bold': ['System', 'sans-serif-condensed'],
      },
      borderRadius: {
        sm: '4px',
        md: '8px',
        lg: '12px',
        xl: '16px',
        full: '9999px',
      },
      spacing: {
        mobileMargin: '24px',
      }
    },
  },
  plugins: [],
}
