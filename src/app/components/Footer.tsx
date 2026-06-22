import { motion } from "motion/react";
import { Sparkles, Facebook, Instagram, Twitter, Youtube, Mail, Phone, MapPin, Heart } from "lucide-react";

export default function Footer() {
  return (
    <footer className="relative bg-gradient-to-b from-black to-[var(--luxury-black)] overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-[var(--rose-gold)] rounded-full blur-[150px]" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-[var(--gold)] rounded-full blur-[150px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-20">
        {/* Main Footer Content */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div>
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="flex items-center gap-3 mb-6"
            >
              <div className="relative">
                <Sparkles className="w-8 h-8 text-[var(--rose-gold)]" />
                <div className="absolute inset-0 blur-xl bg-[var(--rose-gold)] opacity-50" />
              </div>
              <div>
                <h3 className="text-2xl font-bold bg-gradient-to-r from-[var(--rose-gold)] via-[var(--gold)] to-[var(--rose-gold-light)] bg-clip-text text-transparent">
                  JK Beauty Parlour
                </h3>
                <p className="text-xs text-[var(--beige)] tracking-widest">LUXURY SALON</p>
              </div>
            </motion.div>
            <p className="text-white/60 mb-6 leading-relaxed">
              Your premier destination for luxury beauty treatments, expert styling, and transformative makeovers since 2009.
            </p>
            <div className="flex gap-3">
              {[Facebook, Instagram, Twitter, Youtube].map((Icon, index) => (
                <motion.a
                  key={index}
                  href="#"
                  whileHover={{ scale: 1.1, y: -3 }}
                  whileTap={{ scale: 0.95 }}
                  className="group relative"
                >
                  <div className="absolute -inset-1 bg-gradient-to-r from-[var(--rose-gold)] to-[var(--gold)] rounded-lg opacity-0 group-hover:opacity-50 blur-lg transition-opacity" />
                  <div className="relative w-10 h-10 bg-white/5 backdrop-blur-md rounded-lg border border-[var(--rose-gold)]/20 group-hover:border-[var(--rose-gold)]/60 flex items-center justify-center transition-all">
                    <Icon className="w-5 h-5 text-white/70 group-hover:text-[var(--rose-gold-light)] transition-colors" />
                  </div>
                </motion.a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold mb-6 text-lg">Quick Links</h4>
            <ul className="space-y-3">
              {['Home', 'About Us', 'Services', 'Gallery', 'Pricing', 'Blog', 'Contact'].map((link) => (
                <li key={link}>
                  <motion.a
                    href={`#${link.toLowerCase().replace(/\s+/g, '-')}`}
                    whileHover={{ x: 5 }}
                    className="text-white/60 hover:text-[var(--rose-gold-light)] transition-colors flex items-center gap-2 group"
                  >
                    <span className="w-0 h-0.5 bg-[var(--rose-gold)] group-hover:w-4 transition-all duration-300" />
                    {link}
                  </motion.a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-bold mb-6 text-lg">Our Services</h4>
            <ul className="space-y-3">
              {['Bridal Makeup', 'Hair Styling', 'Facial Treatment', 'Hair Spa', 'Nail Art', 'Skincare', 'Makeup Classes'].map((service) => (
                <li key={service}>
                  <motion.a
                    href="#services"
                    whileHover={{ x: 5 }}
                    className="text-white/60 hover:text-[var(--rose-gold-light)] transition-colors flex items-center gap-2 group"
                  >
                    <Sparkles className="w-3 h-3 text-[var(--gold)] opacity-0 group-hover:opacity-100 transition-opacity" />
                    {service}
                  </motion.a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-white font-bold mb-6 text-lg">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-white/60">
                <MapPin className="w-5 h-5 text-[var(--rose-gold)] mt-1 flex-shrink-0" />
                <span className="leading-relaxed">123 Beauty Lane, Fashion District, New York, NY 10001</span>
              </li>
              <li className="flex items-center gap-3 text-white/60">
                <Phone className="w-5 h-5 text-[var(--rose-gold)] flex-shrink-0" />
                <span>+1 (555) 123-4567</span>
              </li>
              <li className="flex items-center gap-3 text-white/60">
                <Mail className="w-5 h-5 text-[var(--rose-gold)] flex-shrink-0" />
                <span>info@jkbeautyparlour.com</span>
              </li>
            </ul>

            {/* Newsletter */}
            <div className="mt-6">
              <h5 className="text-white font-semibold mb-3">Newsletter</h5>
              <div className="flex gap-2">
                <input
                  type="email"
                  placeholder="Your email"
                  className="flex-1 px-4 py-2 bg-white/5 border border-[var(--rose-gold)]/20 rounded-lg text-white text-sm placeholder-white/40 focus:border-[var(--rose-gold)]/60 focus:outline-none"
                />
                <button className="px-4 py-2 bg-gradient-to-r from-[var(--rose-gold)] to-[var(--gold)] rounded-lg hover:shadow-[0_0_20px_rgba(183,110,121,0.4)] transition-all">
                  <Mail className="w-4 h-4 text-white" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="w-full h-px bg-gradient-to-r from-transparent via-[var(--rose-gold)]/30 to-transparent mb-8" />

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-white/50 text-sm text-center md:text-left">
            © 2026 JK Beauty Parlour. All rights reserved.
          </p>
          <div className="flex items-center gap-2 text-white/50 text-sm">
            <span>Made with</span>
            <Heart className="w-4 h-4 text-[var(--rose-gold)] fill-[var(--rose-gold)] animate-pulse" />
            <span>for beautiful souls</span>
          </div>
          <div className="flex gap-6 text-sm">
            <a href="#" className="text-white/50 hover:text-[var(--rose-gold)] transition-colors">Privacy Policy</a>
            <a href="#" className="text-white/50 hover:text-[var(--rose-gold)] transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>

      {/* Decorative Bottom Gradient */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-[var(--rose-gold)] via-[var(--gold)] to-[var(--neon-glow)]" />
    </footer>
  );
}
