
import{expect,test} from "@playwright/test";
test("make appointment",async({page})=>{
    await page.goto("https://katalon-demo-cura.herokuapp.com/");
    let makeApp=page.locator("#btn-make-appointment");
    await makeApp.click();

    let usrName=page.locator("input[id='txt-username']");
    await usrName.fill("John Doe");

    let passwd=page.locator("//input[@id='txt-password']");
    await passwd.fill("ThisIsNotAPassword");

    let loginBtn=page.locator("//button[text()='Login']");
    await loginBtn.click();

    let makeAppHeader=page.locator("//h2[text()='Make Appointment']");
    await expect(makeAppHeader).toBeVisible();



});
