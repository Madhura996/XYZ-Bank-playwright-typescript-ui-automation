import {Locator, Page} from '@playwright/test'
import { BasePage } from '../base-page'  


export class CustomerPage extends BasePage {
    readonly selectName: Locator
    readonly Login: Locator

    constructor(page: Page) {
        super(page, "https://globalsqa.com/angularJs-protractor/BankingProject/#/account");
        this.selectName = page.locator('#userSelect');
        this.Login = page.getByRole('button', {name: 'Login'});
    }
}








// add logout button