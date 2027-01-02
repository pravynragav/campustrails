import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async rewrites() {
    return [
      {
        source: "/arcade",
        destination: "/arcade/index.html",
      },
      {
        source: "/arcade/",
        destination: "/arcade/index.html",
      },
      {
        source: "/arcade/:path((?!api/|assets/).*)",
        destination: "/arcade/index.html",
      },
      {
        source: "/campusrun",
        destination: "/campusrun/index.html",
      },
      {
        source: "/campusrun/",
        destination: "/campusrun/index.html",
      },
      {
        source: "/campusrun/:path((?!api/|assets/).*)",
        destination: "/campusrun/index.html",
      },
    ];
  },
};

export default nextConfig;
