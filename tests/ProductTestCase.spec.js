import { test, expect } from '@playwright/test'
import HomePage from '../Pages/HomePg'
import getPriceNumber from '../config/Helper'

test('Verify that the total price updates correctly when the product quantity is increased', 
  async ({ page,context }) => {
     test.slow()
     const HomePG = new HomePage(page);
     await HomePG.OpenUrl()
     const WomenSection = await HomePG.gotoWomenTopSection();
     await WomenSection.SortProduct();
     const valoffirstprd = await WomenSection.getProductVal()
     console.log(valoffirstprd)
     const gotoItem = await WomenSection.gotoProductPage();
    await gotoItem.Additem();
    const cartPage = await gotoItem.gotoCartPG()
    const finalval = await cartPage.Increquantiygetvalue()
    console.log(finalval)

    let finalvalue = getPriceNumber(finalval)

    expect(cartPage.valueareSame(getPriceNumber(valoffirstprd),finalvalue)).toBeTruthy()
})

test('Verify that product can sort', async ({ page}) => {
  test.slow()
    const HomePG = new HomePage(page);
     await HomePG.OpenUrl()
     const WomenSection = await HomePG.gotoWomenTopSection();
     const Product1 = await WomenSection.getProductVal()
     console.log(Product1)
     await WomenSection.SortProduct();
     const product2 = await WomenSection.getProductVal()
     console.log(product2)
     expect(await WomenSection.checkvalueBigorNot(getPriceNumber(Product1),getPriceNumber(product2))).toBeTruthy();

  })

test('Verify that product can add to cart', async ({ page}) => {
  test.slow()
    const HomePG = new HomePage(page);
     await HomePG.OpenUrl()
     const WomenSection = await HomePG.gotoWomenTopSection();
     await WomenSection.SortProduct();
      const gotoItem = await WomenSection.gotoProductPage();
    await gotoItem.Additem();
    const cartPage = await gotoItem.gotoCartPG()
    await expect(await cartPage.checkproduct()).toBeTruthy();


})

test('Verify that product can remove', async ({ page}) => {
  test.slow()
    const HomePG = new HomePage(page);
     await HomePG.OpenUrl()
     const WomenSection = await HomePG.gotoWomenTopSection();
     await WomenSection.SortProduct();
      const gotoItem = await WomenSection.gotoProductPage();
    await gotoItem.Additem();
    const cartPage = await gotoItem.gotoCartPG()
    await cartPage.removeitem();
    await expect(await cartPage.checkproduct()).toBeFalsy();


})


// function getPriceNumber(priceString) {
//   // \d+ finds the first group of digits
//   const match = priceString.match(/\d+/); 
  
//   // If a match is found, convert to Number, else return 0
//   return match ? Number(match[0]) : 0;
// }