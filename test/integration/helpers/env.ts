import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import type { Env } from "hono";
import { getPlatformProxy } from "wrangler";

const MIGRATIONS_DIR = resolve("app/db/drizzle");

interface MigrationJournal {
	entries: Array<{ tag: string }>;
}

interface IntegrationEnv {
	env: Env["Bindings"];
	dispose: () => Promise<void>;
}

export async function setupIntegrationEnv(): Promise<IntegrationEnv> {
	const proxy = await getPlatformProxy<Env["Bindings"]>({ persist: false });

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

	return { env: proxy.env, dispose: () => proxy.dispose() };
}
