import { defineConfig } from "eslint/config";
import nextConfig from "eslint-config-next";

export default defineConfig([
  {
    ignores: [".next/**", "out/**", "build/**"],
  },
]);
