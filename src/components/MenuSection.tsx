import { motion } from "framer-motion";
import tiffinImage from "@/assets/tiffin.jpg";
import thaliImage from "@/assets/thali.jpg";

const menuCategories = [
  {
    title: "Tiffin Specialties",
    subtitle: "Morning & breakfast favourites",
    image: tiffinImage,
    items: ["Idli & Sambar", "Pongal", "Dosa Varieties", "Vada", "Upma", "Poori & Curry"],
    alt: "South Indian tiffin with idli and pongal",
  },
  {
    title: "Main Meals",
    subtitle: "Wholesome vegetarian thalis & more",
    image: thaliImage,
    items: ["Vegetarian Thali", "Paratha", "Rice & Dal", "Curries", "Biryani", "Curd Rice"],
    alt: "Vegetarian thali with rice and accompaniments",
  },
];

const MenuSection = () => {
  return (
    <section id="menu" className="py-28 md:py-36 bg-background relative overflow-hidden">
      {/* Subtle bg texture */}
      <div className="absolute inset-0 opacity-[0.015]" style={{
        backgroundImage: `radial-gradient(circle at 1px 1px, hsl(var(--foreground)) 1px, transparent 0)`,
        backgroundSize: '24px 24px',
      }} />

      <div className="container mx-auto px-6 relative">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-20"
        >
          <span className="text-xs uppercase tracking-[0.3em] text-warm-gold font-body mb-4 block font-medium">
            Our Offerings
          </span>
          <h2 className="font-display text-4xl md:text-6xl font-bold text-foreground mb-5">
            Crafted with <span className="italic text-primary">Tradition</span>
          </h2>
          <div className="w-16 h-px bg-gradient-to-r from-transparent via-warm-gold to-transparent mx-auto mb-5" />
          <p className="text-muted-foreground font-body max-w-md mx-auto font-light">
            Fresh ingredients, time-honoured recipes, and the warmth of home-style vegetarian cooking.
          </p>
        </motion.div>

        {/* Menu Grid */}
        <div className="grid md:grid-cols-2 gap-10 max-w-5xl mx-auto">
          {menuCategories.map((cat, idx) => (
            <motion.div
              key={cat.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: idx * 0.15 }}
              className="group rounded-3xl overflow-hidden bg-card border border-border/50 shadow-sm hover:shadow-xl hover:shadow-foreground/5 transition-all duration-500"
            >
              <div className="aspect-[4/3] overflow-hidden relative">
                <img
                  src={cat.image}
                  alt={cat.alt}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/30 via-transparent to-transparent" />
              </div>
              <div className="p-8 md:p-10">
                <h3 className="font-display text-2xl font-semibold text-foreground mb-1">
                  {cat.title}
                </h3>
                <p className="text-muted-foreground text-sm font-body mb-6 font-light">{cat.subtitle}</p>
                <div className="flex flex-wrap gap-2">
                  {cat.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-full bg-leaf-green-light text-earth-brown px-4 py-2 text-sm font-body font-medium border border-leaf-green/10"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Spend hint */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="text-center mt-14 text-muted-foreground text-sm font-body font-light tracking-wide"
        >
          Typical spend: ₹200 – ₹400 per person
        </motion.p>
      </div>
    </section>
  );
};

export default MenuSection;
