import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        apus: {
          DEFAULT: "***REMOVED***49CEE1",
          dark: "***REMOVED***2FB4C8",
          deep: "***REMOVED***0E7E92",
          pale: "***REMOVED***E6F9FC",
        },
        ink: "***REMOVED***0A0A0A",
        coal: "***REMOVED***141414",
        mist: "***REMOVED***EDEDED",
        smoke: "***REMOVED***F5F5F4",
        line: "***REMOVED***E2E2E2",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "var(--font-inter)", "system-ui", "sans-serif"],
      },
      maxWidth: { shell: "1280px" },
    },
  },
  plugins: [],
};
export default config;
