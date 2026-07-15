import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        primary: "#7C3AED",
        "primary-light": "#C084FC",
        accent: "#F97316",
        "bg-main": "#FAFAF9",
        "text-primary": "#3B0764",
      },
    },
  },
  plugins: [],
};
export default config;
