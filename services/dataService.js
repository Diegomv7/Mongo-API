const faker = require('faker');

class DataService {
  constructor() {
    this.users = [];
    this.brands = [];
    this.categories = [];
    this.products = [];
    this.generateUsers();
    this.generateBrands();
    this.generateCategories();
    this.generateProducts();
  }

  generateUsers() {
    const limit = 4;
    for (let i = 0; i < limit; i++) {
      this.users.push({
        id: faker.datatype.uuid(),
        name: faker.name.findName(),
        username: faker.internet.userName(),
        password: faker.internet.password(),
      });
    }
  }

  generateBrands() {
    const limit = 4;
    for (let i = 0; i < limit; i++) {
      this.brands.push({
        id: faker.datatype.uuid(),
        brandName: faker.company.companyName(),
        description: faker.commerce.productDescription(),
        active: faker.datatype.boolean()
      });
    }
  }

  generateCategories() {
    const limit = 4;
    for (let i = 0; i < limit; i++) {
      this.categories.push({
        id: faker.datatype.uuid(),
        categoryName: faker.commerce.department(),
        description: faker.commerce.productDescription(),
        active: faker.datatype.boolean()
      });
    }
  }

  generateProducts() {
      const limit = 4;
      for (let i = 0; i < limit; i++) {
        const randomCategory = this.categories[Math.floor(Math.random() * this.categories.length)];
        const randomBrand = this.brands[Math.floor(Math.random() * this.brands.length)];
        this.products.push({
          id: faker.datatype.uuid(),
          productName: faker.commerce.productName(),
          price: faker.commerce.price(),
          image: faker.image.imageUrl(),
          category: randomCategory,
          brand: randomBrand
        });
    }
  }

}

module.exports =  new DataService();
