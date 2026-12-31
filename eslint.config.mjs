import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";
import { defineConfig, globalIgnores } from "eslint/config";

const INLINE_STYLE_MESSAGE =
  "No inline CSS: use a Tailwind class or a theme colour instead.";

const forbidInlineStyles = {
  forbid: ["style", "styles"].map((propName) => ({
    propName,
    message: INLINE_STYLE_MESSAGE,
  })),
};

export default defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    rules: {
      "react/forbid-dom-props": ["error", forbidInlineStyles],
      "react/forbid-component-props": ["error", forbidInlineStyles],
      // Text belongs in src/constants/messages, not in the markup.
      "react/jsx-no-literals": ["error", { ignoreProps: true }],
    },
  },
  globalIgnores([".next/**", "out/**", "build/**", "next-env.d.ts"]),
]);
