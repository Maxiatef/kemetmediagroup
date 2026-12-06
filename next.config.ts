import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // sql.js loads a .wasm file at runtime: keep it as a normal Node package.
  serverExternalPackages: ["sql.js"],
};

export default nextConfig;
