import type { NextConfig } from "next";

/** Static export so the app can be served from GitHub Pages at /atlys/. */
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  basePath: "/atlys",
  assetPrefix: "/atlys",
};

export default nextConfig;
