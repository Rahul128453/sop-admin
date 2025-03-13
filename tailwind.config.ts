import type { Config } from "tailwindcss";
import * as animate from "tailwindcss-animate";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    container: {
      center: true,
    },
    extend: {
      fontSize: {
        "xs-plus": "13px", // Custom font size for 13px
      },
      container: {
        center: true, // Center the container on the page
        padding: {
          DEFAULT: "1rem",
          sm: "1rem",
          md: "2rem",
          lg: "2rem",
          xl: "2.5rem",
          "2xl": "2.5rem",
        }, // Add consistent padding for all breakpoints
      },
      screens: {
        sm: "768px",
        md: "810px",
        lg: "1024px",
        xlg: "1100px",
        xl: "1280px",
        "2xl": "1280px",
      },
      colors: {
        //re-skin
        pure: {
          black: "#1C1C1E",
          "dark-grey": "#4E4E4E",
          "super-grey": "393939",
        },
        button: {
          DEFAULT: "#DEE9F2",
          hover: "#C8D7E4",
          focused: "#DEE9F2",
          disabled: "#FAFAFA",
          "disabled-text": "#BBBBBB",
          "tertiary-stroke": "#E9E9E9",
          "tertiary-stroke-2": "#E8E8E8",
          "tertiary-stroke-focused": "#F3F3F3",
          "search-text": "#737373",
          search: "#FBFBFB",
        },
        font: {
          primary: "#1C1C1E",
          secondary: "#251B17",
          tertiary: "#6A6A6A",
          quarter: "#A4A4A5",
        },
        dark: {
					700:"rgba(78, 78, 78)",
					900: "rgba(28, 28, 30)"
				},
        red: {
          50: "#FFECE8",
          100: "#FED8D2",
          200: "#FFC5BB",
          300: "#FFB2A5",
          400: "#FF8B77",
          500: "#FF654A",
          600: "#FF3E1D",
          700: "#CC3217",
          800: "#9A2511",
          900: "#66190C",
        },
        blue: {
          50: "#EBF2F7",
          100: "#E5EDF5",
          200: "#DEE9F2",
          300: "#BBCCDA",
          400: "#98AFC2",
          500: "#7692A9",
          600: "#64849D",
          700: "#537591",
          800: "#416785",
          900: "#305879",
        },
        grey: {
          50: "#FAF7F5",
          100: "#F9F5F1",
          200: "#F7F2EE",
          300: "#DFD4CB",
          400: "#C8B6A7",
          500: "#B09784",
          600: "#A48872",
          700: "#997960",
          800: "#8D6A4F",
          900: "#815B3D",
        },
        error: {
          50: "#FEF3F2",
          100: "#FEE4E2",
          200: "#FECDCA",
          300: "#FDA29B",
          400: "#F97066",
          500: "#F04438",
          600: "#D92D20",
          700: "#B42318",
          800: "#912018",
          900: "#7A271A",
        },
        warning: {
          50: "#FFFAEB",
          100: "#FEF0C7",
          200: "#FEDF89",
          300: "#FEC84B",
          400: "#FDB022",
          500: "#F79009",
          600: "#DC6803",
          700: "#B54708",
          800: "#93370D",
          900: "#7A2E0E",
        },
        success: {
          50: "#ECFDF3",
          100: "#D1FADF",
          200: "#A6F4C5",
          300: "#6CE9A6",
          400: "#32D583",
          500: "#12B76A",
          600: "#039855",
          700: "#027A48",
          800: "#05603A",
          900: "#054F31",
        },
        "grey-old": {
          "50": "rgb(249, 250, 251)",
          "100": "rgb(242, 244, 247)",
          "200": "rgb(234, 236, 240)",
          "250": "rgb(220, 220, 229)",
          "300": "rgb(208, 213, 221)",
          "400": "rgb(152, 162, 179)",
          "500": "rgb(102, 112, 133)",
          "600": "rgb(71, 84, 103)",
          "700": "rgb(52, 64, 84)",
          "900": "rgb(16, 24, 40)",
        },
        primaryBlue: {
          "700": "rgb(26, 78, 219)",
          "900": "rgb(28, 58, 140)",
        },
        "blue-old": {
          "50": "rgb(239, 246, 255)",
          "100": "rgb(46, 106, 239)",
          "200": "rgb(190, 219, 255)",
          "500": "rgb(56, 130, 249)",
          "600": "rgb(44, 106, 239)",
          "700": "rgb(10, 61, 235)",
          "800": "rgb(44, 141, 239)",
          "900": "rgb(47, 60, 105)",
          primary: "rgb(44, 106, 239)",
        },
        cream: "rgb(250, 249, 246)",
        peach: "rgba(253, 234, 228, 0.3)",
        lightblue: "rgba(210, 225, 249, 0.3)",
        emerald: {
          600: "rgb(46, 174, 122)",
        },
        cyan: {
          "100": "rgb(203, 242, 255)",
        },
        "success-old": {
          "50": "rgb(236, 253, 243)",
          "100": "rgb(209, 250, 223)",
          "500": "rgb(18, 183, 106)",
          "600": "rgb(3, 152, 85)",
          "700": "rgb(2, 122, 72)",
          "800": "rgb(5, 96, 58)",
          "900": "rgb(5, 79, 49)",
          dot: "rgb(77, 255, 139)",
          dotBorder: "rgba(77, 255, 139 , 0.2)",
        },
        "error-old": {
          "600": "rgb(217, 45, 32)",
          "700": "rgb(180, 35, 24)",
        },
        alpha: {
          "5": "rgba(255, 255, 255, 0.05)",
          "10": "rgba(0, 0, 0, 0.1)",
          "20": "rgba(255, 255, 255, 0.2)",
          "40": "rgba(0, 0, 0, 0.4)",
          "60": "rgba(255, 255, 255, 0.6)",
          "70": "rgb(255,232,209)",
          "80": "rgba(255, 255, 255, 0.8)",
        },
        alphaDark: {
          "60": "rgba(0, 0, 0, 0.6)",
        },
        darkBlue: {
          default: "rgb(27, 76, 125)",
        },
        yellow: {
          400: "rgb(255, 196, 57)",
        },
        lightBlue: "rgba(210, 225, 249, 0.3)",
        softPink: "rgba(253, 234, 228, 0.3)",
        // Theme
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        chart: {
          "1": "hsl(var(--chart-1))",
          "2": "hsl(var(--chart-2))",
          "3": "hsl(var(--chart-3))",
          "4": "hsl(var(--chart-4))",
          "5": "hsl(var(--chart-5))",
        },
        progress: {
          background: "rgba(0, 0, 0, 0.05)",
          fill: "rgba(0, 0, 0, 0.4)",
        },
      },
      spacing: {
        "18": "4.5rem",
        "16.5": "4.125rem",
        "19.5": "4.875rem",
        "21.5": "5.375rem",
      },
      height: {
        "24": "1.5rem",
      },
      width: {
        "34": "2.125rem",
      },
      maxWidth: {
        "480": "30rem",
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
        "2.5xl": "20px",
      },
      lineHeight: {
        xs: "19.2px",
        sm: "22.4px",
        lg: "39px",
        md: "31.2px",
        base: "25.6px",
        medium: "46.8px",
        heading: "57.6px",
        "title-heading": "72px",
        headingh3: "130%",
        heading1: "45px",
        heading2: "35px",
        heading3: "27.2px",
        desc1: "22.5px",
        desc2: "18.2px",
      },
      letterSpacing: {
        heading: "-0.016em",
        headiing1: "-0.01em",
        heading2: "-0.02em",
        headingh3: "-0.013em",
        headingh3xl: "-0.038em",
      },

      blur: {
        "4xl": "76px",
      },
      keyframes: {
        "caret-blink": {
          "0%,70%,100%": { opacity: "1" },
          "20%,50%": { opacity: "0" },
        },
        marquee: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-100%)" },
        },
      },
      animation: {
        "caret-blink": "caret-blink 1.25s ease-out infinite",
        marquee: "marquee 15s linear infinite",
      },
      boxShadow: {
        "3xl": "0 32px 40px -12px rgba(14, 7, 55, 0.1)",
        "inset-soft": "inset 0px 0px 2px 0px rgba(16, 24, 40, 0.08)",
      },
      noScrollbar: {
        "-ms-overflow-style": "none", // IE and Edge
        "scrollbar-width": "none", // Firefox
        "&::-webkit-scrollbar": {
          display: "none", // Chrome, Safari, and Opera
        },
      },
      backgroundImage: {
        "custom-gradient":
          "radial-gradient(100% 455.11% at 0% 0%, #F3EFEB 0%, #D9EBFC 100%)",
      },
    },
  },
  plugins: [animate],
};
export default config;
