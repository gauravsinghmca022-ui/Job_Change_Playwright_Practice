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

  //Handle Suggession Class Example
  test("Handle suggession Class Example", async ({ page }) => {
    const inputField = page.getByPlaceholder("Type to Select Countries");
    await inputField.fill("India");

    const countriesDropdown = page.locator(".ui-menu-item");

    //await page.waitForSelector(countriesDropdown);

    for (let i = 0; i <= countriesDropdown; i++) {
      let countryText = await countriesDropdown.nth(i).textContent();
      if (countryText?.trim() === "India") {
        await countryText.click();
        break;
      }
    }
    await expect(inputField).toHaveValue("India");
  });

  //Handle DropDown Example

  test("handle dropdown", async ({ page }) => {
    await page.selectOption("#dropdown-class-example", "Option2");

    await expect(page.locator("#dropdown-class-example")).toHaveValue(
      "option2",
    );
  });

});
