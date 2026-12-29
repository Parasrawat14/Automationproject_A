class CartPage {
  // Stores the page and prepares locators for the cart heading and product rows.
  constructor(page) {
    this.page = page;
    this.heading = page.getByRole("heading", { name: /^Shopping Cart/ });
    this.cartRows = page.locator("form .table-responsive table tbody tr");
  }

  // Returns the cart row containing the requested product name.
  async productRow(productName) {
    return this.cartRows.filter({ hasText: productName });
  }

  // Finds a product row and reads the value in its quantity input.
  async productQuantity(productName) {
    const row = await this.productRow(productName);
    return row.locator("input[name^='quantity']").inputValue();
  }

  // Finds a product row and reads the displayed price from its price column.
  async productPrice(productName) {
    const row = await this.productRow(productName);
    return row.locator("td").nth(4).textContent();
  }

  // Reads the last cell in the cart totals table as the final cart total.
  async cartTotal() {
    return this.page.locator("#content table.table-bordered tbody tr").last().locator("td").last().textContent();
  }
}

module.exports = { CartPage };
