
import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { EmpListPage } from '../pages/EmpListPage';
import { AdminPage } from '../pages/AdminPage';
import { DashboardPage } from '../pages/DashboardPage';
import { RecruitPage } from '../pages/RecruitPage';
import loginData from '../testdata/testdata.json'

test.describe('OrangeHRM Tests', () => {

    test.beforeEach('Valid Login', async ({ page }) => {
        const lp = new LoginPage(page);

        await lp.homeurl();
        await lp.loginprocess(loginData.user.username,loginData.user.password);

        await expect(page).toHaveURL(loginData.urls.dashboard)
            
        
    });

    test('PIM Test', async ({ page }) => {
        /*const lp = new LoginPage(page);

        await lp.homeurl();
        await lp.loginprocess('Admin', 'admin123');*/

        await page.getByRole('link', { name: 'PIM' }).click();

        await expect(page).toHaveURL(loginData.urls.Pim)
  

        const ep = new EmpListPage(page);

        await ep.addEmployee(loginData.addEmployee.firstname,loginData.addEmployee.middlename,
                    loginData.addEmployee.lastname,loginData.addEmployee.eid)
        
        await ep.checkinlist(loginData.addEmployee.firstname, loginData.addEmployee.eid);
    });

    test('Admin Search', async ({ page }) => {
       /* const lp = new LoginPage(page);

        await lp.homeurl();
        await lp.loginprocess('Admin', 'admin123');*/

        const dp = new DashboardPage(page);
        await dp.gotoAdmin();

        const ap = new AdminPage(page);
        await ap.searchemp(loginData.searchAdmin.searchword,loginData.searchAdmin.Employeename);

        await expect(page).toHaveURL(loginData.urls.admin)
    });

    test('Recruit Search', async ({ page }) => {
      /*  const lp = new LoginPage(page);

        await lp.homeurl();
        await lp.loginprocess('Admin', 'admin123');
        await expect(page).toHaveURL(/dashboard/);*/

        const dp = new DashboardPage(page);
        await dp.gotoRecruit();

        const rp = new RecruitPage(page);
        await rp.searchcandidate(loginData.searchRecruit.Jobtitle,loginData.searchRecruit.Date);

        await expect(page).toHaveURL(loginData.urls.recruit);
    });

});
