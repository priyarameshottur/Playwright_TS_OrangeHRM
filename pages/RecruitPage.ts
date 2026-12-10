
import { Page, Locator } from '@playwright/test';

export class RecruitPage {

    page: Page;
    input: Locator;
    dropdown: Locator;
    rows: Locator;

    constructor(page: Page) {

        this.page = page;

        this.input = page.locator('.oxd-select-text-input').first();
        this.dropdown = page.locator("//div[@role='listbox']");
        this.rows = page.locator('.oxd-table-body .oxd-table-row');
    }

    async searchcandidate(jobtitle: string, date: string)
     {
        //Search for a candidate by entering the 'job title and then 
        // selecting a specific candidate from the given list of candidate
        
        await this.input.click();

        await this.dropdown.waitFor({ state: 'visible' });

        // Locate dropdown options
        const options = this.page.locator("//div[@class='oxd-select-dropdown --positon-bottom']/div/span");

        const optionCount = await options.count();

        console.log('Options:', optionCount);

        for (let i = 0; i < optionCount; i++) {

            const text = (await options.nth(i).textContent())?.trim() ?? '';

            if (text === jobtitle) {

                await options.nth(i).click();

                break;
            }
        }

        await this.page.waitForTimeout(3000);

        const rowCount = await this.rows.count();

        console.log('Row count:', rowCount);

        // Iterate through candidate rows
        for (let i = 0; i < rowCount; i++) {

            const row = this.rows.nth(i);

            const text = await row.innerText();

            if (text.includes('John Doe')) {

                const view = row.getByRole('button').first();

                await view.click();

                break;
            }
        }

        console.log('Current URL:', this.page.url());
    }
}
