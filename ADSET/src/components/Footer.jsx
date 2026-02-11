import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, Facebook, Twitter, Instagram, Linkedin, Mail, Phone, MapPin } from 'lucide-react'

const footerLinks = {
  services: [
    { name: 'Social Media Management', path: '#' },
    { name: 'Performance Marketing', path: '/services/performance-marketing' },
    { name: 'SEO', path: '/services/seo' },
    { name: 'Website Designing', path: '/services/website-designing' },
    { name: 'Digital Store', path: '/store' },
  ],
  policies: [
    { name: 'Terms & Conditions', path: '#' },
    { name: 'Cookie Policy', path: '#' },
    { name: 'GDPR Policy', path: '#' },
    { name: 'Refund & Cancellation', path: '#' },
  ],
}

const socialLinks = [
  { icon: Facebook, href: '#', label: 'Facebook' },
  { icon: Twitter, href: '#', label: 'Twitter' },
  { icon: Instagram, href: '#', label: 'Instagram' },
  { icon: Linkedin, href: '#', label: 'LinkedIn' },
]

function Footer() {
  return (
    <footer className="bg-gradient-to-br from-purple-900 to-purple-800 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Column 1: Brand Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <Link to="/" className="flex items-center space-x-2 mb-6">
              <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center">
                <span className="text-purple-700 font-bold text-xl">A</span>
              </div>
              <span className="text-2xl font-bold">ADSET</span>
            </Link>
            <p className="text-purple-200 mb-6 leading-relaxed">
              We are a result-driven digital marketing agency dedicated to helping businesses grow through innovative strategies and cutting-edge solutions</p>
            <div className="space.
            -y-3">
              <a href="mailto:contact@adset.in" className="flex items-center gap-3 text-purple-200 hover:text-white transition-colors">
                <Mail className="w-5 h-5" />
                contact@adset.in
              </a>
              <a href="tel:+919999999999" className="flex items-center gap-3 text-purple-200 hover:text-white transition-colors">
                <Phone className="w-5 h-5" />
                +91 99999 99999
              </a>
              <div className="flex items-center gap-3 text-purple-200">
                <MapPin className="w-5 h-5" />
                Wave City, Ghaziabad, India
              </div>
            </div>
          </motion.div>

          {/* Column 2: Services */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <h3 className="text-lg font-semibold mb-6">Our Services</h3>
            <ul className="space-y-4">
              {footerLinks.services.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.path}
                    className="flex items-center gap-2 text-purple-200 hover:text-white transition-colors group"
                  >
                    <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Column 3: Policies */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <h3 className="text-lg font-semibold mb-6">Policies</h3>
            <ul className="space-y-4">
              {footerLinks.policies.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.path}
                    className="flex items-center gap-2 text-purple-200 hover:text-white transition-colors group"
                  >
                    <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Column 4: Newsletter */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <h3 className="text-lg font-semibold mb-6">Connect With Us</h3>
            <p className="text-purple-200 mb-4">
              Stay updated with our latest news and offers.
            </p>
            <div className="flex flex-col gap-3">
              <input
                type="email"
                placeholder="Enter your email"
                className="px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-purple-300 focus:outline-none focus:border-white/40 transition-colors"
              />
              <button className="px-4 py-3 bg-white text-purple-700 font-semibold rounded-lg hover:bg-purple-50 transition-colors">
                Subscribe
              </button>
            </div>
            <div className="flex items-center gap-4 mt-6">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition-colors"
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Bottom Bar */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="border-t border-white/10 mt-12 pt-8 text-center text-purple-300"
        >
          <p>© {new Date().getFullYear()} ADSET. All rights reserved. Crafted with passion.</p>
        </motion.div>
      </div>
    </footer>
  )
}

export default Footer
