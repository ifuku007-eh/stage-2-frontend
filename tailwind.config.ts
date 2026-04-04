import type { Config } from "tailwindcss"

const config: Config = {
  darkMode: ["class"],
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        border: "hsl(214 32% 91%)",
        input: "hsl(214 32% 91%)",
        ring: "hsl(222 84% 4.9%)",
        background: "hsl(0 0% 100%)",
        foreground: "hsl(222 84% 4.9%)",
      },
    },
  },
  plugins: [],
}

export default config