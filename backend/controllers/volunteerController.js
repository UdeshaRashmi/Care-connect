const Volunteer = require('../models/Volunteer');

// Get all volunteers
const getVolunteers = async (req, res) => {
  try {
    const volunteers = await Volunteer.find({}).populate('user', 'name email');
    res.json(volunteers);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get volunteer by ID
const getVolunteerById = async (req, res) => {
  try {
    const volunteer = await Volunteer.findById(req.params.id).populate('user', 'name email');
    
    if (volunteer) {
      res.json(volunteer);
    } else {
      res.status(404).json({ message: 'Volunteer not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update volunteer
const updateVolunteer = async (req, res) => {
  try {
    const volunteer = await Volunteer.findById(req.params.id);

    if (volunteer) {
      volunteer.skills = req.body.skills || volunteer.skills;
      volunteer.availability = req.body.availability || volunteer.availability;
      volunteer.hoursContributed = req.body.hoursContributed || volunteer.hoursContributed;
      volunteer.eventsCompleted = req.body.eventsCompleted || volunteer.eventsCompleted;
      volunteer.events = req.body.events || volunteer.events;
      volunteer.achievements = req.body.achievements || volunteer.achievements;

      const updatedVolunteer = await volunteer.save();
      res.json(updatedVolunteer);
    } else {
      res.status(404).json({ message: 'Volunteer not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Delete volunteer
const deleteVolunteer = async (req, res) => {
  try {
    const volunteer = await Volunteer.findById(req.params.id);

    if (volunteer) {
      await volunteer.remove();
      res.json({ message: 'Volunteer removed' });
    } else {
      res.status(404).json({ message: 'Volunteer not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getVolunteers,
  getVolunteerById,
  updateVolunteer,
  deleteVolunteer
};