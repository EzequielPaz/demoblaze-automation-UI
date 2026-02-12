const { expect } = require('@playwright/test');

class SignUpPage {
  constructor(page) {
    this.page = page;
    this.usernameInput = page.locator('#sign-username');
    this.passwordInput = page.locator('#sign-password');
    this.openModalButton = page.locator('#signin2');
    this.signUpSubmitButton = page.getByRole('button', { name: 'Sign up' });
  }

  async register(user, pass) {
    await this.openModalButton.click();
    await this.usernameInput.waitFor({ state: 'visible' });

    await this.usernameInput.fill(user);
    await this.passwordInput.fill(pass);

    const dialogPromise = this.page.waitForEvent('dialog');

    await this.signUpSubmitButton.click();

    const dialog = await dialogPromise;
    const message = dialog.message();
    await dialog.accept();

    return message;
  }
}

module.exports = { SignUpPage };