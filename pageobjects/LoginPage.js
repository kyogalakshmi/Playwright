class LoginPage{
constructor(page){
  this.page = page;  // so that we can use wherever
  this.signInbutton =this.page.locator("[value='Login']");// means belongs to loginpage class
  this.username =  this.page.locator("#userEmail");
  this.password =this.page.locator("#userPassword");
}
async LoginURL(){
   await this.page.goto("https://rahulshettyacademy.com/client/#/auth/login");
     
}
async validLogin(username,password){
     await this.username.fill(username);
     await this.password.fill(password);
     await this.signInbutton.click();
     await this.page.waitForLoadState('networkidle'); // wait for the page to load completely
    
 }
}
module.exports = {LoginPage};