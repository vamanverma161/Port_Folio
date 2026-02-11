import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Search, TrendingUp, Globe, Target, ArrowRight, CheckCircle, BarChart3, Zap } from 'lucide-react'

const benefits = [
  'Increased organic traffic and visibility',
  'Higher search engine rankings',
  'Improved user experience',
  'Better ROI compared to paid advertising',
  'Long-term sustainable results',
  'Enhanced brand credibility',
]

const processSteps = [
  {
    step: '01',
    title: 'Keyword Research',
    description: 'We identify the most relevant keywords for your business to target your ideal audience effectively.',
  },
  {
    step: '02',
    title: 'On-Page Optimization',
    description: 'We optimize your website structure, content, and meta tags for better search engine visibility.',
  },
  {
    step: '03',
    title: 'Technical SEO',
    description: 'We fix technical issues like site speed, mobile-friendliness, and crawlability.',
  },
  {
    step: '04',
    title: 'Link Building',
    description: 'We build high-quality backlinks to improve your domain authority and rankings.',
  },
  {
    step: '05',
    title: 'Content Strategy',
    description: 'We create and optimize content that resonates with your audience and search engines.',
  },
  {
    step: '06',
    title: 'Reporting & Analysis',
    description: 'We provide detailed reports and insights to track your SEO progress and ROI.',
  },
]

function SEOService() {
  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-purple-900 via-purple-800 to-purple-700">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-1/2 -right-1/2 w-[800px] h-[800px] bg-purple-600/20 rounded-full blur-3xl" />
          <div className="absolute -bottom-1/2 -left-1/2 w-[600px] h-[600px] bg-purple-500/20 rounded-full blur-3xl" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <span className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full text-sm text-purple-200 mb-6">
              <Search className="w-4 h-4" />
              Our Services
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6">
              Search Engine Optimization
            </h1>
            <p className="text-lg text-purple-100 max-w-3xl mx-auto mb-8">
              Boost your online visibility and drive organic traffic with our expert SEO strategies.
              We help your business rank higher on search engines and reach more potential customers.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/contact" className="px-8 py-4 bg-white text-purple-700 font-semibold rounded-xl hover:bg-purple-50 transition-all duration-300">
                Get Started
              </Link>
              <Link to="/services/performance-marketing" className="px-8 py-4 bg-white/10 text-white font-semibold rounded-xl border-2 border-white/30 hover:bg-white/20 transition-all duration-300">
                View Other Services
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Overview Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="text-purple-600 font-semibold text-sm uppercase tracking-wider">Overview</span>
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mt-2 mb-6">
                What is SEO?
              </h2>
              <p className="text-gray-600 text-lg leading-relaxed mb-6">
                Search Engine Optimization (SEO) is the practice of optimizing your website to rank higher
                in search engine results pages (SERPs). When potential customers search for products or
                services related to your business, SEO helps ensure they find you first.
              </p>
              <p className="text-gray-600 text-lg leading-relaxed mb-8">
                Our team of SEO experts uses proven strategies and industry best practices to improve
                your website's visibility, drive organic traffic, and generate quality leads for your business.
              </p>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 text-purple-600 font-semibold hover:gap-3 transition-all"
              >
                Start Your SEO Journey <ArrowRight className="w-5 h-5" />
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="grid grid-cols-2 gap-6"
            >
              {[
                { icon: TrendingUp, value: '300%', label: 'Average Traffic Increase' },
                { icon: Globe, value: '50+', label: 'Keywords Ranked Top 10' },
                { icon: Target, value: '95%', label: 'Client Satisfaction' },
                { icon: BarChart3, value: '10x', label: 'ROI on Investment' },
              ].map((stat, index) => (
                <motion.div
                  key={index}
                  whileHover={{ scale: 1.05 }}
                  className="bg-purple-50 rounded-2xl p-6 text-center"
                >
                  <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center mx-auto mb-3">
                    <stat.icon className="w-6 h-6 text-purple-600" />
                  </div>
                  <div className="text-2xl font-bold text-gray-900">{stat.value}</div>
                  <div className="text-gray-600 text-sm">{stat.label}</div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-purple-600 font-semibold text-sm uppercase tracking-wider">Benefits</span>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mt-2 mb-4">
              Why Invest in SEO?
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              SEO offers numerous benefits that can transform your online presence and drive business growth.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {benefits.map((benefit, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.02 }}
                className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all"
              >
                <CheckCircle className="w-6 h-6 text-green-500 mb-4" />
                <p className="text-gray-700 font-medium">{benefit}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-purple-600 font-semibold text-sm uppercase tracking-wider">Our Process</span>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mt-2 mb-4">
              How We Work
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Our systematic approach ensures comprehensive SEO optimization for lasting results.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {processSteps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                className="group relative bg-gradient-to-br from-purple-50 to-white rounded-2xl p-8 border border-purple-100 hover:border-purple-300 transition-all"
              >
                <div className="absolute -top-4 -left-4 w-12 h-12 bg-purple-600 rounded-xl flex items-center justify-center text-white font-bold text-lg">
                  {step.step}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3 mt-4">{step.title}</h3>
                <p className="text-gray-600 leading-relaxed">{step.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-purple-600 to-purple-700">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <Zap className="w-16 h-16 text-white/50 mx-auto mb-6" />
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              Ready to Boost Your Rankings?
            </h2>
            <p className="text-purple-100 text-lg mb-8 max-w-2xl mx-auto">
              Let's work together to improve your search engine rankings and drive more organic traffic to your website.
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 bg-white text-purple-700 font-semibold rounded-xl hover:bg-purple-50 transition-all duration-300 shadow-lg"
            >
              Let's Connect
              <ArrowRight className="w-5 h-5" />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

export default SEOService
