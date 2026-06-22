import { motion } from "motion/react";
import { Sparkles, Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Priya",
    role: "Bride, June 2024",
    image: "https://images.unsplash.com/photo-1600685890506-593fdf55949b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=200",
    rating: 5,
    text: "JK Beauty Parlour made my wedding day absolutely magical! The bridal makeup was flawless and lasted the entire day. The team's attention to detail and professionalism exceeded all my expectations."
  },
  {
    name: "Anjali",
    role: "Regular Client",
    image: "https://images.unsplash.com/photo-1596205521983-9c372fb3d4f1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=200",
    rating: 5,
    text: "I've been coming here for years and the service never disappoints. The hair spa treatment is absolutely divine, and my hair has never looked healthier. Highly recommend their skincare services too!"
  },
  {
    name: "Meera",
    role: "Fashion Model",
    image: "https://images.unsplash.com/photo-1684868268327-7e5590bcfbd6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=200",
    rating: 5,
    text: "As a professional model, I trust JK Beauty Parlour for all my makeup needs. Their expertise in creating camera-ready looks is unmatched. The quality of products and techniques they use is top-notch!"
  },
  {
    name: "Riya",
    role: "Corporate Professional",
    image: "https://images.unsplash.com/photo-1709477542170-f11ee7d471a0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=200",
    rating: 5,
    text: "The facial treatments here are incredibly rejuvenating. After a stressful week, their spa services help me relax and feel refreshed. The ambiance is luxurious and the staff is so caring and professional."
  }
];

export default function Testimonials() {
  return (
    <section className="relative py-32 bg-gradient-to-b from-black via-[var(--luxury-black)] to-black overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-20 left-1/4 w-96 h-96 bg-[var(--gold)] rounded-full blur-[140px]" />
        <div className="absolute bottom-20 right-1/4 w-80 h-80 bg-[var(--rose-gold)] rounded-full blur-[120px]" />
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
            <Star className="w-5 h-5 text-[var(--gold)] fill-[var(--gold)]" />
            <span className="text-sm text-[var(--beige)] tracking-widest uppercase">Client Reviews</span>
          </motion.div>

          <h2 className="text-5xl lg:text-7xl font-bold mb-6">
            <span className="bg-gradient-to-r from-white via-[var(--rose-gold-light)] to-white bg-clip-text text-transparent">
              What Our
            </span>
            <br />
            <span className="bg-gradient-to-r from-[var(--rose-gold)] via-[var(--gold)] to-[var(--rose-gold-light)] bg-clip-text text-transparent">
              Clients Say
            </span>
          </h2>

          <p className="text-xl text-white/60 max-w-2xl mx-auto">
            Real stories from real women who trusted us with their beauty journey
          </p>
        </motion.div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="group relative"
            >
              {/* Glow Effect */}
              <div className="absolute -inset-1 bg-gradient-to-r from-[var(--rose-gold)] via-[var(--gold)] to-[var(--neon-glow)] rounded-3xl opacity-0 group-hover:opacity-20 blur-2xl transition-all duration-500" />

              {/* Card */}
              <div className="relative bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl rounded-3xl p-8 border border-[var(--rose-gold)]/20 group-hover:border-[var(--rose-gold)]/50 transition-all duration-500">
                {/* Quote Icon */}
                <div className="absolute -top-4 -left-4">
                  <div className="relative">
                    <div className="absolute inset-0 bg-[var(--rose-gold)] rounded-2xl blur-xl opacity-60" />
                    <div className="relative bg-gradient-to-br from-[var(--rose-gold)] to-[var(--gold)] p-4 rounded-2xl">
                      <Quote className="w-6 h-6 text-white" />
                    </div>
                  </div>
                </div>

                {/* Rating */}
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-[var(--gold)] fill-[var(--gold)]" />
                  ))}
                </div>

                {/* Review Text */}
                <p className="text-white/80 text-lg mb-6 leading-relaxed">
                  "{testimonial.text}"
                </p>

                {/* Client Info */}
                <div className="flex items-center gap-4 pt-6 border-t border-white/10">
                  <div className="relative">
                    <div className="absolute -inset-1 bg-gradient-to-r from-[var(--rose-gold)] to-[var(--gold)] rounded-full blur-md opacity-50" />
                    <img
                      src={testimonial.image}
                      alt={testimonial.name}
                      className="relative w-16 h-16 rounded-full object-cover border-2 border-[var(--rose-gold)]/50"
                    />
                  </div>
                  <div>
                    <h4 className="text-white font-semibold text-lg">{testimonial.name}</h4>
                    <p className="text-[var(--beige)] text-sm">{testimonial.role}</p>
                  </div>
                  <div className="ml-auto">
                    <Sparkles className="w-6 h-6 text-[var(--rose-gold-light)] opacity-50 group-hover:opacity-100 transition-opacity" />
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Stats Banner */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative"
        >
          <div className="absolute -inset-1 bg-gradient-to-r from-[var(--rose-gold)] to-[var(--gold)] rounded-3xl blur-2xl opacity-30" />
          <div className="relative bg-gradient-to-r from-white/10 to-white/5 backdrop-blur-xl rounded-3xl p-12 border border-[var(--rose-gold)]/30">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              <div>
                <div className="text-5xl font-bold bg-gradient-to-r from-[var(--gold)] to-[var(--rose-gold)] bg-clip-text text-transparent mb-2">
                  5.0
                </div>
                <div className="flex justify-center gap-1 mb-2">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-[var(--gold)] fill-[var(--gold)]" />
                  ))}
                </div>
                <p className="text-white/60 text-sm">Average Rating</p>
              </div>
              <div>
                <div className="text-5xl font-bold bg-gradient-to-r from-[var(--gold)] to-[var(--rose-gold)] bg-clip-text text-transparent mb-2">
                  5000+
                </div>
                <p className="text-white/60 text-sm mt-4">Happy Clients</p>
              </div>
              <div>
                <div className="text-5xl font-bold bg-gradient-to-r from-[var(--gold)] to-[var(--rose-gold)] bg-clip-text text-transparent mb-2">
                  98%
                </div>
                <p className="text-white/60 text-sm mt-4">Satisfaction Rate</p>
              </div>
              <div>
                <div className="text-5xl font-bold bg-gradient-to-r from-[var(--gold)] to-[var(--rose-gold)] bg-clip-text text-transparent mb-2">
                  2500+
                </div>
                <p className="text-white/60 text-sm mt-4">5-Star Reviews</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
