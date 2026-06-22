import { motion } from "motion/react";
import { Instagram as InstagramIcon, Heart, MessageCircle, Sparkles } from "lucide-react";

const instagramPosts = [
  {
    image: "https://images.unsplash.com/photo-1610047614301-13c63f00c032?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=500",
    likes: "2.3k",
    comments: "156"
  },
  {
    image: "https://images.unsplash.com/photo-1596205521983-9c372fb3d4f1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=500",
    likes: "3.1k",
    comments: "198"
  },
  {
    image: "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=500",
    likes: "1.8k",
    comments: "142"
  },
  {
    image: "https://images.unsplash.com/photo-1763048208932-cbe149724374?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=500",
    likes: "2.7k",
    comments: "201"
  },
  {
    image: "https://images.unsplash.com/photo-1684868268327-7e5590bcfbd6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=500",
    likes: "4.2k",
    comments: "287"
  },
  {
    image: "https://images.unsplash.com/photo-1531646317777-0619c7c5d1d3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=500",
    likes: "1.9k",
    comments: "134"
  }
];

export default function Instagram() {
  return (
    <section className="relative py-32 bg-gradient-to-b from-black via-[var(--luxury-black)] to-black overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-20 left-1/3 w-96 h-96 bg-[var(--neon-glow)] rounded-full blur-[150px]" />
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
            <InstagramIcon className="w-5 h-5 text-[var(--neon-glow)]" />
            <span className="text-sm text-[var(--beige)] tracking-widest uppercase">Follow Us</span>
          </motion.div>

          <h2 className="text-5xl lg:text-7xl font-bold mb-6">
            <span className="bg-gradient-to-r from-white via-[var(--rose-gold-light)] to-white bg-clip-text text-transparent">
              Instagram
            </span>
            <br />
            <span className="bg-gradient-to-r from-[var(--rose-gold)] via-[var(--neon-glow)] to-[var(--rose-gold-light)] bg-clip-text text-transparent">
              Moments
            </span>
          </h2>

          <p className="text-xl text-white/60 max-w-2xl mx-auto mb-8">
            Stay updated with our latest transformations and beauty tips
          </p>

          <motion.a
            href="https://instagram.com/jkbeautyparlour"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-purple-600 via-pink-600 to-orange-600 rounded-full font-semibold text-white shadow-[0_0_30px_rgba(219,39,119,0.4)]"
          >
            <InstagramIcon className="w-5 h-5" />
            @jkbeautyparlour
          </motion.a>
        </motion.div>

        {/* Instagram Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
          {instagramPosts.map((post, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              whileHover={{ scale: 1.05, y: -5 }}
              className="group relative cursor-pointer"
            >
              {/* Glow Effect */}
              <div className="absolute -inset-1 bg-gradient-to-r from-purple-600 via-pink-600 to-orange-600 rounded-2xl opacity-0 group-hover:opacity-50 blur-xl transition-all duration-500" />

              {/* Post Image */}
              <div className="relative rounded-2xl overflow-hidden border border-white/10 group-hover:border-pink-500/50 transition-all aspect-square">
                <img
                  src={post.image}
                  alt={`Instagram post ${index + 1}`}
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                />

                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute inset-0 flex items-center justify-center gap-6">
                    <div className="flex items-center gap-2">
                      <Heart className="w-6 h-6 text-white fill-white" />
                      <span className="text-white font-semibold">{post.likes}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MessageCircle className="w-6 h-6 text-white fill-white" />
                      <span className="text-white font-semibold">{post.comments}</span>
                    </div>
                  </div>

                  {/* Instagram Icon */}
                  <div className="absolute top-4 right-4">
                    <InstagramIcon className="w-8 h-8 text-white" />
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <div className="relative inline-block">
            <div className="absolute -inset-2 bg-gradient-to-r from-[var(--rose-gold)] via-[var(--gold)] to-[var(--neon-glow)] rounded-3xl blur-2xl opacity-30" />
            <div className="relative bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl rounded-3xl p-8 border border-[var(--rose-gold)]/30">
              <Sparkles className="w-12 h-12 text-[var(--gold)] mx-auto mb-4" />
              <h3 className="text-2xl font-bold text-white mb-2">
                Tag us in your beauty journey!
              </h3>
              <p className="text-white/60 mb-4">
                Share your transformation and get featured on our page
              </p>
              <span className="inline-block px-6 py-2 bg-gradient-to-r from-[var(--rose-gold)] to-[var(--gold)] rounded-full text-white font-semibold">
                #JKBeautyTransformation
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
