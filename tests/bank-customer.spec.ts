import { test, expect, Page, Locator } from '@playwright/test';
import { HomePage } from '../page-objects/home-page';
import { CustomerPage } from '../page-objects/customer/customer-page';
import { CustomerAccountPage } from '../page-objects/customer/customer-account-page';
import { CustomerTransactionsPage } from '../page-objects/customer/customer-transactions-page';
import { BankManagerCustomersPage } from '../page-objects/bank-manager/bank-manager-customers-page';

test.beforeEach(async ({ page }) => {
    const homePage = new HomePage(page);
    await homePage.goToHomePage();
})


test('deposit amount in customer account and verify transaction', async ({ page }) => {    
    const homePage = new HomePage(page);
    await homePage.customerLoginButton.click();

    // Login as new Customer 
    const customerPage = new CustomerPage(page);
    await customerPage.selectName.selectOption('Harry Potter');
    await customerPage.Login.click();

    // Go to transactions page
    const accountPage = new CustomerAccountPage(page);
    await accountPage.transactions.click();

    // Verify no transactions are available in Transactions table
    const transactionsPage = new CustomerTransactionsPage(page);
    await expect(transactionsPage.transactionsTable).toHaveCount(1);
    await expect(transactionsPage.transactionsTable.locator('tr')).toHaveCount(0);
    await transactionsPage.back.click();
   
    // Deposit amount 
    const depositAmount = '500';
    await accountPage.deposit.click();
    await accountPage.depositAmount.fill(depositAmount);
    await accountPage.depositSubmit.click();
    await expect(accountPage.message).toHaveText('Deposit Successful');

    // Get updated account balance
    let accountDetails = getAccountDetails(page);
    let currentACNo = (await accountDetails).at(0);
    let currentBalance = (await accountDetails).at(1);
    let currency = (await accountDetails).at(2);

    await expect(accountPage.accountNumber).toHaveText(currentACNo!);
    await expect(accountPage.balance).toHaveText(currentBalance!);
    await expect(accountPage.currency).toHaveText(currency!);

    // Verify current transaction
    await page.waitForTimeout(1500);
    await accountPage.transactions.click();
    await expect(transactionsPage.transactionsTable).toBeVisible();

    const transactionsTableRow = transactionsPage.transactionsTable.locator('tr');
    await expect(transactionsTableRow).toHaveCount(1);
    await expect(transactionsTableRow.locator('td').nth(0)).toContainText('Dec 22, 2026');
    await expect(transactionsTableRow.locator('td').nth(1)).toHaveText(depositAmount);
    await expect(transactionsTableRow.locator('td').nth(2)).toHaveText('Credit');
});







test.afterEach(async ({ page }) => {
    if (page != null) {
        await page.close();
    }
});


async function getAccountDetails(page: Page): Promise<(string | null)[]> {
    const accountPage = new CustomerAccountPage(page);

    return [
        await accountPage.accountNumber.textContent(),
        await accountPage.balance.textContent(),
        await accountPage.currency.textContent(),
    ];
}


async function findTransactionRow(page: Page, firstName: string, lastName: string, postCode: string): Promise<Locator> {
    const customersPage = new BankManagerCustomersPage(page);
    await customersPage.searchCustomer.fill(firstName);

    const customerRow = page.getByRole('row', { name: firstName });
    await expect(customerRow.locator('td').nth(0)).toHaveText(firstName);
    await expect(customerRow.locator('td').nth(1)).toHaveText(lastName);
    await expect(customerRow.locator('td').nth(2)).toHaveText(postCode);
    return customerRow;
}