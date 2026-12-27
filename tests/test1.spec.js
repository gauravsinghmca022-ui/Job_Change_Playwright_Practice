import { test, expect } from "@playwright/test";

test.describe("Practice session", async () => {
  test.beforeEach("Lunch url", async ({ page }) => {
    await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
  });

  //Radio button

  test("Handle Radio Button", async ({ page }) => {
    const radioBtn3 = page
      .locator("label")
      .filter({ hasText: "Radio3" })
      .getByRole("radio");

    await radioBtn3.click();

    await expect(radioBtn3).toBeChecked();
  });
});
