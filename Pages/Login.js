import { TIMEOUT } from "node:dns";
import { expect } from '@playwright/test';
import { fetchForgotPasswordEmailBody } from '../utils/testData.js';

export class LoginPage {
    constructor(page) {
        this.page = page;

        this.Registration_Button = page.locator('a').filter({ hasText: 'Register' });
        this.FullName_Input = page.locator("(//*[contains(@placeholder,'Full name *')])[1]");
        this.Email_Input = page.locator("(//*[contains(@placeholder,'Email address *')])[1]");
        this.Flag_Buttton = page.locator("(//*[contains(@aria-label,'Select country')])[1]");
        this.Flag_select = page.locator("(//*[contains(text(),'India')])[last()]");
        this.Phone_Input = page.locator('input[type="tel"]');
        this.country_select = page.locator("(//*[contains(@class,'select-custom')])[1]");
        this.State_Select = page.locator("(//*[contains(@class,'select-custom')])[2]");
        this.City_Select = page.locator("(//*[contains(@class,'select-custom')])[3]");
        this.Program_Select = page.locator("(//*[contains(@class,'select-custom')])[4]");
        this.Applicant_Checkbox = page.locator("(//*[contains(text(),'I am an International Applicant')])[1]");
        this.Agree_CheckBox = page.locator("(//*[contains(text(),'I agree to receive a call and information regarding my submitted enquiry from IIM Udaipur*')])[1]");
        this.Register_Button = page.locator("(//*[contains(@class,'register-button')])[1]");
        this.RegisterSuccess_Assert = page.locator("//*[contains(text(),'Thank you for registering with ')]");
        this.BacktoHome_Button = page.locator("//*[contains(text(),'Back to home')]");
        this.fetchedEmail = null;

        // Yopmail locators
        this.YOPmailSearch_Input = page.locator("xpath=//*[contains(@placeholder,'Enter your inbox here')]");
        this.YOPmailSearch_Button = page.locator("xpath=//*[contains(@title,'Check Inbox @yopmail.com')]");
        this.YOPmail_MailFrame = page.frameLocator('#ifmail');
        this.Verify_Button = "//*[contains(text(),'Verify Account')]";
        // IIMU
        this.Logout_Button = page.locator("xpath=//*[contains(text(),'Logout')]");

        this.BacktoHome_Button = page.locator("//*[contains(text(),'Back to home')]");
        this.ResendVerify_Button = page.locator("//*[contains(text(),'Resend Verification Link')]");
        this.RegisteredEmail_Input = page.locator("//*[contains(@placeholder,'Enter your Registered Email Address')]");
        this.ResendVerifySubmit_Button = page.locator("//*[contains(text(),'Submit')]");
        this.SignIn_Button = page.locator("//*[contains(text(),'Sign In')]");

        this.ForgetPassword_Button = page.locator("//*[contains(text(),'Forgot Password ?')]");
        this.RegisteredEmail_Input = page.locator("//*[contains(@placeholder,'Enter your Registered Email Address')]");
        this.ResendVerifySubmit_Button = page.locator("//*[contains(text(),'Submit')]");
        this.SignIn_Button = page.locator("//*[contains(text(),'Sign In')]");

        this.LoginMail_Input = page.locator("//*[contains(@placeholder,'Email address*')]");
        this.LoginPassword_Input = page.locator("//*[contains(@placeholder,'Password')]");
        this.LoginEyeIcon_Button = page.locator("//*[contains(@data-testid,'VisibilityOutlinedIcon')]");
        this.LoginEyeIcon1_Button = page.locator("//*[contains(@data-testid,'VisibilityOffOutlinedIcon')]");
        this.Login_Button = page.locator("//*[contains(text(),'Login')]");

        this.NewResetPassword_input = page.locator("//*[contains(@placeholder,'Enter New Password')]");
        this.EyeEnable_Button = page.locator("(//*[contains(@data-testid,'VisibilityOutlinedIcon')])[1]");
        this.EyeDisable_Button = page.locator("(//*[contains(@data-testid,'VisibilityOffOutlinedIcon')])[1]");
        this.ReEnterPassword_Input = page.locator("(//*[contains(@placeholder,'Re-Enter Your New Password')])[1]");
        this.EyeEnable1_Button = page.locator("(//*[contains(@data-testid,'VisibilityOutlinedIcon')])[2]");
        this.EyeDisable1_Button = page.locator("(//*[contains(@data-testid,'VisibilityOffOutlinedIcon')])[2]");
        this.SubmitNewPassword_Button = page.locator("(//*[contains(text(),'Submit')])[1]");
        this.ResetPasswordClose_Button = page.locator("//*[contains(text(),'Close')]");

        this.Logout_Button = page.locator("//*[contains(text(),'Logout') or contains(@class,'logout')]");

        this.LoginRegistor_Button = page.locator("//*[contains(text(),'Register')]");
        this.LoginHomePage_Assert = page.locator("//*[contains(text(),'Welcome Aboard! Your Journey Starts Here.')]");


        //********************************SF Integration********************************************* */

            this.SFLoginMail_Input = page.locator("//*[contains(@type,'email')]");
            this.SFLoginPassword_Input = page.locator("//*[contains(@type,'password')]");
            this.SFLoginReminMe_Button = page.locator("//*[contains(@id,'rememberUn')]");
            this.SFLoginSubmit_Button = page.locator("//*[contains(@type,'submit')]");
            this.SFMenu_Button = page.locator("//*[contains(@title,'App Launcher')]");

    }

    // async BaseURL() {
    //     await this.page.goto('https://iimu-react-ui-qa.ken42.com/login');
    // }

    async RegistrationForm(user, Country, State, City, Program) {

        await this.page.goto('https://iimu-react-ui-qa.ken42.com/login', {
            waitUntil: 'domcontentloaded',
            timeout: 60000
        });

        await this.Registration_Button.click();
        await this.FullName_Input.fill(user.name);
        await this.Email_Input.fill(user.email);
        this.fetchedEmail = await this.Email_Input.inputValue();
        console.log('Fetched Email:', this.fetchedEmail);
        await this.Flag_Buttton.click();
        await this.Flag_select.click();
        await this.Phone_Input.fill(user.phone);
        await this.country_select.selectOption(Country);
        await this.State_Select.selectOption(State);
        await this.City_Select.selectOption(City);
        await this.Program_Select.selectOption(Program);
        await this.Applicant_Checkbox.click();
        await this.Agree_CheckBox.click();
        await this.Register_Button.click();
        await expect(this.RegisterSuccess_Assert).toBeVisible({ timeout: 60000 });
        await this.BacktoHome_Button.click();

        //   await this.Email_Input.fill(this.fetchedEmail); 
    }
    async YopMail() {


        await this.page.goto('https://yopmail.com/', {
            waitUntil: 'domcontentloaded',
            timeout: 60000
        });
        await this.YOPmailSearch_Input.fill(this.fetchedEmail);
        await this.YOPmailSearch_Button.click();

        //  Locate Verify button inside iframe
        const verifyBtn = this.page
            .frameLocator('#ifmail')
            .locator("xpath=//*[contains(text(),'Verify Account')]");

        await verifyBtn.waitFor({ state: 'visible', timeout: 60000 });

        //  Click verify and capture IIMU popup
        const [iimUPage] = await Promise.all([
            this.page.waitForEvent('popup'),
            verifyBtn.click()
        ]);

        //  Wait for IIMU tab to load
        await iimUPage.waitForLoadState('domcontentloaded');

        //  Close IIMU tab (NOT Yopmail)
        await iimUPage.close();

        //  Bring Yopmail tab back to front
        await this.page.bringToFront();
    }
    async ResendVerification() {

        await this.page.goto('https://iimu-react-ui-qa.ken42.com/login', {
            waitUntil: 'domcontentloaded',
            timeout: 60000
        });

        await this.ResendVerify_Button.click();
        await this.RegisteredEmail_Input.fill(this.fetchedEmail);
        await this.ResendVerifySubmit_Button.click();
        await this.SignIn_Button.click();
    }

    async ForgotPasswordFlow() {
        // 1) Trigger forgot password
        await this.page.goto("https://iimu-react-ui-qa.ken42.com/login", { waitUntil: "domcontentloaded" });

        await this.ForgetPassword_Button.click();
        await this.RegisteredEmail_Input.fill(this.fetchedEmail);
        await this.ResendVerifySubmit_Button.click();

        // 2) Open Yopmail in a new tab and fetch mail body (polling)
        const yopmailPage = await this.page.context().newPage();
        await yopmailPage.goto("https://yopmail.com/", { waitUntil: "domcontentloaded", timeout: 60000 });

        await yopmailPage.reload();

        await yopmailPage.locator("#login").fill(this.fetchedEmail);
        await yopmailPage.locator("#refreshbut").click();

        const inboxFrame = yopmailPage.frameLocator("#ifinbox");
        const mailBodyLocator = yopmailPage.frameLocator("#ifmail").locator("body");

        let mailBodyText = null;

        // poll up to ~60s (12 tries x 5s)
        for (let i = 0; i < 12; i++) {
            // click the newest mail in inbox if present
            const firstMail = inboxFrame.locator("div.m").first();
            if (await firstMail.count()) {
                await firstMail.click();
            }

            try {
                await mailBodyLocator.waitFor({ state: "visible", timeout: 5000 });
                const bodyText = (await mailBodyLocator.innerText()).trim();

                // stop when the expected mail content appears
                if (/temporary password is/i.test(bodyText)) {
                    mailBodyText = bodyText;
                    break;
                }
            } catch (e) {
                // ignore and retry
            }

            await yopmailPage.locator("#refreshbut").click().catch(() => { });
            await yopmailPage.waitForTimeout(5000);
        }

        await yopmailPage.close();

        if (!mailBodyText) {
            throw new Error(`Forgot-password email not found in Yopmail for ${this.fetchedEmail} within 60s`);
        }

        // 3) Extract temp password from email text
        // Example: "your temporary password is ywm8dBoSX4."
        const match = mailBodyText.match(/temporary password is\s+([A-Za-z0-9]+)\b/i);
        const password = match ? match[1] : null;

        if (!password) {
            throw new Error("Temporary Password not found in email body!");
        }

        // 4) Login with temp password
        await this.page.goto("https://iimu-react-ui-qa.ken42.com/login", { waitUntil: "domcontentloaded" });

        await this.LoginMail_Input.fill(this.fetchedEmail);
        await this.LoginPassword_Input.fill(password);
        await this.Login_Button.click();

        // 5) Reset password

        await this.NewResetPassword_input.waitFor({ state: "visible", timeout: 60000 });

        const newPassword = password + "@1A"; // safer than reusing temp password

        await this.NewResetPassword_input.fill(newPassword);
        await this.ReEnterPassword_Input.fill(newPassword);

        await this.SubmitNewPassword_Button.click();
        await this.ResetPasswordClose_Button.click();

        // 6) Logout
        await this.Logout_Button.click({ timeout: 60000 });

        return newPassword;
    }


    async Login(EmailID, password) {

        // await this.page.goto('https://iimu-react-ui-qa.ken42.com/login', {
        //     waitUntil: 'domcontentloaded',
        //     timeout: 60000
        // });

        await this.LoginMail_Input.fill(EmailID);
        await this.LoginPassword_Input.fill(password);
        await this.LoginEyeIcon_Button.click();
        await this.LoginEyeIcon1_Button.click();
        await this.Login_Button.click();
        await expect(this.LoginHomePage_Assert).toBeVisible({ timeout: 60000 });

    }

    async SF_Registration_Integration(SFMailID, SFPassword) {
        await this.page.goto('https://test.salesforce.com', {
            waitUntil: 'domcontentloaded',
            timeout: 60000
        });

        await this.SFLoginMail_Input.fill(SFMailID);
        await this.SFLoginPassword_Input.fill(SFPassword);

        await this.SFLoginReminMe_Button.click();

        // login click usually triggers navigation
        await Promise.all([
            this.page.waitForNavigation({ waitUntil: 'networkidle', timeout: 60000 }),
            this.SFLoginSubmit_Button.click()
        ]);

        await this.context().storageState({ path: 'playwright/.auth/sf.json' });
        // now wait for App Launcher to be visible/clickable
        await this.SFMenu_Button.waitFor({ state: 'visible', timeout: 60000 });
        await this.SFMenu_Button.click();

    }


    }