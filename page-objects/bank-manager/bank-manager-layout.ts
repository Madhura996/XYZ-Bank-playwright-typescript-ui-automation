import { Locator, Page } from '@playwright/test'
import { DefaultLayout } from '../default-layout'


export abstract class BankManagerLayout extends DefaultLayout {
    static totalCustomers: number = 5;  
    static newAccountNumber: number = 1016;  

    constructor(page: Page, url: string) {
        super(page, "https://globalsqa.com/angularJs-protractor/BankingProject/#/manager");              
    }
}