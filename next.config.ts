import "@/lib/env";
import { withPayload } from "@payloadcms/next/withPayload";
import type { NextConfig } from "next";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const dirname = path.dirname(__filename);

const nextConfig: NextConfig = {
  images: {
    dangerouslyAllowSVG: true,
    qualities: [25, 50, 70, 75, 100],
    localPatterns: [
      {
        pathname: "/api/media/file/**",
      },
      {
        pathname: "/images/**",
      },
    ],
    remotePatterns: [
      // WARN: REMOVE ON PROD
      {
        protocol: "https",
        hostname: "picsum.photos",
      },
      {
        protocol: "https",
        hostname: "pub-2867bd3a0e194e22bbafa60fd2e44f5f.r2.dev",
      },
    ],
  },
  webpack: (webpackConfig) => {
    webpackConfig.resolve.extensionAlias = {
      ".cjs": [".cts", ".cjs"],
      ".js": [".ts", ".tsx", ".js", ".jsx"],
      ".mjs": [".mts", ".mjs"],
    };

    return webpackConfig;
  },
  turbopack: {
    root: path.resolve(dirname),
  },
  allowedDevOrigins: ["dev.banana.com"],
  logging: {
    browserToTerminal: true,
  },
};

export default withPayload(nextConfig, { devBundleServerPackages: false });
