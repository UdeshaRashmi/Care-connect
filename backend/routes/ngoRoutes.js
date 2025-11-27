const express = require('express');
const { getNGOs, getNGOById, updateNGO, deleteNGO } = require('../controllers/ngoController');
const { auth } = require('../middleware/auth');

const router = express.Router();

// All routes require authentication
router.use(auth);

// Get all NGOs
router.get('/', getNGOs);

// Get NGO by ID
router.get('/:id', getNGOById);

// Update NGO
router.put('/:id', updateNGO);

// Delete NGO
router.delete('/:id', deleteNGO);

module.exports = router;