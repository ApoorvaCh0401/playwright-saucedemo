# Playwright E2E Automation Framework — SauceDemo
### Agentic AI Test Automation | Batch AIA_Mar26-PWJS

---

## 📌 Overview

This project is an end-to-end automation framework built with **Playwright** and **JavaScript**, targeting [https://www.saucedemo.com](https://www.saucedemo.com). It follows the **Page Object Model (POM)** design pattern and was developed as part of the Agentic AI Test Automation training program organized by the SDET Tech team.

The framework demonstrates:
- Clean, modular test architecture
- 30+ meaningful test cases across all user journeys
- Reusable page objects and centralized test data
- HTML execution reports

---

## 🗂️ Project Structure

```
playwright-saucedemo/
├── pages/                    # Page Object Models
│   ├── LoginPage.js
│   ├── ProductsPage.js
│   ├── CartPage.js
│   └── CheckoutPage.js
├── tests/                    # Test specs (grouped by feature)
│   ├── login.spec.js         # TC-01 to TC-07   (7 tests)
│   ├── products.spec.js      # TC-08 to TC-15   (8 tests)
│   ├── cart.spec.js          # TC-16 to TC-23   (8 tests)
│   ├── checkout.spec.js      # TC-24 to TC-30   (7 tests)
│   └── edge-cases.spec.js    # TC-31 to TC-32   (2 bonus tests)
├── utils/
│   └── testData.js           # Centralized test data (no hardcoding)
├── reports/                  # JSON execution results
├── playwright-report/        # HTML execution report (auto-generated)
├── playwright.config.js      # Playwright configuration
├── package.json
└── README.md
```

---

## 🧪 Test Case Summary

| Module      | Test IDs        | Count |
|-------------|-----------------|-------|
| Login       | TC-01 to TC-07  | 7     |
| Products    | TC-08 to TC-15  | 8     |
| Cart        | TC-16 to TC-23  | 8     |
| Checkout    | TC-24 to TC-30  | 7     |
| Edge Cases  | TC-31 to TC-32  | 2 (bonus) |
| **Total**   |                 | **32**|

### Coverage Highlights
- **Login**: Valid login, locked user, invalid credentials, empty fields, error dismissal
- **Products**: Page load, all 4 sort options, product detail navigation, add to cart from listing & detail
- **Cart**: Single/multiple items, badge count, remove items, cart persistence, continue shopping
- **Checkout**: Validation errors (missing fields), order summary, tax/subtotal display, order completion, back to home
- **Edge Cases**: Logout flow, protected route redirect

---

## ⚙️ Prerequisites

- **Node.js** >= 16.x  
- **npm** >= 8.x  
- Internet access to reach `https://www.saucedemo.com`

---

## 🚀 Setup & Installation

```bash
# 1. Clone the repository
git clone https://github.com/<your-username>/playwright-saucedemo.git
cd playwright-saucedemo

# 2. Install dependencies
npm install

# 3. Install Playwright browsers
npx playwright install chromium
```

---

## ▶️ Running Tests

```bash
# Run all 30+ tests (headless)
npm test

# Run in headed mode (watch the browser)
npm run test:headed

# Run a specific test suite
npm run test:login
npm run test:products
npm run test:cart
npm run test:checkout
npm run test:edge

# Open the HTML report after test run
npm run test:report
```

---

## 📊 Execution Report

After running `npm test`, an HTML report is automatically generated at:

```
playwright-report/index.html
```

Open it with:
```bash
npm run test:report
# or directly:
npx playwright show-report
```

A JSON report is also saved at `reports/results.json`.

---

## 🏗️ Design Decisions

| Decision | Rationale |
|---|---|
| Page Object Model | Separation of concerns; test logic is decoupled from UI selectors |
| Centralized testData.js | No hardcoded values; easy to update credentials/messages in one place |
| `data-test` attribute selectors | Stable, resilient to CSS/class changes |
| `workers: 1` in config | Avoids session conflicts on SauceDemo's shared environment |
| Screenshot/video on failure | Easier debugging without manual reproduction |

---

## 🤖 Agentic AI Approach

This framework was developed leveraging **Agentic AI** principles:
- AI-assisted **test case generation** from user journey analysis
- AI-driven **locator strategy** using semantic `data-test` attributes
- **Self-healing** patterns through stable selector choices
- Modular structure to allow easy AI-driven **regression expansion**

---

## 👤 Author

Submitted as part of **Batch AIA_Mar26-PWJS**  
Training: Agentic AI Test Automation — Playwright MCP with JS  
Trainer: Harshit Malpani | SDET Technologies
