import { test, expect, Page, Locator } from '@playwright/test';
import { HomePage } from '../page-objects/home-page';
import { CustomerPage } from '../page-objects/customer/customer-page';
import { CustomerAccountPage } from '../page-objects/customer/customer-account-page';
import { BankManagerPage } from '../page-objects/bank-manager/bank-manager-page';
import { BankManagerLayout } from '../page-objects/bank-manager/bank-manager-layout';
import { BankManagerAddCustomerPage } from '../page-objects/bank-manager/bank-manager-add-customer-page';
import { BankManagerOpenAccountPage } from '../page-objects/bank-manager/bank-manager-open-account-page';
import { BankManagerCustomersPage } from '../page-objects/bank-manager/bank-manager-customers-page';
import { faker } from '@faker-js/faker';

test.beforeEach(async ({ page }) => {
    const homePage = new HomePage(page);
    await homePage.goToHomePage();
})


test('add customer e2e test', async ({ page }) => {
    test.slow();
    const customerID = BankManagerLayout.totalCustomers + 1;
    const randomCustomer = generateCustomerData();

    const bankManagerPage = await openAddCustomerForm(page);

    // Fill new customer details and click on Add Customer
    await addCustomer(page, randomCustomer.firstName, randomCustomer.lastName, randomCustomer.postCode);

    // Click on Open Account button and verify new customer is added to the list
    await bankManagerPage.openAccount.click();
    const openAccount = new BankManagerOpenAccountPage(page);
    await openAccount.customerName.selectOption(`${randomCustomer.firstName} ${randomCustomer.lastName}`);
    expect(await openAccount.customerName.inputValue()).toEqual(`${customerID}`);
    expect(await openAccount.customerName.innerText()).toContain(`${randomCustomer.firstName} ${randomCustomer.lastName}`);

    // Click on Customers button and verify new customer is added to the table
    await bankManagerPage.customers.click();
    const tableRowByFirstName = await findCustomerRow(page, randomCustomer.firstName, randomCustomer.lastName, randomCustomer.postCode);
    await expect(tableRowByFirstName.locator('td').nth(3)).toHaveText('');
    await expect(tableRowByFirstName.locator('td').nth(4).getByRole('button', { name: 'Delete' })).toBeVisible();

    // Click on Customer Login button on home page
    const homePage = new HomePage(page);
    await homePage.goToHomePage();
    await homePage.customerLoginButton.click();

    // Login as new Customer 
    const customerPage = new CustomerPage(page);
    await customerPage.selectName.selectOption(`${randomCustomer.firstName} ${randomCustomer.lastName}`);
    await customerPage.Login.click();

    // Verify Customer name having no open account
    const accountPage = new CustomerAccountPage(page);
    await expect(accountPage.customerName).toHaveText(`Welcome ${randomCustomer.firstName} ${randomCustomer.lastName} !!`);
    await expect(accountPage.noAccountMessage).toHaveText('Please open an account with us.');
    await expect(accountPage.Logout).toBeVisible();
});


test('open account for added customer', async ({ page }) => {
    const randomCustomer = generateCustomerData();

    const bankManagerPage = await openAddCustomerForm(page);

    // Fill new customer details and click on Add Customer
    await addCustomer(page, randomCustomer.firstName, randomCustomer.lastName, randomCustomer.postCode);

    // Click on Open Account button and process
    await bankManagerPage.openAccount.click();
    const openAccount = new BankManagerOpenAccountPage(page);
    await openAccount.customerName.selectOption(`${randomCustomer.firstName} ${randomCustomer.lastName}`);
    expect(await openAccount.customerName.innerText()).toContain(`${randomCustomer.firstName} ${randomCustomer.lastName}`);
    await openAccount.currency.selectOption('Dollar');
    expect(await openAccount.currency.innerText()).toContain('Dollar');

    const accountNumber = BankManagerLayout.newAccountNumber;
    page.once('dialog', async dialog => {
        try {
            expect(dialog.message()).toEqual(`Account created successfully with account Number :${accountNumber}`);
        } finally {
            await dialog.accept();
        }
    });
    await openAccount.process.click();

    // Click on Customers button and verify new account created for the customer
    await bankManagerPage.customers.click();
    const tableRowByFirstName = await findCustomerRow(page, randomCustomer.firstName, randomCustomer.lastName, randomCustomer.postCode);
    await expect(tableRowByFirstName.locator('td').nth(3)).toHaveText(`${accountNumber}`);
    await expect(tableRowByFirstName.locator('td').nth(4).getByRole('button', { name: 'Delete' })).toBeVisible();

    // Click on Customer Login button on home page
    const homePage = new HomePage(page);
    await homePage.goToHomePage();
    await homePage.customerLoginButton.click();

    // Login as new Customer 
    const customerPage = new CustomerPage(page);
    await customerPage.selectName.selectOption(`${randomCustomer.firstName} ${randomCustomer.lastName}`);
    await customerPage.Login.click();

    // Verify Customer name having one Open account
    const accountPage = new CustomerAccountPage(page);
    await expect(accountPage.customerName).toHaveText(`Welcome ${randomCustomer.firstName} ${randomCustomer.lastName} !!`);
    expect(await accountPage.selectAccount.innerText()).toContain(`${accountNumber}`)
    await expect(accountPage.accountNumber).toHaveText(`${accountNumber}`);
    await expect(accountPage.balance).toHaveText('0');
    await expect(accountPage.currency).toHaveText('Dollar');

    await expect(accountPage.Logout).toBeVisible();
    await expect(accountPage.transactions).toBeVisible();
    await expect(accountPage.deposit).toBeVisible();
    await expect(accountPage.withdrawl).toBeVisible();

    // Verify no transactions are available in Transactions table
    await accountPage.transactions.click();
    const tbody = page.locator('table.table-bordered tbody');
    await expect(tbody).toHaveCount(1);
    await expect(tbody.locator('tr')).toHaveCount(0);
});


test('delete added customer', async ({ page }) => {
    const randomCustomer = generateCustomerData();

    const bankManagerPage = await openAddCustomerForm(page);

    // Fill new customer details and click on Add Customer
    await addCustomer(page, randomCustomer.firstName, randomCustomer.lastName, randomCustomer.postCode);


    // Click on Customers button and verify new account created for the customer
    await bankManagerPage.customers.click();
    const tableRowByFirstName = await findCustomerRow(page, randomCustomer.firstName, randomCustomer.lastName, randomCustomer.postCode);
    await expect(tableRowByFirstName.locator('td').nth(3)).toHaveText('');
    await expect(tableRowByFirstName.locator('td').nth(4).getByRole('button', { name: 'Delete' })).toBeVisible();

    // Delete added customer
    await tableRowByFirstName.locator('td').nth(4).getByRole('button', { name: 'Delete' }).click();

    // Verify customer is not available in Open Account list
    await bankManagerPage.openAccount.click();
    const openAccount = new BankManagerOpenAccountPage(page);
    await openAccount.customerName.click();
    expect(await openAccount.customerName.innerText()).not.toContain(`${randomCustomer.firstName} ${randomCustomer.lastName}`);

    // Verify customer cannot Login
    const homePage = new HomePage(page);
    await homePage.goToHomePage();
    await homePage.customerLoginButton.click();

    const customerPage = new CustomerPage(page);
    await customerPage.selectName.click();
    expect(await customerPage.selectName.innerText()).not.toContain(`${randomCustomer.firstName} ${randomCustomer.lastName}`);
});


test.afterEach(async ({ page }) => {
    if (page != null) {
        await page.close();
    }
});

// Helper methods
function generateCustomerData() {
    const firstName = faker.person.firstName();
    const lastName = faker.person.lastName();
    const postCode = faker.location.zipCode('#####');

    return {
        firstName,
        lastName,
        postCode
    };
}

async function openAddCustomerForm(page: Page): Promise<BankManagerPage> {
    const homePage = new HomePage(page);
    await homePage.bankManagerLoginButton.click();

    const bankManagerPage = new BankManagerPage(page);
    await bankManagerPage.addCustomer.click();
    return bankManagerPage;
}

async function addCustomer(page: Page, firstName: string, lastName: string, postCode: string): Promise<void> {
    const addCustomerPage = new BankManagerAddCustomerPage(page);
    await addCustomerPage.firstName.fill(firstName);
    await addCustomerPage.lastName.fill(lastName);
    await addCustomerPage.postCode.fill(postCode);

    const customerID = BankManagerLayout.totalCustomers + 1;
    page.once('dialog', async dialog => {
        try {
            expect(dialog.message()).toEqual(`Customer added successfully with customer id :${customerID}`);
        } finally {
            await dialog.accept();
        }
    });
    await addCustomerPage.addCustomer.click();
}

async function findCustomerRow(page: Page, firstName: string, lastName: string, postCode: string): Promise<Locator> {
    const customersPage = new BankManagerCustomersPage(page);
    await customersPage.searchCustomer.fill(firstName);

    const customerRow = page.getByRole('row', { name: firstName });
    await expect(customerRow.locator('td').nth(0)).toHaveText(firstName);
    await expect(customerRow.locator('td').nth(1)).toHaveText(lastName);
    await expect(customerRow.locator('td').nth(2)).toHaveText(postCode);
    return customerRow;
}
