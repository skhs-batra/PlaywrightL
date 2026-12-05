
import{test,expect} from "@playwright/test"

test("basic",async({page})=>{
    await page.goto("https://thetestingacademy.com/");
    await expect(page).toHaveTitle(/TheTestingAcademy/);

}); 