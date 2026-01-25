import { test, chromium } from '@playwright/test';
import { LoginPage } from '../Pages/Login';
import { generateRandomUser } from '../utils/testData';
import path from 'path';
import os from 'os';

test.describe.serial('Test Suite', () => {
  let context;
  let page;
  let loginPage;

  test.beforeAll(async () => {
    // ✅ Use a dedicated Playwright profile (avoid lock/corruption)
    const profilePath = path.join(os.homedir(), 'playwright-profiles', 'iimu-profile');

    context = await chromium.launchPersistentContext(profilePath, {
      headless: false,
      slowMo: 500,
      viewport: { width: 1280, height: 720 },
      // channel: 'chrome', // uncomment if you want installed Chrome
    });

    page = context.pages()[0] ?? await context.newPage();
    loginPage = new LoginPage(page);
  });

  test.afterAll(async () => {
    if (context) await context.close();
  });

  test('Registration', async () => {
    const user1 = generateRandomUser();
    await loginPage.RegistrationForm(user1, 'India', 'Tamil Nadu', 'Coimbatore', 'Executive Doctor of Philosophy (EPhD)');
    await loginPage.YopMail();

    const user2 = generateRandomUser();
    await loginPage.RegistrationForm(user2, 'India', 'Tamil Nadu', 'Coimbatore', 'Executive Doctor of Philosophy (EPhD)');
    await loginPage.ResendVerification();
    await loginPage.YopMail();

    await loginPage.ForgotPasswordFlow();
  });

  test('Login', async () => {
    await loginPage.Login('vigneshwaran@tsquaredc.com', 'vicky123456');
  });

  test('SF_Registration_Integration', async () => {
    await loginPage.SF_Registration_Integration('sagar.s@thekenverse.com.qa', 'System@18');
  });



});
