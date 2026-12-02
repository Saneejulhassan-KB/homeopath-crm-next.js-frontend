import { spawn } from "node:child_process";

const PORT = "3001";

const clean = spawn("node", ["scripts/clean-next-dirs.mjs"], {
  stdio: "inherit",
  shell: process.platform === "win32",
});

clean.on("exit", () => {
  const fresh = spawn("node", ["scripts/run-dev.mjs"], {
    stdio: "inherit",
    shell: process.platform === "win32",
    env: { ...process.env, NEXT_DEV_PORT: PORT },
  });
  fresh.on("exit", (c) => process.exit(c ?? 0));
});