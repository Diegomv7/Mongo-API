const faker = require('faker');
const Category = require('../models/Category.js')
const Product = require('../models/Product.js');
// const dataService = require('./dataService');

class categoriesServices {
  async getAll() {
    try {
      const categories = await Category.find();
      return categories;
    } catch (err) {
      console.error('Error consiguiendo las categorías:', err);
      throw new Error('Error getting categories');
    }
  }

  async getById(id) {
    try {
      const category = await Category.findOne({ _id: id });
      return category;
    } catch (err) {
      console.error('Error consiguiendo la categoría:', err);
      throw new Error('Error getting category');
    }
  }

  async create({ id, categoryName, description, active }) {
    try {
      if (!categoryName || !description) {
      return { status: 400, message: 'categoryName and description are required' };
    }
      const newCategory = new Category({
        id,
        categoryName,
        description,
        active: active !== undefined ? active : true
      });
      await newCategory.save();
      return newCategory;
    } catch (err) {
      console.error('Error creando la categoría:', err);
      throw new Error('Error creating category');
    }
  }


  async update(id, { categoryName, description, active }) {
    try {
      const updatedCategory = await Category.updateOne({
        _id: id
      }, {
        $set: { categoryName, description, active }
      });

      return updatedCategory;
    } catch (err) {
      console.error('Error actualizando la categoría:', err);
      throw new Error('Error updating category');
    }
  }

  async delete(id) {
    try {
      const products = await Product.find({ categoryId: id });
      if (products.length > 0) {
        return { status: 400, message: 'Cannot delete category with associated products' };
      }
      const deleted = await Category.deleteOne({ _id: id });
      return deleted;
    } catch (err) {
      console.error('Error eliminando la categoría:', err);
      throw new Error('Error deleting category');
    }
  }
}

module.exports = categoriesServices;
