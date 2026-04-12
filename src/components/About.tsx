import { Award, Users, Shield, Flame } from 'lucide-react';

const highlights = [
  {
    icon: Award,
    title: 'Years of Excellence',
    desc: 'Over a decade of delivering premium catering experiences across Kerala.',
  },
  {
    icon: Flame,
    title: 'Authentic Flavors',
    desc: 'Traditional recipes crafted with locally sourced, fresh ingredients every day.',
  },
  {
    icon: Shield,
    title: 'Hygiene First',
    desc: 'FSSAI compliant kitchen with strict hygiene standards and quality checks.',
  },
  {
    icon: Users,
    title: 'Large-Scale Capability',
    desc: 'Seamlessly serving events from 100 to 3000 guests without compromising quality.',
  },
];

export default function About() {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="https://images.pexels.com/photos/3184183/pexels-photo-3184183.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Catering team"
                className="w-full h-[480px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
            </div>
            <div className="absolute -bottom-6 -right-6 bg-orange-500 text-white rounded-2xl p-6 shadow-xl hidden sm:block">
              <div className="text-4xl font-extrabold">500+</div>
              <div className="text-sm font-medium text-orange-100 mt-1">Events Catered</div>
            </div>
            <div className="absolute -top-6 -left-6 bg-white rounded-2xl p-4 shadow-xl border border-gray-100 hidden sm:block">
              <div className="flex items-center gap-3">
                <div className="bg-green-100 p-2 rounded-xl">
                  <Shield className="text-green-600" size={20} />
                </div>
                <div>
                  <div className="text-sm font-bold text-gray-800">FSSAI Certified</div>
                  <div className="text-xs text-gray-500">Food Safety Assured</div>
                </div>
              </div>
            </div>
          </div>

          <div>
            <div className="inline-block bg-orange-100 text-orange-600 text-xs font-bold tracking-widest uppercase px-3 py-1.5 rounded-full mb-4">
              About Us
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-6 leading-tight">
              Kasaragod's Most Trusted{' '}
              <span className="text-orange-500">Catering Partner</span>
            </h2>
            <p className="text-gray-600 text-lg leading-relaxed mb-6">
              Food Makers Kasaragod was founded with a single passion — bringing
              the authentic taste of Kerala to every celebration. Whether it's a
              lavish wedding feast or a corporate lunch, we treat every event as
              our own.
            </p>
            <p className="text-gray-600 leading-relaxed mb-10">
              Our expert chefs combine traditional recipes with modern hygiene
              practices to deliver a dining experience your guests will talk about
              for years. We handle everything — from menu planning and procurement
              to serving and cleanup.
            </p>

            <div className="grid sm:grid-cols-2 gap-4">
              {highlights.map(({ icon: Icon, title, desc }) => (
                <div
                  key={title}
                  className="flex gap-4 p-4 rounded-xl bg-gray-50 hover:bg-orange-50 transition-colors group"
                >
                  <div className="shrink-0 bg-orange-100 group-hover:bg-orange-200 p-2.5 rounded-xl transition-colors h-fit">
                    <Icon className="text-orange-600" size={20} />
                  </div>
                  <div>
                    <div className="font-semibold text-gray-800 text-sm mb-1">{title}</div>
                    <div className="text-gray-500 text-xs leading-relaxed">{desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
