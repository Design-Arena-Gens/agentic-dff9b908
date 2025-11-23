/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
    "./src/**/*.{js,ts,jsx,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#0F766E",
          foreground: "#F0FDFA"
        },
        accent: "#F97316"
      },
      fontFamily: {
        display: ["'Tajawal'", "system-ui", "sans-serif"],
        body: ["'Cairo'", "system-ui", "sans-serif"]
      }
    }
  },
  plugins: []
};
