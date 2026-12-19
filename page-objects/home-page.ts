import { Locator, Page } from '@playwright/test'
import { BasePage } from './base-page';

export class HomePage extends BasePage {
    readonly customerLoginButton: Locator;
    readonly bankManagerLoginButton: Locator;

    constructor(page: Page) {
        super(page, "https://globalsqa.com/angularJs-protractor/BankingProject/#/login");
        this.customerLoginButton = page.getByRole('button', { name: 'Customer Login' });
        this.bankManagerLoginButton = page.getByRole('button', { name: 'Bank Manager Login' });
    }
}