import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { SignUpPage } from '../pages/SignUpPage';
import { LoginPage } from '../pages/LoginPage';

test('Should register and then login successfully', async ({ page }) => {
  // Initialize Page Object Models
  const home = new HomePage(page);
  const signUp = new SignUpPage(page);
  const loginPage = new LoginPage(page);

  // Navigate to application home page
  await home.goto();

  // Generate dynamic credentials to avoid conflicts with existing users
  const randomUser = `user_${Date.now()}`;
  const password = 'Password123!';

  // ===============================
  // TEST CASE 1: User Registration
  // ===============================

  // Perform user registration and capture alert message
  const alertMessage = await signUp.register(randomUser, password);

  // Validate that registration was successful
  expect(alertMessage).toBe('Sign up successful.');

  // Navigate back to home to ensure clean UI state
  await home.goto();

  // ===============================
  // TEST CASE 2: User Login
  // ===============================

  // Perform login with the newly created credentials
  await loginPage.login(randomUser, password);

  // Verify that the user is logged in by asserting the welcome message
  await expect(loginPage.userGreeting)
    .toContainText(`Welcome ${randomUser}`);
});
