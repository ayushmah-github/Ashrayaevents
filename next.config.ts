import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Serve images as they are. Vercel's resizing service refused new images
    // with "402 Payment Required" (the plan's allowance ran out), which left
    // them blank. Remove this line if the plan is upgraded.
    unoptimized: true,
    // Placeholder imagery is served from Unsplash. Once real photos live in
    // /public you can remove these patterns.
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "*.supabase.co" }, // media uploaded via /admin
    ],
  },
};

export default nextConfig;
