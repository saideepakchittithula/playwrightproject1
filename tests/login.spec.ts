const { test } = require('@playwright/test');

test('Demoblaze laptop order', async ({ page }) => {
  await page.goto('https://www.demoblaze.com/');
  await page.locator('a:has-text("Laptops")').click();
  await page.locator('a:has-text("MacBook Pro")').click();
  await page.locator('a:has-text("Add to cart")').click();
  page.on('dialog', async dialog => {
    await dialog.accept();
  });
  await page.waitForTimeout(2000);
  await page.locator('#cartur').click();
  await page.locator('button:has-text("Place Order")').click();
  
  await page.locator('#name').fill('Sai Deepak');
  await page.locator('#country').fill('India');
  await page.locator('#city').fill('Hyderabad');
  await page.locator('#card').fill('1234567812345678');
  await page.locator('#month').fill('02');
  await page.locator('#year').fill('2026');

  await page.locator('button:has-text("Purchase")').click();
  await page.locator('button:has-text("OK")').click();

});

