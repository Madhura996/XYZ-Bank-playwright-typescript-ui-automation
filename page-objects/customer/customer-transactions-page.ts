import {Locator, Page} from '@playwright/test'
import { CustomerAccountLayout } from './customer-account-layout'  


export class CustomerTransactionsPage extends CustomerAccountLayout {
    readonly back: Locator
    readonly calendarDateStart: Locator
    readonly calendarDateEnd: Locator
    readonly reset: Locator

    readonly transactionsTable: Locator
    readonly scrollLeft: Locator
    readonly scrollTop: Locator
    readonly scrollRight: Locator


    constructor(page: Page) {
        super(page, "https://globalsqa.com/angularJs-protractor/BankingProject/#/listTx");
        this.back = page.getByRole('button', {name: 'Back'});
        this.calendarDateStart = page.locator('#start')
        this.calendarDateEnd = page.locator('#end')
        this.reset = page.getByRole('button', {name: 'Reset'});

        this.transactionsTable = page.locator('table.table-bordered tbody');
        this.scrollLeft = page.locator('[ng-click="scrollLeft()"]');
        this.scrollTop = page.locator('[ng-click="scrollTop()"]');
        this.scrollRight = page.locator('[ng-click="scrollRight()"]');        
    }
}