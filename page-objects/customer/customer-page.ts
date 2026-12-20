import {Locator, Page} from '@playwright/test'
import { DefaultLayout } from '../default-layout'  


export class CustomerPage extends DefaultLayout {
    readonly selectName: Locator
    readonly Login: Locator

    constructor(page: Page) {
        super(page, "https://globalsqa.com/angularJs-protractor/BankingProject/#/customer");
        this.selectName = page.locator('#userSelect');
        this.Login = page.getByRole('button', {name: 'Login'});
    }
}