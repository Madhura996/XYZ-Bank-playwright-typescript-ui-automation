import { Locator, Page } from '@playwright/test'
import { BasePage } from './base-page'  


export class BankManagerPage extends BasePage {
    static totalCustomers: number = 5;
    readonly addCustomer: Locator
    readonly openAccount: Locator
    readonly customers: Locator

    constructor(page: Page, url: string) {
        super(page, "https://globalsqa.com/angularJs-protractor/BankingProject/#/manager");        
        this.addCustomer = page.locator('[ng-click="addCust()"]');
        this.openAccount = page.locator('[ng-click="openAccount()"]');
        this.customers = page.locator('[ng-click="showCust()"]')
    }

}