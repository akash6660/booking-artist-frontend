
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import Layout from '../components/Layout';
import { artistCategories } from '../data/mockData';

const Index = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 50, opacity: 0, rotateX: -15 },
    visible: {
      y: 0,
      opacity: 1,
      rotateX: 0,
      transition: {
        type: "spring" as const,
        stiffness: 100,
        damping: 12
      }
    }
  };

  const floatingVariants = {
    animate: {
      y: [-10, 10, -10],
      rotate: [0, 5, -5, 0],
      transition: {
        duration: 6,
        repeat: Infinity,
        ease: "easeInOut"
      }
    }
  };

  const pulseVariants = {
    animate: {
      scale: [1, 1.05, 1],
      transition: {
        duration: 3,
        repeat: Infinity,
        ease: "easeInOut"
      }
    }
  };

  return (
    <Layout>
      {/* Animated Background Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-purple-400/20 to-blue-600/20 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 180, 360],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear"
          }}
        />
        <motion.div
          className="absolute -bottom-40 -left-40 w-96 h-96 bg-gradient-to-tr from-orange-400/20 to-pink-600/20 rounded-full blur-3xl"
          animate={{
            scale: [1.2, 1, 1.2],
            rotate: [360, 180, 0],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "linear"
          }}
        />
      </div>

      {/* Hero Section with 3D Effects */}
      <section className="hero-gradient text-white relative overflow-hidden">
        <div className="absolute inset-0">
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-2 h-2 bg-white/20 rounded-full"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                y: [0, -30, 0],
                opacity: [0.2, 0.8, 0.2],
              }}
              transition={{
                duration: 3 + Math.random() * 2,
                repeat: Infinity,
                delay: Math.random() * 2,
              }}
            />
          ))}
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative z-10">
          <motion.div
            className="text-center"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            <motion.h1
              variants={itemVariants}
              className="text-4xl md:text-6xl font-bold mb-6 transform-gpu"
              style={{
                textShadow: '0 0 30px rgba(255,255,255,0.3)'
              }}
            >
              Find the Perfect
              <motion.span
                className="block text-artistly-orange"
                animate={{
                  textShadow: [
                    '0 0 20px rgba(249, 115, 22, 0.5)',
                    '0 0 40px rgba(249, 115, 22, 0.8)',
                    '0 0 20px rgba(249, 115, 22, 0.5)'
                  ]
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                }}
              >
                Performing Artist
              </motion.span>
            </motion.h1>
            
            <motion.p
              variants={itemVariants}
              className="text-xl md:text-2xl mb-8 text-gray-100 max-w-3xl mx-auto"
            >
              Connect with talented singers, dancers, speakers, DJs, and more. 
              Book verified artists for your next event with confidence.
            </motion.p>
            
            <motion.div
              variants={itemVariants}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <motion.div
                whileHover={{ 
                  scale: 1.05,
                  boxShadow: "0 20px 40px rgba(0,0,0,0.3)",
                  rotateY: 5 
                }}
                whileTap={{ scale: 0.95 }}
              >
                <Button asChild size="lg" className="btn-secondary text-lg px-8 py-4 transform-gpu">
                  <Link to="/artists">Explore Artists</Link>
                </Button>
              </motion.div>
              
              <motion.div
                whileHover={{ 
                  scale: 1.05,
                  boxShadow: "0 20px 40px rgba(255,255,255,0.2)",
                  rotateY: -5 
                }}
                whileTap={{ scale: 0.95 }}
              >
                <Button asChild variant="outline" size="lg" className="text-lg px-8 py-4 bg-white/10 border-white/30 text-white hover:bg-white/20 backdrop-blur-sm">
                  <Link to="/onboard">Join as Artist</Link>
                </Button>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* 3D Stats Section */}
      <section className="py-16 bg-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {[
              { number: "1,200+", label: "Verified Artists", color: "from-purple-500 to-blue-500" },
              { number: "5,000+", label: "Events Booked", color: "from-blue-500 to-indigo-500" },
              { number: "98%", label: "Success Rate", color: "from-indigo-500 to-purple-500" },
              { number: "4.9★", label: "Average Rating", color: "from-orange-500 to-yellow-500" }
            ].map((stat, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{
                  scale: 1.1,
                  rotateY: 10,
                  z: 50,
                }}
                className="transform-gpu cursor-pointer"
              >
                <motion.div
                  className={`text-3xl font-bold bg-gradient-to-r ${stat.color} bg-clip-text text-transparent mb-2 relative`}
                  animate={{
                    scale: [1, 1.05, 1]
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                >
                  {stat.number}
                  <motion.div
                    className={`absolute inset-0 bg-gradient-to-r ${stat.color} opacity-20 blur-xl`}
                    animate={{
                      scale: [1, 1.2, 1],
                      opacity: [0.2, 0.4, 0.2],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      delay: index * 0.5,
                    }}
                  />
                </motion.div>
                <div className="text-gray-600 font-medium">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* 3D Categories Section */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-blue-50 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Browse by Category
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Discover talented performers across various entertainment categories
            </p>
          </motion.div>

          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {artistCategories.map((category, index) => (
              <motion.div
                key={category.id}
                variants={itemVariants}
                whileHover={{
                  scale: 1.05,
                  rotateX: 10,
                  rotateY: 5,
                  z: 50,
                  boxShadow: "0 25px 50px rgba(0,0,0,0.15)",
                }}
                className="transform-gpu"
              >
                <Card className="cursor-pointer bg-white/80 backdrop-blur-sm border-0 shadow-xl hover:shadow-2xl transition-all duration-300">
                  <CardContent className="p-6 relative overflow-hidden">
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-br from-white/50 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300"
                      variants={floatingVariants}
                      animate="animate"
                    />
                    
                    <motion.div
                      className={`w-16 h-16 bg-gradient-to-r ${category.color} rounded-lg flex items-center justify-center text-2xl mb-4 relative z-10`}
                      whileHover={{
                        rotate: [0, -10, 10, 0],
                        scale: 1.1,
                      }}
                      transition={{ duration: 0.5 }}
                    >
                      {category.icon}
                      <motion.div
                        className={`absolute inset-0 bg-gradient-to-r ${category.color} rounded-lg blur-xl opacity-30`}
                        animate={{
                          scale: [1, 1.3, 1],
                          rotate: [0, 180, 360],
                        }}
                        transition={{
                          duration: 4,
                          repeat: Infinity,
                          ease: "linear",
                        }}
                      />
                    </motion.div>
                    
                    <h3 className="text-xl font-semibold text-gray-900 mb-2 relative z-10">{category.name}</h3>
                    <p className="text-gray-600 mb-4 relative z-10">{category.description}</p>
                    <div className="flex items-center justify-between relative z-10">
                      <span className="text-sm text-gray-500">{category.count} artists</span>
                      <Link 
                        to={`/artists?category=${category.id}`} 
                        className="text-artistly-purple hover:text-artistly-blue font-medium transform hover:scale-110 transition-all duration-200"
                      >
                        Explore →
                      </Link>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Enhanced How It Works Section */}
      <section className="py-20 bg-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              How It Works
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Simple steps to book your perfect performer
            </p>
          </motion.div>

          <motion.div
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {[
              {
                step: '1',
                title: 'Browse & Filter',
                description: 'Search through our curated list of verified artists by category, location, and budget.'
              },
              {
                step: '2',
                title: 'Request Quote',
                description: 'Contact artists directly and receive personalized quotes for your event.'
              },
              {
                step: '3',
                title: 'Book & Enjoy',
                description: 'Confirm your booking and enjoy an amazing performance at your event.'
              }
            ].map((item, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="text-center transform-gpu"
                whileHover={{
                  scale: 1.05,
                  rotateY: 10,
                }}
              >
                <motion.div
                  className="w-16 h-16 bg-gradient-to-r from-artistly-purple to-artistly-blue rounded-full flex items-center justify-center text-white text-xl font-bold mx-auto mb-4 relative"
                  whileHover={{
                    rotate: 360,
                    scale: 1.2,
                  }}
                  transition={{ duration: 0.6 }}
                >
                  {item.step}
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-artistly-purple to-artistly-blue rounded-full blur-xl opacity-40"
                    animate={{
                      scale: [1, 1.5, 1],
                      opacity: [0.4, 0.7, 0.4],
                    }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      delay: index * 0.5,
                    }}
                  />
                </motion.div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-gray-600">{item.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Enhanced CTA Section */}
      <section className="py-20 gradient-bg text-white relative overflow-hidden">
        <motion.div
          className="absolute inset-0"
          animate={{
            background: [
              'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
              'linear-gradient(135deg, #8b5cf6 0%, #ec4899 100%)',
              'linear-gradient(135deg, #ec4899 0%, #6366f1 100%)',
            ]
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
          }}
        />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <motion.h2
            className="text-3xl md:text-4xl font-bold mb-4"
            initial={{ opacity: 0, scale: 0.5 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            Ready to Book Your Next Artist?
          </motion.h2>
          <motion.p
            className="text-xl mb-8 text-gray-100 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.8 }}
          >
            Join thousands of event planners who trust Artistly for their entertainment needs.
          </motion.p>
          <motion.div
            className="flex flex-col sm:flex-row gap-4 justify-center"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4, duration: 0.8 }}
          >
            <motion.div
              whileHover={{ 
                scale: 1.05,
                rotateY: 5,
                boxShadow: "0 20px 40px rgba(0,0,0,0.3)" 
              }}
              whileTap={{ scale: 0.95 }}
            >
              <Button asChild size="lg" className="btn-secondary text-lg px-8 py-4 transform-gpu">
                <Link to="/artists">Start Browsing</Link>
              </Button>
            </motion.div>
            <motion.div
              whileHover={{ 
                scale: 1.05,
                rotateY: -5,
                boxShadow: "0 20px 40px rgba(255,255,255,0.2)" 
              }}
              whileTap={{ scale: 0.95 }}
            >
              <Button asChild variant="outline" size="lg" className="text-lg px-8 py-4 bg-white/10 border-white/30 text-white hover:bg-white/20 backdrop-blur-sm">
                <Link to="/onboard">List Your Talent</Link>
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default Index;
