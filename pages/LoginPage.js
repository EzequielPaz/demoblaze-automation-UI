const { expect } = require('@playwright/test');

class LoginPage {
  constructor(page) {
    this.page = page;
    this.openModalButton = page.locator('#login2');
    this.usernameInput = page.locator('#loginusername');
    this.passwordInput = page.locator('#loginpassword');
    this.loginSubmitButton = page.getByRole('button', { name: 'Log in' });
    this.userGreeting = page.locator('#nameofuser'); 
  }

  async login(user, pass) {
    await this.openModalButton.click();
    await this.usernameInput.fill(user);
    await this.passwordInput.fill(pass);
    await this.loginSubmitButton.click();
  }

  
}

module.exports = { LoginPage };