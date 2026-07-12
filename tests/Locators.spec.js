const{test,expect}=require('@playwright/test')

test('Locators',async ({page})=>{

    await page.goto('https://www.demoblaze.com/');
    // click on login button    - property
    //await page.locator('id=login2').click()
    await page.click('id=login2')

    //provide username  -css
    //await page.locator('#loginusername').fill("sita")
    await page.fill('#loginusername','sita13')
    //await page.type('#loginusername','sita13')     // instead of fill we can use type
     
    //provide username  -css
    await page.fill("input[id='loginpassword']",'Test@123')

    //click on login button
    await page.click("//button[normalize-space()='Log in']")

    // verify logout link
   const logoutlink= await page.locator("//a[normalize-space()='Log out']")
     
    await expect(logoutlink).toBeVisible();

    await page.close()
    




})