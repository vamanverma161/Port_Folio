import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ShoppingBag, Star, ArrowRight, Clock } from 'lucide-react'

const products = [
  {
    id: 1,
    name: 'Digital Marketing Starter Kit',
    description: 'Everything you need to kickstart your digital marketing journey.',
    price: '₹2,999',
    rating: 4.8,
    reviews: 124,
    image: 'bg-gradient-to-br from-purple-500 to-purple-600',
    comingSoon: false,
  },
  {
    id: 2,
    name: 'SEO Mastery Course',
    description: 'Comprehensive SEO training with practical implementation.',
    price: '₹4,999',
    rating: 4.9,
    reviews: 89,
    image: 'bg-gradient-to-br from-blue-500 to-blue-600',
    comingSoon: false,
  },
  {
    id: 3,
    name: 'Social Media Templates Pack',
    description: '200+ customizable templates for social media posts.',
    price: '₹1,499',
    rating: 4.7,
    reviews: 256,
    image: 'bg-gradient-to-br from-pink-500 to-pink-600',
    comingSoon: false,
  },
  {
    id: 4,
    name: 'Website Audit Checklist',
    description: 'Complete checklist for analyzing and improving your website.',
    price: '₹499',
    rating: 4.6,
    reviews: 78,
    image: 'bg-gradient-to-br from-green-500 to-green-600',
    comingSoon: false,
  },
  {
    id: 5,
    name: 'Email Marketing Course',
    description: 'Learn to create effective email campaigns that convert.',
    price: '₹3,499',
    rating: 0,
    reviews: 0,
    image: 'bg-gradient-to-br from-orange-500 to-orange-600',
    comingSoon: true,
  },
  {
    id: 6,
    name: 'Content Strategy Guide',
    description: 'Detailed guide for creating winning content strategies.',
    price: '₹1,999',
    rating: 0,
    reviews: 0,
    image: 'bg-gradient-to-br from-indigo-500 to-indigo-600',
    comingSoon: true,
  },
]

function Store() {
  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative py-16 bg-gradient-to-br from-purple-900 via-purple-800 to-purple-700">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-1/2 -right-1/2 w-[800px] h-[800px] bg-purple-600/20 rounded-full blur-3xl" />
          <div className="absolute -bottom-1/2 -left-1/2 w-[600px] h-[600px] bg-purple-500/20 rounded-full blur-3xl" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl sm:text-5xl font-bold text-white mb-4"
          >
            Digital Store
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-lg text-purple-100 max-w-2xl mx-auto"
          >
            Explore our collection of digital products, courses, and tools designed to help you succeed in the digital world.
          </motion.p>
        </div>
      </section>

      {/* Products Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Filter Tabs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-wrap justify-center gap-4 mb-12"
          >
            {['All', 'Courses', 'Templates', 'Tools'].map((tab, index) => (
              <button
                key={tab}
                className={`px-6 py-2 rounded-full font-medium transition-all ${
                  index === 0
                    ? 'bg-purple-600 text-white'
                    : 'bg-white text-gray-600 hover:bg-purple-50 hover:text-purple-600'
                }`}
              >
                {tab}
              </button>
            ))}
          </motion.div>

          {/* Products Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -5, scale: 1.02 }}
                className={`bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 ${product.comingSoon ? 'opacity-75' : ''}`}
              >
                {/* Product Image */}
                <div className={`h-48 ${product.image} relative`}>
                  {product.comingSoon && (
                    <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                      <span className="flex items-center gap-2 px-4 py-2 bg-white rounded-full text-gray-900 font-medium">
                        <Clock className="w-4 h-4" />
                        Coming Soon
                      </span>
                    </div>
                  )}
                  <div className="h-full flex items-center justify-center">
                    <ShoppingBag className="w-16 h-16 text-white/50" />
                  </div>
                </div>

                {/* Product Info */}
                <div className="p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">{product.name}</h3>
                  <p className="text-gray-600 text-sm mb-4">{product.description}</p>
                  
                  {product.rating > 0 ? (
                    <div className="flex items-center gap-2 mb-4">
                      <div className="flex items-center gap-1">
                        <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                        <span className="font-medium text-gray-900">{product.rating}</span>
                      </div>
                      <span className="text-gray-500 text-sm">({product.reviews} reviews)</span>
                    </div>
                  ) : (
                    <div className="flex items-center gap-2 mb-4 text-gray-400 text-sm">
                      <Clock className="w-4 h-4" />
                      <span>Coming Soon</span>
                    </div>
                  )}

                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-bold text-purple-600">{product.price}</span>
                    <button
                      disabled={product.comingSoon}
                      className={`px-4 py-2 rounded-lg font-medium transition-all ${
                        product.comingSoon
                          ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                          : 'bg-purple-600 text-white hover:bg-purple-700'
                      }`}
                    >
                      {product.comingSoon ? 'Notify Me' : 'Buy Now'}
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Load More */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <button className="inline-flex items-center gap-2 px-6 py-3 bg-purple-600 text-white font-semibold rounded-lg hover:bg-purple-700 transition-colors">
              Load More Products
              <ArrowRight className="w-5 h-5" />
            </button>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Why Choose Our Products?</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              All our digital products are crafted with care and designed to deliver real results.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: 'Expert Created', description: 'All products are designed by industry experts with years of experience.' },
              { title: 'Instant Access', description: 'Get immediate access to your purchases after checkout.' },
              { title: 'Lifetime Updates', description: 'Receive free updates and improvements to your purchased products.' },
            ].map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center p-6"
              >
                <div className="w-14 h-14 bg-purple-100 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <ShoppingBag className="w-7 h-7 text-purple-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-purple-600 to-purple-700">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold text-white mb-4">
              Can't Find What You're Looking For?
            </h2>
            <p className="text-purple-100 mb-8">
              Contact us for custom solutions tailored to your specific needs.
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-6 py-3 bg-white text-purple-700 font-semibold rounded-lg hover:bg-purple-50 transition-colors"
            >
              Contact Us <ArrowRight className="w-5 h-5" />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

export default Store
