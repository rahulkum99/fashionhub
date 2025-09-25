import type { NextConfig } from "next";
import path from "path";

const nextConfig: NextConfig = {
  // Ensure Next uses this project as the root for tracing/builds
  outputFileTracingRoot: path.join(__dirname),
};

export default nextConfig;
