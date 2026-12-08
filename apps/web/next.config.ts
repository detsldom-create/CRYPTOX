import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: process.env.GITHUB_ACTIONS === "true" ? "/CRYPTOX" : undefined,
  assetPrefix: process.env.GITHUB_ACTIONS === "true" ? "/CRYPTOX" : undefined
};

export default nextConfig;
