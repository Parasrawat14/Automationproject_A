const { faker } = require("@faker-js/faker");

class RandomDataUtil {
  // Generates a random first name with Faker.
  static getFirstName() {
    return faker.person.firstName();
  }

  // Generates a random last name with Faker.
  static getLastName() {
    return faker.person.lastName();
  }

  // Generates a random full name with Faker.
  static getFullName() {
    return faker.person.fullName();
  }

  // Generates a random email address with Faker.
  static getEmail() {
    return faker.internet.email();
  }

  // Generates a random phone number with Faker.
  static getPhoneNumber() {
    return faker.phone.number();
  }

  // Generates a random username with Faker.
  static getUsername() {
    return faker.internet.username();
  }

  // Generates a random password with the requested length.
  static getPassword(length = 10) {
    return faker.internet.password({ length });
  }

  // Generates a random country name with Faker.
  static getCountry() {
    return faker.location.country();
  }

  // Generates a random state name with Faker.
  static getState() {
    return faker.location.state();
  }

  // Generates a random city name with Faker.
  static getCity() {
    return faker.location.city();
  }

  // Generates a random street name with Faker.
  static getStreet() {
    return faker.location.street();
  }

  // Generates a random street address with Faker.
  static getStreetAddress() {
    return faker.location.streetAddress();
  }

  // Generates a random postal code with Faker.
  static getZipCode() {
    return faker.location.zipCode();
  }

  // Generates a random latitude value with Faker.
  static getLatitude() {
    return faker.location.latitude();
  }

  // Generates a random longitude value with Faker.
  static getLongitude() {
    return faker.location.longitude();
  }

  // Returns the current date in YYYY-MM-DD format.
  static getCurrentDate() {
    return new Date().toISOString().slice(0, 10);
  }

  // Returns a random date from the requested number of recent days in YYYY-MM-DD format.
  static getRecentDate(days = 10) {
    return faker.date.recent({ days }).toISOString().slice(0, 10);
  }

  // Returns a random future date within the requested number of years in YYYY-MM-DD format.
  static getFutureDate(years = 1) {
    return faker.date.future({ years }).toISOString().slice(0, 10);
  }

  // Returns a random past date within the requested number of years in YYYY-MM-DD format.
  static getPastDate(years = 1) {
    return faker.date.past({ years }).toISOString().slice(0, 10);
  }

  // Generates a random product name with Faker.
  static getProductName() {
    return faker.commerce.productName();
  }

  // Generates a random product description with Faker.
  static getProductDescription() {
    return faker.commerce.productDescription();
  }

  // Generates a random product price between 1 and 500 with two decimal places.
  static getProductPrice() {
    return faker.commerce.price({ min: 1, max: 500, dec: 2 });
  }

  // Generates a random commerce department name with Faker.
  static getDepartment() {
    return faker.commerce.department();
  }

  // Generates a random image URL with Faker.
  static getImageUrl() {
    return faker.image.url();
  }

  // Generates a random integer from 1 through 999.
  static getNumber() {
    return faker.number.int({ min: 1, max: 999 });
  }

  // Builds an invalid-login object using generated username and password values.
  static generateInvalidLoginPayload() {
    return {
      username: RandomDataUtil.getUsername(),
      password: RandomDataUtil.getPassword(),
    };
  }

  // Builds a product object with generated title, price, description, image, and category values.
  static generateProductPayload() {
    return {
      title: RandomDataUtil.getProductName(),
      price: Number(RandomDataUtil.getProductPrice()),
      description: RandomDataUtil.getProductDescription(),
      image: RandomDataUtil.getImageUrl(),
      category: RandomDataUtil.getDepartment().toLowerCase(),
    };
  }

  // Builds a product payload and prefixes its title to mark it as updated.
  static generateUpdatedProductPayload() {
    const product = RandomDataUtil.generateProductPayload();
    return {
      ...product,
      title: `Updated ${product.title}`,
    };
  }

  // Builds a user object containing generated identity, contact, and address details.
  static generateUserPayload() {
    return {
      email: RandomDataUtil.getEmail(),
      username: RandomDataUtil.getUsername(),
      password: RandomDataUtil.getPassword(),
      name: {
        firstname: RandomDataUtil.getFirstName(),
        lastname: RandomDataUtil.getLastName(),
      },
      address: {
        city: RandomDataUtil.getCity(),
        street: RandomDataUtil.getStreet(),
        number: RandomDataUtil.getNumber(),
        zipcode: RandomDataUtil.getZipCode(),
        geolocation: {
          lat: RandomDataUtil.getLatitude(),
          long: RandomDataUtil.getLongitude(),
        },
      },
      phone: RandomDataUtil.getPhoneNumber(),
    };
  }

  // Builds a user payload and prefixes its username to mark it as updated.
  static generateUserUpdatePayload() {
    const user = RandomDataUtil.generateUserPayload();
    return {
      ...user,
      username: `updated-${user.username}`,
    };
  }

  // Builds a cart payload for the given user with a generated date and one generated product.
  static generateCartPayload(userId) {
    return {
      userId,
      date: RandomDataUtil.getCurrentDate(),
      products: [
        {
          productId: RandomDataUtil.getNumber(),
          quantity: RandomDataUtil.getNumber(),
        },
      ],
    };
  }

  // Builds an updated cart payload for the given user with a new date and generated product.
  static generateUpdatedCartPayload(userId) {
    return {
      userId,
      date: RandomDataUtil.getCurrentDate(),
      products: [
        {
          productId: RandomDataUtil.getNumber(),
          quantity: RandomDataUtil.getNumber(),
        },
      ],
    };
  }
}

module.exports = { RandomDataUtil };
