# IT3040 / ITPM Assignment 1  
## SwiftTranslator (Singlish → Sinhala) – Playwright Automation

This repository contains automated functional and UI test cases developed using **Playwright**
to evaluate the Singlish to Sinhala transliteration system available at:

https://www.swifttranslator.com/

The automation is implemented according to the requirements specified in **Assignment 1 – IT3040**.

---

tests/
 ├── positive.spec.ts   # Positive Functional Test Cases (Pos_Fun)
 ├── negative.spec.ts   # Negative Functional Test Cases (Neg_Fun)
 └── ui.spec.ts         # UI Test Cases (Pos_UI / Neg_UI)

playwright.config.ts
README.md


## Prerequisites

Ensure the following are installed on your system:

- Node.js (version 18 or higher recommended)
- npm (version 9 or higher)

---

## Project Setup

Install all required dependencies and Playwright browsers:

```bash
npm install
npx playwright install

---

## Running the test 

*Execute all Playwright test cases using:
npx playwright test


*To view browser execution
npx playwright test --headed


*To open the report manually:
npx playwright show-report


## 👤 Author

*Student Name: M.D.D.S.Manathunga
*Student ID: IT23764316
*Module: IT3040 – Software Quality Assurance
