# 🧪 Demoblaze UI Automation – Playwright

UI automation framework built with **Playwright** using the **Page Object Model (POM)** design pattern.

This project automates core user flows of the Demoblaze e-commerce website, including:

- User registration
- User login
- Product data extraction
- Add to cart
- Checkout flow

---

## 🚀 Tech Stack

- Node.js
- Playwright
- JavaScript
- Page Object Model (POM)

---

## 📋 Prerequisites

Before running this project, make sure you have:

- **Node.js** installed (v18+ recommended)  
  👉 https://nodejs.org/
- Git installed  
  👉 https://git-scm.com/

Verify installation:

```bash
node -v
npm -v
git --version

git clone https://github.com/EzequielPaz/demoblaze-automation-UI.git
cd demoblaze-automation-UI

Install project dependencies: npm install
npx playwright install
npx playwright test --headed