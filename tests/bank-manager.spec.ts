import { test, expect } from '@playwright/test';
import { HomePage } from '../page-objects/home-page';
import { CustomerPage } from '../page-objects/customer/customer-page';
import { CustomerAccountPage } from '../page-objects/customer/customer-account-page';
import { BankManagerPage } from '../page-objects/bank-manager/bank-manager-page';
import { BankManagerLayout } from '../page-objects/bank-manager/bank-manager-layout';
import { BankManagerAddCustomerPage } from '../page-objects/bank-manager/bank-manager-add-customer-page';
import { BankManagerOpenAccountPage } from '../page-objects/bank-manager/bank-manager-open-account-page';
import { BankManagerCustomersPage } from '../page-objects/bank-manager/bank-manager-customers-page';


test.beforeEach(async ({ page }) => {
    const homePage = new HomePage(page);
    await homePage.goToHomePage();
})


test('add customer e2e test', async ({ page }) => {
    test.slow();

    // Click on Bank Manager Login button on home page
    const homePage = new HomePage(page);
    await homePage.bankManagerLoginButton.click();

    // Click on Add Customer button
    const bankManagerPage = new BankManagerPage(page);
    await bankManagerPage.addCustomer.click();

    // Fill new customer details and click on Add Customer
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

    // Click on Open Account button and verify new customer is added to the list
    await bankManagerPage.openAccount.click();
    const openAccount = new BankManagerOpenAccountPage(page);
    await openAccount.customerName.selectOption('John Doe');
    expect(await openAccount.customerName.inputValue()).toEqual(`${customerID}`);
    expect(await openAccount.customerName.innerText()).toContain('John Doe');

    // Click on Customers button and verify new customer is added to the table
    await bankManagerPage.customers.click();
    const customersPage = new BankManagerCustomersPage(page);
    await customersPage.searchCustomer.fill('John');

    const tableRowByFirstName = page.getByRole('row', { name: 'John' });
    await expect(tableRowByFirstName.locator('td').nth(0)).toHaveText('John');
    await expect(tableRowByFirstName.locator('td').nth(1)).toHaveText('Doe');
    await expect(tableRowByFirstName.locator('td').nth(2)).toHaveText('12345');
    await expect(tableRowByFirstName.locator('td').nth(3)).toHaveText('');
    await expect(tableRowByFirstName.locator('td').nth(4).getByRole('button', {name: 'Delete'})).toBeVisible();

    // Click on Customer Login button on home page
    await homePage.goToHomePage();
    await homePage.customerLoginButton.click();

    // Login as new Customer 
    const customerPage = new CustomerPage(page);
    await customerPage.selectName.selectOption('John Doe');
    await customerPage.Login.click();

    // Verify Customer name having no open account
    const accountPage = new CustomerAccountPage(page);
    await expect(accountPage.customerName).toHaveText('Welcome John Doe !!');
    await expect(accountPage.noAccountMessage).toHaveText('Please open an account with us.');
    await expect(accountPage.Logout).toBeVisible();
});
