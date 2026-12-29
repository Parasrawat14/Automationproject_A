require("dotenv").config();

const base = require("@playwright/test");
const { HomePage } = require("../pages/HomePage");
const { AccountPage } = require("../pages/AccountPage");
const { StorePage } = require("../pages/StorePage");
const { CartPage } = require("../pages/CartPage");

const test = base.test.extend({
  // Gives each test a HomePage wrapper around its Playwright page.
  homePage: async ({ page }, use) => use(new HomePage(page)),
  // Gives each test an AccountPage wrapper around its Playwright page.
  accountPage: async ({ page }, use) => use(new AccountPage(page)),
  // Gives each test a StorePage wrapper around its Playwright page.
  storePage: async ({ page }, use) => use(new StorePage(page)),
  // Gives each test a CartPage wrapper around its Playwright page.
  cartPage: async ({ page }, use) => use(new CartPage(page)),
});

module.exports = { test, expect: base.expect };
