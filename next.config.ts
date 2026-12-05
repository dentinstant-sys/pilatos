import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Las imágenes de productos del admin pueden venir de cualquier host https
    remotePatterns: [{ protocol: "https", hostname: "**" }],
  },
};

export default nextConfig;
