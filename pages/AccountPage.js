class AccountPage {
  // Stores the page and prepares locators for account forms, messages, and buttons.
  constructor(page) {
    this.page = page;
    this.heading = page.locator("#content h1");
    this.registerTitle = page.getByRole("heading", { name: "Register Account", exact: true });
    this.loginTitle = page.getByRole("heading", { name: "Returning Customer", exact: true });
    this.accountTitle = page.locator("#content h2").filter({ hasText: /^My Account$/ });
    this.logoutTitle = page.getByRole("heading", { name: "Account Logout", exact: true });
    this.createdTitle = page.getByRole("heading", { name: "Your Account Has Been Created!", exact: true });
    this.warning = page.locator(".alert-danger");

    this.firstName = page.locator("#input-firstname");
    this.lastName = page.locator("#input-lastname");
    this.email = page.locator("#input-email");
    this.telephone = page.locator("#input-telephone");
    this.password = page.locator("#input-password");
    this.confirm = page.locator("#input-confirm");
    this.agree = page.locator("input[name='agree']");
    this.registerSubmit = page.locator("#content input[type='submit']");
    this.loginSubmit = page.locator("input[value='Login']");
    this.continueButton = page.getByRole("link", { name: "Continue", exact: true });
  }

  // Fills in the customer's details, accepts the terms, and submits registration.
  async register(customer) {
    await this.firstName.fill(customer.firstName);
    await this.lastName.fill(customer.lastName);
    await this.email.fill(customer.email);
    await this.telephone.fill(customer.telephone);
    await this.password.fill(customer.password);
    await this.confirm.fill(customer.password);
    await this.agree.check();
    await this.registerSubmit.click();
  }

  // Enters the supplied login details and submits the login form.
  async login(email, password) {
    await this.email.fill(email ?? "");
    await this.password.fill(password ?? "");
    await this.loginSubmit.click();
  }

  // Clicks Continue to leave the account logout confirmation page.
  async continueAfterLogout() {
    await this.continueButton.click();
  }
}

module.exports = { AccountPage };
