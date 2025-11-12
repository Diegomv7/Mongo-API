// services/usersService.js
const faker = require('faker');
const User = require('../models/User.js');
// const dataService = require('./dataService.js');

class UserService {
  async getAll() {
    try {
      const users = await User.find();
      return users;
    } catch (err) {
      console.error('Error consiguiendo los usuarios:', err);
      throw new Error('Error getting users');
    }
  }

  async getById(id) {
    try {
      const user = await User.findOne({ id: id });
      return user;
    } catch (err) {
      console.error('Error consiguiendo user por su ID:', err);
      throw new Error('Error getting user by ID');
    }
  }

  async create({ id, name, username, password }) {
    try {
      const newUser = new User({ id, name, username, password });
      const savedUser = await newUser.save();
      return savedUser;
    } catch (err) {
      console.error('Error creando un nuevo user:', err);
      throw new Error('Error creating user');
    }
  }

  async update(id, { name, username, password }) {
    try {
      const userUpdated = await User.updateOne({
        id: id
      }, {
        $set: { name, username, password }
      });
      return userUpdated;
    } catch (err) {
      console.error('Error actualizando el user:', err);
      throw new Error('Error updating user');
    }
  }

  async delete(id) {
    try {
      const deleted = await User.deleteOne({ id: id });
      return deleted;
    } catch (err) {
      console.error('Error eliminando el user:', err);
      throw new Error('Error deleting user');
    }
  }
}

module.exports = UserService;
