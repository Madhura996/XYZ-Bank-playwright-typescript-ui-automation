import {Locator, Page} from '@playwright/test'
import { BankManagerLayout } from './bank-manager-layout'


export class BankManagerCustomersPage extends BankManagerLayout {
    readonly searchCustomer: Locator   

    constructor(page: Page) {
        super(page, "https://globalsqa.com/angularJs-protractor/BankingProject/#/manager/openAccount");
        this.searchCustomer = page.getByPlaceholder('Search Customer');       
    }
}