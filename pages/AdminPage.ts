
import { Page, Locator } from '@playwright/test';

export class AdminPage {

    page: Page;
    empname: Locator;
    namedropdown: Locator;
    search: Locator;
    rows: Locator;

    constructor(page: Page) {

        this.page = page;

        this.empname = page.getByRole('textbox', { name: 'Type for hints' });
        this.namedropdown = page.getByRole('listbox');
        this.search = page.getByRole('button', { name: 'Search' });
        this.rows = page.locator('.oxd-table-card');
    }

    async searchemp(searchword: string, empname: string)
     {
        //Selecting an employee from the autosuggestion box,
        // Edit the same employees details and save it.

        // Enter employee name in autocomplete textbox
        await this.empname.fill(searchword);

        // Wait for suggestion dropdown
        await this.namedropdown.waitFor({ state: 'visible' });

        // Select employee from dropdown
        await this.page.getByText(empname, { exact: true }).click();

        // Click Search
        await this.search.click();

        await this.page.waitForTimeout(2000);

        // Get total number of rows
        const rowCount = await this.rows.count();

        console.log('Row count:', rowCount);

        // Iterate through table rows
        for (let i = 0; i < rowCount; i++) {

            const row = this.rows.nth(i);

            // Get cells belonging to the current row
            const cells = row.locator('.oxd-table-cell.oxd-padding-cell');

            // Get employee name from fourth cell
            const text = (await cells.nth(3).textContent())?.trim() ?? '';

            console.log(text);

            // Locate Edit button
            const edit = row.getByRole('button').last();

            // Check employee name
            if (text === 'John Doe') {

                await edit.click();

                break;
            }
        }

        // Print current URL
        console.log('Current URL:', this.page.url());
    }
}
