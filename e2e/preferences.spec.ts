import { expect, test } from "@playwright/test";
import en from "../messages/en-CA.json";
import fr from "../messages/fr-CA.json";

test.use({ locale: "fr-CA", colorScheme: "dark" });

test("defaults to English and light and remembers choices from the homepage", async ({ page }) => {
  const response = await page.goto("/");
  expect(response?.status()).toBe(200);
  await expect(page).toHaveURL(/\/$/);
  await expect(page.getByRole("heading", { level: 1, name: en.landing.tagline })).toBeVisible();
  await expect(page.locator("html")).toHaveAttribute("lang", "en-CA");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  await expect(page.locator("#appearance")).toHaveValue("light");
  await expect(page.locator("#language")).toHaveValue("en-CA");

  await page.locator("#appearance").selectOption("dark");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await page.locator("#language").selectOption("fr-CA");
  await expect(page).toHaveURL(/\/fr-CA$/);
  await expect(page.getByRole("heading", { level: 1, name: fr.landing.tagline })).toBeVisible();

  await page.goto("/");
  await expect(page.locator("html")).toHaveAttribute("lang", "fr-CA");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await expect(page.locator("#appearance")).toHaveValue("dark");
  await expect(page.locator("#language")).toHaveValue("fr-CA");

  await page.locator("#language").selectOption("en-CA");
  await expect(page).toHaveURL(/\/en-CA$/);
  await page.goto("/");
  await expect(page.locator("html")).toHaveAttribute("lang", "en-CA");
});

test("defaults legacy sign-in to English and keeps explicit French sign-in links", async ({ page }) => {
  await page.goto("/auth/sign-in");
  await expect(page).toHaveURL(/\/en-CA\/auth\/sign-in$/);

  await page.goto("/auth/sign-in?locale=fr-CA");
  await expect(page).toHaveURL(/\/fr-CA\/auth\/sign-in$/);
});

test("preserves the case return path when changing the sign-in language", async ({ page }) => {
  await page.goto("/cases");
  await expect(page).toHaveURL(/\/en-CA\/auth\/sign-in\?next=%2Fen-CA%2Fcases$/);

  await page.locator("#language").selectOption("fr-CA");
  await expect(page).toHaveURL(/\/fr-CA\/auth\/sign-in\?next=%2Ffr-CA%2Fcases$/);
});
