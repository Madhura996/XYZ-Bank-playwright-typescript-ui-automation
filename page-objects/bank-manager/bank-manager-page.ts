import { Locator, Page } from '@playwright/test'
import { DefaultLayout } from '../default-layout'


export class BankManagerPage extends DefaultLayout {
    static totalCustomers: number = 5;
    readonly addCustomer: Locator
    readonly openAccount: Locator
    readonly customers: Locator

    constructor(page: Page) {
        super(page, "https://globalsqa.com/angularJs-protractor/BankingProject/#/manager");        
        this.addCustomer = page.locator('[ng-click="addCust()"]');
        this.openAccount = page.locator('[ng-click="openAccount()"]');
        this.customers = page.locator('[ng-click="showCust()"]')
    }

}