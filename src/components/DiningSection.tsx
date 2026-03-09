import { motion } from "framer-motion";
import { Utensils, Car, ShoppingBag, Armchair } from "lucide-react";
import diningImage from "@/assets/dining-interior.jpg";

const features = [
  { icon: Armchair, label: "Dine-in", desc: "Clean, comfortable indoor seating" },
  { icon: Car, label: "Drive-through", desc: "Quick pick-up without parking" },
  { icon: ShoppingBag, label: "Online Order", desc: "Order ahead for convenience" },
  { icon: Utensils, label: "Self-service", desc: "Efficient counter-style model" },
];

const DiningSection = () => {
  return (
    <section id="experience" className="py-28 md:py-36 bg-card relative overflow-hidden">
      {/* Decorative accent */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-leaf-green/5 rounded-full -translate-x-1/2 -translate-y-1/2 blur-3xl" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-warm-gold/5 rounded-full translate-x-1/3 translate-y-1/3 blur-3xl" />

      <div className="container mx-auto px-6 relative">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center max-w-6xl mx-auto">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="rounded-3xl overflow-hidden shadow-2xl shadow-foreground/10 relative group"
          >
            <img
              src={diningImage}
              alt="Modern interior of Amogham restaurant with plants and warm lighting"
              className="w-full h-full object-cover aspect-[4/5] transition-transform duration-700 group-hover:scale-[1.02]"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-foreground/20 via-transparent to-transparent" />
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1 }}
          >
            <span className="text-xs uppercase tracking-[0.3em] text-warm-gold font-body mb-4 block font-medium">
              The Experience
            </span>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-3 leading-tight">
              A Space Designed for{" "}
              <span className="italic text-primary">Comfort</span>
            </h2>
            <div className="w-16 h-px bg-gradient-to-r from-warm-gold to-transparent mb-6" />
            <p className="text-muted-foreground font-body leading-relaxed mb-12 max-w-md font-light">
              Step into a modern dining space adorned with warm lighting, lush greenery,
              and thoughtfully designed interiors — perfect for a quick meal or a leisurely gathering.
            </p>

            {/* Service Options */}
            <div className="grid grid-cols-2 gap-4">
              {features.map((f, idx) => (
                <motion.div
                  key={f.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.2 + idx * 0.1 }}
                  className="flex items-start gap-3 p-5 rounded-2xl bg-background/80 backdrop-blur-sm border border-border/50 hover:border-leaf-green/20 hover:shadow-md transition-all duration-300"
                >
                  <div className="rounded-xl bg-gradient-to-br from-leaf-green-light to-leaf-green/10 p-2.5 shrink-0">
                    <f.icon className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-body font-semibold text-foreground text-sm">{f.label}</p>
                    <p className="text-xs text-muted-foreground font-body font-light mt-0.5">{f.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default DiningSection;
