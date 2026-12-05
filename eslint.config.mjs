import { dirname } from "path";
import { fileURLToPath } from "url";
import { FlatCompat } from "@eslint/eslintrc";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const compat = new FlatCompat({
  baseDirectory: __dirname,
});

const eslintConfig = [
  ...compat.extends("next/core-web-vitals", "next/typescript"),
  {
    // The site links between pages with plain <a> on purpose: a full page load runs the
    // design kit's scripts (public/assets/*.js: nav sheet, motion, fragments, moments) once per page.
    rules: { "@next/next/no-html-link-for-pages": "off" },
  },
];

export default eslintConfig;
