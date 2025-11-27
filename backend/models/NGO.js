const mongoose = require('mongoose');

const ngoSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  organizationName: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    required: true
  },
  website: {
    type: String
  },
  address: {
    street: String,
    city: String,
    country: String,
    zipCode: String
  },
  contactPerson: {
    name: String,
    phone: String,
    email: String
  },
  eventsCreated: {
    type: Number,
    default: 0
  },
  totalVolunteers: {
    type: Number,
    default: 0
  },
  verified: {
    type: Boolean,
    default: false
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('NGO', ngoSchema);