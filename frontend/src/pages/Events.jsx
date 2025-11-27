 import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";

const sampleEvents = [
  {
    id: "ev1",
    title: "Community Garden Build",
    ngo: "GreenRoots Sri Lanka",
    date: "2024-03-15",
    time: "08:00 AM - 12:00 PM",
    location: "Colombo City Park",
    image: "https://sites.evergreen.edu/urbanecologyw18/wp-content/uploads/sites/361/2018/03/urban-garden-lg_0.jpg",
    category: "Environment",
    volunteersNeeded: 15,
    volunteersRegistered: 8,
    description: "Help us build a community garden in the heart of Colombo to promote urban farming and sustainable living. This project will provide fresh produce for local communities and create a green space for everyone to enjoy.",
    duration: "4 hours",
    skillsRequired: ["Gardening", "Construction", "Teamwork"],
    requirements: ["Comfortable clothing", "Water bottle", "Sun protection"],
    contactPerson: "Mr. Perera",
    contactEmail: "perera@greenroots.lk",
    impact: "Create sustainable food source for 50 families"
  },
  {
    id: "ev2",
    title: "Elderly Care Support Program",
    ngo: "HomeCare Lanka",
    date: "2024-03-20",
    time: "09:00 AM - 12:00 PM",
    location: "Kandy Elderly Home",
    image: "https://santecares.com/wp-content/uploads/2018/03/iStock-804432340.jpg",
    category: "Social",
    volunteersNeeded: 8,
    volunteersRegistered: 5,
    description: "Spend quality time with elderly residents, assist with daily activities, and organize recreational activities. Your presence can bring joy and comfort to our senior community members.",
    duration: "3 hours",
    skillsRequired: ["Empathy", "Communication", "Patience"],
    requirements: ["Friendly attitude", "Listening skills"],
    contactPerson: "Ms. Fernando",
    contactEmail: "fernando@homecare.lk",
    impact: "Support 30 elderly residents weekly"
  },
  {
    id: "ev3",
    title: "River Cleanup Drive",
    ngo: "BlueWave Environmental",
    date: "2024-03-25",
    time: "07:00 AM - 12:00 PM",
    location: "Negombo Lagoon",
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=500&auto=format&fit=crop",
    category: "Environment",
    volunteersNeeded: 20,
    volunteersRegistered: 12,
    description: "Join us in cleaning up the Negombo lagoon and surrounding waterways. Help protect marine life and maintain the natural beauty of our coastal ecosystems.",
    duration: "5 hours",
    skillsRequired: ["Physical fitness", "Teamwork"],
    requirements: ["Sturdy shoes", "Gloves", "Water bottle"],
    contactPerson: "Mr. Silva",
    contactEmail: "silva@bluewave.lk",
    impact: "Clean 2km of coastline"
  },
  {
    id: "ev4",
    title: "Medical Health Camp",
    ngo: "Health4All Foundation",
    date: "2024-04-05",
    time: "08:00 AM - 02:00 PM",
    location: "Galle Community Center",
    image: "https://images.unsplash.com/photo-1549576490-b0b4831ef60a?q=80&w=500&auto=format&fit=crop",
    category: "Health",
    volunteersNeeded: 12,
    volunteersRegistered: 7,
    description: "Assist in organizing and running a free medical camp for underprivileged communities. Help with registration, patient guidance, and support medical professionals.",
    duration: "6 hours",
    skillsRequired: ["Organization", "Communication", "First Aid"],
    requirements: ["Comfortable clothing", "Mask"],
    contactPerson: "Dr. Rajapakse",
    contactEmail: "rajapakse@health4all.lk",
    impact: "Provide healthcare to 200+ individuals"
  },
  {
    id: "ev5",
    title: "Children's Education Program",
    ngo: "EduCare Sri Lanka",
    date: "2024-04-10",
    time: "02:00 PM - 06:00 PM",
    location: "Jaffna Rural School",
    image: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?q=80&w=500&auto=format&fit=crop",
    category: "Education",
    volunteersNeeded: 10,
    volunteersRegistered: 6,
    description: "Teach and mentor children from rural communities in basic education skills, including literacy, numeracy, and creative activities.",
    duration: "4 hours",
    skillsRequired: ["Teaching", "Patience", "Creativity"],
    requirements: ["Educational materials", "Positive attitude"],
    contactPerson: "Ms. Kumar",
    contactEmail: "kumar@educare.lk",
    impact: "Educate 100+ children monthly"
  },
  {
    id: "ev6",
    title: "Disaster Relief Support",
    ngo: "Sri Lanka Red Cross",
    date: "2024-04-15",
    time: "06:00 AM - 02:00 PM",
    location: "Matara Flood Relief Center",
    image: "https://images.unsplash.com/photo-1585110396000-c9ffd4e4b308?q=80&w=500&auto=format&fit=crop",
    category: "Emergency",
    volunteersNeeded: 25,
    volunteersRegistered: 15,
    description: "Help distribute essential supplies and support communities affected by recent floods. Your assistance is crucial in providing relief to affected families.",
    duration: "8 hours",
    skillsRequired: ["Physical fitness", "Emergency response", "Teamwork"],
    requirements: ["Sturdy boots", "Rain gear", "First aid knowledge"],
    contactPerson: "Mr. Bandara",
    contactEmail: "bandara@redcross.lk",
    impact: "Support 500+ affected families"
  }
];

function Events() {
  const [events] = useState(sampleEvents);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [sortBy, setSortBy] = useState("dateAsc");
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [viewMode, setViewMode] = useState("grid"); // grid or list
  const [showBookmarked, setShowBookmarked] = useState(false);
  const [bookmarkedEvents, setBookmarkedEvents] = useState(new Set());

  const categories = useMemo(
    () => ["All", ...new Set(events.map(event => event.category))],
    [events]
  );

  const toggleBookmark = (eventId) => {
    const newBookmarks = new Set(bookmarkedEvents);
    if (newBookmarks.has(eventId)) {
      newBookmarks.delete(eventId);
    } else {
      newBookmarks.add(eventId);
    }
    setBookmarkedEvents(newBookmarks);
  };

  const filteredEvents = useMemo(() => {
    let filtered = events.filter(event =>
      (event.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
       event.ngo.toLowerCase().includes(searchQuery.toLowerCase()) ||
       event.location.toLowerCase().includes(searchQuery.toLowerCase())) &&
      (selectedCategory === "All" || event.category === selectedCategory) &&
      (!showBookmarked || bookmarkedEvents.has(event.id))
    );

    // Sort events
    if (sortBy === "dateAsc") {
      filtered.sort((a, b) => new Date(a.date) - new Date(b.date));
    } else if (sortBy === "dateDesc") {
      filtered.sort((a, b) => new Date(b.date) - new Date(a.date));
    } else if (sortBy === "volunteersNeeded") {
      filtered.sort((a, b) => b.volunteersNeeded - a.volunteersNeeded);
    } else if (sortBy === "urgency") {
      filtered.sort((a, b) => {
        const aUrgency = (b.volunteersNeeded - b.volunteersRegistered) / b.volunteersNeeded;
        const bUrgency = (a.volunteersNeeded - a.volunteersRegistered) / a.volunteersNeeded;
        return bUrgency - aUrgency;
      });
    }

    return filtered;
  }, [events, searchQuery, selectedCategory, sortBy, showBookmarked, bookmarkedEvents]);

  const handleJoinEvent = (eventId) => {
    // In a real app, this would connect to your backend
    const event = events.find(e => e.id === eventId);
    alert(`Thank you for your interest in "${event.title}"! We've registered your participation.`);
    console.log("Joining event:", eventId);
  };

  const handleViewDetails = (event) => {
    setSelectedEvent(event);
  };

  const handleCloseModal = () => {
    setSelectedEvent(null);
  };

  const getProgressPercentage = (event) => {
    return (event.volunteersRegistered / event.volunteersNeeded) * 100;
  };

  const getUrgencyLevel = (event) => {
    const percentage = getProgressPercentage(event);
    if (percentage >= 80) return "low";
    if (percentage >= 50) return "medium";
    return "high";
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 pt-20 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Section */}
        <div className="text-center mb-12">
          <motion.h1 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-bold text-gray-900 mb-4"
          >
            Volunteer Events
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-gray-600 max-w-2xl mx-auto"
          >
            Discover meaningful volunteer opportunities and make a difference in your community
          </motion.p>
        </div>

        {/* Enhanced Search and Filter Section */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white rounded-2xl p-6 shadow-lg mb-8"
        >
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-4 items-end">
            {/* Search Input */}
            <div className="lg:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Search Events
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <svg className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </div>
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search events, NGOs, or locations..."
                  className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200"
                />
              </div>
            </div>

            {/* Category Filter */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Category
              </label>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full px-3 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white transition-all duration-200"
              >
                {categories.map(category => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
            </div>

            {/* Sort Options */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Sort By
              </label>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="w-full px-3 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white transition-all duration-200"
              >
                <option value="dateAsc">Date: Earliest First</option>
                <option value="dateDesc">Date: Latest First</option>
                <option value="volunteersNeeded">Most Volunteers Needed</option>
                <option value="urgency">Urgency (High Priority)</option>
              </select>
            </div>

            {/* View Toggle and Bookmarks */}
            <div className="flex space-x-3">
              <div className="flex-1">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  View
                </label>
                <div className="flex border border-gray-300 rounded-xl overflow-hidden">
                  <button
                    onClick={() => setViewMode("grid")}
                    className={`flex-1 px-3 py-2 text-sm font-medium transition duration-200 ${
                      viewMode === "grid" 
                        ? "bg-blue-600 text-white" 
                        : "bg-white text-gray-700 hover:bg-gray-50"
                    }`}
                  >
                    Grid
                  </button>
                  <button
                    onClick={() => setViewMode("list")}
                    className={`flex-1 px-3 py-2 text-sm font-medium transition duration-200 ${
                      viewMode === "list" 
                        ? "bg-blue-600 text-white" 
                        : "bg-white text-gray-700 hover:bg-gray-50"
                    }`}
                  >
                    List
                  </button>
                </div>
              </div>
              
              <div className="flex items-end">
                <button
                  onClick={() => setShowBookmarked(!showBookmarked)}
                  className={`px-4 py-3 rounded-xl border transition duration-200 ${
                    showBookmarked
                      ? "bg-yellow-100 border-yellow-400 text-yellow-700"
                      : "bg-white border-gray-300 text-gray-700 hover:bg-gray-50"
                  }`}
                  title="Show bookmarked events"
                >
                  <svg className="w-5 h-5" fill={showBookmarked ? "currentColor" : "none"} stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
                  </svg>
                </button>
              </div>
            </div>
          </div>

          {/* Quick Filter Chips */}
          <div className="flex flex-wrap gap-2 mt-4">
            <button
              onClick={() => setSelectedCategory("All")}
              className={`px-3 py-1 rounded-full text-sm font-medium transition duration-200 ${
                selectedCategory === "All" 
                  ? "bg-blue-600 text-white" 
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              All Categories
            </button>
            {categories.filter(cat => cat !== "All").map(category => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-3 py-1 rounded-full text-sm font-medium transition duration-200 ${
                  selectedCategory === category 
                    ? "bg-blue-600 text-white" 
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Results Count and Stats */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="flex justify-between items-center mb-6"
        >
          <div>
            <p className="text-gray-600">
              Showing <span className="font-semibold text-blue-600">{filteredEvents.length}</span> of <span className="font-semibold">{events.length}</span> events
              {showBookmarked && ` • ${bookmarkedEvents.size} bookmarked`}
            </p>
          </div>
          <div className="flex items-center space-x-4 text-sm text-gray-500">
            <div className="flex items-center">
              <div className="w-3 h-3 bg-green-500 rounded-full mr-2"></div>
              <span>High Priority</span>
            </div>
            <div className="flex items-center">
              <div className="w-3 h-3 bg-yellow-500 rounded-full mr-2"></div>
              <span>Medium Priority</span>
            </div>
            <div className="flex items-center">
              <div className="w-3 h-3 bg-red-500 rounded-full mr-2"></div>
              <span>Low Priority</span>
            </div>
          </div>
        </motion.div>

        {/* Events Grid/List */}
        <AnimatePresence>
          {filteredEvents.length === 0 ? (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="text-center py-16 bg-white rounded-2xl shadow-sm"
            >
              <div className="text-6xl mb-4">🔍</div>
              <h3 className="text-2xl font-semibold text-gray-900 mb-2">No events found</h3>
              <p className="text-gray-600 mb-6">Try adjusting your search criteria or filters</p>
              <button 
                onClick={() => {
                  setSearchQuery("");
                  setSelectedCategory("All");
                  setShowBookmarked(false);
                }}
                className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition duration-200"
              >
                Clear All Filters
              </button>
            </motion.div>
          ) : viewMode === "grid" ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredEvents.map((event, index) => (
                <EventCard 
                  key={event.id} 
                  event={event} 
                  index={index}
                  isBookmarked={bookmarkedEvents.has(event.id)}
                  onBookmark={toggleBookmark}
                  onViewDetails={handleViewDetails}
                  onJoinEvent={handleJoinEvent}
                  getUrgencyLevel={getUrgencyLevel}
                  getProgressPercentage={getProgressPercentage}
                />
              ))}
            </div>
          ) : (
            <div className="space-y-4">
              {filteredEvents.map((event, index) => (
                <EventListItem 
                  key={event.id} 
                  event={event} 
                  index={index}
                  isBookmarked={bookmarkedEvents.has(event.id)}
                  onBookmark={toggleBookmark}
                  onViewDetails={handleViewDetails}
                  onJoinEvent={handleJoinEvent}
                  getUrgencyLevel={getUrgencyLevel}
                  getProgressPercentage={getProgressPercentage}
                />
              ))}
            </div>
          )}
        </AnimatePresence>

        {/* Enhanced Event Details Modal */}
        <EventDetailsModal 
          event={selectedEvent}
          onClose={handleCloseModal}
          onJoinEvent={handleJoinEvent}
          isBookmarked={selectedEvent ? bookmarkedEvents.has(selectedEvent.id) : false}
          onBookmark={toggleBookmark}
        />
      </div>
    </div>
  );
}

// Event Card Component for Grid View
const EventCard = ({ event, index, isBookmarked, onBookmark, onViewDetails, onJoinEvent, getUrgencyLevel, getProgressPercentage }) => {
  const urgencyLevel = getUrgencyLevel(event);
  const progressPercentage = getProgressPercentage(event);

  const urgencyColors = {
    high: "bg-red-100 text-red-800 border-red-200",
    medium: "bg-yellow-100 text-yellow-800 border-yellow-200",
    low: "bg-green-100 text-green-800 border-green-200"
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      whileHover={{ y: -5 }}
      className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300"
    >
      {/* Event Image */}
      <div className="relative h-48 overflow-hidden">
        <img
          src={event.image}
          alt={event.title}
          className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
        />
        <div className="absolute top-3 right-3 flex space-x-2">
          <button
            onClick={(e) => {
              e.stopPropagation();
              onBookmark(event.id);
            }}
            className={`p-2 rounded-full backdrop-blur-sm transition duration-200 ${
              isBookmarked 
                ? "bg-yellow-500 text-white" 
                : "bg-white bg-opacity-90 text-gray-600 hover:bg-yellow-500 hover:text-white"
            }`}
          >
            <svg className="w-4 h-4" fill={isBookmarked ? "currentColor" : "none"} stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
            </svg>
          </button>
          <span className={`px-3 py-1 text-sm rounded-full font-medium shadow-lg ${urgencyColors[urgencyLevel]}`}>
            {event.category}
          </span>
        </div>
        <div className="absolute bottom-3 left-3 right-3">
          <div className="flex justify-between items-center text-white text-xs">
            <span className="px-2 py-1 bg-black bg-opacity-50 rounded">
              {event.volunteersNeeded} volunteers needed
            </span>
            <span className="px-2 py-1 bg-black bg-opacity-50 rounded">
              {event.volunteersRegistered} registered
            </span>
          </div>
          {/* Progress Bar */}
          <div className="w-full bg-black bg-opacity-30 rounded-full h-2 mt-2">
            <div 
              className={`h-2 rounded-full ${
                urgencyLevel === 'high' ? 'bg-red-500' :
                urgencyLevel === 'medium' ? 'bg-yellow-500' : 'bg-green-500'
              }`}
              style={{ width: `${progressPercentage}%` }}
            ></div>
          </div>
        </div>
      </div>

      {/* Event Details */}
      <div className="p-6">
        <h3 className="font-bold text-xl text-gray-900 mb-2 line-clamp-2 leading-tight">
          {event.title}
        </h3>
        
        <div className="space-y-2 mb-4">
          <div className="flex items-center text-gray-600">
            <svg className="w-4 h-4 mr-2 text-blue-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
            </svg>
            <span className="text-sm truncate">{event.ngo}</span>
          </div>
          <div className="flex items-center text-gray-600">
            <svg className="w-4 h-4 mr-2 text-green-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            <span className="text-sm truncate">{event.location}</span>
          </div>
          <div className="flex items-center text-gray-600">
            <svg className="w-4 h-4 mr-2 text-purple-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            <span className="text-sm">
              {new Date(event.date).toLocaleDateString('en-US', {
                weekday: 'short',
                month: 'short',
                day: 'numeric'
              })}
            </span>
          </div>
          <div className="flex items-center text-gray-600">
            <svg className="w-4 h-4 mr-2 text-orange-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span className="text-sm">{event.duration}</span>
          </div>
        </div>

        {/* Skills Required */}
        <div className="mb-4">
          <div className="flex flex-wrap gap-1">
            {event.skillsRequired.slice(0, 3).map((skill, idx) => (
              <span key={idx} className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded">
                {skill}
              </span>
            ))}
            {event.skillsRequired.length > 3 && (
              <span className="px-2 py-1 bg-gray-100 text-gray-500 text-xs rounded">
                +{event.skillsRequired.length - 3} more
              </span>
            )}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex space-x-3">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => onJoinEvent(event.id)}
            className="flex-1 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-semibold py-3 px-4 rounded-lg transition-all duration-200 shadow-md hover:shadow-lg"
          >
            Join Event
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => onViewDetails(event)}
            className="px-4 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition duration-200"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
};

// Event List Item Component for List View
const EventListItem = ({ event, index, isBookmarked, onBookmark, onViewDetails, onJoinEvent, getUrgencyLevel, getProgressPercentage }) => {
  const urgencyLevel = getUrgencyLevel(event);
  const progressPercentage = getProgressPercentage(event);

  const urgencyColors = {
    high: "bg-red-500",
    medium: "bg-yellow-500",
    low: "bg-green-500"
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.1 }}
      className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300"
    >
      <div className="flex">
        {/* Event Image */}
        <div className="w-48 relative flex-shrink-0">
          <img
            src={event.image}
            alt={event.title}
            className="w-full h-full object-cover rounded-l-2xl"
          />
          <button
            onClick={() => onBookmark(event.id)}
            className={`absolute top-3 right-3 p-2 rounded-full backdrop-blur-sm transition duration-200 ${
              isBookmarked 
                ? "bg-yellow-500 text-white" 
                : "bg-white bg-opacity-90 text-gray-600 hover:bg-yellow-500 hover:text-white"
            }`}
          >
            <svg className="w-4 h-4" fill={isBookmarked ? "currentColor" : "none"} stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
            </svg>
          </button>
        </div>

        {/* Event Details */}
        <div className="flex-1 p-6">
          <div className="flex justify-between items-start mb-4">
            <div className="flex-1">
              <div className="flex items-center space-x-3 mb-2">
                <h3 className="text-xl font-bold text-gray-900">{event.title}</h3>
                <span className={`px-3 py-1 text-sm rounded-full font-medium bg-blue-100 text-blue-800`}>
                  {event.category}
                </span>
                <div className={`w-3 h-3 rounded-full ${urgencyColors[urgencyLevel]}`}></div>
              </div>
              <p className="text-gray-600 mb-4 line-clamp-2">{event.description}</p>
              
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 text-sm text-gray-600 mb-4">
                <div className="flex items-center">
                  <svg className="w-4 h-4 mr-2 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                  </svg>
                  {event.ngo}
                </div>
                <div className="flex items-center">
                  <svg className="w-4 h-4 mr-2 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  {event.location}
                </div>
                <div className="flex items-center">
                  <svg className="w-4 h-4 mr-2 text-purple-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  {new Date(event.date).toLocaleDateString()}
                </div>
                <div className="flex items-center">
                  <svg className="w-4 h-4 mr-2 text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  {event.duration}
                </div>
              </div>
            </div>
          </div>

          <div className="flex justify-between items-center">
            <div className="flex-1 mr-6">
              <div className="flex justify-between text-sm text-gray-600 mb-2">
                <span>Volunteer Progress: {event.volunteersRegistered}/{event.volunteersNeeded}</span>
                <span>{Math.round(progressPercentage)}% filled</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div 
                  className={`h-2 rounded-full ${
                    urgencyLevel === 'high' ? 'bg-red-500' :
                    urgencyLevel === 'medium' ? 'bg-yellow-500' : 'bg-green-500'
                  }`}
                  style={{ width: `${progressPercentage}%` }}
                ></div>
              </div>
            </div>
            <div className="flex space-x-3">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => onJoinEvent(event.id)}
                className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition duration-200"
              >
                Join Event
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => onViewDetails(event)}
                className="border border-gray-300 text-gray-700 px-6 py-3 rounded-lg font-semibold hover:bg-gray-50 transition duration-200"
              >
                Details
              </motion.button>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

// Enhanced Event Details Modal
const EventDetailsModal = ({ event, onClose, onJoinEvent, isBookmarked, onBookmark }) => {
  if (!event) return null;

  const getProgressPercentage = (event) => {
    return (event.volunteersRegistered / event.volunteersNeeded) * 100;
  };

  const getUrgencyLevel = (event) => {
    const percentage = getProgressPercentage(event);
    if (percentage >= 80) return "low";
    if (percentage >= 50) return "medium";
    return "high";
  };

  const urgencyLevel = getUrgencyLevel(event);
  const progressPercentage = getProgressPercentage(event);

  const urgencyColors = {
    high: "bg-red-100 text-red-800",
    medium: "bg-yellow-100 text-yellow-800",
    low: "bg-green-100 text-green-800"
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        onClick={(e) => e.stopPropagation()}
        className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto"
      >
        {/* Header with Image */}
        <div className="relative h-80">
          <img
            src={event.image}
            alt={event.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
          <div className="absolute top-4 right-4 flex space-x-2">
            <button
              onClick={(e) => {
                e.stopPropagation();
                onBookmark(event.id);
              }}
              className={`p-3 rounded-full backdrop-blur-sm transition duration-200 ${
                isBookmarked 
                  ? "bg-yellow-500 text-white" 
                  : "bg-white bg-opacity-90 text-gray-600 hover:bg-yellow-500 hover:text-white"
              }`}
            >
              <svg className="w-6 h-6" fill={isBookmarked ? "currentColor" : "none"} stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
              </svg>
            </button>
            <button
              onClick={onClose}
              className="p-3 bg-white bg-opacity-90 rounded-full hover:bg-opacity-100 transition duration-200"
            >
              <svg className="w-6 h-6 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
          <div className="absolute bottom-6 left-6 right-6">
            <h2 className="text-3xl font-bold text-white mb-2">{event.title}</h2>
            <div className="flex items-center space-x-4 text-white">
              <span className="px-3 py-1 bg-white bg-opacity-20 rounded-full text-sm">
                {event.category}
              </span>
              <span className={`px-3 py-1 rounded-full text-sm ${urgencyColors[urgencyLevel]}`}>
                {urgencyLevel === 'high' ? 'High Priority' : urgencyLevel === 'medium' ? 'Medium Priority' : 'Low Priority'}
              </span>
            </div>
          </div>
        </div>
        
        {/* Content */}
        <div className="p-8">
          {/* Progress Section */}
          <div className="mb-8">
            <div className="flex justify-between items-center mb-2">
              <h3 className="font-semibold text-gray-900">Volunteer Progress</h3>
              <span className="text-sm text-gray-600">{event.volunteersRegistered}/{event.volunteersNeeded} registered</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-3">
              <div 
                className={`h-3 rounded-full ${
                  urgencyLevel === 'high' ? 'bg-red-500' :
                  urgencyLevel === 'medium' ? 'bg-yellow-500' : 'bg-green-500'
                }`}
                style={{ width: `${progressPercentage}%` }}
              ></div>
            </div>
            <p className="text-sm text-gray-600 mt-2">{Math.round(progressPercentage)}% of volunteer target met</p>
          </div>

          {/* Event Details Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <div>
              <h4 className="font-semibold text-gray-700 mb-3">Event Information</h4>
              <div className="space-y-3">
                <div>
                  <span className="text-sm text-gray-500">NGO</span>
                  <p className="font-medium">{event.ngo}</p>
                </div>
                <div>
                  <span className="text-sm text-gray-500">Date & Time</span>
                  <p className="font-medium">
                    {new Date(event.date).toLocaleDateString('en-US', {
                      weekday: 'long',
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric'
                    })} • {event.time}
                  </p>
                </div>
                <div>
                  <span className="text-sm text-gray-500">Location</span>
                  <p className="font-medium">{event.location}</p>
                </div>
                <div>
                  <span className="text-sm text-gray-500">Duration</span>
                  <p className="font-medium">{event.duration}</p>
                </div>
              </div>
            </div>
            
            <div>
              <h4 className="font-semibold text-gray-700 mb-3">Contact & Requirements</h4>
              <div className="space-y-3">
                <div>
                  <span className="text-sm text-gray-500">Contact Person</span>
                  <p className="font-medium">{event.contactPerson}</p>
                  <p className="text-sm text-blue-600">{event.contactEmail}</p>
                </div>
                <div>
                  <span className="text-sm text-gray-500">Skills Required</span>
                  <div className="flex flex-wrap gap-1 mt-1">
                    {event.skillsRequired.map((skill, idx) => (
                      <span key={idx} className="px-2 py-1 bg-blue-100 text-blue-700 text-xs rounded">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
                <div>
                  <span className="text-sm text-gray-500">What to Bring</span>
                  <div className="flex flex-wrap gap-1 mt-1">
                    {event.requirements.map((req, idx) => (
                      <span key={idx} className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded">
                        {req}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Description */}
          <div className="mb-8">
            <h4 className="font-semibold text-gray-700 mb-3">Description</h4>
            <p className="text-gray-600 leading-relaxed">{event.description}</p>
          </div>

          {/* Impact */}
          <div className="mb-8 p-4 bg-blue-50 rounded-xl">
            <h4 className="font-semibold text-blue-900 mb-2">Expected Impact</h4>
            <p className="text-blue-800">{event.impact}</p>
          </div>

          {/* Action Buttons */}
          <div className="flex space-x-4">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => onJoinEvent(event.id)}
              className="flex-1 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-semibold py-4 px-6 rounded-xl transition-all duration-200 shadow-lg hover:shadow-xl text-lg"
            >
              Join This Event
            </motion.button>
            <button
              onClick={onClose}
              className="px-8 py-4 border border-gray-300 text-gray-700 rounded-xl hover:bg-gray-50 transition duration-200 font-semibold"
            >
              Close
            </button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default Events;