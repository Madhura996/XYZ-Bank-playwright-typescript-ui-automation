import { test, expect } from '@playwright/test';
import { HomePage } from '../page-objects/home-page';
import { CustomerPage } from '../page-objects/customer/customer-page';
import { BankManagerPage } from '../page-objects/bank-manager/bank-manager-page';
import { BankManagerLayout } from '../page-objects/bank-manager/bank-manager-layout';
import { BankManagerAddCustomerPage } from '../page-objects/bank-manager/bank-manager-add-customer-page';
import { BankManagerOpenAccountPage } from '../page-objects/bank-manager/bank-manager-open-account-page';
import { BankManagerCustomersPage } from '../page-objects/bank-manager/bank-manager-customers-page';


test.beforeEach(async ({ page }) => {
    const homePage = new HomePage(page);
    await homePage.goToHomePage();
})


test('add customer', async ({ page }) => {
    test.slow();
    const homePage = new HomePage(page);
    await homePage.bankManagerLoginButton.click();

    const bankManagerPage = new BankManagerPage(page);
    await bankManagerPage.addCustomer.click();

    const addCustomerPage = new BankManagerAddCustomerPage(page);
    await addCustomerPage.firstName.fill('John');
    await addCustomerPage.lastName.fill('Doe');
    await addCustomerPage.postCode.fill('12345');

    const customerID = BankManagerLayout.totalCustomers + 1;
    page.on('dialog', async dialog => {
        expect(dialog.message()).toEqual(`Customer added successfully with customer id :${customerID}`);
        await dialog.accept();
    })
    await addCustomerPage.addCustomer.click();

    await bankManagerPage.openAccount.click();
    const openAccount = new BankManagerOpenAccountPage(page);
    await openAccount.customerName.selectOption('John Doe');
    expect(await openAccount.customerName.inputValue()).toEqual(`${customerID}`);
    expect(await openAccount.customerName.innerText()).toContain('John Doe');

    await bankManagerPage.customers.click();
    const customersPage = new BankManagerCustomersPage(page);
    await customersPage.searchCustomer.fill('John');

});
