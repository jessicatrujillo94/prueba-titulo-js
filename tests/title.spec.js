const { test, expect } = require('@playwright/test');

// Verifica que el título sea exactamente "YouTube"
test('valida el título exacto de YouTube', async ({ page }) => {
  await page.goto('https://www.youtube.com/');
  await expect(page).toHaveTitle('YouTube');
});

// Verifica que el título contenga la palabra "YouTube" usando una expresión regular
test('valida que el título contenga "YouTube"', async ({ page }) => {
  await page.goto('https://www.youtube.com/');
  await expect(page).toHaveTitle(/YouTube/);
});

//test ('valida el titulo exacto', async({ page }) =>{
   
    //abre la pagina example.com
   // await page.goto('https://httpbin.org/');
    //verificacion del titulo exacto
   // await expect (page).toHaveTitle('httpbin.org');

//});
