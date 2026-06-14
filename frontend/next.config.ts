import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  // allow allowed image domains
  images: {
    domains: ['drive.google.com'],
  },
};

export default nextConfig;
