const { test, expect } = require('@playwright/test');

test.describe.configure({ mode: 'Se ' }); //parallerl /serial ->> serial is like depends on methods

test('@Smoke should load homepage and check title', async ({ page }) => {
  await page.goto('https://testautomationpractice.blogspot.com/');
  await expect(page).toHaveTitle("Automation Testing Practice");
});

test('@Smoke should find the "Subscribe" button', async ({ page }) => {
  await page.goto('https://testautomationpractice.blogspot.com/');
  await expect(page).toHaveTitle("Automation Testing Practice");
});

test('@Smoke should fill and submit the contact form', async ({ page }) => {
  await page.goto('https://testautomationpractice.blogspot.com/');
  await expect(page).toHaveTitle("Automation Testing Practice");
 
  // Optionally, check for a success message or alert
});