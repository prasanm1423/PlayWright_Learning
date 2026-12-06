import { test, expect } from "@playwright/test";

test("example.com has correct title", async ({ page }) => {
  await page.goto(
    "https://testautomationpractice.blogspot.com/p/playwrightpractice.html",
  );
  await expect(page).toHaveTitle(/Automation\s+Testing\s+Practice/);
});
