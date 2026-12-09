
import{test,expect} from "@playwright/test";
test("Verify error msg",async({page})=>{

    await page.goto("https://app.wingify.com/#/login");
    let emailField=page.locator("#login-username");
    await emailField.fill("shfhfh@gmail.com");

    let passwrdField=page.locator("#login-password");
       await passwrdField.fill("12345");

       let signInBtn=page.locator("#js-login-btn");
       await signInBtn.click();

       const errorMsg = page.locator("#js-notification-box-msg");
await expect(errorMsg).toContainText("Your email, password, IP address or location did not match");


});

test("Start a trial",async({page})=>{
    let email="simsm@gmail.com";

    await page.goto("https://app.wingify.com/#/login");
    let strtTriAlLink= page.locator("text=Start a free trial");
    await strtTriAlLink.click();
   let emailField=page.locator("#free-trial-step1-email");
   await emailField.fill(email);

   const errorMsg=page.getByText(/doesn.t look like a business domain/);
   await expect(errorMsg).toBeVisible();
   await expect(errorMsg).toContainText("gmail.com doesn't look like a business domain. Please use your business email.");
   



});