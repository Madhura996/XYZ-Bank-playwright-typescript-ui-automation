import { test, expect } from '@playwright/test';
import { HomePage } from '../page-objects/home-page';


test.beforeEach(async ({ page }) => {
    const homePage = new HomePage(page);
    await homePage.goToPage();
})


test('has title', async ({ page }) => {
    await expect(page).toHaveTitle('XYZ Bank');
});


test('go to customer login page', async ({ page }) => {
    const homePage = new HomePage(page);   
    await homePage.customerLoginButton.click();
    await expect(page.locator('#userSelect')).toBeVisible();
});


test('go to bank manager login page', async ({ page }) => {
    const homePage = new HomePage(page);  
    await homePage.bankManagerLoginButton.click();
    await expect(page.locator('[ng-click="addCust()"]')).toBeVisible();
    await expect(page.locator('[ng-click="openAccount()"]')).toBeVisible();
    await expect(page.locator('[ng-click="showCust()"]')).toBeVisible();
});
