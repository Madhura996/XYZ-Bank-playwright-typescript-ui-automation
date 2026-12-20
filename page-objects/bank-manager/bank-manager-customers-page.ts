import {Locator, Page} from '@playwright/test'
import { BankManagerPage } from './bank-manager-page'


export class BankManagerCustomersPage extends BankManagerPage {
    readonly searchCustomer: Locator   

    constructor(page: Page) {
        super(page, "https://globalsqa.com/angularJs-protractor/BankingProject/#/manager/openAccount");
        this.searchCustomer = page.getByPlaceholder('Search Customer');       
    }
}