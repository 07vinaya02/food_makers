import { Heart, Cake, Briefcase, Star, Users, Package } from 'lucide-react';

const services = [
  {
    icon: Heart,
    title: 'Wedding Catering',
    desc: 'Grand wedding feasts with traditional Kerala Sadya, live counters, and customized menus for your dream day.',
    capacity: 'Up to 3000 guests',
    color: 'rose',
    image:
      'https://images.pexels.com/photos/1024993/pexels-photo-1024993.jpeg?auto=compress&cs=tinysrgb&w=600',
  },
  {
    icon: Star,
    title: 'Engagement Ceremony',
    desc: 'Elegant spreads designed to make your engagement celebration a cherished memory for family and friends.',
    capacity: '100–1000 guests',
    color: 'amber',
    image:
      'https://images.pexels.com/photos/587741/pexels-photo-587741.jpeg?auto=compress&cs=tinysrgb&w=600',
  },
  {
    icon: Cake,
    title: 'Birthday Parties',
    desc: "Fun and flavorful menus for birthdays of all ages — from kids' parties to milestone celebrations.",
    capacity: '100–500 guests',
    color: 'orange',
    image:
      'https://images.pexels.com/photos/1729808/pexels-photo-1729808.jpeg?auto=compress&cs=tinysrgb&w=600',
  },
  {
    icon: Briefcase,
    title: 'Corporate Events',
    desc: 'Professional catering for conferences, product launches, and company gatherings with prompt service.',
    capacity: '100–1500 guests',
    color: 'blue',
    image:
      'https://images.pexels.com/photos/1105666/pexels-photo-1105666.jpeg?auto=compress&cs=tinysrgb&w=600',
  },
  {
    icon: Users,
    title: 'Cultural & Religious Events',
    desc: 'Tailored menus for Ifthar parties, Onam Sadya, temple festivals, and community gatherings.',
    capacity: 'Up to 3000 guests',
    color: 'green',
    image:
      'https://images.pexels.com/photos/5710082/pexels-photo-5710082.jpeg?auto=compress&cs=tinysrgb&w=600',
  },
  {
    icon: Package,
    title: 'Bulk Food Orders',
    desc: "Large-scale takeaway and delivery for occasions where a full-service setup isn't required.",
    capacity: '100+ portions',
    color: 'teal',
    image:
      'https://images.pexels.com/photos/1640772/pexels-photo-1640772.jpeg?auto=compress&cs=tinysrgb&w=600',
  },
];

const colorMap: Record<string, string> = {
  rose: 'bg-rose-100 text-rose-600',
  amber: 'bg-amber-100 text-amber-600',
  orange: 'bg-orange-100 text-orange-600',
  blue: 'bg-blue-100 text-blue-600',
  green: 'bg-green-100 text-green-600',
  teal: 'bg-teal-100 text-teal-600',
};

export default function Services() {
  return (
    <section id="services" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <div className="inline-block bg-orange-100 text-orange-600 text-xs font-bold tracking-widest uppercase px-3 py-1.5 rounded-full mb-4">
            What We Offer
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-4">
            Our Catering <span className="text-orange-500">Services</span>
          </h2>
          <p className="text-gray-600 max-w-xl mx-auto">
            From intimate family functions to large-scale celebrations, we provide
            end-to-end catering solutions tailored to your needs.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map(({ icon: Icon, title, desc, capacity, color, image }) => (
            <div
              key={title}
              className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 group border border-gray-100"
            >
              <div className="relative h-44 overflow-hidden">
                <img
                  src={image}
                  alt={title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                <div
                  className={`absolute top-3 left-3 p-2 rounded-xl ${colorMap[color]} backdrop-blur-sm`}
                >
                  <Icon size={18} />
                </div>
              </div>
              <div className="p-5">
                <h3 className="font-bold text-gray-900 text-lg mb-2">{title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed mb-4">{desc}</p>
                <div className="flex items-center gap-2">
                  <Users size={14} className="text-orange-500" />
                  <span className="text-xs font-semibold text-orange-600 bg-orange-50 px-2.5 py-1 rounded-full">
                    {capacity}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
