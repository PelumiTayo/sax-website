import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // WebP only: AVIF is a little smaller but takes seconds to encode on the first
  // visit, which leaves photographs blank for whoever arrives first.
  images: { formats: ["image/webp"] },
};

export default nextConfig;
