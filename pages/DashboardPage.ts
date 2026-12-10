
import { Page, Locator } from '@playwright/test';

export class DashboardPage {

    page: Page;
    pim: Locator;
    admin: Locator;
    perfor: Locator;
    claim: Locator;

    constructor(page: Page) {

        this.page = page;

        this.pim = page.getByRole('link', { name: 'PIM' });
        this.admin = page.getByRole('link', { name: 'Admin' });
        this.perfor = page.getByRole('link', { name: 'Recruitment' });
        this.claim = page.getByRole('link', { name: 'Claim' });
    }
// Selects the different left panel menu items
    async gotoPIM(): Promise<void> {

        await this.pim.click();
    }

    async gotoAdmin(): Promise<void> {

        await this.admin.click();
    }

    async gotoRecruit()
    {
    
    console.log('Recruitment count:', await this.perfor.count());

    console.log('Is visible:', await this.perfor.isVisible());

    await this.perfor.click();

    await this.page.waitForTimeout(2000);

    console.log('Current URL:', this.page.url());
}
        //await this.page.waitForTimeout(2000);
    }

    

