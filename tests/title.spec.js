const { test, expect } = require('@playwright/test');

// Verifica que el título sea exactamente "YouTube"
test('valida el título exacto de YouTube', async ({ page }) => {
    //abre la pagina youtube
  await page.goto('https://www.youtube.com/');
  //verifica el titulo exacto
  await expect(page).toHaveTitle('YouTube');
});

// Verifica que el título contenga la palabra "YouTube" usando una expresión regular
test('valida que el título contenga "YouTube"', async ({ page }) => {
    //Abre la pagina youtube
  await page.goto('https://www.youtube.com/');
  await sleep(3000);
  //verifica la palabra
  await expect(page).toHaveTitle(/YouTube/);
});

function sleep(time){
    return new Promise((resolve) => setTimeout(resolve, time));
}
//test ('valida el titulo exacto', async({ page }) =>{
   
    //abre la pagina example.com
   // await page.goto('https://httpbin.org/');
    //verificacion del titulo exacto
   // await expect (page).toHaveTitle('httpbin.org');

//});
