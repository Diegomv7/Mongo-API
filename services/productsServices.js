const faker = require('faker');
const Product = require('../models/Product.js')
const Category = require('../models/Category.js')
const Brand = require('../models/Brand.js');
// const dataService = require('./dataService');
// const BrandsServices = require('./brandsServices.js');
// const CategoriesServices = require('./categoriesServices.js');

class productsServices {
  async getAll() {
    try {
     const products = await Product.find().populate('categoryId').populate('brandId');
     return products;
    } catch (err) {
      console.error('Error consiguiendo los productos:', err);
      throw new Error('Error getting products');
    }
  }

  async getById(id) {
    try {
      const product = await Product.findOne({ _id: id }).populate('categoryId').populate('brandId');
      return product;
    } catch (err) {
      console.error('Error consiguiendo el producto:', err);
      throw new Error('Error getting product');
    }
  }

  async getByCategory(categoryId) {
    try {
      const products = await Product.find({ categoryId: categoryId })
        .populate('categoryId')
        .populate('brandId');

      return products;
    } catch (err) {
      console.error('Error consiguiendo productos por categoría:', err);
      throw new Error('Error getting products by category');
    }
  }

  async getByBrand(brandId) {
    try {
      const products = await Product.find({ brandId: brandId })
        .populate('categoryId')
        .populate('brandId');

      return products;
    } catch (err) {
      console.error('Error consiguiendo productos por marca:', err);
      throw new Error('Error getting products by brand');
    }
  }

  async create( id, productName, price, image, categoryId, brandId ) {
    try {
      if (!id || !productName || price === undefined || !categoryId || !brandId) {
        return { status: 400, message: 'id, productName, price, categoryId and brandId are required' };
      }
      const newProduct = new Product({
        id,
        productName,
        price,
        image,
        categoryId,
        brandId
      });
      await newProduct.save();
      return newProduct;
    } catch (err) {
      console.error('Error creando el producto:', err);
      throw new Error('Error creating product');
    }
  }

  async update(id, { productName, price, image, categoryId, brandId }) {
    try {
      const updatedProduct = await Product.updateOne({
         _id: id
        }, {
           $set: { productName, price, image, categoryId, brandId }
        });
      return updatedProduct;
    } catch (err) {
      console.error('Error actualizando el producto:', err);
      throw new Error('Error updating product');
    }
  }


  async delete(id) {
    try {
      const deleted = await Product.deleteOne({ _id: id });
      return deleted;
    } catch (err) {
      console.error('Error eliminando el producto:', err);
      throw new Error('Error deleting product');
    }
  }
}

module.exports = productsServices;
