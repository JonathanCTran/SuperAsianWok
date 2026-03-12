import heroImage from "@/assets/hero-wok.jpg";
import { Clock } from "lucide-react";

const HeroBanner = () => {
  return (
    <section id="home" className="relative h-[420px] w-full overflow-hidden md:h-[500px]">
      <img
        src={heroImage}
        alt="Sizzling wok with stir-fried noodles"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="hero-overlay absolute inset-0" />
      <div className="relative z-10 flex h-full flex-col items-center justify-center px-4 text-center">
        <h2 className="animate-fade-up font-display text-5xl font-extrabold text-primary-foreground md:text-7xl">
          Super Asian Wok
        </h2>
        <p className="mt-3 animate-fade-up text-lg text-primary-foreground/80" style={{ animationDelay: "0.15s" }}>
          Authentic Chinese & Japanese Cuisine
        </p>
        <div className="mt-5 flex animate-fade-up items-center gap-4" style={{ animationDelay: "0.3s" }}>
          <span className="inline-flex items-center gap-1 rounded-full bg-green-600 px-3 py-1 text-xs font-bold text-primary-foreground">
            ● Open
          </span>
          <span className="flex items-center gap-1 text-sm text-primary-foreground/70">
            <Clock size={14} /> 11:00 AM - 10:30 PM
          </span>
        </div>
      </div>
    </section>
  );
};

export default HeroBanner;
