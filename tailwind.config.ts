const config = {
  darkMode: ["class"],
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      container: { center: true, padding: "1rem" },
      colors: {
        primary: "var(--color-primary)",
        background: "var(--color-bg)",
        card: "var(--color-card)",
        text: "var(--color-text)",
        border: "var(--color-border)",
      },
      borderRadius: {
        md: "var(--radius-md)",
      },
      boxShadow: {
        sm: "0 1px 2px rgba(0,0,0,0.06)",
        card: "0 10px 30px rgba(0,0,0,0.06)",
      },
    },
  },
  plugins: [],
};
export default config;
