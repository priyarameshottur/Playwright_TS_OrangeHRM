
import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { EmpListPage } from '../pages/EmpListPage';
import { AdminPage } from '../pages/AdminPage';
import { DashboardPage } from '../pages/DashboardPage';
import { RecruitPage } from '../pages/RecruitPage';

test.describe('OrangeHRM Tests', () => {

    test.beforeEach('Valid Login', async ({ page }) => {
        const lp = new LoginPage(page);

        await lp.homeurl();
        await lp.loginprocess('Admin', 'admin123');

        await expect(page).toHaveURL(
            'https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index'
        );
    });

    test('PIM Test', async ({ page }) => {
        /*const lp = new LoginPage(page);

        await lp.homeurl();
        await lp.loginprocess('Admin', 'admin123');*/

        await page.getByRole('link', { name: 'PIM' }).click();

        await expect(page).toHaveURL(
            'https://opensource-demo.orangehrmlive.com/web/index.php/pim/viewEmployeeList'
        );

        const ep = new EmpListPage(page);

        await ep.addEmployee('abc', 'dkf', 'ghi', '701');
        await ep.checkinlist('abc', '701');
    });

    test('Admin Search', async ({ page }) => {
       /* const lp = new LoginPage(page);

        await lp.homeurl();
        await lp.loginprocess('Admin', 'admin123');*/

        const dp = new DashboardPage(page);
        await dp.gotoAdmin();

        const ap = new AdminPage(page);
        await ap.searchemp('John', 'John David Doe');

        await expect(page).toHaveURL(
            'https://opensource-demo.orangehrmlive.com/web/index.php/admin/saveSystemUser/57'
        );
    });

    test('Recruit Search', async ({ page }) => {
      /*  const lp = new LoginPage(page);

        await lp.homeurl();
        await lp.loginprocess('Admin', 'admin123');
        await expect(page).toHaveURL(/dashboard/);*/

        const dp = new DashboardPage(page);
        await dp.gotoRecruit();

        const rp = new RecruitPage(page);
        await rp.searchcandidate('Payroll Administrator', '2024-02-01');

        await expect(page).toHaveURL(
            'https://opensource-demo.orangehrmlive.com/web/index.php/recruitment/addCandidate/29');
    });

});
