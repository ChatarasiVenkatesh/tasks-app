/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        pbg: "var(--pbg-color)",
        sbg: "var(--sbg-color)",
        bbg: "var(--bbg-color)",
        ptc: "var(--ptc-color)",
        stc: "var(--stc-color)",
        gtc: "var(--gtc-color)",
      },
    },
  },
  plugins: [],
};
