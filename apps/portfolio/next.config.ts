import type { NextConfig } from "next";
import analyzer from "@next/bundle-analyzer";
import { fileURLToPath } from "node:url";
import { dirname, resolve, relative } from "node:path";

const withAnalyzer = analyzer({ enabled: process.env.ANALYZE === "true" });

const projectDir = dirname(fileURLToPath(import.meta.url));
const analyticsSrc = resolve(projectDir, "../../packages/analytics/src");

const nextConfig: NextConfig = {
  allowedDevOrigins: ["192.168.0.119"],
  transpilePackages: ["@tabsircg/schemas", "@tabsircg/analytics"],
  turbopack: {
    resolveAlias: {
      "@tabsircg/analytics/middleware": relative(
        projectDir,
        resolve(analyticsSrc, "middleware/index.ts"),
      ),
    },
  },
  images: {
    remotePatterns: [
      { hostname: "media.tabsircg.com", protocol: "https" },
      { hostname: "placehold.co", protocol: "https" },
    ],
    qualities: [75, 100, 50, 25],
    minimumCacheTTL: 900,
  },
};

export default withAnalyzer(nextConfig);
