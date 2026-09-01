import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/login.page';

test('UserLogin', async ({ page }) => {
  const loginPage = new LoginPage(page);
  
  await loginPage.goto();
  await loginPage.login('student', 'Password123');
  
  await expect(page).toHaveURL('/logged-in-successfully/');
});
