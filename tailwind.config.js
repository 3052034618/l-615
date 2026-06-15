/** @type {import('tailwindcss').Config} */

export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    container: {
      center: true,
      padding: "1rem",
      screens: {
        "2xl": "1400px",
        "3xl": "1680px",
      },
    },
    extend: {
      colors: {
        space: {
          50: "#eef2ff",
          100: "#e0e7ff",
          200: "#c7d2fe",
          300: "#a5b4fc",
          400: "#818cf8",
          500: "#4361ee",
          600: "#14213d",
          700: "#0a1628",
          800: "#060f1f",
          900: "#030814",
          950: "#01040b",
        },
        aurora: {
          50: "#faf5ff",
          100: "#f3e8ff",
          200: "#e9d5ff",
          300: "#d8b4fe",
          400: "#c084fc",
          500: "#7209b7",
          600: "#560bad",
          700: "#3a0ca3",
          800: "#240046",
          900: "#10002b",
        },
        ion: {
          400: "#48cae4",
          500: "#00b4d8",
          600: "#0077b6",
          700: "#023e8a",
        },
        solar: {
          400: "#fcbf49",
          500: "#f77f00",
          600: "#d62828",
        },
        stable: {
          400: "#52b788",
          500: "#2a9d8f",
          600: "#1b7a6e",
        },
      },
      fontFamily: {
        display: ["Orbitron", "system-ui", "sans-serif"],
        sans: ["Inter", "system-ui", "sans-serif"],
        mono: ["JetBrains Mono", "ui-monospace", "monospace"],
      },
      backgroundImage: {
        "space-gradient":
          "radial-gradient(ellipse at top, #14213d 0%, #0a1628 50%, #030814 100%)",
        "aurora-gradient":
          "linear-gradient(135deg, #7209b7 0%, #4361ee 50%, #48cae4 100%)",
        "glass-gradient":
          "linear-gradient(135deg, rgba(20,33,61,0.7) 0%, rgba(10,22,40,0.5) 100%)",
        "card-gradient":
          "linear-gradient(145deg, rgba(67,97,238,0.08) 0%, rgba(114,9,183,0.05) 100%)",
      },
      boxShadow: {
        glow: "0 0 20px rgba(67,97,238,0.35)",
        "glow-aurora": "0 0 30px rgba(114,9,183,0.4)",
        "glow-ion": "0 0 25px rgba(72,202,228,0.4)",
        "glow-solar": "0 0 25px rgba(247,127,0,0.45)",
        "glow-danger": "0 0 30px rgba(214,40,40,0.5)",
        "glow-stable": "0 0 25px rgba(42,157,143,0.4)",
        card: "0 4px 24px -4px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.05)",
        "card-hover":
          "0 12px 40px -8px rgba(67,97,238,0.35), inset 0 1px 0 rgba(255,255,255,0.08)",
      },
      animation: {
        "pulse-glow": "pulseGlow 2s ease-in-out infinite",
        "float-slow": "floatSlow 8s ease-in-out infinite",
        "star-twinkle": "starTwinkle 4s ease-in-out infinite",
        "field-flow": "fieldFlow 6s linear infinite",
        "spin-slow": "spin 20s linear infinite",
        "count-up": "countUp 0.8s ease-out forwards",
        "slide-in-up": "slideInUp 0.5s ease-out",
        "fade-in": "fadeIn 0.4s ease-out",
      },
      keyframes: {
        pulseGlow: {
          "0%,100%": { boxShadow: "0 0 20px rgba(67,97,238,0.3)" },
          "50%": { boxShadow: "0 0 35px rgba(114,9,183,0.5)" },
        },
        floatSlow: {
          "0%,100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" },
        },
        starTwinkle: {
          "0%,100%": { opacity: "0.3" },
          "50%": { opacity: "1" },
        },
        fieldFlow: {
          "0%": { strokeDashoffset: "100" },
          "100%": { strokeDashoffset: "0" },
        },
        slideInUp: {
          "0%": { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
      },
      backdropBlur: {
        xs: "2px",
      },
    },
  },
  plugins: [],
};
