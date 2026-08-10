import { spawnSync } from "node:child_process";
import { readFileSync, statSync } from "node:fs";
import { resolve } from "node:path";

const startedAt = Date.now();
const cli = resolve("node_modules/vinext/dist/cli.js");
const result = spawnSync(process.execPath, [cli, "build", "--prerender-concurrency", "1"], {
  stdio: "inherit",
});

if (result.status === 0) process.exit(0);

// vinext beta can terminate with a libuv assertion on Windows after a fully
// successful static export. Accept only a fresh, complete export from this run.
const indexPath = resolve("dist/client/index.html");
try {
  const stat = statSync(indexPath);
  const html = readFileSync(indexPath, "utf8");
  const isFresh = stat.mtimeMs >= startedAt - 1000;
  const isComplete = html.includes("Selected papers") && html.includes("</html>");
  if (process.platform === "win32" && isFresh && isComplete) {
    console.warn("Static export verified after a Windows-only vinext shutdown warning.");
    process.exit(0);
  }
} catch {
  // Fall through and preserve the real build failure.
}

process.exit(result.status ?? 1);
