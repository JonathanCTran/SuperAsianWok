const Footer = () => {
  return (
    <footer className="bg-foreground border-t border-primary-foreground/10 py-6">
      <div className="container mx-auto px-4 text-center text-xs text-primary-foreground/50">
        <p>© {new Date().getFullYear()} Super Asian Wok. All rights reserved.</p>
        <p className="mt-1">123 Wok Street, Flavor City, FC 12345 · (555) 123-4567</p>
      </div>
    </footer>
  );
};

export default Footer;
