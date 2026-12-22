import { test, expect, Page, Locator } from '@playwright/test';
import { HomePage } from '../page-objects/home-page';
import { CustomerPage } from '../page-objects/customer/customer-page';
import { CustomerAccountPage } from '../page-objects/customer/customer-account-page';
import { CustomerTransactionsPage } from '../page-objects/customer/customer-transactions-page';


test.beforeEach(async ({ page }) => {
    const homePage = new HomePage(page);
    await homePage.goToHomePage();
})


test('deposit amount in customer account and verify transaction', async ({ page }) => {
    const depositAmount = '500';
    await depositAmountInAccount(page, depositAmount);

    // Verify current transaction
    await page.waitForTimeout(1500);
    const accountPage = new CustomerAccountPage(page);
    await accountPage.transactions.click();

    const transactionsPage = new CustomerTransactionsPage(page);
    await expect(transactionsPage.transactionsTable).toBeVisible();

    const today = getCurrentDate();
    const transactionsTableRow = transactionsPage.transactionsTable.locator('tr');
    await expect(transactionsTableRow).toHaveCount(1);
    await expect(transactionsTableRow.locator('td').nth(0)).toContainText(today);
    await expect(transactionsTableRow.locator('td').nth(1)).toHaveText(depositAmount);
    await expect(transactionsTableRow.locator('td').nth(2)).toHaveText('Credit');
});


test('withdraw amount from customer account and verify transaction', async ({ page }) => {    
    const depositAmount = '500';
    const withdrawlAmount = '250';

    // Deposit amount
    await depositAmountInAccount(page, depositAmount);

    // Verify current Deposit transaction
    await verifyCurrentTransaction(page, depositAmount, 'Credit');

    const transactionsPage = new CustomerTransactionsPage(page);
    await transactionsPage.back.click();

    // Withdraw amount
    const accountPage = new CustomerAccountPage(page);
    await withdrowAmountFromAccount(page, withdrawlAmount);
    await expect(accountPage.message).toHaveText('Transaction successful');

    // Get updated account balance
    let accountDetails = getAccountDetails(page);
    let currentACNo = (await accountDetails).at(0);
    let currentBalance = (await accountDetails).at(1);
    let currency = (await accountDetails).at(2);

    const updatedBalance = Number(depositAmount) - Number(withdrawlAmount);
    expect(currentACNo!).toContain('1004');
    expect(currentBalance!).toEqual(String(updatedBalance));
    expect(currency!).toEqual('Dollar');

    // Verify current transaction
    await verifyCurrentTransaction(page, withdrawlAmount, 'Debit');
});


test('withdraw amount more than balance from customer account', async ({ page }) => {
    const depositAmount = '500';
    const withdrawlAmount = '780';

    // Deposit amount
    await depositAmountInAccount(page, depositAmount);

    // Verify current Deposit transaction
    await verifyCurrentTransaction(page, depositAmount, 'Credit');

    const transactionsPage = new CustomerTransactionsPage(page);
    await transactionsPage.back.click();

    // Withdraw amount larger than balance
    const accountPage = new CustomerAccountPage(page);
    await withdrowAmountFromAccount(page, withdrawlAmount);
    await expect(accountPage.message).toHaveText('Transaction Failed. You can not withdraw amount more than the balance.');
});


test.afterEach(async ({ page }) => {
    if (page != null) {
        await page.close();
    }
});


// Helper methods
function getCurrentDate() {
    const currentDate = new Intl.DateTimeFormat('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
    }).format(new Date());

    return currentDate;
}

async function getAccountDetails(page: Page): Promise<(string | null)[]> {
    const accountPage = new CustomerAccountPage(page);

    return [
        await accountPage.accountNumber.textContent(),
        await accountPage.balance.textContent(),
        await accountPage.currency.textContent(),
    ];
}

async function depositAmountInAccount(page: Page, depositAmount: string): Promise<void> {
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
    await accountPage.deposit.click();
    await accountPage.depositAmount.fill(depositAmount);
    await accountPage.depositSubmit.click();
    await expect(accountPage.message).toHaveText('Deposit Successful');

    // Get updated account balance
    let accountDetails = getAccountDetails(page);
    let currentACNo = (await accountDetails).at(0);
    let currentBalance = (await accountDetails).at(1);
    let currency = (await accountDetails).at(2);

    expect(currentACNo!).toContain('1004');
    expect(currentBalance!).toEqual(depositAmount);
    expect(currency!).toEqual('Dollar');
}

async function withdrowAmountFromAccount(page: Page, withdrawlAmount: string): Promise<void> {
    const accountPage = new CustomerAccountPage(page);
    await accountPage.withdrawl.click();
    await accountPage.withdrawlAmount.fill(withdrawlAmount);
    await accountPage.withdrawlSubmit.click();
}

async function verifyCurrentTransaction(page: Page, amount: string, transactionType: string): Promise<void> {
    // Verify current transaction
    await page.waitForTimeout(1500);
    const accountPage = new CustomerAccountPage(page);
    await accountPage.transactions.click();

    const transactionsPage = new CustomerTransactionsPage(page);
    await expect(transactionsPage.transactionsTable).toBeVisible();

    const today = getCurrentDate();
    const transactionsTableRow = transactionsPage.transactionsTable.locator('tr');

    if (transactionType == 'Credit') {
        //await expect(transactionsTableRow).toHaveCount(1);
        await expect(transactionsTableRow.first().locator('td').nth(0)).toContainText(today);
        await expect(transactionsTableRow.first().locator('td').nth(1)).toHaveText(amount);
        await expect(transactionsTableRow.first().locator('td').nth(2)).toHaveText(transactionType);
    }

    if (transactionType == 'Debit') {
        await expect(transactionsTableRow.last().locator('td').nth(0)).toContainText(today);
        await expect(transactionsTableRow.last().locator('td').nth(1)).toHaveText(amount);
        await expect(transactionsTableRow.last().locator('td').nth(2)).toHaveText(transactionType);
    }
}