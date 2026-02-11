import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { TrendingUp, Target, DollarSign, BarChart3, ArrowRight, CheckCircle, Zap, Users } from 'lucide-react'

const benefits = [
  'Immediate results and quick turnaround',
  'Precise audience targeting',
  'Measurable ROI and conversions',
  'Flexible budget options',
  'Real-time performance tracking',
  'Scalable campaigns',
]

const services = [
  {
    icon: Target,
    title: 'PPC Advertising',
    description: 'Pay-per-click campaigns on Google and social platforms to drive instant traffic and conversions.',
  },
  {
    icon: Users,
    title: 'Social Media Ads',
    description: 'Targeted advertising campaigns on Facebook, Instagram, LinkedIn, and more.',
  },
  {
    icon: BarChart3,
    title: 'Analytics & Reporting',
    description: 'Comprehensive performance reports with actionable insights and recommendations.',
  },
  {
    icon: TrendingUp,
    title: 'Conversion Optimization',
    description: 'A/B testing and optimization to improve campaign performance and ROI.',
  },
]

const processSteps = [
  {
    step: '01',
    title: 'Strategy Development',
    description: 'We analyze your business goals and create a tailored performance marketing strategy.',
  },
  {
    step: '02',
    title: 'Campaign Setup',
    description: 'We set up and configure campaigns across chosen platforms with proper tracking.',
  },
  {
    step: '03',
    title: 'Audience Targeting',
    description: 'We define and target your ideal audience based on demographics, interests, and behavior.',
  },
  {
    step: '04',
    title: 'Ad Creation',
    description: 'We design compelling ad creatives and write persuasive copy that drives conversions.',
  },
  {
    step: '05',
    title: 'Launch & Monitor',
    description: 'We launch campaigns and continuously monitor performance for optimal results.',
  },
  {
    step: '06',
    title: 'Optimize & Scale',
    description: 'We optimize underperforming ads and scale successful campaigns for maximum ROI.',
  },
]

function PerformanceMarketing() {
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
              <TrendingUp className="w-4 h-4" />
              Our Services
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6">
              Performance Marketing
            </h1>
            <p className="text-lg text-purple-100 max-w-3xl mx-auto mb-8">
              Drive measurable results with data-driven performance marketing campaigns designed to maximize your ROI.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/contact" className="px-8 py-4 bg-white text-purple-700 font-semibold rounded-xl hover:bg-purple-50 transition-all duration-300">
                Get Started
              </Link>
              <Link to="/services/seo" className="px-8 py-4 bg-white/10 text-white font-semibold rounded-xl border-2 border-white/30 hover:bg-white/20 transition-all duration-300">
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
                What is Performance Marketing?
              </h2>
              <p className="text-gray-600 text-lg leading-relaxed mb-6">
                Performance marketing is a results-driven approach to digital marketing where advertisers
                only pay for measurable outcomes. Unlike traditional marketing, you only pay when a
                specific action is completed, such as a click, lead, or sale.
              </p>
              <p className="text-gray-600 text-lg leading-relaxed mb-8">
                Our performance marketing experts use advanced targeting, data analytics, and optimization
                techniques to deliver campaigns that drive real business growth and measurable ROI.
              </p>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 text-purple-600 font-semibold hover:gap-3 transition-all"
              >
                Start Your Campaign <ArrowRight className="w-5 h-5" />
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="grid grid-cols-2 gap-6"
            >
              {[
                { icon: DollarSign, value: '500%', label: 'Average ROI' },
                { icon: Target, value: '98%', label: 'Target Accuracy' },
                { icon: TrendingUp, value: '3x', label: 'Lead Generation' },
                { icon: BarChart3, value: '24/7', label: 'Monitoring' },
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

      {/* Services Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-purple-600 font-semibold text-sm uppercase tracking-wider">Our Services</span>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mt-2 mb-4">
              Performance Marketing Solutions
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Comprehensive performance marketing services tailored to your business goals.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -5, scale: 1.02 }}
                className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all"
              >
                <div className="w-14 h-14 bg-gradient-to-br from-purple-500 to-purple-700 rounded-xl flex items-center justify-center mb-6">
                  <service.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{service.title}</h3>
                <p className="text-gray-600 leading-relaxed">{service.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-purple-600 font-semibold text-sm uppercase tracking-wider">Benefits</span>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mt-2 mb-4">
              Why Choose Performance Marketing?
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Performance marketing offers unique advantages that traditional marketing can't match.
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
                className="bg-purple-50 rounded-xl p-6 hover:bg-purple-100 transition-all"
              >
                <CheckCircle className="w-6 h-6 text-green-500 mb-4" />
                <p className="text-gray-700 font-medium">{benefit}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-purple-600 font-semibold text-sm uppercase tracking-wider">Our Process</span>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mt-2 mb-4">
              How We Deliver Results
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Our systematic approach ensures optimal campaign performance and ROI.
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
                className="group relative bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all"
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
            <TrendingUp className="w-16 h-16 text-white/50 mx-auto mb-6" />
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              Ready to Drive Results?
            </h2>
            <p className="text-purple-100 text-lg mb-8 max-w-2xl mx-auto">
              Let's create a performance marketing campaign that delivers measurable results and grows your business.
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

export default PerformanceMarketing
