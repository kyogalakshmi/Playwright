// utils/fixtures.js ->> is a global variable
 const base = require('@playwright/test');

exports.customtest=base.test.extend(
 {
 testdataforCart : {
    username: "yogalk@gmail.com",
    password: "Password@123",
    productName: "ADIDAS ORIGINAL"
 }
  }
)
 
  //Add more objects as needed


// exports.customtest = base;
// exports.testdataforCart = testdataforCart;