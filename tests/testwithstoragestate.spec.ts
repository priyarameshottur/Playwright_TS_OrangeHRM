
import { test, expect } from '../fixtures/pageObjectfixture'
import testData from '../testdata/testdata.json'

test.describe('OrangeHRM Tests', () => {

  /*  test('Valid Login', async ({ page, loginpg }) => {
        

        await loginpg.homeurl();
        await loginpg.loginprocess(testData.user.username,testData.user.password);

        await expect(page).toHaveURL(testData.urls.dashboard);
        await page.context().storageState({path:"auth.user.json"})
    });*/

    test('PIM Test', async ({ page, emppg,dashpg }) => {
        /*const lp = new LoginPage(page);

        await lp.homeurl();
        await lp.loginprocess('Admin', 'admin123');*/
         await page.goto(testData.urls.dashboard);
        await dashpg.gotoPIM()

        await expect(page).toHaveURL(testData.urls.Pim)

     

        await emppg.addEmployee(testData.addEmployee.firstname,testData.addEmployee.middlename,
                        testData.addEmployee.lastname,testData.addEmployee.eid);
        await emppg.checkinlist(testData.addEmployee.firstname,testData.addEmployee.eid);
    });

    test('Admin Search', async ({ page, adminpg,dashpg }) => {
       /* const lp = new LoginPage(page);

        await lp.homeurl();
        await lp.loginprocess('Admin', 'admin123');*/
         await page.goto(testData.urls.dashboard);
       await dashpg.gotoAdmin()

        await adminpg.searchemp(testData.searchAdmin.searchword,testData.searchAdmin.Employeename);

        await expect(page).toHaveURL(testData.urls.admin)
     
    });

    test('Recruit Search', async ({ page, dashpg,recruitpg }) => {
      /*  const lp = new LoginPage(page);

        await lp.homeurl();
        await lp.loginprocess('Admin', 'admin123');
        await expect(page).toHaveURL(/dashboard/);*/
         await page.goto(testData.urls.dashboard);
        await dashpg.gotoRecruit();

        
        await recruitpg.searchcandidate(testData.searchRecruit.Jobtitle,testData.searchRecruit.Date);

        await expect(page).toHaveURL(testData.urls.recruit)
    });

});
