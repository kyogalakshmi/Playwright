const { customtest, testdataforCart } = require('../utils/fixtures');
const { POManager } = require('../pageobjects/POManager');

//JSON -> String -> Java script Objcts

/*
Fixtures can be set for only one set of validation 
Page ,browser are fixtures and we can have a custom fixtures as well
whereas JSON file can be used for multiple sets of data

*/
// ********************Fixture for Client App E2E tests*****************************for(const data of testdataforCart) 

   // Loop over each data set and create a test

  customtest("@Webst Client App login ", async ({ page,testdataforCart }) => {
    const poManager = new POManager(page);
    const loginPage = poManager.getLoginPage();

    await loginPage.LoginURL();
    await loginPage.validLogin(testdataforCart.username, testdataforCart.password);

    const dashboardpage = poManager.getDashboardPage();
    await dashboardpage.searchProductAddCart(testdataforCart.productName);
    console.log(testdataforCart.productName + " added to cart successfully ");

    await dashboardpage.navigateToCart();
  });
