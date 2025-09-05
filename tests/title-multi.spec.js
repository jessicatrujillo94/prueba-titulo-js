
const {test, expect} = require('@playwright/test');

const casos= [
    //{name: "Caso 1", url: 'https://www.youtube.com/', esperado: 'Youtube'},
    { name: "Caso 1", url: 'https://www.youtube.com/', esperado: 'YouTube' },
    {name: "Caso 2", url: 'https://www.google.com/', esperado: 'Google'},
    {name: "Caso 3", url: 'https://www.wikipedia.com/', esperado: 'Wikipedia'},
    
];

for(const{name, url, esperado} of casos){
test (`valida el titulo correcto en ${name}`, async({page}) => {
    //abre la pagina youtube
    await page.goto(url);
    await sleep(3000)
    //verifica el titulo
    await expect(page).toHaveTitle(esperado);
});
}

function sleep(time){
    return new Promise((resolve) => setTimeout(resolve, time));
}