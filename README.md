<div align="center">

# SauceDemo Cypress Automation

[![Cypress](https://img.shields.io/badge/-Cypress-17202C?logo=cypress&logoColor=white)](https://www.cypress.io/)
[![JavaScript](https://img.shields.io/badge/-JavaScript-F7DF1E?logo=javascript&logoColor=black)](https://www.javascript.com/)
[![Node.js](https://img.shields.io/badge/-Node.js-339933?logo=node.js&logoColor=white)](https://nodejs.org/)

</div>

<div>


## 1. Project Overview
This project automates the UI testing of the [SauceDemo](https://www.saucedemo.com/) website using **Cypress**.  
The framework is designed following **Page Object Model (POM)** principles and uses **custom commands** for reusable test steps.  
It aims to verify critical functionalities like login, product navigation, cart operations, and error handling for multiple user roles.

---

## 2. Learning Objectives
By completing this project, you will learn:
- Cypress framework setup and configuration
- Implementing **Page Object Model (POM)** for maintainable tests
- Creating **custom commands** for reusable steps
- Validating UI elements and application behavior
- Automating login, product, and cart flows
- Structuring tests for multiple user scenarios

---

## 3. Tools & Technologies
- **Cypress** – UI automation testing
- **JavaScript** – Test scripting
- **Node.js & npm** – Environment & dependency management
- **Git & GitHub** – Version control
- **VS Code** – Code editor

---

## 4. Project Structure

```

saucedemo-cypress/
│
├── cypress/
│   ├── e2e/                # Test specs
│   │   ├── login.cy.js
│   │   ├── users.cy.js
│   │   ├── products.cy.js
│   │   ├── cart.cy.js
│   │
│   ├── fixtures/           # Test data
│   │   └── users.json
│   │
│   ├── pages/              # Page Object Model (POM)
│   │   ├── LoginPage.js
│   │   ├── HomePage.js
│   │   ├── ProductPage.js
│   │   └── CartPage.js
│   │
│   └── support/
│       ├── commands.js     # Custom Cypress commands
│       └── e2e.js
│
├── cypress.config.js       # Cypress configuration
├── package.json            # Project dependencies
└── README.md               # Project documentation

````

---

## 5. Test Users

| Username                     | Password       | Notes                             |
|-------------------------------|----------------|----------------------------------|
| standard_user                 | secret_sauce   | Regular user, login success       |
| locked_out_user               | secret_sauce   | Locked user, login failure        |
| problem_user                  | secret_sauce   | UI glitches, product issues       |
| performance_glitch_user       | secret_sauce   | Slow performance testing          |
| error_user                    | secret_sauce   | Error-prone user scenario         |
| visual_user                   | secret_sauce   | Visual UI differences             |

> Password for all users: `secret_sauce`

---

## 6. Framework Design

### 6.1 Page Object Model (POM)
Each page of the application is represented as a separate class:
- **LoginPage.js** – Handles login elements and actions
- **HomePage.js** – Verifies home page and logout
- **ProductPage.js** – Manages product list, add-to-cart, and navigation
- **CartPage.js** – Validates cart and checkout

**Benefits:**  
- Separation of test logic and UI locators  
- Easy maintenance & scalability  
- Reusable methods across multiple test cases

---

### 6.2 Custom Commands
Reusable Cypress commands for common actions, e.g.:

```js
Cypress.Commands.add('login', (username, password) => {
  cy.visit('/');
  cy.get('#user-name').type(username);
  cy.get('#password').type(password);
  cy.get('#login-button').click();
});
````

**Benefits:**

* Reduces code duplication
* Simplifies test cases
* Enhances readability

---

## 7. Test Scenarios Covered

| ID   | Scenario                | Expected Result            | Status |
| ---- | ----------------------- | -------------------------- | ------ |
| TC01 | Login with valid user   | Redirects to Products page | Pass   |
| TC02 | Login with invalid user | Error message shown        | Pass   |
| TC03 | Login with locked user  | Access denied message      | Pass   |
| TC04 | Verify product listing  | All products visible       | Pass   |
| TC05 | Add product to cart     | Product added to cart      | Pass   |
| TC06 | Verify cart             | Item present in cart       | Pass   |
| TC07 | Logout                  | Redirected to login page   | Pass   |

---

## 8. Installation & Setup

### 8.1 Prerequisites

* Install [Node.js](https://nodejs.org/)
* Install [Git](https://git-scm.com/)

### 8.2 Clone Project

```bash
git clone <YOUR_GITHUB_REPO_URL>
cd saucedemo-cypress
```

### 8.3 Install Dependencies

```bash
npm install
```

### 8.4 Open Cypress UI

```bash
npx cypress open
```

### 8.5 Run Tests Headlessly

```bash
npx cypress run
```

---

## 9. Reporting

* Cypress default HTML test runner shows **real-time results**
* Optional: Integrate **Mochawesome / Allure** for advanced reporting
* Test results include:

  * Pass/fail status
  * Screenshots (on failure)
  * Detailed logs

---

## 10. Best Practices Implemented

* **Page Object Model (POM)** – Separates locators & actions from tests
* **Custom Commands** – Reusable login & common functions
* **Fixture Data** – Test users stored in `users.json`
* **Scalable Test Structure** – Easy to add new tests/pages
* **Clean Code & Readability** – Industry-level framework design

---

## 11. Future Enhancements

* Add **checkout & payment flow automation**
* Implement **API integration testing** for SauceDemo backend
* Add **CI/CD integration** (GitHub Actions)
* Generate **Allure or Mochawesome reports** automatically

---

## 12. Author

**Muhammad Hassaan** <br>
QA Intern – 10Pearls

---

## 13. References

* [Cypress Documentation](https://docs.cypress.io/)
* [SauceDemo](https://www.saucedemo.com/)
* [Page Object Model Best Practices](https://www.selenium.dev/documentation/en/guidelines_and_recommendations/page_object_models/)

</div>
