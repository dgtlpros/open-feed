import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  transpilePackages: ["@open-feed/api", "@open-feed/zivvi-install"],
};

export default nextConfig;
