const { faker } = require("@faker-js/faker");
const { test, expect } = require("../../fixtures/pageFixtures");
const { DataProvider } = require("../../utils/DataReader");

const loginRows = DataProvider.readJson("testdata/opencart_logindata.json");

// Creates unique customer details so registration tests do not reuse an account.
function uniqueCustomer() {
  const password = `Test!${faker.string.alphanumeric(10)}`;
  return {
    firstName: faker.person.firstName(),
    lastName: faker.person.lastName(),
    email: `opencart_${Date.now()}_${faker.string.alphanumeric(6)}@example.com`.toLowerCase(),
    telephone: faker.phone.number("##########"),
    password,
  };
}

// Opens the home page and uses its account menu to reach the login form.
async function openLogin(homePage) {
  await homePage.goto();
  await homePage.openLogin();
}

// Groups end-to-end checks for the main OpenCart account and shopping flows.
test.describe("OpenCart store @master @opencart @all" , () => {
  // Registers a new customer and confirms that the account was created.
  test("user registration succeeds @registration", async ({ homePage, accountPage }) => {
    const customer = uniqueCustomer();
    await homePage.goto();
    await homePage.openRegister();
    await expect(accountPage.registerTitle).toBeVisible();

    await accountPage.register(customer);

    await expect(accountPage.createdTitle).toBeVisible();
    await homePage.openMyAccountMenu();
    await expect(homePage.page.locator("#top-links").getByRole("link", { name: "My Account", exact: true })).toBeVisible();
  });

  // Signs in with configured credentials and verifies that the account page opens.
  test("valid login succeeds @login @valid @all", async ({ homePage, accountPage }) => {
    await openLogin(homePage);
    await expect(accountPage.loginTitle).toBeVisible();
    await accountPage.login(process.env.APP_EMAIL, process.env.APP_PASSWORD);
    await expect(accountPage.accountTitle).toBeVisible();
  });

  // Checks that incorrect credentials show an error and do not open the account page.
  test("invalid login is rejected @login @invalid", async ({ homePage, accountPage }) => {
    await openLogin(homePage);
    await accountPage.login("invalid.opencart@example.com", "InvalidPassword!123");
    await expect(accountPage.warning).toContainText(
      /Warning: (?:No match for E-Mail Address and\/or Password\.|Your account has exceeded allowed number of login attempts\..*)/
    );
    await expect(accountPage.accountTitle).toHaveCount(0);
  });

  // Signs in, logs out, and confirms the user returns to the store.
  test("logout succeeds @logout @all", async ({ homePage, accountPage }) => {
    await openLogin(homePage);
    await accountPage.login(process.env.APP_EMAIL, process.env.APP_PASSWORD);
    await expect(accountPage.accountTitle).toBeVisible();

    await homePage.openLogout();
    await expect(accountPage.logoutTitle).toBeVisible();
    await accountPage.continueAfterLogout();
    await expect(homePage.page).toHaveURL(/index\.php\?route=common\/home|tutorialsninja\.com\/demo\/?$/);
  });

  // Searches for a product and confirms a matching result is displayed.
  test("product search returns matching product @search", async ({ homePage, storePage }) => {
    await homePage.goto();
    await homePage.search("MacBook");
    await expect(storePage.searchHeading).toBeVisible();
    await expect(storePage.productLinks.filter({ hasText: "MacBook" }).first()).toBeVisible();
  });

  // Adds the requested amount of a product and verifies its quantity in the cart.
  test("product can be added to cart with requested quantity @cart", async ({ homePage, storePage, cartPage }) => {
    await homePage.goto();
    await homePage.search("MacBook");
    await storePage.openProduct("MacBook");
    await expect(storePage.productHeading).toContainText("MacBook");

    await storePage.addProductToCart(2);
    await expect(storePage.successAlert).toContainText("Success:");
    await storePage.openCart();
    await expect(cartPage.heading).toBeVisible();
    await expect(await cartPage.productRow("MacBook")).toBeVisible();
    await expect(await cartPage.productQuantity("MacBook")).toBe("2");
  });

  // Runs registration, login, product search, and cart checks as one customer journey.
  test("complete registration, login, search, and cart journey succeeds @e2e", async ({
    homePage,
    accountPage,
    storePage,
    cartPage,
  }) => {
    const customer = uniqueCustomer();
    await homePage.goto();
    await homePage.openRegister();
    await accountPage.register(customer);
    await expect(accountPage.createdTitle).toBeVisible();

    await homePage.openLogout();
    await accountPage.continueAfterLogout();
    await openLogin(homePage);
    await accountPage.login(customer.email, customer.password);
    await expect(accountPage.accountTitle).toBeVisible();

    await homePage.search("MacBook");
    await storePage.openProduct("MacBook");
    await storePage.addProductToCart(2);
    await expect(storePage.cartLink).toContainText("2 item(s)");
    await storePage.openCart();
    await expect(await cartPage.productRow("MacBook")).toBeVisible();
    await expect(await cartPage.productQuantity("MacBook")).toBe("2");
    await expect(await cartPage.productPrice("MacBook")).not.toBe("");
    await expect(await cartPage.cartTotal()).not.toBe("");
  });
});

// Runs each login dataset row and checks whether the observed result matches its expectation.
for (const row of loginRows) {
  test(`${row.testName} @master @opencart @data-driven`, async ({ homePage, accountPage }) => {
    await openLogin(homePage);
    await accountPage.login(row.email, row.password);

    if (row.expected === "success") {
      await expect(accountPage.accountTitle).toBeVisible();
    } else {
      await expect(accountPage.accountTitle).toHaveCount(0);
      const email = await accountPage.email.inputValue();
      const password = await accountPage.password.inputValue();
      if (email === "" || password === "") {
        const invalid = await accountPage.page.locator("#input-email:invalid, #input-password:invalid").count();
        await expect(accountPage.warning.or(accountPage.page.locator("#input-email:invalid, #input-password:invalid"))).toBeVisible();
      } else {
        await expect(accountPage.warning).toContainText(
          /Warning: (?:No match for E-Mail Address and\/or Password\.|Your account has exceeded allowed number of login attempts\..*)/
        );
      }
    }
  });
}
