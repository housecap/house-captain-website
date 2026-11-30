import type { NextConfig } from "next";

const repo = "house-captain-website";
const isGithubPages = process.env.GITHUB_PAGES === "true";
const basePath = isGithubPages ? `/${repo}` : "";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  basePath: basePath || undefined,
  assetPrefix: basePath || undefined,
  images: {
    unoptimized: true,
  },
  reactCompiler: true,
  sassOptions: {
    additionalData: `$base-path: "${basePath}";`,
  },
};

export default nextConfig;
