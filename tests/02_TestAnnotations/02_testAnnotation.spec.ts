import{test,expect} from "@playwright/test";

test.describe("Login",()=>{

    test("valid Login", async({page})=>{
        await page.goto("https://thetestingacademy.com/");

    });

    test("invalid login",async({page})=>{

        await page.goto("https://thetestingacademy.com/");

    })

});

test.only("only test case",async({page})=>{

    await page.goto("hrrps://google.com");
})

test.skip("skip test case",async({page})=>{

});

test.fixme("fixme test case",async({page})=>{
"will be fixed later";
})

test.fail("fail test case",async({page})=>{
    "this test case is expected to fail";
})