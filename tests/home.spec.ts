import { test, expect } from '@playwright/test';
import { HomePage } from '../page-objects/home-page';
import {CustomerPage} from '../page-objects/customer/customer-page';
import { BankManagerPage } from '../page-objects/bank-manager/bank-manager-page';


test.beforeEach(async ({ page }) => {
    const homePage = new HomePage(page);
    await homePage.goToHomePage();
})


test('has title', async ({ page }) => {    
    await expect(page).toHaveTitle('XYZ Bank');
});


test('has all components', {tag: '@smoke'}, async ({ page }) => {
    const homePage = new HomePage(page);
    await expect(homePage.home).toBeVisible();
    await expect(homePage.appHeader).toHaveText('XYZ Bank');
    await expect(homePage.customerLoginButton).toBeVisible();
    await expect(homePage.bankManagerLoginButton).toBeVisible();
});


test('go to customer login page', {tag: ['@smoke', '@login']}, async ({ page }) => {
    const homePage = new HomePage(page);   
    await homePage.customerLoginButton.click();

    const customerPage = new CustomerPage(page);
    await expect(customerPage.selectName).toBeVisible();
});


test('go to bank manager login page', {tag: ['@smoke', '@login']}, async ({ page }) => {
    const homePage = new HomePage(page);  
    await homePage.bankManagerLoginButton.click();

    const bankManagerPage = new BankManagerPage(page);
    await expect(bankManagerPage.addCustomer).toBeVisible();
    await expect(bankManagerPage.openAccount).toBeVisible();
    await expect(bankManagerPage.customers).toBeVisible();
});
