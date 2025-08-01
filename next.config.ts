import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    domains: [],
    formats: ['image/avif', 'image/webp'],
  },
  env: {
    SITE_NAME: 'Righteous Repetitions',
    SITE_DESCRIPTION: 'Where Kingdom Fits Meet Holy Drip'
  },
  compress: true,
  poweredByHeader: false,
  reactStrictMode: true,
};

export default nextConfig;
