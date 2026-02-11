import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Users, ArrowRight, CheckCircle, Globe, TrendingUp, MessageCircle } from 'lucide-react'

const features = [
  'Content creation and curation',
  'Community management',
  'Social media strategy',
  'Paid social advertising',
  'Analytics and reporting',
  'Influencer partnerships',
]

const platforms = [
  { name: 'Facebook', icon: Globe },
  { name: 'Instagram', icon: MessageCircle },
  { name: 'LinkedIn', icon: Users },
  { name: 'Twitter', icon: TrendingUp },
]

const processSteps = [
  { step: '01', title: 'Audit', desc: 'Analyze current social presence' },
  { step: '02', title: 'Strategy', desc: 'Create tailored social plan' },
  { step: '03', title: 'Content', desc: 'Design engaging posts' },
  { step: '04', title: 'Posting', desc: 'Schedule and publish content' },
  { step: '05', title: 'Engage', desc: 'Respond to audience' },
  { step: '06', title: 'Report', desc: 'Track and measure results' },
]

function SMM() {
  return (
    <div className="pt-20">
      <section className="py-16 bg-gradient-to-br from-purple-900 to-purple-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <span className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 rounded-full text-sm text-purple-200 mb-4">
              <Users className="w-4 h-4" />
              Our Services
            </span>
            <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4">
              Social Media Management
            </h1>
            <p className="text-purple-100 max-w-3xl mx-auto text-lg">
              Build your brand presence and engage with your audience across social platforms
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                Social Media Management
              </h2>
              <p className="text-gray-600 text-lg leading-relaxed mb-4">
                Social media is where your audience spends their time. Our expert team helps you
                build meaningful connections, increase brand awareness, and drive engagement.
              </p>
              <p className="text-gray-600 text-lg leading-relaxed">
                We create compelling content, manage your communities, and track performance
                to ensure your social media efforts deliver results.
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
                  { icon: Globe, value: '50+', label: 'Brands Managed' },
                  { icon: MessageCircle, value: '1M+', label: 'Engagements' },
                  { icon: TrendingUp, value: '300%', label: 'Growth Rate' },
                  { icon: Users, value: '99%', label: 'Client Satisfaction' },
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

      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Platforms We Manage</h2>
          </motion.div>
          <div className="flex justify-center gap-8 flex-wrap">
            {platforms.map((platform, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex items-center gap-3 bg-white rounded-xl px-6 py-4 shadow-sm"
              >
                <platform.icon className="w-6 h-6 text-purple-600" />
                <span className="font-medium text-gray-900">{platform.name}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold text-gray-900 mb-4">What We Offer</h2>
          </motion.div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex items-center gap-3 bg-white rounded-xl p-6 shadow-sm"
              >
                <CheckCircle className="w-6 h-6 text-green-500 flex-shrink-0" />
                <span className="text-gray-700 font-medium">{feature}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Process</h2>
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

      <section className="py-16 bg-gradient-to-r from-purple-600 to-purple-700">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold text-white mb-4">Ready to Grow Your Social Presence?</h2>
            <p className="text-purple-100 mb-8">Let's build your brand on social media</p>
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

export default SMM
