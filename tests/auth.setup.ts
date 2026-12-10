
import { test, expect } from '../fixtures/pageObjectfixture';
import testData from '../testdata/testdata.json';

test('Login and save authentication state', async ({ page, loginpg }) => {

    await loginpg.homeurl();

    await loginpg.loginprocess(
        testData.user.username,
        testData.user.password
    );

    await expect(page).toHaveURL(testData.urls.dashboard);

    await page.context().storageState({
        path: 'auth.user.json'
    });

});
