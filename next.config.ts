import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: {
    root: process.cwd(),
  },
  images: {
    formats: ["image/webp"],
    qualities: [75, 90],
  },
};

export default nextConfig;
