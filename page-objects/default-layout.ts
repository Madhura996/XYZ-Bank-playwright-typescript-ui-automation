import {Locator, Page} from '@playwright/test'
import { BasePage } from './base-page';


export abstract class DefaultLayout extends BasePage{
    readonly home: Locator
    readonly appHeader: Locator

    constructor(page: Page, url: string) {
        super(page, url);
        this.home = page.getByRole('button', {name: 'Home'});
        this.appHeader = page.locator('.mainHeading');
    }
}

