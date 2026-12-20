import {Locator, Page} from '@playwright/test'
import { DefaultLayout } from '../default-layout'  


export class CustomerAccountLayout extends DefaultLayout {
    readonly Logout: Locator

    constructor(page: Page, url: string) {
        super(page, "https://globalsqa.com/angularJs-protractor/BankingProject/#/account");
        this.Logout = page.getByRole('button', {name: 'Logout'});
    }
}