// Tailwind v3: merge this theme extension into your existing config.
import type { Config } from "tailwindcss";
const extend = {
  colors: {
    "ta-background": "var(--ta-background)",
    "ta-surface": "var(--ta-surface)",
    "ta-foreground": "var(--ta-foreground)",
    "ta-muted": "var(--ta-muted)",
    "ta-border": "var(--ta-border)",
    "ta-primary": "var(--ta-primary)",
    "ta-primary-foreground": "var(--ta-primary-foreground)",
    "ta-accent": "var(--ta-accent)",
    "ta-accent-foreground": "var(--ta-accent-foreground)",
    "ta-success": "var(--ta-success)",
    "ta-warning": "var(--ta-warning)",
    "ta-danger": "var(--ta-danger)",
    "ta-info": "var(--ta-info)",
    "ta-success-background": "var(--ta-success-background)",
    "ta-warning-background": "var(--ta-warning-background)",
    "ta-danger-background": "var(--ta-danger-background)",
    "ta-info-background": "var(--ta-info-background)",
  },
  fontFamily: {
    display: ["var(--ta-font-display)"],
    sans: ["var(--ta-font-body)"],
  },
  borderRadius: { "ta-sm": "var(--ta-radius-sm)", "ta-md": "var(--ta-radius-md)", "ta-lg": "var(--ta-radius-lg)" },
};
export default { theme: { extend } } satisfies Partial<Config>;
