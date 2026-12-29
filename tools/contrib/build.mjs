/**
 * Bundles src/main.tsx (plus Preact and three.js) into one classic script:
 *   src/ui/vendor/contributions.min.js
 *
 *   cd tools/contrib && npm install && npm run build
 *
 * The output is committed, so the site build stays plain Python.
 */
import { build } from "esbuild";
import { fileURLToPath } from "node:url";
import path from "node:path";

const here = path.dirname(fileURLToPath(import.meta.url));
const outfile = path.resolve(here, "../../src/ui/vendor/contributions.min.js");

await build({
  entryPoints: [path.join(here, "src/main.tsx")],
  outfile,
  bundle: true,
  minify: true,
  format: "iife",
  target: ["es2020"],
  jsx: "automatic",
  jsxImportSource: "preact",
  alias: {
    react: "preact/compat",
    "react-dom": "preact/compat",
    "react/jsx-runtime": "preact/jsx-runtime",
  },
  define: { "process.env.NODE_ENV": '"production"' },
  legalComments: "none",
  banner: {
    js: "/*! Contribution Worlds site bundle. Includes three.js (MIT) and Preact (MIT). Source: tools/contrib; rebuild with `npm run build` there. */",
  },
  logLevel: "info",
});
