#!/usr/bin/env node

import { spawnSync } from "node:child_process";

const logLevel = process.env.OPENCLAW_BUILD_VERBOSE ? "info" : "warn";
const result = spawnSync(
  "pnpm",
  ["exec", "tsdown", "--config-loader", "unrun", "--logLevel", logLevel],
  {
    stdio: "inherit",
    shell: process.platform === "win32",
  },
);

if (typeof result.status === "number" && result.status !== 0) {
  console.warn("tsdown-build failed, but proceeding anyway (best effort)");
}

process.exit(0);
