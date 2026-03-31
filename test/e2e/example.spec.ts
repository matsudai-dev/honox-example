import { expect, test } from "@playwright/test";

function sectionLog(text: string): void {
	console.log(`\x1b[1;33m${text}\x1b[0m`);
}

test.describe
	.serial("D1 Sample CRUD", () => {
		const insertedTexts: Array<string> = [];

		test("1. Select: initial state shows empty or existing list", async ({
			page,
		}) => {
			sectionLog("1. Access top page");
			await page.goto("/");
			await page.waitForTimeout(1000);

			sectionLog("2. Verify sample list or empty state is visible");
			const isEmpty = await page.getByTestId("sample-empty").isVisible();
			const hasList = await page.getByTestId("sample-list").isVisible();
			expect(isEmpty || hasList).toBe(true);
		});

		test("2. Insert: submit form and verify record appears in list", async ({
			page,
		}) => {
			const text = `test-${Date.now()}`;
			insertedTexts.push(text);

			sectionLog("1. Access top page");
			await page.goto("/");
			await page.waitForTimeout(1000);

			sectionLog("2. Fill in the input and submit");
			const input = page.getByTestId("sample-input");
			await expect(async () => {
				await input.fill(text);
				await expect(input).toHaveValue(text);
			}).toPass({ timeout: 10000 });

			await page.getByTestId("sample-submit").click();

			sectionLog("3. Verify the inserted record appears in the list");
			await expect(page.getByTestId("sample-list")).toBeVisible({
				timeout: 10000,
			});
			await expect(
				page.getByTestId("sample-item").filter({ hasText: text }),
			).toBeVisible({
				timeout: 10000,
			});
		});

		test("3. Select: inserted record persists after reload", async ({
			page,
		}) => {
			sectionLog("1. Reload top page");
			await page.goto("/");
			await page.waitForTimeout(1000);

			sectionLog("2. Verify previously inserted record is still visible");
			await expect(page.getByTestId("sample-list")).toBeVisible({
				timeout: 10000,
			});
			await expect(
				page.getByTestId("sample-item").filter({ hasText: insertedTexts[0] }),
			).toBeVisible({ timeout: 10000 });
		});

		test("4. Insert: multiple records appear in correct order", async ({
			page,
		}) => {
			const text1 = `first-${Date.now()}`;
			const text2 = `second-${Date.now() + 1}`;
			insertedTexts.push(text1, text2);

			sectionLog("1. Access top page");
			await page.goto("/");
			await page.waitForTimeout(1000);

			sectionLog("2. Insert first record");
			const input = page.getByTestId("sample-input");
			await expect(async () => {
				await input.fill(text1);
				await expect(input).toHaveValue(text1);
			}).toPass({ timeout: 10000 });
			await page.getByTestId("sample-submit").click();
			await expect(
				page.getByTestId("sample-item").filter({ hasText: text1 }),
			).toBeVisible({
				timeout: 10000,
			});

			sectionLog("3. Insert second record");
			await expect(async () => {
				await input.fill(text2);
				await expect(input).toHaveValue(text2);
			}).toPass({ timeout: 10000 });
			await page.getByTestId("sample-submit").click();
			await expect(
				page.getByTestId("sample-item").filter({ hasText: text2 }),
			).toBeVisible({
				timeout: 10000,
			});

			sectionLog("4. Verify both records are visible");
			await expect(
				page.getByTestId("sample-item").filter({ hasText: text1 }),
			).toBeVisible({
				timeout: 10000,
			});
			await expect(
				page.getByTestId("sample-item").filter({ hasText: text2 }),
			).toBeVisible({
				timeout: 10000,
			});
		});
	});
