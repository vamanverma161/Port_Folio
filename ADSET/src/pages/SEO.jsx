import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Search, ArrowRight, CheckCircle, BarChart, Target, Globe } from 'lucide-react'

const benefits = [
  'Increased organic traffic',
  'Higher search engine rankings',
  'Improved user experience',
  'Better ROI',
  'Brand credibility',
  'Competitive advantage',
]

const processSteps = [
  { step: '01', title: 'Keyword Research', desc: 'Identify target keywords for your business' },
  { step: '02', title: 'On-Page Optimization', desc: 'Optimize website content and structure' },
  { step: '03', title: 'Technical SEO', desc: 'Fix technical issues for better crawling' },
  { step: '04', title: 'Link Building', desc: 'Build quality backlinks to improve authority' },
  { step: '05', title: 'Content Strategy', desc: 'Create SEO-optimized content' },
  { step: '06', title: 'Reporting', desc: 'Track progress and analyze results' },
]

function SEO() {
  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="py-16 bg-gradient-to-br from-purple-900 to-purple-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <span className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 rounded-full text-sm text-purple-200 mb-4">
              <Search className="w-4 h-4" />
              Our Services
            </span>
            <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4">
              Search Engine Optimization
            </h1>
            <p className="text-purple-100 max-w-3xl mx-auto text-lg">
              Boost your online visibility and drive organic traffic with our expert SEO strategies
            </p>
          </motion.div>
        </div>
      </section>

      {/* Description Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                What is SEO?
              </h2>
              <p className="text-gray-600 text-lg leading-relaxed mb-4">
                Search Engine Optimization (SEO) is the practice of optimizing your website to rank
                higher in search engine results pages (SERPs). When users search for products or services
                related to your business, SEO helps them find you first.
              </p>
              <p className="text-gray-600 text-lg leading-relaxed">
                Our team of SEO experts uses proven strategies and industry best practices to improve
                your website's visibility, drive organic traffic, and generate quality leads.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-purple-50 rounded-2xl p-8"
            >
              <div className="grid grid-cols-2 gap-6">
                {[
                  { icon: Globe, value: '300%', label: 'Traffic Increase' },
                  { icon: Target, value: '50+', label: 'Keywords Ranked' },
                  { icon: BarChart, value: '95%', label: 'Client Satisfaction' },
                  { icon: CheckCircle, value: '10x', label: 'ROI on Investment' },
                ].map((stat, i) => (
                  <div key={i} className="text-center">
                    <stat.icon className="w-8 h-8 text-purple-600 mx-auto mb-2" />
                    <div className="text-2xl font-bold text-gray-900">{stat.value}</div>
                    <div className="text-gray-600 text-sm">{stat.label}</div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Benefits of SEO</h2>
          </motion.div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {benefits.map((benefit, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex items-center gap-3 bg-white rounded-xl p-6 shadow-sm"
              >
                <CheckCircle className="w-6 h-6 text-green-500 flex-shrink-0" />
                <span className="text-gray-700 font-medium">{benefit}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Steps */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Our SEO Process</h2>
          </motion.div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {processSteps.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-gradient-to-br from-purple-50 to-white rounded-xl p-6 border border-purple-100"
              >
                <div className="w-10 h-10 bg-purple-600 rounded-lg flex items-center justify-center text-white font-bold mb-3">
                  {item.step}
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-gray-600 text-sm">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-purple-600 to-purple-700">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold text-white mb-4">Ready to Boost Your Rankings?</h2>
            <p className="text-purple-100 mb-8">Let's work together to improve your search engine visibility</p>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-6 py-3 bg-white text-purple-700 font-semibold rounded-lg hover:bg-purple-50 transition-colors"
            >
              Let's Connect <ArrowRight className="w-5 h-5" />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

export default SEO
