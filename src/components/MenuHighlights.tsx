import springRolls from "@/assets/spring-rolls.jpg";
import friedRice from "@/assets/fried-rice.jpg";
import wontonSoup from "@/assets/wonton-soup.jpg";
import generalTso from "@/assets/general-tso.jpg";
import sushiPlatter from "@/assets/sushi-platter.jpg";

const items = [
  { name: "Spring Rolls", price: "$5.95", image: springRolls, category: "Appetizers" },
  { name: "Fried Rice", price: "$9.95", image: friedRice, category: "Rice & Noodles" },
  { name: "Wonton Soup", price: "$4.95", image: wontonSoup, category: "Soups" },
  { name: "General Tso's Chicken", price: "$13.95", image: generalTso, category: "Chef's Specials" },
  { name: "Sushi Platter", price: "$18.95", image: sushiPlatter, category: "Japanese" },
];

const MenuHighlights = () => {
  return (
    <section id="menu" className="container mx-auto px-4 py-16">
      <h2 className="text-center font-display text-3xl font-bold text-foreground md:text-4xl">
        Menu <span className="text-primary">Highlights</span>
      </h2>
      <p className="mt-3 text-center text-muted-foreground">
        A taste of our most popular dishes
      </p>
      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => (
          <div
            key={item.name}
            className="group overflow-hidden rounded-xl border border-border bg-card shadow-sm transition hover:shadow-md"
          >
            <div className="relative h-48 overflow-hidden">
              <img
                src={item.image}
                alt={item.name}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                loading="lazy"
              />
              <span className="absolute left-3 top-3 rounded-full bg-secondary px-3 py-0.5 text-xs font-bold text-secondary-foreground">
                {item.category}
              </span>
            </div>
            <div className="flex items-center justify-between p-4">
              <h3 className="font-display text-lg font-semibold text-card-foreground">{item.name}</h3>
              <span className="text-lg font-bold text-primary">{item.price}</span>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-10 text-center">
        <button className="gold-gradient rounded-lg px-8 py-3 font-bold text-accent-foreground shadow transition hover:opacity-90">
          View Full Menu
        </button>
      </div>
    </section>
  );
};

export default MenuHighlights;
