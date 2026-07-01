import type { Config } from "tailwindcss";
const config: Config = {
  darkMode: "class",
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Playfair Display"', "serif"],
        body: ['"DM Sans"', "system-ui", "sans-serif"],
      },
      colors: {
        gold: { DEFAULT:"#b8964b", light:"#d4a843", dark:"#9a7b30" },
      },
    },
  },
  plugins: [],
};
export default config;
