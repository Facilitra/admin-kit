import { fileURLToPath } from "node:url";
import type { NextConfig } from "next";

const config: NextConfig = {
  // Static files for GitHub Pages, served under facilitra.github.io/admin-kit/.
  output: "export",
  basePath: "/admin-kit",
  // docs/index.html instead of docs.html, so any static server finds it.
  trailingSlash: true,
  images: { unoptimized: true },
  // The repo root: the site resolves react, next and the kit's dist from there.
  turbopack: { root: fileURLToPath(new URL("..", import.meta.url)) },
  // ponytail: typescript@7 has no JS API for next's build check; pnpm site:typecheck runs it instead.
  typescript: { ignoreBuildErrors: true },
};

export default config;
