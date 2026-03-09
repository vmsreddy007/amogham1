import { motion } from "framer-motion";
import { Star, MapPin } from "lucide-react";
import heroImage from "@/assets/hero-food.jpg";
import AmoghamLogo from "./AmoghamLogo";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background image with premium overlay */}
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt="Traditional South Indian vegetarian spread at Amogham"
          className="w-full h-full object-cover scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-foreground/90 via-foreground/70 to-foreground/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-foreground/40 via-transparent to-foreground/20" />
      </div>

      {/* Subtle decorative element */}
      <div className="absolute top-0 right-0 w-1/3 h-full opacity-[0.03]">
        <div className="w-full h-full" style={{
          backgroundImage: `radial-gradient(circle at 2px 2px, hsl(var(--primary-foreground)) 1px, transparent 0)`,
          backgroundSize: '32px 32px',
        }} />
      </div>

      <div className="relative z-10 container mx-auto px-6 py-24 md:py-32">
        <div className="max-w-2xl">
          {/* Logo display */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mb-8"
          >
            <AmoghamLogo size="lg" variant="light" showTagline />
          </motion.div>

          {/* Elegant divider */}
          <motion.div
            initial={{ opacity: 0, scaleX: 0 }}
            animate={{ opacity: 1, scaleX: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="w-20 h-px bg-gradient-to-r from-warm-gold to-transparent mb-8 origin-left"
          />

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="text-lg md:text-xl text-primary-foreground/70 font-body leading-relaxed mb-12 max-w-lg font-light"
          >
            Authentic vegetarian cuisine crafted with love, served in a calm,
            modern space in the heart of Brodipet, Guntur.
          </motion.p>

          {/* Trust signals */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.55 }}
            className="flex flex-wrap items-center gap-8 mb-12"
          >
            <div className="flex items-center gap-3">
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`h-4 w-4 ${i < 4 ? "fill-warm-gold text-warm-gold" : "fill-warm-gold/40 text-warm-gold/40"}`}
                  />
                ))}
              </div>
              <span className="text-primary-foreground font-semibold font-body text-sm">4.5</span>
              <span className="text-primary-foreground/50 text-xs font-body tracking-wide">1,400+ reviews</span>
            </div>
            <div className="w-px h-4 bg-primary-foreground/20 hidden sm:block" />
            <div className="flex items-center gap-2 text-primary-foreground/50">
              <MapPin className="h-3.5 w-3.5" />
              <span className="text-xs font-body tracking-wide">Brodipet, Guntur</span>
            </div>
          </motion.div>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.7 }}
            className="flex flex-wrap gap-4"
          >
            <a
              href="https://maps.google.com/?q=Amogham+Restaurant+Brodipet+Guntur"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-warm-gold px-8 py-3.5 font-body font-semibold text-foreground text-sm transition-all hover:shadow-lg hover:shadow-warm-gold/20 hover:scale-[1.02]"
            >
              Get Directions
            </a>
            <a
              href="#menu"
              className="inline-flex items-center gap-2 rounded-full border border-primary-foreground/15 px-8 py-3.5 font-body font-medium text-primary-foreground/80 text-sm transition-all hover:bg-primary-foreground/5 hover:border-primary-foreground/30"
            >
              Explore Menu
            </a>
          </motion.div>
        </div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
    </section>
  );
};

export default HeroSection;
