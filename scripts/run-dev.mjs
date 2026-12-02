import { spawn } from "node:child_process";

const PORT = "3001";
process.env.NEXT_DEV_PORT = PORT;

const check = spawn("node", ["scripts/check-dev-port.mjs"], {
  stdio: "inherit",
  shell: process.platform === "win32",
  env: { ...process.env, NEXT_DEV_PORT: PORT },
});

check.on("exit", (code) => {
  if (code !== 0) process.exit(code ?? 1);
  const next = spawn("pnpm", ["exec", "next", "dev", "-p", PORT], {
    stdio: "inherit",
    shell: true,
    env: { ...process.env, NEXT_DEV_PORT: PORT },
  });
  next.on("exit", (c) => process.exit(c ?? 0));
});