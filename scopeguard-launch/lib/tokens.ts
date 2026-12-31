/** The design tokens for everything that cannot read CSS variables: emails, the PDF, and the drawings, which are also saved as pictures.
    `lib/logic.test.ts` checks that they match `app/globals.css`. */
export const COLORS = {
  background: "#f4f7f4", card: "#ffffff", white: "#ffffff", foreground: "#12231f", "muted-foreground": "#4a5d57", muted: "#e9efeb", border: "#d8e2dc", input: "#7b8e87",
  primary: "#0f5c49", "primary-foreground": "#ffffff", "primary-subtle": "#ddf0e6",
  brand: "#0f3b32", "brand-soft": "#b9d3c8", butter: "#ffd66b", mint: "#9fdcbe", sky: "#a9d3f0", "sky-subtle": "#e2f0fa", blush: "#f9c6cf", "blush-subtle": "#fdebee", rose: "#f29bac", coral: "#f08c72",
} as const;
export const TEXT = { page: [44, 52], "page-phone": [32, 40], display: [28, 36], title: [24, 32], heading: [20, 28], body: [16, 24], small: [14, 20], caption: [12, 16] } as const;
