import { randomBytes } from "node:crypto";
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { parse } from "dotenv";
import EmbeddedPostgres from "embedded-postgres";

process.umask(0o077);
const file = existsSync(".env") ? ".env" : ".env.example";
let contents = readFileSync(file, "utf8");
function ensure(key, value) {
  if (parse(contents)[key]) return;
  const line = new RegExp("^" + key + "=.*$", "m");
  contents = line.test(contents)
    ? contents.replace(line, key + "=" + value)
    : contents + "\n" + key + "=" + value + "\n";
}
ensure("JWT_SECRET", randomBytes(48).toString("hex"));
ensure("DATABASE_URL", `postgresql://hireflow:${randomBytes(32).toString("hex")}@127.0.0.1:55432/postgres`);
const url = new URL(parse(contents).DATABASE_URL);
if (url.hostname !== "127.0.0.1" || url.port !== "55432" || url.username !== "hireflow" || !url.password) {
  throw new Error("db:local requires a blank DATABASE_URL or the generated local connection.");
}
writeFileSync(".env", contents, { mode: 0o600 });
const pg = new EmbeddedPostgres({
  databaseDir: ".local-db",
  user: url.username,
  password: url.password,
  port: Number(url.port),
  persistent: true,
  authMethod: "scram-sha-256",
  postgresFlags: ["-h", url.hostname, "-k", ""],
  autoRehydrateSymlinks: true,
  onLog: () => {},
});
if (!existsSync(".local-db/PG_VERSION")) await pg.initialise();
await pg.start();
console.log("HireFlow database ready. Leave this terminal running.");
