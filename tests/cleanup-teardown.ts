import { Page } from '@playwright/test'

async function cleanupTeardown(page: Page) {
    console.log('This is a cleanup teardown block');
    if(page != null) {
        page.close();
    }
}

export default cleanupTeardown