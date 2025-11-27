const express = require('express');
const { getVolunteers, getVolunteerById, updateVolunteer, deleteVolunteer } = require('../controllers/volunteerController');
const { auth } = require('../middleware/auth');

const router = express.Router();

// All routes require authentication
router.use(auth);

// Get all volunteers
router.get('/', getVolunteers);

// Get volunteer by ID
router.get('/:id', getVolunteerById);

// Update volunteer
router.put('/:id', updateVolunteer);

// Delete volunteer
router.delete('/:id', deleteVolunteer);

module.exports = router;