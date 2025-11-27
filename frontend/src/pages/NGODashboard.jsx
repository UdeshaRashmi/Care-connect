 import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

function NGODashboard() {
  const [activeTab, setActiveTab] = useState('overview');

  const stats = [
    { label: 'Total Volunteers', value: '45', change: '+5', color: 'blue', icon: '👥' },
    { label: 'Active Events', value: '6', change: '+2', color: 'green', icon: '📅' },
    { label: 'Hours Contributed', value: '320', change: '+45', color: 'purple', icon: '⏱️' },
    { label: 'Pending Requests', value: '2', change: '-1', color: 'orange', icon: '📋' }
  ];

  const activeEvents = [
    { 
      id: 1, 
      title: 'Community Garden Project', 
      volunteers: 12, 
      needed: 20,
      date: '2024-01-15',
      location: 'Colombo City Park',
      category: 'Environment',
      status: 'active'
    },
    { 
      id: 2, 
      title: 'Education Drive for Children', 
      volunteers: 8, 
      needed: 15,
      date: '2024-01-20',
      location: 'Rural School Center',
      category: 'Education',
      status: 'active'
    },
    { 
      id: 3, 
      title: 'Medical Camp', 
      volunteers: 5, 
      needed: 10,
      date: '2024-01-25',
      location: 'Community Health Center',
      category: 'Healthcare',
      status: 'upcoming'
    }
  ];

  const volunteerRequests = [
    { 
      id: 1, 
      name: 'John Doe', 
      email: 'john@email.com',
      event: 'Community Garden Project', 
      date: '2024-01-10',
      skills: ['Gardening', 'Leadership'],
      status: 'pending'
    },
    { 
      id: 2, 
      name: 'Jane Smith', 
      email: 'jane@email.com',
      event: 'Education Drive for Children', 
      date: '2024-01-11',
      skills: ['Teaching', 'Childcare'],
      status: 'pending'
    },
    { 
      id: 3, 
      name: 'Mike Johnson', 
      email: 'mike@email.com',
      event: 'Medical Camp', 
      date: '2024-01-12',
      skills: ['First Aid', 'Nursing'],
      status: 'pending'
    }
  ];

  const recentActivities = [
    { action: 'Event Created', details: 'Medical Camp', time: '2 hours ago', type: 'event' },
    { action: 'Volunteer Approved', details: 'Sarah Wilson - Education Drive', time: '5 hours ago', type: 'approval' },
    { action: 'Hours Logged', details: 'Community Garden - 15 hours', time: '1 day ago', type: 'hours' },
    { action: 'Event Completed', details: 'Food Distribution', time: '2 days ago', type: 'completion' }
  ];

  const getColorClass = (color) => {
    const colors = {
      blue: 'bg-blue-500',
      green: 'bg-green-500',
      purple: 'bg-purple-500',
      orange: 'bg-orange-500'
    };
    return colors[color] || 'bg-gray-500';
  };

  const handleApprove = (requestId) => {
    console.log('Approved request:', requestId);
    // Add approval logic here
  };

  const handleReject = (requestId) => {
    console.log('Rejected request:', requestId);
    // Add rejection logic here
  };

  const handleCreateEvent = () => {
    console.log('Create new event');
    // Add create event logic here
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 pt-20 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-4xl font-bold text-gray-900 mb-2">NGO Dashboard</h1>
              <p className="text-xl text-gray-600">Manage your events and volunteers effectively.</p>
            </div>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleCreateEvent}
              className="bg-blue-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-blue-700 transition duration-200 shadow-lg"
            >
              + Create Event
            </motion.button>
          </div>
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
              className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6"
            >
              <div className="flex items-center justify-between mb-4">
                <div className={`w-12 h-12 ${getColorClass(stat.color)} bg-opacity-10 rounded-xl flex items-center justify-center`}>
                  <span className="text-2xl">{stat.icon}</span>
                </div>
                <span className={`text-sm font-medium ${
                  stat.change.startsWith('+') ? 'text-green-600' : 'text-red-600'
                }`}>
                  {stat.change}
                </span>
              </div>
              <div className="text-3xl font-bold text-gray-900 mb-1">{stat.value}</div>
              <div className="text-gray-600 text-sm">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
          {/* Left Column - Active Events & Recent Activity */}
          <div className="xl:col-span-2 space-y-8">
            {/* Active Events */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6"
            >
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-semibold text-gray-900">Active Events</h2>
                <Link 
                  to="/events" 
                  className="text-blue-600 hover:text-blue-700 font-medium text-sm"
                >
                  View All Events →
                </Link>
              </div>
              
              {activeEvents.length > 0 ? (
                <div className="space-y-4">
                  {activeEvents.map((event, index) => (
                    <motion.div
                      key={event.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.3 + index * 0.1 }}
                      whileHover={{ scale: 1.02 }}
                      className="border border-gray-200 rounded-xl p-4 hover:border-blue-300 transition-all duration-200"
                    >
                      <div className="flex justify-between items-start mb-3">
                        <div className="flex-1">
                          <div className="flex items-center space-x-3 mb-2">
                            <h3 className="font-semibold text-lg text-gray-900">{event.title}</h3>
                            <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                              event.status === 'active' 
                                ? 'bg-green-100 text-green-800'
                                : 'bg-blue-100 text-blue-800'
                            }`}>
                              {event.status}
                            </span>
                          </div>
                          <div className="grid grid-cols-2 gap-4 text-sm text-gray-600">
                            <div className="flex items-center">
                              <span className="mr-2">📅</span>
                              {event.date}
                            </div>
                            <div className="flex items-center">
                              <span className="mr-2">📍</span>
                              {event.location}
                            </div>
                            <div className="flex items-center">
                              <span className="mr-2">👥</span>
                              {event.volunteers}/{event.needed} volunteers
                            </div>
                            <div className="flex items-center">
                              <span className="mr-2">🏷️</span>
                              {event.category}
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="flex justify-between items-center">
                        {/* Progress Bar */}
                        <div className="flex-1 mr-4">
                          <div className="w-full bg-gray-200 rounded-full h-2">
                            <div 
                              className="bg-green-500 h-2 rounded-full" 
                              style={{ width: `${(event.volunteers / event.needed) * 100}%` }}
                            ></div>
                          </div>
                          <div className="text-xs text-gray-500 mt-1">
                            {Math.round((event.volunteers / event.needed) * 100)}% filled
                          </div>
                        </div>
                        <div className="flex space-x-2">
                          <button className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-700 transition duration-200">
                            Manage
                          </button>
                          <button className="border border-gray-300 text-gray-700 px-4 py-2 rounded-lg text-sm font-medium hover:bg-gray-50 transition duration-200">
                            View
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8">
                  <div className="text-6xl mb-4">📅</div>
                  <p className="text-gray-500 text-lg mb-4">No active events</p>
                  <button 
                    onClick={handleCreateEvent}
                    className="bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition duration-200"
                  >
                    Create Your First Event
                  </button>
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
              <div className="space-y-4">
                {recentActivities.map((activity, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 + index * 0.1 }}
                    className="flex items-center space-x-4 p-3 hover:bg-gray-50 rounded-lg transition duration-200"
                  >
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                      activity.type === 'event' ? 'bg-blue-100 text-blue-600' :
                      activity.type === 'approval' ? 'bg-green-100 text-green-600' :
                      activity.type === 'hours' ? 'bg-purple-100 text-purple-600' :
                      'bg-orange-100 text-orange-600'
                    }`}>
                      {activity.type === 'event' && '📝'}
                      {activity.type === 'approval' && '✅'}
                      {activity.type === 'hours' && '⏱️'}
                      {activity.type === 'completion' && '🎉'}
                    </div>
                    <div className="flex-1">
                      <div className="font-medium text-gray-900">{activity.action}</div>
                      <div className="text-sm text-gray-600">{activity.details}</div>
                    </div>
                    <div className="text-sm text-gray-500">{activity.time}</div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Right Column - Volunteer Requests & Quick Stats */}
          <div className="space-y-8">
            {/* Volunteer Requests */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
              className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6"
            >
              <h2 className="text-2xl font-semibold text-gray-900 mb-6">Volunteer Requests</h2>
              {volunteerRequests.length > 0 ? (
                <div className="space-y-4">
                  {volunteerRequests.map((request, index) => (
                    <motion.div
                      key={request.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.5 + index * 0.1 }}
                      className="border border-gray-200 rounded-xl p-4"
                    >
                      <div className="mb-3">
                        <h3 className="font-semibold text-gray-900 mb-1">{request.name}</h3>
                        <p className="text-sm text-gray-600 mb-2">{request.email}</p>
                        <p className="text-sm text-gray-600 mb-2">
                          Applied for <span className="font-medium">{request.event}</span>
                        </p>
                        <div className="text-xs text-gray-500 mb-2">Applied on {request.date}</div>
                        <div className="flex flex-wrap gap-1">
                          {request.skills.map((skill, idx) => (
                            <span key={idx} className="px-2 py-1 bg-blue-100 text-blue-600 text-xs rounded">
                              {skill}
                            </span>
                          ))}
                        </div>
                      </div>
                      <div className="flex space-x-2">
                        <motion.button
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={() => handleApprove(request.id)}
                          className="flex-1 bg-green-600 text-white py-2 rounded-lg text-sm font-medium hover:bg-green-700 transition duration-200"
                        >
                          Approve
                        </motion.button>
                        <motion.button
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={() => handleReject(request.id)}
                          className="flex-1 bg-red-600 text-white py-2 rounded-lg text-sm font-medium hover:bg-red-700 transition duration-200"
                        >
                          Reject
                        </motion.button>
                      </div>
                    </motion.div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8">
                  <div className="text-6xl mb-4">👥</div>
                  <p className="text-gray-500 text-lg">No pending requests</p>
                </div>
              )}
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
                <button className="w-full flex items-center p-4 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 transition duration-200">
                  <span className="text-lg mr-3">📊</span>
                  <span className="font-medium">View Analytics</span>
                </button>
                <button className="w-full flex items-center p-4 bg-green-50 text-green-600 rounded-lg hover:bg-green-100 transition duration-200">
                  <span className="text-lg mr-3">📝</span>
                  <span className="font-medium">Manage Volunteers</span>
                </button>
                <button className="w-full flex items-center p-4 bg-purple-50 text-purple-600 rounded-lg hover:bg-purple-100 transition duration-200">
                  <span className="text-lg mr-3">📋</span>
                  <span className="font-medium">Generate Reports</span>
                </button>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default NGODashboard;