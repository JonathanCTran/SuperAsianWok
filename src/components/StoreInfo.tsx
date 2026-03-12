import { MapPin, Phone, Clock, Info } from "lucide-react";

const hours = [
  { day: "Monday", time: "11:00 AM - 10:30 PM" },
  { day: "Tuesday", time: "11:00 AM - 10:30 PM" },
  { day: "Wednesday", time: "11:00 AM - 10:30 PM" },
  { day: "Thursday", time: "11:00 AM - 10:30 PM" },
  { day: "Friday", time: "11:00 AM - 11:00 PM" },
  { day: "Saturday", time: "11:30 AM - 11:00 PM" },
  { day: "Sunday", time: "12:00 PM - 10:30 PM" },
];

const StoreInfo = () => {
  return (
    <section id="info" className="bg-foreground py-16">
      <div className="container mx-auto px-4">
        <h2 className="text-center font-display text-3xl font-bold text-primary-foreground md:text-4xl">
          <Info size={28} className="mr-2 inline text-primary" />
          Store Info
        </h2>
        <div className="mt-10 grid gap-8 md:grid-cols-2">
          {/* Contact & Location */}
          <div className="rounded-xl border border-primary-foreground/10 bg-primary-foreground/5 p-6">
            <h3 className="mb-4 flex items-center gap-2 font-display text-xl font-semibold text-primary-foreground">
              <MapPin size={20} className="text-primary" /> Location & Contact
            </h3>
            <div className="space-y-3 text-sm text-primary-foreground/70">
              <p>123 Wok Street</p>
              <p>Flavor City, FC 12345</p>
              <p className="flex items-center gap-2 pt-2">
                <Phone size={14} className="text-primary" />
                <a href="tel:5551234567" className="transition hover:text-primary">(555) 123-4567</a>
              </p>
            </div>
            {/* Embedded map placeholder */}
            <div className="mt-6 overflow-hidden rounded-lg">
              <iframe
                title="Super Asian Wok Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3023.0!2d-73.99!3d40.75!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDDCsDQ1JzAwLjAiTiA3M8KwNTknMjQuMCJX!5e0!3m2!1sen!2sus!4v1234567890"
                width="100%"
                height="200"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          {/* Hours */}
          <div className="rounded-xl border border-primary-foreground/10 bg-primary-foreground/5 p-6">
            <h3 className="mb-4 flex items-center gap-2 font-display text-xl font-semibold text-primary-foreground">
              <Clock size={20} className="text-primary" /> Business Hours
            </h3>
            <ul className="space-y-2">
              {hours.map(({ day, time }) => (
                <li key={day} className="flex justify-between border-b border-primary-foreground/5 pb-2 text-sm text-primary-foreground/70">
                  <span className="font-medium text-primary-foreground/90">{day}</span>
                  <span>{time}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default StoreInfo;
