import net from "node:net";

const PORT = Number(process.env.NEXT_DEV_PORT ?? 3001);

function portListenable(port) {
  return new Promise((resolve) => {
    const server = net.createServer();
    server.unref();
    server.once("error", (err) => {
      resolve(err.code !== "EADDRINUSE");
    });
    server.once("listening", () => {
      server.close(() => resolve(true));
    });
    server.listen(port, "127.0.0.1");
  });
}

const ok = await portListenable(PORT);
if (!ok) {
  console.error(
    [
      "",
      `Port ${PORT} is already in use by another Next.js (or other) process.`,
      "",
      "ChunkLoadError / 404 on /_next/static/chunks/... usually means multiple",
      "`next dev` instances are sharing the same .next folder (3001, 3002, 3010, …).",
      "",
      "Fix:",
      "  1. Stop every `pnpm dev` / `next dev` terminal (Ctrl+C).",
      "  2. In Task Manager, end stray Node.js processes if ports stay busy.",
      "  3. From this project run:  pnpm dev:fresh",
      "  4. Use only http://localhost:3001 — do not start another port.",
      "",
    ].join("\n"),
  );
  process.exit(1);
}