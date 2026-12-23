import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Optimize for better hydration
  poweredByHeader: false,
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "avatars.githubusercontent.com",
        pathname: "/u/29777714",
      },
    ],
  },
};

export default nextConfig;
