import type { D1Database } from "@cloudflare/workers-types";
import type { DrizzleD1Database } from "drizzle-orm/d1";
import { drizzle } from "drizzle-orm/d1";
import * as schema from "@/db/schema";

export type DbClient = DrizzleD1Database<typeof schema>;

export function getDbClient(d1: D1Database): DbClient {
	return drizzle(d1, { schema });
}
