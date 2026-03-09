import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import AmoghamLogo from "./AmoghamLogo";

const links = [
  { href: "#menu", label: "Menu" },
  { href: "#experience", label: "Experience" },
  { href: "#reviews", label: "Reviews" },
  { href: "#visit", label: "Visit" },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-foreground/90 backdrop-blur-xl shadow-lg shadow-foreground/5"
          : "bg-transparent"
      }`}
    >
      <div className="container mx-auto px-6 flex items-center justify-between h-20">
        <a href="/" className="flex items-center">
          <AmoghamLogo size="sm" variant="light" />
        </a>

        {/* Desktop */}
        <div className="hidden md:flex items-center gap-10">
          {links.map((l) => (
            <a
              key={l.label}
              href={l.href}
              className="text-sm text-primary-foreground/60 hover:text-primary-foreground font-body tracking-wide transition-colors relative group"
            >
              {l.label}
              <span className="absolute -bottom-1 left-0 w-0 h-px bg-warm-gold transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
          <a
            href="https://maps.google.com/?q=Amogham+Restaurant+Brodipet+Guntur"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-primary/90 backdrop-blur-sm px-6 py-2.5 text-sm font-body font-semibold text-primary-foreground hover:bg-primary transition-all duration-300 border border-primary-foreground/10"
          >
            Visit Us
          </a>
        </div>

        {/* Mobile toggle */}
        <button onClick={() => setOpen(!open)} className="md:hidden text-primary-foreground">
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-foreground/95 backdrop-blur-xl border-b border-primary-foreground/10 overflow-hidden"
          >
            <div className="container mx-auto px-6 py-8 flex flex-col gap-5">
              {links.map((l) => (
                <a
                  key={l.label}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="text-primary-foreground/70 hover:text-primary-foreground font-body text-lg transition-colors"
                >
                  {l.label}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
