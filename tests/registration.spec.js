// tests/registration.spec.js
import { test } from '@playwright/test';
import RegistrationPage from '../pages/RegistrationPage.js';

test('Successful registration', async ({ page }) => {
  const registrationPage = new RegistrationPage(page);

  await registrationPage.goto();
  await registrationPage.register({
    firstName: 'Test',
    lastName: 'User',
    email: `v.on.n.ci.n.d.y${Date.now()}@gmail.com`,
    password: '1Qq45tgfeeee!'
  });

  await registrationPage.isRegistered();
});