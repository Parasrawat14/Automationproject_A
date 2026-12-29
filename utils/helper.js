class Helper {
  // Removes currency symbols and other characters, then converts the remaining price to a number.
  static convertPriceToNumber(price) {
    return Number(price.replace(/[^0-9.]/g, ""));
  }

  // Returns the fixed product name, quantity, and total used by the helper's test data.
  static getProductDetails() {
    return {
      productName: "MacBook",
      productQuantity: "1",
      totalPrice: "$602.00",
    };
  }

  // Returns the fixed email and password used by the helper's login test data.
  static getLoginDetails() {
    return {
      email: "pavanol@xyz.com",
      password: "test@123",
    };
  }
}

module.exports = { Helper };
