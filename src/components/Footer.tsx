import { ChefHat, Phone, MapPin, Heart, MessageSquare } from 'lucide-react';

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Menu', href: '#menu' },
  { label: 'Book Now', href: '#booking' },
];

const services = [
  'Wedding Catering',
  'Engagement Ceremony',
  'Birthday Parties',
  'Corporate Events',
  'Cultural Functions',
  'Bulk Food Orders',
];

export default function Footer() {
  const handleNav = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="bg-gray-900 text-gray-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="bg-orange-500 text-white p-1.5 rounded-lg">
                <ChefHat size={22} />
              </div>
              <div className="leading-tight">
                <span className="font-bold text-white text-base block">Food Makers</span>
                <span className="text-orange-500 text-xs font-semibold tracking-wide">
                  KASARAGOD
                </span>
              </div>
            </div>
            <p className="text-sm leading-relaxed mb-5">
              Kasaragod's trusted catering partner for over a decade. Bringing authentic
              Kerala flavors to every celebration, big or small.
            </p>
            <a
              href="https://wa.me/919061005322"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white text-sm font-semibold px-4 py-2.5 rounded-xl transition-colors"
            >
              <MessageSquare size={16} />
              Chat on WhatsApp
            </a>
          </div>

          <div>
            <h4 className="text-white font-bold mb-4 text-sm tracking-wide uppercase">
              Quick Links
            </h4>
            <ul className="space-y-2.5">
              {navLinks.map((link) => (
                <li key={link.label}>
                  <button
                    onClick={() => handleNav(link.href)}
                    className="text-sm hover:text-orange-400 transition-colors"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-4 text-sm tracking-wide uppercase">
              Our Services
            </h4>
            <ul className="space-y-2.5">
              {services.map((s) => (
                <li key={s} className="text-sm">
                  {s}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-4 text-sm tracking-wide uppercase">
              Contact
            </h4>
            <ul className="space-y-3">
              <li>
                <a
                  href="tel:+919061005322"
                  className="flex items-center gap-2.5 text-sm hover:text-orange-400 transition-colors"
                >
                  <Phone size={15} className="text-orange-500 shrink-0" />
                  +91 90610 05322
                </a>
              </li>
              <li>
                <div className="flex items-start gap-2.5 text-sm">
                  <MapPin size={15} className="text-orange-500 shrink-0 mt-0.5" />
                  <span>Kasaragod, Kerala — 671 121</span>
                </div>
              </li>
            </ul>

            <div className="mt-6 p-4 bg-gray-800 rounded-xl">
              <div className="text-xs text-gray-500 mb-1">Serving capacity</div>
              <div className="text-white font-bold text-lg">100 – 3,000</div>
              <div className="text-xs text-gray-500">guests per event</div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs">
            &copy; {new Date().getFullYear()} Food Makers Kasaragod. All rights reserved.
          </p>
          <p className="text-xs flex items-center gap-1">
            Made with <Heart size={12} className="text-red-500 fill-red-500" /> in Kasaragod, Kerala
          </p>
        </div>
      </div>
    </footer>
  );
}
