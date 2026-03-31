import { sql } from "drizzle-orm";
import { integer, sqliteTable, text } from "drizzle-orm/sqlite-core";

/** Helper function to define a timestamp column */
const timestamp = (name: string) => integer(name, { mode: "timestamp" });

/** Helper function to get the current Unix epoch time */
const now = () => sql`(unixepoch())`;

/** `samples` table schema definition */
export const samplesTable = sqliteTable("samples", {
	/** UUIDv7 */
	id: text("id").primaryKey(),
	/** Free text */
	text: text("text").notNull(),
	/** Timestamp of user creation */
	createdAt: timestamp("created_at").notNull().default(now()),
});
