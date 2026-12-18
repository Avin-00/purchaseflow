import type { Config } from "tailwindcss";
const c = (v: string) => `rgb(var(--${v}) / <alpha-value>)`;
export default {
  darkMode: "class",
  content: ["./src/**/*.{ts,tsx}"],
  theme: { extend: {
    colors: { bg: c("bg"), card: c("card"), ink: c("ink"), muted: c("muted"), rule: c("rule"),
      brand: c("brand"), brandfg: c("brandfg"), warn: c("warn"), danger: c("danger") },
    fontFamily: { sans: ["var(--font-plex)", "system-ui", "sans-serif"] },
  } },
  plugins: [],
} satisfies Config;
