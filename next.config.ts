import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  webpack: (config) => {
    config.resolve.alias['pdf-parse'] = 'pdf-parse/dist/node/cjs/index.cjs';
    return config;
  },
};

export default nextConfig;
