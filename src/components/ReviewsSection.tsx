import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

const reviews = [
  {
    name: "Rajesh K.",
    text: "Best pure veg restaurant in Guntur! The pongal and idli are incredible. Clean ambience and great service.",
    rating: 5,
  },
  {
    name: "Priya M.",
    text: "Love the interiors and the fresh food. Thali is very filling and tastes homemade. A must-visit!",
    rating: 5,
  },
  {
    name: "Suresh B.",
    text: "Consistent quality every time. The tiffin items are authentic and the self-service is quick. Highly recommend.",
    rating: 4,
  },
];

const ReviewsSection = () => {
  return (
    <section id="reviews" className="py-28 md:py-36 bg-background relative overflow-hidden">
      {/* Decorative */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-leaf-green/3 rounded-full blur-3xl" />

      <div className="container mx-auto px-6 relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-20"
        >
          <span className="text-xs uppercase tracking-[0.3em] text-warm-gold font-body mb-4 block font-medium">
            What Guests Say
          </span>
          <h2 className="font-display text-4xl md:text-6xl font-bold text-foreground mb-5">
            Loved by <span className="italic text-primary">1,400+</span> Diners
          </h2>
          <div className="w-16 h-px bg-gradient-to-r from-transparent via-warm-gold to-transparent mx-auto mb-5" />
          <div className="flex items-center justify-center gap-2 mt-4">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className={`h-5 w-5 ${i < 4 ? "fill-warm-gold text-warm-gold" : "fill-warm-gold/40 text-warm-gold/40"}`} />
              ))}
            </div>
            <span className="font-body font-semibold text-foreground">4.5</span>
            <span className="text-muted-foreground text-sm font-body font-light">on Google</span>
          </div>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {reviews.map((r, idx) => (
            <motion.div
              key={r.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.12 }}
              className="bg-card rounded-3xl p-8 md:p-10 border border-border/50 relative hover:shadow-xl hover:shadow-foreground/5 transition-all duration-500 group"
            >
              <Quote className="h-10 w-10 text-leaf-green/10 absolute top-8 right-8 group-hover:text-leaf-green/20 transition-colors" />
              <div className="flex gap-0.5 mb-5">
                {[...Array(r.rating)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-warm-gold text-warm-gold" />
                ))}
              </div>
              <p className="text-foreground/90 font-body leading-relaxed mb-8 font-light">{r.text}</p>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-leaf-green/20 to-warm-gold/20 flex items-center justify-center">
                  <span className="text-xs font-body font-semibold text-foreground">{r.name[0]}</span>
                </div>
                <p className="font-body font-semibold text-sm text-muted-foreground">{r.name}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ReviewsSection;
