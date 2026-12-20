import { Locator, Page } from '@playwright/test'
import { BankManagerPage } from './bank-manager-page'


export class BankManagerAddCustomerPage extends BankManagerPage {
    readonly firstName: Locator
    readonly lastName: Locator
    readonly postCode: Locator
    readonly addCustomer: Locator

    constructor(page: Page) {
        super(page, "https://globalsqa.com/angularJs-protractor/BankingProject/#/manager/addCust");
        this.firstName = page.getByPlaceholder('First Name');
        this.lastName = page.getByPlaceholder('Last Name');
        this.postCode = page.getByPlaceholder('Post Code');
        this.addCustomer = page.getByRole('button', {name: 'Add Customer'}).last();
    }

}