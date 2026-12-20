import { Locator, Page } from '@playwright/test'
import { BankManagerLayout } from './bank-manager-layout'


export abstract class BankManagerPage extends BankManagerLayout {    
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