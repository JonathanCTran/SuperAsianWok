import { ShoppingCart } from "lucide-react";

const OrderOnlineSection = () => {
  return (
    <section id="order" className="bg-muted py-16">
      <div className="container mx-auto px-4 text-center">
        <h2 className="font-display text-3xl font-bold text-foreground">
          No Registration Required. Order Online!
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
          Start ordering online by clicking the button below. Simply select the
          menu items you want, add them to your cart and checkout. Your order will
          be sent to the restaurant and will be ready at the time you specify.
          It's that easy!
        </p>
        <button className="red-gradient mt-8 inline-flex items-center gap-2 rounded-lg px-8 py-3 text-base font-bold text-primary-foreground shadow-lg transition hover:opacity-90">
          <ShoppingCart size={20} />
          Start a New Order
        </button>
      </div>
    </section>
  );
};

export default OrderOnlineSection;
