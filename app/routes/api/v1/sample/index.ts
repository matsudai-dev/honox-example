import { sValidator } from "@hono/standard-validator";
import { z } from "zod/v4";
import { getDbClient } from "@/db/client";
import { samplesTable } from "@/db/schema";
import { generateUuidv7 } from "@/utils/crypto/server";
import { createHonoApp } from "@/utils/factory/hono";

const jsonValidator = sValidator(
	"json",
	z.object({
		text: z.string().min(1),
	}),
	(result, c) => {
		if (!result.success) {
			return c.body(null, 400);
		}
	},
);

const GET = createHonoApp().get("/", async (c) => {
	const db = getDbClient(c.env.DB);

	const samples = await db
		.select({
			text: samplesTable.text,
			createdAt: samplesTable.createdAt,
		})
		.from(samplesTable)
		.limit(100);

	return c.json(samples, 200);
});

const POST = createHonoApp().post("/", jsonValidator, async (c) => {
	const { text } = c.req.valid("json");
	const id = generateUuidv7();

	const db = getDbClient(c.env.DB);

	await db.insert(samplesTable).values({ id, text });

	return c.body(null, 201);
});

const route = createHonoApp().route("/", GET).route("/", POST);

export default route;
