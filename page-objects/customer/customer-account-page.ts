import { Locator, Page } from '@playwright/test'
import { CustomerAccountLayout } from './customer-account-layout'


export class CustomerAccountPage extends CustomerAccountLayout {
    readonly customerName: Locator
    readonly noAccountMessage: Locator
    readonly selectAccount: Locator

    readonly accountNumber: Locator
    readonly balance: Locator
    readonly currency: Locator

    readonly transactions: Locator

    readonly deposit: Locator
    readonly depositAmount: Locator
    readonly depositSubmit: Locator

    readonly withdrawl: Locator
    readonly withdrawlAmount: Locator
    readonly withdrawlSubmit: Locator

    readonly message: Locator

    constructor(page: Page) {
        super(page, "https://globalsqa.com/angularJs-protractor/BankingProject/#/account");
        this.customerName = page.locator('div strong').nth(1);
        this.noAccountMessage = page.getByText('Please open an account with');
        this.selectAccount = page.locator('#accountSelect');

        this.accountNumber = page.locator('div strong').nth(2);
        this.balance = page.locator('div strong').nth(3);
        this.currency = page.locator('div strong').nth(4);

        this.transactions = page.locator('[ng-click="transactions()"]');

        this.deposit = page.locator('[ng-click="deposit()"]');
        this.depositAmount = page.getByPlaceholder('amount')
        this.depositSubmit = page.getByRole('button', {name: 'Deposit'}).last()

        this.withdrawl = page.locator('[ng-click="withdrawl()"]')
        this.withdrawlAmount = page.getByPlaceholder('amount')
        this.withdrawlSubmit = page.getByRole('button', { name: 'Withdraw', exact: true })

        this.message = page.locator('[ng-show="message"]');
    }
}
