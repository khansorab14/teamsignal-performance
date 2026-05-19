import type { NextConfig } from "next";

import path from "path";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  /* config options here */
  sassOptions: {
    includePaths: [path.join(__dirname, "src")],
    additionalData: `
      @import "@/styles/config/mixin.scss";
      @import "@/styles/config/variables.scss";
    `,
  },
  images: {
    // 2. Updated to remotePatterns (modern standard)
    remotePatterns: [
      {
        protocol: "https",
        hostname: "team-signal.s3.amazonaws.com",
        // port: '5555', // or your specific port
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "d10y106mq0joo8.cloudfront.net",
        pathname: "/**",
      },
    ],
    formats: ["image/webp", "image/avif"], // 1. Ensure all formats are included
  },
};

export default nextConfig;
