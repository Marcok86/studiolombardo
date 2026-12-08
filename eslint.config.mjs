import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

// Controlli automatici del codice: regole consigliate da Next.js (prestazioni, accessibilità, React) e TypeScript.
const config = [
  ...nextVitals,
  ...nextTs,
  { ignores: [".next/**", "node_modules/**", "next-env.d.ts"] }
];

export default config;
