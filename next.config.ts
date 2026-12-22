import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  images: {
    deviceSizes: [425, 800, 1280, 1600],
    // 31 days: give a photo a new filename when replacing it
    minimumCacheTTL: 2678400,
    qualities: [60, 75],
  },
};

export default nextConfig;
