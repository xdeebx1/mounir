import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        paper: "#ffffff",
        soft: "#f7f1e7",
        ink: "#1b1511",
        sun: "#feab00",
        "sun-2": "#ff9f01",
        "sun-deep": "#d77702",
        "nile-0": "#061c27",
        "nile-1": "#0b2f43",
        "nile-2": "#124458",
        "nile-3": "#195879",
        turq: "#4c8c9b",
        "turq-2": "#76a9a8",
        sand: "#e8d3ad",
        "sand-2": "#f3e6cd",
        mud: "#c7a378",
        terra: "#b6372c",
      },
      fontFamily: {
        sans: ["Thmanyah Sans", "system-ui", "sans-serif"],
        serif: ["Thmanyah Serif Display", "serif"],
      },
    },
  },
  plugins: [],
};
export default config;
