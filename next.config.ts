import type { NextConfig } from "next";
import path from "node:path";
import { fileURLToPath } from "node:url";

const projectRoot = path.dirname(fileURLToPath(import.meta.url));

/** Dev-only: separate output per port so multiple `next dev` runs do not corrupt chunks. */
function distDir(): string | undefined {
  if (process.env.NODE_ENV === "production") {
    return undefined;
  }
  const port = process.env.NEXT_DEV_PORT ?? "3001";
  return `.next-${port}`;
}

const nextConfig: NextConfig = {
  reactStrictMode: true,
  distDir: distDir(),
  /** Standalone app root (avoids picking parent monorepo when both lockfiles exist). */
  outputFileTracingRoot: projectRoot,
};

export default nextConfig;