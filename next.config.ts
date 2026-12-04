import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "anti-anthropic\\.vercel\\.app" }],
        destination: "https://www.anti-anthropic.com/:path*",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
