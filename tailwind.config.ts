import type { Config } from "tailwindcss";

export default {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: "#0B0F19",
          soft: "#111827",
          muted: "#1a2234",
        },
        electric: {
          DEFAULT: "#3B82F6",
          bright: "#60A5FA",
          deep: "#4F46E5",
        },
        mist: {
          DEFAULT: "#94A3B8",
          soft: "#CBD5E1",
        },
      },
      fontFamily: {
        display: ["var(--font-jakarta)", "system-ui", "sans-serif"],
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      backgroundImage: {
        "mesh-glow":
          "radial-gradient(ellipse 80% 50% at 50% -20%, rgba(59,130,246,0.25), transparent), radial-gradient(ellipse 60% 40% at 90% 10%, rgba(79,70,229,0.18), transparent)",
        "card-shine":
          "linear-gradient(135deg, rgba(59,130,246,0.15), transparent 40%, rgba(79,70,229,0.12))",
      },
      boxShadow: {
        glow: "0 0 40px rgba(59,130,246,0.15)",
        "glow-lg": "0 0 60px rgba(79,70,229,0.2)",
      },
      animation: {
        "pulse-slow": "pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        float: "float 6s ease-in-out infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-8px)" },
        },
      },
    },
  },
  plugins: [],
} satisfies Config;
