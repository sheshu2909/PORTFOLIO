/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: "#0B0907",
          soft: "#14100C",
          raised: "#1C1610",
        },
        mist: {
          DEFAULT: "#F2E8D5",
          dim: "#C7B9A2",
        },
        steel: {
          400: "#8A7862",
          500: "#E6D6BC",
        },
        ember: {
          DEFAULT: "#C64B16",
          light: "#E8793F",
          dark: "#9C3A10",
        },
        sage: {
          DEFAULT: "#7E8F5A",
          light: "#A9B18A",
          dark: "#5F6E43",
        },
        gold: {
          DEFAULT: "#D8A657",
          light: "#E9C07C",
          dark: "#A87B31",
        },
        clay: {
          DEFAULT: "#C97B5B",
          light: "#E0A084",
          dark: "#9A5638",
        },
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        display: ["Bricolage Grotesque", "sans-serif"],
      },
      letterSpacing: {
        tightest: "-0.045em",
      },
      backgroundImage: {
        "soft-gradient":
          "radial-gradient(120% 130% at 50% 0%, #241B12 0%, #16110C 55%, #0E0B08 100%)",
      },
      borderRadius: {
        "4xl": "2rem",
        "5xl": "2.5rem",
      },
    },
  },
  plugins: [],
};
