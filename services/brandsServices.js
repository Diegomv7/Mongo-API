const faker = require('faker');
const Brand = require('../models/Brand.js');
const Product = require('../models/Product.js');
// const dataService = require('./dataService');


class brandsServices {

  async getAll() {
    try {
     const brands = await Brand.find();
     return brands;
    } catch (err) {
      console.error('Error consiguiendo las marcas:', err);
      throw new Error('Error getting brands');
    }
  }

  async getById(id) {
    try {
      const brand = await Brand.findOne({ _id: id });
      return brand;
    } catch (err) {
      console.error('Error consiguiendo la marca:', err);
      throw new Error('Error getting brand');
    }
  }

  async create({ id, brandName, description, active }) {
    try {
      if (!brandName || !description) {
        return { status: 400, message: 'brandName and description are required' };
      }
      const newBrand = new Brand({
        id,
        brandName,
        description,
        active: active !== undefined ? active : true
      });
      await newBrand.save();
      return newBrand;
    } catch (err) {
      console.error('Error creando la marca:', err);
      throw new Error('Error creating brand');
    }
  }

  async update(id, { brandName, description, active }) {
    try {
      const updatedBrand = await Brand.updateOne({
        _id: id
      }, {
        $set: { brandName, description, active }
      });
      return updatedBrand;
    } catch (err) {
      console.error('Error actualizando la marca:', err);
      throw new Error('Error updating brand');
    }
  }

  async delete(id) {
    try {
      const products = await Product.find({ brandId: id });
      if (products.length > 0) {
        return { status: 400, message: 'Cannot delete brand with associated products' };
      }
      const deleted = await Brand.deleteOne({ _id: id });
      return deleted;
    } catch (err) {
      console.error('Error eliminando la marca:', err);
      throw new Error('Error deleting brand');
    }
  }
}

module.exports = brandsServices;
