
import { Page, Locator, expect } from '@playwright/test';

export class EmpListPage {

    page: Page;
    addemployee: Locator;
    empfname: Locator;
    empmname: Locator;
    emplname: Locator;
    empid: Locator;
    save: Locator;
    emplist: Locator;
    searchname: Locator;
    search: Locator;
    emprows: Locator;

    constructor(page: Page) {

        this.page = page;

        this.addemployee = page.getByRole('link', { name: 'Add Employee' });
        this.empfname = page.locator('//input[@placeholder="First Name"]');
        this.empmname = page.locator('//input[@placeholder="Middle Name"]');
        this.emplname = page.locator('//input[@placeholder="Last Name"]');
        this.empid = page.locator('.oxd-input.oxd-input--focus');
        this.save = page.getByRole('button', { name: 'Save' });

        this.emplist = page.getByRole('link', { name: 'Employee List' });
        this.searchname = page.getByPlaceholder('Type for hints...').first();
        this.search = page.getByRole('button', { name: 'Search' });

        this.emprows = page.locator('.oxd-table-card');
    }
// Two function to add a new employee and search for the newly added employee
   
async addEmployee(fname: string,mname: string,lname: string,eid: string) 
{

        await this.addemployee.click();
        await this.empfname.fill(fname);
        await this.empmname.fill(mname);
        await this.emplname.fill(lname);
        await this.empid.fill(eid);
        await this.save.click();

        await this.page.waitForTimeout(5000);// waiting for the save to complete
    }

    async checkinlist(fname: string,eid:string)
     {
        

        await this.emplist.click();
        await this.searchname.fill(fname);
        await this.search.click();

        const row = this.emprows.filter({ hasText: fname });
        //await expect(row).toHaveCount(1);

        const myidrow = this.emprows.filter({ hasText: eid });
        //await expect(myidrow).toBeVisible();

        console.log(await myidrow.first().textContent());

        // await this.page.waitForTimeout(3000);
    }
}
