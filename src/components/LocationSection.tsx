import { motion } from "framer-motion";
import { MapPin, Clock, IndianRupee, Navigation } from "lucide-react";

const LocationSection = () => {
  return (
    <section id="visit" className="py-28 md:py-36 bg-card relative overflow-hidden">
      <div className="absolute top-0 right-0 w-72 h-72 bg-warm-gold/5 rounded-full translate-x-1/3 -translate-y-1/3 blur-3xl" />

      <div className="container mx-auto px-6 relative">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="text-center mb-20"
          >
            <span className="text-xs uppercase tracking-[0.3em] text-warm-gold font-body mb-4 block font-medium">
              Visit Us
            </span>
            <h2 className="font-display text-4xl md:text-6xl font-bold text-foreground mb-3">
              Find Us in <span className="italic text-primary">Brodipet</span>
            </h2>
            <div className="w-16 h-px bg-gradient-to-r from-transparent via-warm-gold to-transparent mx-auto" />
          </motion.div>

          <div className="grid md:grid-cols-2 gap-10">
            {/* Map embed */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="rounded-3xl overflow-hidden border border-border/50 aspect-square shadow-lg shadow-foreground/5"
            >
              <iframe
                title="Amogham Restaurant Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3829.8!2d80.4369!3d16.3067!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sBrodipet%2C+Guntur!5e0!3m2!1sen!2sin!4v1700000000000"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </motion.div>

            {/* Info */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="flex flex-col justify-center gap-8"
            >
              {[
                { icon: MapPin, title: "Address", content: <>Ground Floor, Baker Compound,<br />Brodipet, Guntur, Andhra Pradesh</> },
                { icon: Clock, title: "Hours", content: "Open daily · Breakfast, Lunch & Dinner" },
                { icon: IndianRupee, title: "Typical Spend", content: "₹200 – ₹400 per person" },
              ].map((item, idx) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.2 + idx * 0.1 }}
                  className="flex items-start gap-4 group"
                >
                  <div className="rounded-xl bg-gradient-to-br from-leaf-green-light to-leaf-green/10 p-3 shrink-0 group-hover:shadow-md transition-shadow duration-300">
                    <item.icon className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-body font-semibold text-foreground mb-1">{item.title}</p>
                    <p className="text-muted-foreground font-body text-sm leading-relaxed font-light">{item.content}</p>
                  </div>
                </motion.div>
              ))}

              <a
                href="https://maps.google.com/?q=Amogham+Restaurant+Brodipet+Guntur"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-warm-gold px-8 py-3.5 font-body font-semibold text-foreground text-sm transition-all hover:shadow-lg hover:shadow-warm-gold/20 hover:scale-[1.02] w-fit mt-4"
              >
                <Navigation className="h-4 w-4" />
                Get Directions
              </a>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LocationSection;
