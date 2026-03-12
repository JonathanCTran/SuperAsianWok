const WelcomeSection = () => {
  return (
    <section className="container mx-auto px-4 py-16 text-center">
      <h2 className="font-display text-3xl font-bold text-foreground md:text-4xl">
        Welcome to <span className="text-primary">Super Asian Wok</span>
      </h2>
      <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground">
        Super Asian Wok offers authentic and delicious tasting Chinese &amp; Japanese
        cuisine in Flavor City. Our convenient location and affordable prices make
        our restaurant a natural choice for eat-in or take-out meals. We are known
        for our variety in taste and high quality fresh ingredients. Come experience
        our friendly atmosphere and excellent service.
      </p>
    </section>
  );
};

export default WelcomeSection;
