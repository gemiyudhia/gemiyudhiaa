import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  async redirects() {
    return [
      { source: '/achievements', destination: '/about-me', permanent: true },
    ];
  },
};

export default nextConfig;
