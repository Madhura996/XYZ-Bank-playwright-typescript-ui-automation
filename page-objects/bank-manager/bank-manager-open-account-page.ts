import {Locator, Page} from '@playwright/test'
import { BankManagerPage } from './bank-manager-page'


export class BankManagerOpenAccountPage extends BankManagerPage {
    readonly customerName: Locator
    readonly currency: Locator
    readonly process: Locator

    constructor(page: Page) {
        super(page, "https://globalsqa.com/angularJs-protractor/BankingProject/#/manager/openAccount");
        this.customerName = page.locator('#userSelect');
        this.currency = page.locator('#currency');
        this.process = page.getByRole('button', {name: 'Process'});
    }
}