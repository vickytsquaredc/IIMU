import { test, expect } from '@playwright/test';
import { LoginPage } from '../Pages/Login';
import { generateRandomUser } from '../utils/testData';


test.describe.serial('Test Suite', () => {
  let page;
  let loginPage;

  test.beforeAll(async ({ browser }) => {
    const context = await browser.newContext();
    page = await context.newPage();
    loginPage = new LoginPage(page);
  });

  test.afterAll(async () => {
    await page.context().close();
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







});