import { useState } from "react";
import { Menu, X, Phone, Clock, MapPin } from "lucide-react";

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-foreground/95 backdrop-blur-sm">
      <div className="container mx-auto flex items-center justify-between px-4 py-3">
        <div className="flex items-center gap-3">
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="text-primary-foreground md:hidden"
            aria-label="Toggle menu"
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
          <div>
            <h1 className="font-display text-lg font-bold text-primary-foreground">
              Super Asian Wok
            </h1>
            <p className="flex items-center gap-1 text-xs text-muted-foreground">
              <MapPin size={10} />
              123 Wok Street, Flavor City, FC 12345
            </p>
          </div>
        </div>

        <nav className="hidden items-center gap-6 md:flex">
          <a href="#home" className="text-sm font-medium text-primary-foreground/80 transition hover:text-primary">Home</a>
          <a href="#menu" className="text-sm font-medium text-primary-foreground/80 transition hover:text-primary">Menu</a>
          <a href="#order" className="text-sm font-medium text-primary-foreground/80 transition hover:text-primary">Order Online</a>
          <a href="#info" className="text-sm font-medium text-primary-foreground/80 transition hover:text-primary">Store Info</a>
        </nav>

        <div className="flex items-center gap-3">
          <div className="hidden items-center gap-1 text-xs text-primary-foreground/70 sm:flex">
            <Clock size={12} />
            <span>11AM - 10:30PM</span>
          </div>
          <a
            href="tel:5551234567"
            className="rounded-md bg-primary px-3 py-1.5 text-xs font-semibold text-primary-foreground transition hover:bg-primary/90"
          >
            <Phone size={12} className="mr-1 inline" />
            Call Us
          </a>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <nav className="border-t border-primary-foreground/10 bg-foreground/95 px-4 py-4 md:hidden">
          <div className="flex flex-col gap-3">
            <a href="#home" onClick={() => setMenuOpen(false)} className="text-sm text-primary-foreground/80 hover:text-primary">Home</a>
            <a href="#menu" onClick={() => setMenuOpen(false)} className="text-sm text-primary-foreground/80 hover:text-primary">Menu</a>
            <a href="#order" onClick={() => setMenuOpen(false)} className="text-sm text-primary-foreground/80 hover:text-primary">Order Online</a>
            <a href="#info" onClick={() => setMenuOpen(false)} className="text-sm text-primary-foreground/80 hover:text-primary">Store Info</a>
          </div>
        </nav>
      )}
    </header>
  );
};

export default Header;
