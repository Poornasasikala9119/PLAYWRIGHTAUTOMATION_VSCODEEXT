import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  
  await page.getByRole('link', { name: 'Automation Testing Practice Automation Testing Practice https://' }).click();
  await page.getByLabel('Colors:').selectOption('red');
  await page.getByText('Date Picker 1 (mm/dd/yyyy):').click();
  await page.getByLabel('Sorted List:').selectOption('rabbit');
  await page.getByText('Sorted List:').click();
  await page.getByText('Sorted List:').click();
  await page.locator('.column-center-inner').click();
  
  await page.getByText('Country:').click();
  await page.getByLabel('Country:').selectOption('canada');
  await page.getByLabel('Country:').selectOption('india');
  await page.getByText('Days:').click();
  await page.getByRole('checkbox', { name: 'Sunday' }).check();
  await page.getByRole('checkbox', { name: 'Saturday' }).check();
  await page.getByText('Days: Sunday Monday Tuesday').click();
  await page.getByRole('checkbox', { name: 'Thursday' }).check();
  await page.getByText('Days: Sunday Monday Tuesday').click();
  await page.getByRole('checkbox', { name: 'Tuesday' }).check();
  await page.getByText('Days: Sunday Monday Tuesday').click();

  await page.getByLabel('Colors:').selectOption('green');
  await page.getByText('Colors: Red Blue Green Yellow').click();
  await page.getByLabel('Colors:').selectOption('blue');
  await page.getByLabel('Colors:').selectOption('yellow');


  await page.getByLabel('Sorted List:').selectOption('giraffe');
  await page.getByText('Sorted List:').click();
  await page.getByText('Sorted List: Cat Cheetah Deer').click();
  await page.getByLabel('Sorted List:').selectOption('lion');
  await page.getByLabel('Sorted List:').selectOption('rabbit');
  await page.getByText('Sorted List: Cat Cheetah Deer').click();
  await page.getByLabel('Sorted List:').selectOption('lion');


  await page.getByText('Date Picker 1 (mm/dd/yyyy):').click();
  await page.getByRole('link', { name: '15' }).click();
  await page.locator('#datepicker').click();
  await page.getByText('Date Picker 1 (mm/dd/yyyy):').click();
  await page.getByText('Date Picker 1 (mm/dd/yyyy):').click();
  await page.locator('#datepicker').click();
  await page.getByText('Date Picker 1 (mm/dd/yyyy):').click();
  await page.getByText('Date Picker 2 (dd/mm/yyyy) :').click();
  await page.getByText('Date Picker 1 (mm/dd/yyyy):').click();
  await page.getByRole('link', { name: '14' }).click();


  await page.locator('#datepicker').click();
  await page.locator('#ui-datepicker-div').getByRole('link', { name: '1', exact: true }).click();
  await page.getByText('Date Picker 1 (mm/dd/yyyy):').click();
  await page.locator('#post-body-1307673142697428135').getByRole('button', { name: 'Submit' }).click();
  await page.locator('#post-body-1307673142697428135').getByRole('button', { name: 'Submit' }).click();
  await page.locator('.column-center-inner').click();
  await page.getByRole('textbox', { name: 'Enter Name' }).click();
  await page.getByRole('textbox', { name: 'Enter EMail' }).click();
  await page.getByRole('textbox', { name: 'Enter Phone' }).click();
  await page.getByRole('textbox', { name: 'Enter Name' }).click();
  await page.getByRole('textbox', { name: 'Enter Name' }).fill('sita');
  await page.getByRole('textbox', { name: 'Enter Name' }).click();
  await page.getByRole('textbox', { name: 'Enter Name' }).click();
  await page.getByRole('textbox', { name: 'Enter EMail' }).click();
  await page.getByRole('textbox', { name: 'Enter Phone' }).click();
  await page.getByRole('textbox', { name: 'Enter Phone' }).fill('3576875898');
  await page.getByRole('textbox', { name: 'Enter Phone' }).click();
  await page.getByRole('textbox', { name: 'Address:' }).click();
  await page.getByRole('textbox', { name: 'Address:' }).click();
  await page.getByRole('textbox', { name: 'Address:' }).fill('sita@gmail.com');
  await page.getByRole('textbox', { name: 'Address:' }).click();


  await page.getByRole('radio', { name: 'Female' }).check();

  await page.getByText('Gender: Male Female').click();
  await page.getByRole('checkbox', { name: 'Monday' }).check();
  await page.getByRole('checkbox', { name: 'Saturday' }).uncheck();
  await page.getByRole('checkbox', { name: 'Tuesday' }).uncheck();
  await page.getByRole('checkbox', { name: 'Wednesday' }).uncheck();
  await page.getByRole('checkbox', { name: 'Thursday' }).uncheck();
  await page.getByRole('checkbox', { name: 'Saturday' }).check();


  await page.getByText('Country: United States Canada').click();
  await page.locator('div').filter({ hasText: 'GUI Elements Form Elements' }).nth(5).click();
  await page.getByText('Country: United States Canada').click();
  await page.getByLabel('Country:').selectOption('japan');
  await page.getByLabel('Country:').selectOption('india');
  await page.getByText('Country: United States Canada').click();


  await page.getByLabel('Colors:').selectOption('white');
  await page.getByText('Colors: Red Blue Green Yellow').click();
  await page.getByLabel('Colors:').selectOption('red');


  await page.getByLabel('Sorted List:').selectOption('elephant');
  await page.getByText('Sorted List: Cat Cheetah Deer').click();
  await page.getByLabel('Sorted List:').selectOption('dog');
  await page.getByLabel('Sorted List:').selectOption('elephant');
  await page.getByLabel('Sorted List:').click();
  await page.getByLabel('Sorted List:').selectOption('giraffe');
  await page.getByLabel('Sorted List:').selectOption('rabbit');


  await page.getByText('Date Picker 1 (mm/dd/yyyy):').click();
  await page.getByRole('link', { name: '30' }).click();
  await page.getByText('Date Picker 1 (mm/dd/yyyy):').click();


  await page.locator('#datepicker').click();
  await page.locator('#datepicker').click();
  await page.locator('#txtDate').click();
  await page.getByRole('link', { name: '21' }).click();
  await page.getByText('Date Picker 3: (Select a Date').click();
  await page.getByPlaceholder('Start Date').fill('2026-04-16');
  await page.getByPlaceholder('End Date').fill('2026-04-21');


  await page.locator('#post-body-1307673142697428135').getByRole('button', { name: 'Submit' }).click();
  await page.locator('#post-body-1307673142697428135').getByRole('button', { name: 'Submit' }).click();
  await page.locator('#singleFileInput').click();

  await page.getByRole('button', { name: 'Upload Single File' }).click();
  await page.getByText('Static Web Table BookName').click();
  await page.getByRole('cell', { name: 'Learn Selenium' }).click();
  await page.getByRole('heading', { name: 'Dynamic Web Table' }).click();
  await page.getByText('Section 1 This is a paragraph').click();
  await page.getByText('Section 2 This is a paragraph').click();
  await page.getByText('Section 1 This is a paragraph in Section 1. Submit Section 2 This is a').click();
});