import { Page } from '@playwright/test'

export abstract class BasePage {

    readonly page: Page;
    readonly url: string;

    constructor(page: Page, url: string) {
        this.page = page;
        this.url = url;
    }

    async goToHomePage() {
        await this.page.goto('https://globalsqa.com/angularJs-protractor/BankingProject/#/login');
    }  
    
    async goToPage() {
        await this.page.goto(this.url);
    } 
}