import { afterAll, beforeAll, describe, expect, it } from "bun:test";
import { getDbClient } from "@/db/client";
import { samplesTable } from "@/db/schema";
import app from "@/index";
import { setupIntegrationEnv } from "../../helpers/env";

let env: Awaited<ReturnType<typeof setupIntegrationEnv>>["env"];
let dispose: () => Promise<void>;

beforeAll(async () => {
	const integration = await setupIntegrationEnv();
	env = integration.env;
	dispose = integration.dispose;

	const db = getDbClient(env.DB);
	await db.insert(samplesTable).values([
		{ id: "test-id-1", text: "Hello" },
		{ id: "test-id-2", text: "World" },
	]);
});

afterAll(async () => {
	await dispose();
});

describe("GET /api/v1/sample", () => {
	it("returns 200 with inserted samples", async () => {
		const response = await app.request("/api/v1/sample", {}, env);

		expect(response.status).toBe(200);
		const data = (await response.json()) as Array<{ text: string }>;
		expect(data).toHaveLength(2);
		expect(data[0]?.text).toBe("Hello");
	});
});

describe("POST /api/v1/sample", () => {
	it("returns 201 on valid input", async () => {
		const response = await app.request(
			"/api/v1/sample",
			{
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({ text: "New" }),
			},
			env,
		);

		expect(response.status).toBe(201);
	});

	it("returns 400 on empty text", async () => {
		const response = await app.request(
			"/api/v1/sample",
			{
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({ text: "" }),
			},
			env,
		);

		expect(response.status).toBe(400);
	});
});
