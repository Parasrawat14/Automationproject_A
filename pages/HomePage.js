class HomePage {
  // Stores the page and prepares locators for account navigation and product search.
  constructor(page) {
    this.page = page;
    this.myAccount = page.locator("#top-links a[title='My Account']");
    this.registerLink = page.locator("#top-links").getByRole("link", { name: "Register", exact: true });
    this.loginLink = page.locator("#top-links").getByRole("link", { name: "Login", exact: true });
    this.logoutLink = page.locator("#top-links").getByRole("link", { name: "Logout", exact: true });
    this.searchInput = page.locator("header input[name='search']");
    this.searchButton = page.locator("#search button");
  }

  // Opens the configured store URL, using the demo site when no URL is configured.
  async goto() {
    await this.page.goto(process.env.WEB_APP_URL || "https://tutorialsninja.com/demo/");
  }

  // Expands the account menu so its account-related links can be selected.
  async openMyAccountMenu() {
    await this.myAccount.click();
  }

  // Opens the account menu and selects the registration page.
  async openRegister() {
    await this.openMyAccountMenu();
    await this.registerLink.click();
  }

  // Opens the account menu and selects the login page.
  async openLogin() {
    await this.openMyAccountMenu();
    await this.loginLink.click();
  }

  // Opens the account menu and selects the logout action.
  async openLogout() {
    await this.openMyAccountMenu();
    await this.logoutLink.click();
  }

  // Enters a product name in the search box and submits the search.
  async search(productName) {
    await this.searchInput.fill(productName);
    await this.searchButton.click();
  }
}

module.exports = { HomePage };
