const NGO = require('../models/NGO');

// Get all NGOs
const getNGOs = async (req, res) => {
  try {
    const ngos = await NGO.find({}).populate('user', 'name email');
    res.json(ngos);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get NGO by ID
const getNGOById = async (req, res) => {
  try {
    const ngo = await NGO.findById(req.params.id).populate('user', 'name email');
    
    if (ngo) {
      res.json(ngo);
    } else {
      res.status(404).json({ message: 'NGO not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update NGO
const updateNGO = async (req, res) => {
  try {
    const ngo = await NGO.findById(req.params.id);

    if (ngo) {
      ngo.organizationName = req.body.organizationName || ngo.organizationName;
      ngo.description = req.body.description || ngo.description;
      ngo.website = req.body.website || ngo.website;
      ngo.address = req.body.address || ngo.address;
      ngo.contactPerson = req.body.contactPerson || ngo.contactPerson;
      ngo.eventsCreated = req.body.eventsCreated || ngo.eventsCreated;
      ngo.totalVolunteers = req.body.totalVolunteers || ngo.totalVolunteers;
      ngo.verified = req.body.verified !== undefined ? req.body.verified : ngo.verified;

      const updatedNGO = await ngo.save();
      res.json(updatedNGO);
    } else {
      res.status(404).json({ message: 'NGO not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Delete NGO
const deleteNGO = async (req, res) => {
  try {
    const ngo = await NGO.findById(req.params.id);

    if (ngo) {
      await ngo.remove();
      res.json({ message: 'NGO removed' });
    } else {
      res.status(404).json({ message: 'NGO not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getNGOs,
  getNGOById,
  updateNGO,
  deleteNGO
};