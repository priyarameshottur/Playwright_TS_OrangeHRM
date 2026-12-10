
import { mergeTests, expect } from '@playwright/test';

import { test as pageObjectTest } from '../fixtures/pageObjectfixture';
import { test as loginTest } from '../fixtures/loginfixture';

import testData from '../testdata/testdata.json';

const test = mergeTests(pageObjectTest, loginTest);

test.describe('OrangeHRM Tests', () => {

    test('PIM Test', async ({ page, emppg, dashpg, loginfixture }) => {

        // Login is performed by loginfixture

        await dashpg.gotoPIM();

        await expect(page).toHaveURL(testData.urls.Pim);

        await emppg.addEmployee(
            testData.addEmployee.firstname,
            testData.addEmployee.middlename,
            testData.addEmployee.lastname,
            testData.addEmployee.eid
        );

        await emppg.checkinlist(
            testData.addEmployee.firstname,
            testData.addEmployee.eid
        );

    });


    test('Admin Search', async ({ page, adminpg, dashpg, loginfixture }) => {

        // Login is performed by loginfixture

        await dashpg.gotoAdmin();

        await adminpg.searchemp(
            testData.searchAdmin.searchword,
            testData.searchAdmin.Employeename
        );

        await expect(page).toHaveURL(testData.urls.admin);

    });


    test('Recruit Search', async ({ page, dashpg, recruitpg, loginfixture }) => {

        // Login is performed by loginfixture

        await dashpg.gotoRecruit();

        await recruitpg.searchcandidate(
            testData.searchRecruit.Jobtitle,
            testData.searchRecruit.Date
        );

        await expect(page).toHaveURL(testData.urls.recruit);

    });

});
