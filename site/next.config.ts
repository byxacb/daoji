import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  devIndicators: false,
  allowedDevOrigins: ["spent-told-allows-advertisers.trycloudflare.com", "*.trycloudflare.com"],
};

export default nextConfig;
