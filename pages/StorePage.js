class StorePage {
  // Stores the page and prepares locators for search results, products, and the cart.
  constructor(page) {
    this.page = page;
    this.searchHeading = page.getByRole("heading", { name: "Search -", exact: false });
    this.productLinks = page.locator("#content .product-layout .caption h4 a");
    this.productHeading = page.locator("#content h1");
    this.quantity = page.locator("#input-quantity");
    this.addToCart = page.locator("#button-cart");
    this.successAlert = page.locator(".alert-success");
    this.cartLink = page.locator("#cart");
  }

  // Opens the first product link whose visible text matches the requested product.
  async openProduct(productName) {
    await this.productLinks.filter({ hasText: productName }).first().click();
  }

  // Sets a quantity when supplied, then submits the add-to-cart action.
  async addProductToCart(quantity) {
    if (quantity) {
      await this.quantity.fill(String(quantity));
    }
    await this.addToCart.click();
  }

  // Opens the cart menu and follows its link to the full shopping cart page.
  async openCart() {
    await this.cartLink.click();
    await this.page.locator("#cart a[href*='route=checkout/cart']").first().click();
  }
}

module.exports = { StorePage };
