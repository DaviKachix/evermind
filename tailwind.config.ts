import type { Config } from "tailwindcss";

export default {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "#061321",
        navy: "#0A2342",
        sky: "#E1262F",
        cobalt: "#B51620",
        mist: "#F7F6F3",
      },
      boxShadow: { soft: "0 20px 60px rgba(7, 17, 31, .10)" },
      fontFamily: {
        sans: ["Manrope", "Inter", "ui-sans-serif", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
} satisfies Config;
