import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // sql.js loads a .wasm file at runtime: keep it as a normal Node package.
  serverExternalPackages: ["sql.js"],
  // Ship the SQLite engine (.wasm) with every server route that reads the blog database.
  outputFileTracingIncludes: {
    "/": ["./node_modules/sql.js/dist/sql-wasm.wasm"],
    "/insights": ["./node_modules/sql.js/dist/sql-wasm.wasm"],
    "/insights/[slug]": ["./node_modules/sql.js/dist/sql-wasm.wasm"],
    "/api/admin/**": ["./node_modules/sql.js/dist/sql-wasm.wasm"],
  },
};

export default nextConfig;
