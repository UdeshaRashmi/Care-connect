const Event = require('../models/Event');

// Get all events
const getEvents = async (req, res) => {
  try {
    const events = await Event.find({ isActive: true });
    res.json(events);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get event by ID
const getEventById = async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);
    
    if (event && event.isActive) {
      res.json(event);
    } else {
      res.status(404).json({ message: 'Event not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Create event
const createEvent = async (req, res) => {
  try {
    const {
      title,
      description,
      ngo,
      date,
      time,
      location,
      category,
      volunteersNeeded,
      skillsRequired,
      requirements,
      contactPerson,
      contactEmail,
      impact,
      image
    } = req.body;

    const event = new Event({
      title,
      description,
      ngo,
      date,
      time,
      location,
      category,
      volunteersNeeded,
      skillsRequired,
      requirements,
      contactPerson,
      contactEmail,
      impact,
      image
    });

    const createdEvent = await event.save();
    res.status(201).json(createdEvent);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update event
const updateEvent = async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);

    if (event) {
      event.title = req.body.title || event.title;
      event.description = req.body.description || event.description;
      event.date = req.body.date || event.date;
      event.time = req.body.time || event.time;
      event.location = req.body.location || event.location;
      event.category = req.body.category || event.category;
      event.volunteersNeeded = req.body.volunteersNeeded || event.volunteersNeeded;
      event.skillsRequired = req.body.skillsRequired || event.skillsRequired;
      event.requirements = req.body.requirements || event.requirements;
      event.contactPerson = req.body.contactPerson || event.contactPerson;
      event.contactEmail = req.body.contactEmail || event.contactEmail;
      event.impact = req.body.impact || event.impact;
      event.image = req.body.image || event.image;
      event.isActive = req.body.isActive !== undefined ? req.body.isActive : event.isActive;

      const updatedEvent = await event.save();
      res.json(updatedEvent);
    } else {
      res.status(404).json({ message: 'Event not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Delete event
const deleteEvent = async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);

    if (event) {
      event.isActive = false;
      await event.save();
      res.json({ message: 'Event removed' });
    } else {
      res.status(404).json({ message: 'Event not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getEvents,
  getEventById,
  createEvent,
  updateEvent,
  deleteEvent
};