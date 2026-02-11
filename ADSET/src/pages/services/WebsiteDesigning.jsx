import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight, CheckCircle, Zap, Globe, Smartphone, ShoppingCart, Palette, Search } from 'lucide-react'

const benefits = [
  'Professional and modern design',
  'Mobile-responsive layouts',
  'Fast loading speeds',
  'SEO-friendly structure',
  'Easy content management',
  'Secure and reliable',
]

const services = [
  {
    icon: Globe,
    title: 'Custom Website Design',
    description: 'Unique, tailor-made website designs that reflect your brand identity and engage your audience.',
  },
  {
    icon: Smartphone,
    title: 'Responsive Development',
    description: 'Websites that look great and function perfectly on all devices, from desktop to mobile.',
  },
  {
    icon: ShoppingCart,
    title: 'E-commerce Solutions',
    description: 'Full-featured online stores with secure payments and easy product management.',
  },
  {
    icon: Search,
    title: 'SEO Optimization',
    description: 'Built-in SEO features to help your website rank higher in search engine results.',
  },
]

const processSteps = [
  {
    step: '01',
    title: 'Discovery & Planning',
    description: 'We learn about your business, goals, and requirements to create a comprehensive project plan.',
  },
  {
    step: '02',
    title: 'Design & Prototyping',
    description: 'We create stunning design mockups and interactive prototypes for your approval.',
  },
  {
    step: '03',
    title: 'Development',
    description: 'Our developers bring the designs to life using modern technologies and best practices.',
  },
  {
    step: '04',
    title: 'Testing & QA',
    description: 'We thoroughly test your website across browsers and devices to ensure everything works perfectly.',
  },
  {
    step: '05',
    title: 'Launch & Deployment',
    description: 'We deploy your website to a live server and ensure everything is configured correctly.',
  },
  {
    step: '06',
    title: 'Support & Maintenance',
    description: 'We provide ongoing support and maintenance to keep your website running smoothly.',
  },
]

function WebsiteDesigning() {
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
              <Palette className="w-4 h-4" />
              Our Services
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6">
              Website Designing
            </h1>
            <p className="text-lg text-purple-100 max-w-3xl mx-auto mb-8">
              Create stunning, responsive websites that engage visitors and drive conversions for your business.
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
                Why Your Website Matters
              </h2>
              <p className="text-gray-600 text-lg leading-relaxed mb-6">
                Your website is often the first point of contact with potential customers. A professional,
                modern website not only builds credibility but also serves as a powerful marketing tool
                that works 24/7 to generate leads and grow your business.
              </p>
              <p className="text-gray-600 text-lg leading-relaxed mb-8">
                Our team of expert designers and developers creates websites that are not only visually
                stunning but also optimized for performance, user experience, and search engines.
              </p>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 text-purple-600 font-semibold hover:gap-3 transition-all"
              >
                Start Your Project <ArrowRight className="w-5 h-5" />
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="grid grid-cols-2 gap-6"
            >
              {[
                { icon: Globe, value: '150+', label: 'Websites Delivered' },
                { icon: Smartphone, value: '100%', label: 'Mobile Responsive' },
                { icon: Zap, value: '<2s', label: 'Average Load Time' },
                { icon: CheckCircle, value: '99%', label: 'Client Satisfaction' },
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
              Website Design Solutions
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Complete website design and development services for businesses of all sizes.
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
              What You'll Get
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Our websites are built with quality, performance, and user experience in mind.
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
              How We Build Your Website
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Our proven process ensures a smooth experience and exceptional results.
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
            <Palette className="w-16 h-16 text-white/50 mx-auto mb-6" />
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              Ready to Build Your Dream Website?
            </h2>
            <p className="text-purple-100 text-lg mb-8 max-w-2xl mx-auto">
              Let's create a stunning website that represents your brand and drives results for your business.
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

export default WebsiteDesigning
