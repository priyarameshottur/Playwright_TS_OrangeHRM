import { test as base } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { EmpListPage } from '../pages/EmpListPage';
import { AdminPage } from '../pages/AdminPage';
import { DashboardPage } from '../pages/DashboardPage';
import { RecruitPage } from '../pages/RecruitPage';

type PageObjectFixture = {
    loginpg: LoginPage;
    emppg: EmpListPage;
    dashpg: DashboardPage;
    adminpg: AdminPage;
    recruitpg: RecruitPage;
};

export const test = base.extend<PageObjectFixture>({
    loginpg: async ({ page }, use) => {
        await use(new LoginPage(page));
    },
    emppg: async ({ page }, use) => {
        await use(new EmpListPage(page));
    },
    dashpg: async ({ page }, use) => {
        await use(new DashboardPage(page));
    },
    adminpg: async ({ page }, use) => {
        await use(new AdminPage(page));
    },
    recruitpg: async ({ page }, use) => {
        await use(new RecruitPage(page));
    },
});

export { expect } from '@playwright/test';