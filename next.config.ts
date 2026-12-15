import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  compress: true,
  async rewrites() {
    // Serve the single portfolio page for section links, including on refresh.
    return [
      "/about",
      "/projects",
      "/experience",
      "/skills",
      "/engagements",
      "/certifications",
      "/contact",
    ].map(source => ({ source, destination: "/" }));
  },
};

export default nextConfig;
