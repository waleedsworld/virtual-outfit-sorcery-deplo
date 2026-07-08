import { test, expect } from "@playwright/test";

test.describe("VirtualFit smoke", () => {
  test("landing page loads with hero and navigation", async ({ page }) => {
    await page.goto("/");
    await expect(page).toHaveTitle(/VirtualFit/i);
    // Hero headline.
    await expect(page.getByRole("heading", { name: /Virtual Try On/i }).first()).toBeVisible();
    // Primary nav links.
    await expect(page.getByRole("link", { name: "Try On", exact: true }).first()).toBeVisible();
  });

  test("navigates to the Try On page and shows upload areas", async ({ page }) => {
    await page.goto("/try-on");
    await expect(page).toHaveTitle(/VirtualFit/i);
    // Upload prompts rendered by UploadArea.
    await expect(page.getByText(/browse/i).first()).toBeVisible();
  });

  test("navigates to the Islamic Try On page", async ({ page }) => {
    await page.goto("/islamic-try-on");
    await expect(page).toHaveTitle(/VirtualFit/i);
    await expect(page.locator("body")).toBeVisible();
  });

  test("unknown route renders the 404 page", async ({ page }) => {
    await page.goto("/definitely-not-a-real-route");
    await expect(page.getByText("404")).toBeVisible();
    await expect(page.getByRole("link", { name: /Back to Home/i })).toBeVisible();
  });

  test("client-side navigation from home to Try On works", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("link", { name: "Try It Now" }).first().click();
    await expect(page).toHaveURL(/\/try-on$/);
    await expect(page.getByText(/browse/i).first()).toBeVisible();
  });
});
