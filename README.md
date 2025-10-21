# Onliner WDIO Tests

Small WebdriverIO + Cucumber test suite for onliner.by.

## Prerequisites
- Node.js 18+ and npm
- Google Chrome (compatible with Chromedriver used)

## Install
```bash
npm install
```

## Run tests
- Run all features:
```bash
npm run wdio

```
- Run a single feature:
```bash
npx wdio run ./wdio.conf.js --spec ./test/features/web/cart.feature
```

## Project structure
- test/features/ — .feature files (Gherkin)
- test/features/step-definitions/ — Cucumber step definitions
- test/pages/ — page objects
- test/helpers/ — helper actions
- wdio.conf.js — WebdriverIO config