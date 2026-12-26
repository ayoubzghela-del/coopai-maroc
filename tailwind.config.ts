import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: { extend: { colors: { ink: "#070b14", panel: "#0d1422", accent: "#6ee7f9" }, fontFamily: { sans: ["Arial", "Helvetica", "sans-serif"] } } },
  plugins: [],
};
export default config;
