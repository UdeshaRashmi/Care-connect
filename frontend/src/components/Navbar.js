import { motion, AnimatePresence } from "framer-motion";
import { Link, useLocation } from "react-router-dom";
import { useState } from "react";
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const { user, logout } = useAuth();

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Events", path: "/events" },
    { name: "About", path: "/about" },
    { name: "Contact", path: "/contact" },
  ];

  const authLinks = [
    { name: "Login", path: "/login" },
    { name: "Register", path: "/register" },
  ];

  const userLinks = [
    { name: "Dashboard", path: user?.userType === 'volunteer' ? "/volunteer-dashboard" : "/ngo-dashboard" },
    { name: "Profile", path: "/profile" },
  ];

  const isActiveLink = (path) => {
    if (path === "/") {
      return location.pathname === "/";
    }
    return location.pathname.startsWith(path);
  };

  const handleLogout = () => {
    logout();
    setMenuOpen(false);
  };

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="w-full fixed top-0 left-0 z-50 bg-white/80 backdrop-blur-md shadow-md border-b border-gray-100"
    >
      <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">
        {/* Logo */}
        <Link 
          to="/" 
          className="flex items-center space-x-2 group"
          onClick={() => setMenuOpen(false)}
        >
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="relative"
          >
            <span className="text-2xl font-extrabold bg-gradient-to-r from-blue-500 to-teal-400 bg-clip-text text-transparent">
              CareConnect
            </span>
            <motion.div
              className="absolute -inset-1 bg-gradient-to-r from-blue-500 to-teal-400 rounded-lg blur opacity-0 group-hover:opacity-20 transition duration-300"
            />
          </motion.div>
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <motion.div
              key={link.path}
              whileHover={{ y: -2 }}
              whileTap={{ y: 0 }}
            >
              <Link
                to={link.path}
                className={`relative font-medium transition duration-200 px-3 py-2 rounded-lg ${
                  isActiveLink(link.path) 
                    ? "text-blue-600 font-semibold bg-blue-50" 
                    : "text-gray-700 hover:text-blue-600 hover:bg-gray-50"
                }`}
              >
                {link.name}
                {isActiveLink(link.path) && (
                  <motion.div
                    layoutId="navbar-indicator"
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-500 rounded-full"
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
              </Link>
            </motion.div>
          ))}
          
          {/* Auth Links or User Links */}
          <div className="flex items-center space-x-4 ml-4 pl-4 border-l border-gray-200">
            {user ? (
              <>
                {userLinks.map((link) => (
                  <motion.div
                    key={link.path}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Link
                      to={link.path}
                      className={`font-medium transition duration-200 px-4 py-2 rounded-lg ${
                        isActiveLink(link.path) 
                          ? "text-blue-500 font-semibold border border-blue-500" 
                          : "text-gray-700 hover:text-blue-500 border border-gray-300 hover:border-blue-500"
                      }`}
                    >
                      {link.name}
                    </Link>
                  </motion.div>
                ))}
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleLogout}
                  className="font-medium transition duration-200 px-4 py-2 rounded-lg text-gray-700 hover:text-red-500 border border-gray-300 hover:border-red-500"
                >
                  Logout
                </motion.button>
              </>
            ) : (
              authLinks.map((link) => (
                <motion.div
                  key={link.path}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Link
                    to={link.path}
                    className={`font-medium transition duration-200 px-4 py-2 rounded-lg ${
                      isActiveLink(link.path) 
                        ? "text-blue-500 font-semibold border border-blue-500" 
                        : link.name === "Register" 
                        ? "bg-gradient-to-r from-blue-500 to-blue-600 text-white hover:from-blue-600 hover:to-blue-700 shadow-lg hover:shadow-xl"
                        : "text-gray-700 hover:text-blue-500 border border-gray-300 hover:border-blue-500"
                    }`}
                  >
                    {link.name}
                  </Link>
                </motion.div>
              ))
            )}
          </div>
        </div>

        {/* Mobile Menu Button */}
        <motion.button
          onClick={() => setMenuOpen(!menuOpen)}
          whileTap={{ scale: 0.95 }}
          className="md:hidden flex flex-col space-y-1.5 focus:outline-none p-2 rounded-lg hover:bg-gray-100 transition duration-200"
        >
          <motion.span
            animate={{ rotate: menuOpen ? 45 : 0, y: menuOpen ? 8 : 0 }}
            className="w-6 h-0.5 bg-gray-700 block transition-all duration-300"
          />
          <motion.span
            animate={{ opacity: menuOpen ? 0 : 1 }}
            className="w-6 h-0.5 bg-gray-700 block transition-all duration-300"
          />
          <motion.span
            animate={{ rotate: menuOpen ? -45 : 0, y: menuOpen ? -8 : 0 }}
            className="w-6 h-0.5 bg-gray-700 block transition-all duration-300"
          />
        </motion.button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden bg-white/95 backdrop-blur-md shadow-inner border-t border-gray-200 overflow-hidden"
          >
            <div className="px-6 py-4 space-y-3">
              {/* Main Navigation Links */}
              {navLinks.map((link, index) => (
                <motion.div
                  key={link.path}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Link
                    to={link.path}
                    onClick={() => setMenuOpen(false)}
                    className={`block font-medium transition duration-200 py-3 px-4 rounded-lg ${
                      isActiveLink(link.path)
                        ? "text-blue-600 font-semibold bg-blue-50 border border-blue-200"
                        : "text-gray-700 hover:text-blue-600 hover:bg-gray-50"
                    }`}
                  >
                    {link.name}
                  </Link>
                </motion.div>
              ))}
              
              {/* User Links or Auth Links */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: navLinks.length * 0.1 }}
                className="pt-4 border-t border-gray-200 space-y-3"
              >
                {user ? (
                  <>
                    {userLinks.map((link, index) => (
                      <motion.div
                        key={link.path}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: (navLinks.length + index) * 0.1 }}
                      >
                        <Link
                          to={link.path}
                          onClick={() => setMenuOpen(false)}
                          className={`block text-center font-medium transition duration-200 py-3 rounded-lg ${
                            isActiveLink(link.path)
                              ? "text-blue-600 font-semibold border-2 border-blue-500"
                              : "text-gray-700 border-2 border-gray-300 hover:border-blue-500 hover:text-blue-600"
                          }`}
                        >
                          {link.name}
                        </Link>
                      </motion.div>
                    ))}
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: (navLinks.length + userLinks.length) * 0.1 }}
                    >
                      <button
                        onClick={handleLogout}
                        className="w-full block text-center font-medium transition duration-200 py-3 rounded-lg text-gray-700 border-2 border-gray-300 hover:border-red-500 hover:text-red-600"
                      >
                        Logout
                      </button>
                    </motion.div>
                  </>
                ) : (
                  authLinks.map((link, index) => (
                    <motion.div
                      key={link.path}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: (navLinks.length + index) * 0.1 }}
                    >
                      <Link
                        to={link.path}
                        onClick={() => setMenuOpen(false)}
                        className={`block text-center font-medium transition duration-200 py-3 rounded-lg ${
                          isActiveLink(link.path)
                            ? "text-blue-600 font-semibold border-2 border-blue-500"
                            : link.name === "Register"
                            ? "bg-gradient-to-r from-blue-500 to-blue-600 text-white hover:from-blue-600 hover:to-blue-700 shadow-lg"
                            : "text-gray-700 border-2 border-gray-300 hover:border-blue-500 hover:text-blue-600"
                        }`}
                      >
                        {link.name}
                      </Link>
                    </motion.div>
                  ))
                )}
              </motion.div>

              {/* Additional Info */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: (navLinks.length + (user ? userLinks.length : authLinks.length)) * 0.1 + 0.2 }}
                className="pt-4 border-t border-gray-200"
              >
                <div className="text-center text-sm text-gray-500">
                  <p>Making a difference together</p>
                </div>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export default Navbar;