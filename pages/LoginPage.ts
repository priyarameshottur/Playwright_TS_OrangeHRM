
import { Page, Locator } from '@playwright/test';

export class LoginPage {

    page: Page;
    username: Locator;
    password: Locator;
    loginbutton: Locator;
   /* errormessageinvalid: Locator;
    errormessageempty: Locator;
    usernameerror: Locator;
    passworderror: Locator;*/

    constructor(page: Page) {

        this.page = page;

        this.username = page.getByRole('textbox', { name: 'Username' });
        this.password = page.getByRole('textbox', { name: 'Password' });
        this.loginbutton = page.getByRole('button', { name: 'Login' });

        //this.errormessageinvalid = page.locator('//p[@class="oxd-text oxd-text--p oxd-alert-content-text"]');

       // this.errormessageempty = page.locator('.oxd-input-field-error-message');

        //this.usernameerror = page.locator('.oxd-input-field-error-message').nth(0);

        //this.passworderror = page.locator('//div[@class="orangehrm-login-form"]//div[2]//div[1]//span[1]');
    }

    async homeurl()
     {

        await this.page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
    }

    async loginprocess(username: string, password: string)
    {

        await this.username.fill(username);
        await this.password.fill(password);
        await this.loginbutton.click();
    }

    /*async getErrorMessageInvalid()
     {

        const message = await this.errormessageinvalid.textContent();

        console.log(message);

        return message;
    }

    async getErrorMessageEmpty(): Promise<string | null> {

        const message = await this.errormessageempty.textContent();

        console.log(message);

        return message;
    }*/
}
