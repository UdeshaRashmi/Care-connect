const mongoose = require('mongoose');

const volunteerSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  skills: [{
    type: String
  }],
  availability: {
    type: String,
    enum: ['weekdays', 'weekends', 'anytime']
  },
  hoursContributed: {
    type: Number,
    default: 0
  },
  eventsCompleted: {
    type: Number,
    default: 0
  },
  events: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Event'
  }],
  achievements: [{
    name: String,
    earned: Boolean,
    date: Date
  }]
}, {
  timestamps: true
});

module.exports = mongoose.model('Volunteer', volunteerSchema);