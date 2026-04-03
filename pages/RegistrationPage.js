// pages/RegistrationPage.js
import { expect } from '@playwright/test';

export default class RegistrationPage {
  constructor(page) {
    this.page = page;
    this.genderMale = page.locator('#gender-male');
    this.firstName = page.locator('#FirstName');
    this.lastName = page.locator('#LastName');
    this.email = page.locator('#Email');
    this.password = page.locator('#Password');
    this.confirmPassword = page.locator('#ConfirmPassword');
    this.registerButton = page.locator('#register-button');
    this.logoutButton = page.locator('text=Log out');
  }

  async goto() {
    await this.page.goto('/register', { waitUntil: 'networkidle' });
  }

  async register(user) {
    await this.genderMale.check();
    await this.firstName.fill(user.firstName);
    await this.lastName.fill(user.lastName);
    await this.email.fill(user.email);
    await this.password.fill(user.password);
    await this.confirmPassword.fill(user.password);
    await this.registerButton.click();
  }

  async isRegistered() {
    await expect(this.logoutButton).toBeVisible();
  }
}