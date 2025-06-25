
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from './ui/button';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout = ({ children }: LayoutProps) => {
  const location = useLocation();

  const navigation = [
    { name: 'Home', href: '/' },
    { name: 'Browse Artists', href: '/artists' },
    { name: 'Join as Artist', href: '/onboard' },
    { name: 'Dashboard', href: '/dashboard' },
  ];

  const pageVariants = {
    initial: {
      opacity: 0,
      scale: 0.8,
      rotateX: -15,
    },
    in: {
      opacity: 1,
      scale: 1,
      rotateX: 0,
    },
    out: {
      opacity: 0,
      scale: 1.2,
      rotateX: 15,
    }
  };

  const pageTransition = {
    type: "tween" as const,
    ease: "anticipate" as const,
    duration: 0.8
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Enhanced Header with 3D effects */}
      <motion.header
        className="bg-white/80 backdrop-blur-md shadow-xl sticky top-0 z-50 border-b border-white/20"
        initial={{ y: -100, rotateX: -90 }}
        animate={{ y: 0, rotateX: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            {/* Enhanced Logo */}
            <Link to="/" className="flex items-center space-x-2 group">
              <motion.div
                className="w-8 h-8 bg-gradient-to-r from-artistly-purple to-artistly-blue rounded-lg flex items-center justify-center relative overflow-hidden"
                whileHover={{
                  scale: 1.1,
                  rotate: [0, -10, 10, 0],
                  boxShadow: "0 0 20px rgba(99, 102, 241, 0.5)"
                }}
                transition={{ duration: 0.3 }}
              >
                <span className="text-white font-bold text-lg relative z-10">A</span>
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-artistly-blue to-artistly-purple"
                  animate={{
                    rotate: [0, 360],
                  }}
                  transition={{
                    duration: 8,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                />
              </motion.div>
              <motion.span
                className="text-2xl font-bold text-gray-900 group-hover:bg-gradient-to-r group-hover:from-artistly-purple group-hover:to-artistly-blue group-hover:bg-clip-text group-hover:text-transparent transition-all duration-300"
                whileHover={{ scale: 1.05 }}
              >
                Artistly
              </motion.span>
            </Link>

            {/* Enhanced Navigation */}
            <nav className="hidden md:flex space-x-8">
              {navigation.map((item) => (
                <motion.div key={item.name} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Link
                    to={item.href}
                    className={`px-3 py-2 rounded-md text-sm font-medium transition-all duration-300 transform-gpu ${
                      location.pathname === item.href
                        ? 'text-artistly-purple bg-purple-50 shadow-lg scale-105'
                        : 'text-gray-700 hover:text-artistly-purple hover:bg-gray-50 hover:shadow-md'
                    }`}
                  >
                    {item.name}
                  </Link>
                </motion.div>
              ))}
            </nav>

            {/* Enhanced CTA Buttons */}
            <div className="hidden md:flex items-center space-x-4">
              <motion.div
                whileHover={{ scale: 1.05, rotateY: 5 }}
                whileTap={{ scale: 0.95 }}
              >
                <Button variant="outline" size="sm" className="hover:shadow-lg transition-all duration-300">
                  Sign In
                </Button>
              </motion.div>
              <motion.div
                whileHover={{ 
                  scale: 1.05, 
                  rotateY: -5,
                  boxShadow: "0 10px 20px rgba(99, 102, 241, 0.3)"
                }}
                whileTap={{ scale: 0.95 }}
              >
                <Button className="btn-primary shadow-lg" size="sm">
                  Get Started
                </Button>
              </motion.div>
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden">
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Button variant="outline" size="sm">
                  Menu
                </Button>
              </motion.div>
            </div>
          </div>
        </div>
      </motion.header>

      {/* Main Content with Page Transitions */}
      <main className="relative overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            initial="initial"
            animate="in"
            exit="out"
            variants={pageVariants}
            transition={pageTransition}
            className="transform-gpu"
          >
            {children}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Enhanced Footer */}
      <motion.footer
        className="bg-gray-900 text-white relative overflow-hidden"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <motion.div
              className="col-span-1 md:col-span-2"
              whileHover={{ scale: 1.02 }}
            >
              <div className="flex items-center space-x-2 mb-4">
                <motion.div
                  className="w-8 h-8 bg-gradient-to-r from-artistly-purple to-artistly-blue rounded-lg flex items-center justify-center"
                  animate={{
                    boxShadow: [
                      "0 0 0 rgba(99, 102, 241, 0)",
                      "0 0 20px rgba(99, 102, 241, 0.5)",
                      "0 0 0 rgba(99, 102, 241, 0)"
                    ]
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                  }}
                >
                  <span className="text-white font-bold text-lg">A</span>
                </motion.div>
                <span className="text-2xl font-bold">Artistly</span>
              </div>
              <p className="text-gray-400 mb-4">
                Connecting event planners with talented performing artists worldwide.
              </p>
            </motion.div>
            <motion.div whileHover={{ scale: 1.05 }}>
              <h3 className="text-lg font-semibold mb-4">For Event Planners</h3>
              <ul className="space-y-2 text-gray-400">
                <li className="hover:text-white transition-colors cursor-pointer">Browse Artists</li>
                <li className="hover:text-white transition-colors cursor-pointer">Book Performances</li>
                <li className="hover:text-white transition-colors cursor-pointer">Manage Events</li>
              </ul>
            </motion.div>
            <motion.div whileHover={{ scale: 1.05 }}>
              <h3 className="text-lg font-semibold mb-4">For Artists</h3>
              <ul className="space-y-2 text-gray-400">
                <li className="hover:text-white transition-colors cursor-pointer">Join Platform</li>
                <li className="hover:text-white transition-colors cursor-pointer">Manage Bookings</li>
                <li className="hover:text-white transition-colors cursor-pointer">Grow Your Audience</li>
              </ul>
            </motion.div>
          </div>
          <motion.div
            className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 }}
          >
            <p>&copy; 2025 Artistly. All rights reserved.</p>
          </motion.div>
        </div>
      </motion.footer>
    </div>
  );
};

export default Layout;
