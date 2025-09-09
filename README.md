# 🧪 Playwright Automated Tests

This project contains automated tests written with [Playwright](https://playwright.dev/).  
The tests can be executed locally or in CI (e.g., GitHub Actions).

---

<br><h2>📦 Installation</h2>

1. Clone the repository:
   ```bash
   git clone https://github.com/<username>/<repo-name>.git
   cd <repo-name>

2. Install dependencies:
    ```bash
   npm install

3. Install Playwright browsers:
    ```bash
   npx playwright install

<br><h2> ▶️ Running Tests</h2>
1. Run all tests:
   ```bash
   npx playwright test

2. Run in UI mode:
    ```bash
   npx playwright test --ui

3. Run a specific test:
    ```bash
   npx playwright test tests/example.spec.ts

4. Run a specific test:
   ```bash
   npx playwright test --project=chromium
   npx playwright test --project=firefox
   npx playwright test --project=webkit

<br><h2> 📊 Reports</h2>
1. After a test run, you can view the HTML report:
   ```bash
   npx playwright show-report


## ⚙️ Project Structure
1. Folders and files
   ```bash
   📂 tests/               # Test files
   📂 playwright-report/   # HTML reports
   📂 test-results/        # Test run artifacts
   playwright.config.ts    # Playwright configuration
   package.json            # Dependencies and scripts

<br><h2> 🤖 GitHub Actions (CI) </h2>
1. Example workflow to run Playwright tests on GitHub Actions:
   ```bash
   yaml file
   
   name: Playwright Tests

   on: [push, pull_request]

   jobs:
     test:
       runs-on: ubuntu-latest
       steps:
         - uses: actions/checkout@v3
         - uses: actions/setup-node@v3
           with:
             node-version: 18
         - run: npm install
         - run: npx playwright install --with-deps
         - run: npx playwright test

<br><h2> 🛠️ Useful Resources</h2>
<ul>
  <li><a href="https://playwright.dev/docs/intro?utm_source=chatgpt.com">Playwright Documentation</a></li>
  <li><a href="https://playwright.dev/docs/ci-intro?utm_source=chatgpt.com">Playwright CI/CD with GitHub Actions</a></li>
</ul>

<br><h2> 📬 Contact </h2>
<p>Feel free to reach out if you want to collaborate, have questions, or just want to connect! </p><br>
<ul>
  <li>LinkedIn: <a href="https://www.linkedin.com/in/olga-kozlova-25464892/">https://www.linkedin.com/in/olga-kozlova-25464892/</a></li>
  <li>Email: <a href="mailto:norgaardov@gmail.com">norgaardov@gmail.com</a></li>
  <li>Instagram: <a href="https://www.instagram.com/kozlova_olgav/">Olga</a> </li>
</ul>

