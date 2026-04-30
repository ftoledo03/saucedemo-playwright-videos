![Playwright Tests](https://github.com/ftoledo03/saucedemo-playwright-videos/actions/workflows/playwright.yml/badge.svg)

# Saucedemo Playwright Tests

End-to-end test automation project using Playwright and TypeScript, targeting the Saucedemo application.

## Test Scenarios

- Login flow
- Add product to cart
- Complete checkout

## Project Structure

```
├── pages/
│   ├── LoginPage.ts
│   ├── ProductsPage.ts
│   └── CheckoutPage.ts
├── tests/
│   ├── login.spec.ts
│   ├── cart.spec.ts
│   └── checkout.spec.ts
└── playwright.config.ts
```

## Tech Stack

- Playwright
- TypeScript
- GitHub Actions

## How to Run

Clone the repository:
```
git clone https://github.com/ftoledo03/saucedemo-playwright-videos.git
```

Install dependencies:
```
npm install
```

Install Playwright browsers:
```
npx playwright install
```

Run all tests:
```
npx playwright test
```

Run in headed mode:
```
npx playwright test --headed
```

## Contributing

Feel free to open issues or pull requests if you have suggestions or improvements.