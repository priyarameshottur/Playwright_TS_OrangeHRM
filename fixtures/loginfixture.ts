import { test as base } from '../fixtures/pageObjectfixture';
import testData from '../testdata/testdata.json';
type LoginFixture = {
    loginfixture: void;
}

export const test = base.extend<LoginFixture>({

    loginfixture: async ({ loginpg }, use) => {

        await loginpg.homeurl();

        await loginpg.loginprocess(
            testData.user.username,
            testData.user.password
        );

        await use();

    }

});

export { expect } from '@playwright/test';