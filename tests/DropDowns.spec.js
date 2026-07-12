const{test,expect}= require('@playwright/test')
test('Handle dropdowns',async({page})=>{

    await page.goto('https://testautomationpractice.blogspot.com/');

  // multiple ways to select option from dropdown
    //await page.locator('#country').selectOption({label: 'India'}); //label/ visible text
    //await page.locator('#country').selectOption({value: 'uk'});
    //await page.locator('#country').selectOption('India');  //visible text
    //await page.locator('#country').selectOption({Index: 6});
    //await page.selectOption("#country",'India');

  //assertions
  //1. check number of options in dropdown  - approch 1
  //const options=await page.locator('#country option')
  //await expect(options).toHaveCount(10);

  //2. check number of options in dropdown  - approch 2
   //const options=await page.$$('#country option')
   //console.log("Number of options:", options.length)
   //await expect(options.length).toBe(10);


  //3. check presence of value in the dropdown  - approch 1
    const content=await page.locator('#country').textContent()
    await expect(content.includes('India')).toBeTruthy();



    await page.waitForTimeout(5000);
})