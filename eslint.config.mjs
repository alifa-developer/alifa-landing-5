import nextCoreWebVitals from "eslint-config-next/core-web-vitals";

// Flat config replacement for the removed `next lint` (Next 16) + .eslintrc.json.
const eslintConfig = [
  ...nextCoreWebVitals,
  {
    ignores: [".next/**", "node_modules/**", "public/**", "next-env.d.ts"],
  },
  {
    // eslint-config-next 16 ships eslint-plugin-react-hooks v7, whose new
    // React-Compiler rules flag ~80 pre-existing patterns. The upgrade is
    // behaviour-neutral by policy, so these stay warnings instead of being
    // "fixed" with refactors. Promote back to "error" when addressed.
    rules: {
      "react-hooks/set-state-in-effect": "warn",
      "react-hooks/use-memo": "warn",
      "react-hooks/error-boundaries": "warn",
      "react-hooks/static-components": "warn",
      "react-hooks/immutability": "warn",
      "@next/next/no-location-assign-relative-destination": "warn",
    },
  },
];

export default eslintConfig;
