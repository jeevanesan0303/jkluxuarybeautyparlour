import { motion } from "motion/react";
import { Sparkles, MapPin, Phone, Mail, Clock, Send, Calendar } from "lucide-react";

export default function Contact() {
  return (
    <section id="contact" className="relative py-32 bg-gradient-to-b from-black via-[var(--luxury-black)] to-black overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-20 right-20 w-96 h-96 bg-[var(--neon-glow)] rounded-full blur-[150px]" />
        <div className="absolute bottom-40 left-20 w-80 h-80 bg-[var(--rose-gold)] rounded-full blur-[130px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-6 py-3 bg-white/5 backdrop-blur-md border border-[var(--rose-gold)]/30 rounded-full mb-6"
          >
            <Calendar className="w-5 h-5 text-[var(--gold)]" />
            <span className="text-sm text-[var(--beige)] tracking-widest uppercase">Book Your Appointment</span>
          </motion.div>

          <h2 className="text-5xl lg:text-7xl font-bold mb-6">
            <span className="bg-gradient-to-r from-white via-[var(--rose-gold-light)] to-white bg-clip-text text-transparent">
              Get In
            </span>
            <br />
            <span className="bg-gradient-to-r from-[var(--rose-gold)] via-[var(--gold)] to-[var(--rose-gold-light)] bg-clip-text text-transparent">
              Touch
            </span>
          </h2>

          <p className="text-xl text-white/60 max-w-2xl mx-auto">
            Ready to transform your look? Book your appointment today and let our experts pamper you
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="absolute -inset-1 bg-gradient-to-r from-[var(--rose-gold)] to-[var(--gold)] rounded-3xl blur-2xl opacity-20" />
            <div className="relative bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl rounded-3xl p-8 border border-[var(--rose-gold)]/30">
              <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
                <Sparkles className="w-6 h-6 text-[var(--rose-gold)]" />
                Book an Appointment
              </h3>

              <form className="space-y-6">
                <div>
                  <label className="block text-white/80 mb-2 text-sm">Full Name</label>
                  <input
                    type="text"
                    placeholder="Enter your name"
                    className="w-full px-6 py-4 bg-white/5 border border-[var(--rose-gold)]/20 rounded-2xl text-white placeholder-white/40 focus:border-[var(--rose-gold)]/60 focus:outline-none transition-all"
                  />
                </div>

                <div>
                  <label className="block text-white/80 mb-2 text-sm">Phone Number</label>
                  <input
                    type="tel"
                    placeholder="Enter your phone"
                    className="w-full px-6 py-4 bg-white/5 border border-[var(--rose-gold)]/20 rounded-2xl text-white placeholder-white/40 focus:border-[var(--rose-gold)]/60 focus:outline-none transition-all"
                  />
                </div>

                <div>
                  <label className="block text-white/80 mb-2 text-sm">Email Address</label>
                  <input
                    type="email"
                    placeholder="Enter your email"
                    className="w-full px-6 py-4 bg-white/5 border border-[var(--rose-gold)]/20 rounded-2xl text-white placeholder-white/40 focus:border-[var(--rose-gold)]/60 focus:outline-none transition-all"
                  />
                </div>

                <div>
                  <label className="block text-white/80 mb-2 text-sm">Select Service</label>
                  <select className="w-full px-6 py-4 bg-white/5 border border-[var(--rose-gold)]/20 rounded-2xl text-white focus:border-[var(--rose-gold)]/60 focus:outline-none transition-all">
                    <option className="bg-black">Bridal Makeup</option>
                    <option className="bg-black">Hair Coloring</option>
                    <option className="bg-black">Facial Treatment</option>
                    <option className="bg-black">Hair Spa</option>
                    <option className="bg-black">Nail Art</option>
                    <option className="bg-black">Skincare</option>
                  </select>
                </div>

                <div>
                  <label className="block text-white/80 mb-2 text-sm">Preferred Date & Time</label>
                  <input
                    type="datetime-local"
                    className="w-full px-6 py-4 bg-white/5 border border-[var(--rose-gold)]/20 rounded-2xl text-white focus:border-[var(--rose-gold)]/60 focus:outline-none transition-all"
                  />
                </div>

                <div>
                  <label className="block text-white/80 mb-2 text-sm">Additional Notes</label>
                  <textarea
                    rows={4}
                    placeholder="Any special requests or requirements..."
                    className="w-full px-6 py-4 bg-white/5 border border-[var(--rose-gold)]/20 rounded-2xl text-white placeholder-white/40 focus:border-[var(--rose-gold)]/60 focus:outline-none transition-all resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full relative py-4 overflow-hidden rounded-full group"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-[var(--rose-gold)] via-[var(--gold)] to-[var(--neon-glow)]" />
                  <div className="absolute inset-0 bg-gradient-to-r from-[var(--neon-glow)] to-[var(--rose-gold)] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <div className="absolute inset-0 blur-xl bg-[var(--rose-gold)] opacity-0 group-hover:opacity-50 transition-opacity" />
                  <span className="relative z-10 font-semibold text-white flex items-center justify-center gap-2">
                    <Send className="w-5 h-5" />
                    Send Booking Request
                  </span>
                </button>
              </form>
            </div>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            {/* Location Map */}
            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-[var(--rose-gold)] to-[var(--gold)] rounded-3xl blur-2xl opacity-20 group-hover:opacity-30 transition-opacity" />
              <div className="relative bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl rounded-3xl overflow-hidden border border-[var(--rose-gold)]/30 h-80">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d387193.30591880737!2d-74.25986548248684!3d40.69714941932609!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c24fa5d33f083b%3A0xc80b8f06e177fe62!2sNew%20York%2C%20NY%2C%20USA!5e0!3m2!1sen!2s!4v1234567890"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  className="brightness-75 contrast-125 saturate-50"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />
              </div>
            </div>

            {/* Contact Details */}
            <div className="grid gap-6">
              {[
                {
                  icon: MapPin,
                  title: "Visit Us",
                  content: "123 Beauty Lane, Fashion District, New York, NY 10001"
                },
                {
                  icon: Phone,
                  title: "Call Us",
                  content: "+1 (555) 123-4567 / +1 (555) 987-6543"
                },
                {
                  icon: Mail,
                  title: "Email Us",
                  content: "info@jkbeautyparlour.com"
                },
                {
                  icon: Clock,
                  title: "Working Hours",
                  content: "Mon - Sat: 9:00 AM - 8:00 PM\nSunday: 10:00 AM - 6:00 PM"
                }
              ].map((item, index) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ x: 5 }}
                  className="group relative"
                >
                  <div className="absolute -inset-1 bg-gradient-to-r from-[var(--rose-gold)] to-[var(--gold)] rounded-2xl blur-xl opacity-0 group-hover:opacity-20 transition-opacity" />
                  <div className="relative bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl rounded-2xl p-6 border border-[var(--rose-gold)]/20 group-hover:border-[var(--rose-gold)]/50 transition-all">
                    <div className="flex items-start gap-4">
                      <div className="relative">
                        <div className="absolute inset-0 bg-[var(--rose-gold)] rounded-xl blur-lg opacity-50 group-hover:opacity-100 transition-opacity" />
                        <div className="relative bg-gradient-to-br from-[var(--rose-gold)] to-[var(--gold)] p-3 rounded-xl">
                          <item.icon className="w-6 h-6 text-white" />
                        </div>
                      </div>
                      <div className="flex-1">
                        <h4 className="text-white font-semibold mb-1">{item.title}</h4>
                        <p className="text-white/60 text-sm leading-relaxed whitespace-pre-line">
                          {item.content}
                        </p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
