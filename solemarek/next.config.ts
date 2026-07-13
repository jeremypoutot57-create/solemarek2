import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // All six routes are statically prerendered; the two Server Actions run on the Node runtime.
  poweredByHeader: false,
};

export default nextConfig;
