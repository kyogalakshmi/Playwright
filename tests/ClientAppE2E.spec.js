const { test, expect } = require('@playwright/test');
const {POManager} = require('../pageobjects/POManager');
//JSON -> String -> Java script Objcts

const dataset =JSON.parse(JSON.stringify(require("../utils/addtocartdata.json")));
for(const data of dataset) 
  {
  test(`@Webst Client App login for ${data.productName}`, async ({ page }) => { // tilt ` button
   //js file- Login js, DashboardPage
   
   
   const poManager = new POManager(page);
  // Login Page
  
  const loginPage = poManager.getLoginPage();
  

     await loginPage.LoginURL();
     await loginPage.validLogin(data.username,data.password);
   
 
   //DashboardPage till add to cart

   const dashboardpage = poManager.getDashboardPage();
   await dashboardpage.searchProductAddCart(data.productName);
   console.log(dataset.productName+" added to cart successfully ");
   
   await dashboardpage.navigateToCart();
    



   
   //const count = await products.count();
//    for (let i = 0; i < count; ++i) {
//       if (await products.nth(i).locator("b").textContent() === productName) {
//          //add to cart
//          await products.nth(i).locator("text= Add To Cart").click();
//          break;
//       }
//    }
 
//    await page.locator("[routerlink*='cart']").click();
//    //await page.pause();
 
//    await page.locator("div li").first().waitFor();
//    const bool = await page.locator("h3:has-text('ZARA COAT 3')").isVisible();
//    expect(bool).toBeTruthy();
//    await page.locator("text=Checkout").click();
 
//    await page.locator("[placeholder*='Country']").pressSequentially("ind");
//    const dropdown = page.locator(".ta-results");
//    await dropdown.waitFor();
//    const optionsCount = await dropdown.locator("button").count();
//    for (let i = 0; i < optionsCount; ++i) {
//       const text = await dropdown.locator("button").nth(i).textContent();
//       if (text === " India") {
//          await dropdown.locator("button").nth(i).click();
//          break;
//       }
//    }
 
//    expect(page.locator(".user__name [type='text']").first()).toHaveText(email);
//    await page.locator(".action__submit").click();
//    await expect(page.locator(".hero-primary")).toHaveText(" Thankyou for the order. ");
//    const orderId = await page.locator(".em-spacer-1 .ng-star-inserted").textContent();
//    console.log(orderId);
 
//    await page.locator("button[routerlink*='myorders']").click();
//    await page.locator("tbody").waitFor();
//    const rows = await page.locator("tbody tr");
 
 
//    for (let i = 0; i < await rows.count(); ++i) {
//       const rowOrderId = await rows.nth(i).locator("th").textContent();
//       if (orderId.includes(rowOrderId)) {
//          await rows.nth(i).locator("button").first().click();
//          break;
//       }
//    }
//    const orderIdDetails = await page.locator(".col-text").textContent();
//    expect(orderId.includes(orderIdDetails)).toBeTruthy();
 
},3000);
}

