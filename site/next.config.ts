import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  devIndicators: false,
  allowedDevOrigins: ["spent-told-allows-advertisers.trycloudflare.com", "*.trycloudflare.com"],
  async redirects() {
    return [
      { source: "/shiguang", destination: "/today", permanent: false },
      { source: "/design", destination: "/", permanent: false },
      { source: "/lab", destination: "/route", permanent: false },
      { source: "/lab/:path*", destination: "/route", permanent: false },
    ];
  },
};

export default nextConfig;
