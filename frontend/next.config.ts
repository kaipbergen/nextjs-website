import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  assetPrefix:
    process.env.NODE_ENV === "production" ? "/nextjs-website/" : "",
  basePath:
    process.env.NODE_ENV === "production" ? "/nextjs-website" : "",
};

export default nextConfig;