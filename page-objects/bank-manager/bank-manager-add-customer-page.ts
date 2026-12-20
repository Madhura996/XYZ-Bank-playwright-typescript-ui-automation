import { Locator, Page } from '@playwright/test'
import { BankManagerLayout } from './bank-manager-layout'


export class BankManagerAddCustomerPage extends BankManagerLayout {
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