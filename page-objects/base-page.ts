import { Page } from '@playwright/test'

export class BasePage {

    readonly page: Page;
    readonly url: string;


    constructor(page: Page, url: string) {
        this.page = page;
        this.url = url;
    }

    async goToPage() {
        await this.page.goto('https://globalsqa.com/angularJs-protractor/BankingProject/#/login');
    }
}