import type { NextConfig } from "next";
import routes from "./src/data/routes.json";
const nextConfig: NextConfig = {
  output: "standalone",
  devIndicators: false,
  async rewrites() {
    const pageTwo = ["/tin-tuc", "/blogs/all"].flatMap((path) => [
      { source: path, has: [{ type: "query" as const, key: "page", value: "2" }], destination: `${path}/page-2` },
      { source: `${path}.html`, has: [{ type: "query" as const, key: "page", value: "2" }], destination: `${path}/page-2` },
    ]);
    return { beforeFiles: [...pageTwo, ...routes.filter((entry) => entry.path !== "/").map((entry) => ({ source: `${entry.path}.html`, destination: entry.path }))] };
  },
};
export default nextConfig;
