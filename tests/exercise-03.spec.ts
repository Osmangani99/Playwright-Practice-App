import {test,expect} from "@playwright/test"

test('Exercise 3: Complete a Registration Form', async ({page}) => {
    // Go to page
    await page.goto("module-2/exercise-3");
    //Fill text fields
    await page.locator("#firstName").fill("Osman");
    await page.locator("#lastName").fill("Gani");

    // Select dropdown option
    await page.locator("#country").selectOption("us");
    // Checkboxs
    await page.locator("#newsletter").click();
    await page.locator("#terms").click();
    // Reg submit button
    await page.locator("#register-btn").click();

    // verify success messsage 

    const successMsg = page.locator("#success-message");
    await expect(successMsg).toBeVisible();
    await expect(successMsg).toContainText("Registration Successful");

})