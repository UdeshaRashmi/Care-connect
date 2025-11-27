 import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

function VolunteerDashboard() {
  const upcomingEvents = [
    { 
      id: 1, 
      title: 'Beach Cleanup', 
      date: '2024-01-15', 
      time: '08:00 AM - 12:00 PM',
      location: 'Colombo Beach', 
      ngo: 'Eco Warriors',
      volunteersNeeded: 15,
      category: 'Environment'
    },
    { 
      id: 2, 
      title: 'Food Distribution', 
      date: '2024-01-20', 
      time: '09:00 AM - 01:00 PM',
      location: 'Community Center', 
      ngo: 'Food for All',
      volunteersNeeded: 8,
      category: 'Social Service'
    }
  ];

  const completedEvents = [
    { 
      id: 1, 
      title: 'Tree Planting', 
      date: '2024-01-05', 
      hours: 4,
      ngo: 'Green Earth',
      impact: '50 trees planted'
    },
    { 
      id: 2, 
      title: 'Elderly Care', 
      date: '2024-01-08', 
      hours: 6,
      ngo: 'Senior Support',
      impact: '15 seniors assisted'
    },
    { 
      id: 3, 
      title: 'Education Drive', 
      date: '2024-01-03', 
      hours: 5,
      ngo: 'Learn & Grow',
      impact: '100 books distributed'
    }
  ];

  const stats = [
    { label: 'Total Hours', value: '24', color: 'text-blue-600', icon: '⏱️' },
    { label: 'Events Completed', value: '8', color: 'text-green-600', icon: '✅' },
    { label: 'Upcoming Events', value: '2', color: 'text-purple-600', icon: '📅' },
    { label: 'NGOs Worked With', value: '5', color: 'text-orange-600', icon: '🤝' }
  ];

  const achievements = [
    { name: 'First Volunteer', earned: true, icon: '🌟' },
    { name: '10 Hours', earned: true, icon: '⏰' },
    { name: 'Eco Warrior', earned: true, icon: '🌿' },
    { name: 'Community Hero', earned: false, icon: '🦸' },
    { name: '50 Hours', earned: false, icon: '🏆' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 pt-20 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8 text-center"
        >
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Volunteer Dashboard</h1>
          <p className="text-xl text-gray-600">Welcome back! Here's your volunteering journey.</p>
        </motion.div>

        {/* Stats Grid */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              whileHover={{ scale: 1.05, y: -5 }}
              className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100"
            >
              <div className="flex items-center justify-between">
                <div>
                  <div className={`text-3xl font-bold ${stat.color} mb-2`}>{stat.value}</div>
                  <div className="text-gray-600 text-sm">{stat.label}</div>
                </div>
                <div className="text-2xl">{stat.icon}</div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
          {/* Left Column - Upcoming Events & Quick Actions */}
          <div className="xl:col-span-2 space-y-8">
            {/* Upcoming Events */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6"
            >
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-semibold text-gray-900">Upcoming Events</h2>
                <Link 
                  to="/events" 
                  className="text-blue-600 hover:text-blue-700 font-medium text-sm"
                >
                  View All Events →
                </Link>
              </div>
              
              {upcomingEvents.length > 0 ? (
                <div className="space-y-4">
                  {upcomingEvents.map((event, index) => (
                    <motion.div
                      key={event.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.3 + index * 0.1 }}
                      whileHover={{ scale: 1.02 }}
                      className="border border-gray-200 rounded-xl p-4 hover:border-blue-300 transition-all duration-200"
                    >
                      <div className="flex justify-between items-start mb-3">
                        <div>
                          <h3 className="font-semibold text-lg text-gray-900 mb-1">{event.title}</h3>
                          <p className="text-sm text-gray-600 mb-1">{event.ngo}</p>
                          <div className="flex items-center text-sm text-gray-500 space-x-4">
                            <span>📅 {event.date}</span>
                            <span>⏰ {event.time}</span>
                            <span>📍 {event.location}</span>
                          </div>
                        </div>
                        <span className="px-3 py-1 bg-blue-100 text-blue-600 text-xs rounded-full font-medium">
                          {event.category}
                        </span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600">
                          👥 {event.volunteersNeeded} volunteers needed
                        </span>
                        <div className="flex space-x-2">
                          <button className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-700 transition duration-200">
                            View Details
                          </button>
                          <button className="border border-blue-600 text-blue-600 px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-50 transition duration-200">
                            Cancel
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8">
                  <div className="text-6xl mb-4">📅</div>
                  <p className="text-gray-500 text-lg mb-4">No upcoming events</p>
                  <Link 
                    to="/events" 
                    className="bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition duration-200"
                  >
                    Browse Events
                  </Link>
                </div>
              )}
            </motion.div>

            {/* Recent Activity */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6"
            >
              <h2 className="text-2xl font-semibold text-gray-900 mb-6">Recent Activity</h2>
              {completedEvents.length > 0 ? (
                <div className="space-y-4">
                  {completedEvents.map((event, index) => (
                    <motion.div
                      key={event.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.4 + index * 0.1 }}
                      className="border-l-4 border-green-500 bg-green-50 rounded-r-lg p-4"
                    >
                      <div className="flex justify-between items-start">
                        <div>
                          <h3 className="font-semibold text-gray-900 mb-1">{event.title}</h3>
                          <p className="text-sm text-gray-600 mb-2">{event.ngo}</p>
                          <div className="flex items-center text-sm text-gray-600 space-x-4">
                            <span>✅ Completed on {event.date}</span>
                            <span>⏱️ {event.hours} hours</span>
                            <span>✨ {event.impact}</span>
                          </div>
                        </div>
                        <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">
                          Share
                        </button>
                      </div>
                    </motion.div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8">
                  <div className="text-6xl mb-4">📊</div>
                  <p className="text-gray-500 text-lg">No recent activity</p>
                </div>
              )}
            </motion.div>
          </div>

          {/* Right Column - Achievements & Quick Stats */}
          <div className="space-y-8">
            {/* Achievements */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
              className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6"
            >
              <h2 className="text-2xl font-semibold text-gray-900 mb-6">Your Achievements</h2>
              <div className="space-y-4">
                {achievements.map((achievement, index) => (
                  <motion.div
                    key={achievement.name}
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.5 + index * 0.1 }}
                    className={`flex items-center p-3 rounded-lg ${
                      achievement.earned ? 'bg-yellow-50 border border-yellow-200' : 'bg-gray-50 border border-gray-200'
                    }`}
                  >
                    <div className="text-2xl mr-3">{achievement.icon}</div>
                    <div className="flex-1">
                      <div className={`font-medium ${achievement.earned ? 'text-gray-900' : 'text-gray-400'}`}>
                        {achievement.name}
                      </div>
                    </div>
                    {achievement.earned ? (
                      <span className="text-green-600 text-sm font-medium">Earned</span>
                    ) : (
                      <span className="text-gray-400 text-sm">Locked</span>
                    )}
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Quick Actions */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 }}
              className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6"
            >
              <h2 className="text-2xl font-semibold text-gray-900 mb-6">Quick Actions</h2>
              <div className="space-y-3">
                <Link 
                  to="/events" 
                  className="flex items-center p-4 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 transition duration-200"
                >
                  <span className="text-lg mr-3">🔍</span>
                  <span className="font-medium">Find New Events</span>
                </Link>
                <button className="w-full flex items-center p-4 bg-green-50 text-green-600 rounded-lg hover:bg-green-100 transition duration-200">
                  <span className="text-lg mr-3">📝</span>
                  <span className="font-medium">Update Profile</span>
                </button>
                <button className="w-full flex items-center p-4 bg-purple-50 text-purple-600 rounded-lg hover:bg-purple-100 transition duration-200">
                  <span className="text-lg mr-3">📊</span>
                  <span className="font-medium">Download Certificate</span>
                </button>
              </div>
            </motion.div>

            {/* Impact Summary */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.6 }}
              className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl shadow-lg p-6 text-white"
            >
              <h2 className="text-xl font-semibold mb-4">Your Impact</h2>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span>Hours Contributed</span>
                  <span className="font-semibold">24 hours</span>
                </div>
                <div className="flex justify-between">
                  <span>Lives Touched</span>
                  <span className="font-semibold">150+ people</span>
                </div>
                <div className="flex justify-between">
                  <span>Carbon Reduced</span>
                  <span className="font-semibold">50 kg</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default VolunteerDashboard;