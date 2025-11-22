const express = require('express');
const router = express.Router();
const usersController = require('../controllers/usersController');

// CRUD routes
router.get('/', usersController.getAllUsers);       // Read all
router.get('/:id', usersController.getUserById);    // Read one
router.post('/', usersController.createUser);       // Create
router.put('/:id', usersController.updateUser);     // Update
router.delete('/:id', usersController.deleteUser);  // Delete

module.exports = router;
