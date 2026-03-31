import { readFileSync, rmSync } from "node:fs";
import { resolve } from "node:path";
import type { Env } from "hono";
import { getDbClient } from "@/db/client";
import { samplesTable } from "@/db/schema";
import { getPlatformProxy } from "wrangler";

const PERSIST_PATH = ".wrangler/test-e2e";
const MINIFLARE_PERSIST_PATH = `${PERSIST_PATH}/v3`;
const MIGRATIONS_DIR = resolve("app/db/drizzle");

interface MigrationJournal {
	entries: Array<{ tag: string }>;
}

rmSync(PERSIST_PATH, { recursive: true, force: true });

const proxy = await getPlatformProxy<Env["Bindings"]>({
	persist: { path: MINIFLARE_PERSIST_PATH },
});

const journal: MigrationJournal = JSON.parse(
	readFileSync(resolve(MIGRATIONS_DIR, "meta/_journal.json"), "utf-8"),
);

for (const entry of journal.entries) {
	const sql = readFileSync(
		resolve(MIGRATIONS_DIR, `${entry.tag}.sql`),
		"utf-8",
	);
	const statements = sql
		.split(";")
		.map((s) => s.trim())
		.filter((s) => s.length > 0);

	for (const stmt of statements) {
		await proxy.env.DB.prepare(stmt).run();
	}
}

const db = getDbClient(proxy.env.DB);
await db.insert(samplesTable).values([
	{ id: "e2e-seed-1", text: "E2E Seed 1" },
	{ id: "e2e-seed-2", text: "E2E Seed 2" },
]);

await proxy.dispose();
