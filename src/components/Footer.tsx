import AmoghamLogo from "./AmoghamLogo";

const Footer = () => {
  return (
    <footer className="bg-foreground py-16 relative overflow-hidden">
      <div className="absolute inset-0 opacity-[0.02]" style={{
        backgroundImage: `radial-gradient(circle at 1px 1px, hsl(var(--primary-foreground)) 0.5px, transparent 0)`,
        backgroundSize: '20px 20px',
      }} />

      <div className="container mx-auto px-6 relative">
        <div className="flex flex-col items-center gap-6">
          <AmoghamLogo size="md" variant="light" showTagline />
          <div className="w-16 h-px bg-gradient-to-r from-transparent via-primary-foreground/20 to-transparent" />
          <p className="text-primary-foreground/40 text-sm font-body text-center font-light">
            Ground Floor, Baker Compound, Brodipet, Guntur, Andhra Pradesh
          </p>
          <p className="text-primary-foreground/25 text-xs font-body">
            © {new Date().getFullYear()} Amogham. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
