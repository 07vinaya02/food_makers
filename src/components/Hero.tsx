interface HeroProps {
  onBookNow: () => void;
}

export default function Hero({ onBookNow }: HeroProps) {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage:
            'url(https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=1920)',
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-br from-black/75 via-black/60 to-orange-950/50" />

      <div className="relative z-10 text-center px-4 sm:px-6 max-w-4xl mx-auto">
        <div className="inline-block bg-orange-500/20 border border-orange-400/40 text-orange-300 text-xs font-semibold tracking-widest uppercase px-4 py-1.5 rounded-full mb-6 backdrop-blur-sm">
          Premium Catering Services — Kasaragod
        </div>

        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-white leading-tight mb-6">
          Delicious Food for{' '}
          <span className="text-orange-400">Every Occasion</span>
        </h1>

        <p className="text-gray-300 text-lg sm:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
          From intimate gatherings to grand celebrations — we serve authentic,
          flavorful cuisine for{' '}
          <span className="text-orange-300 font-semibold">100 to 3000 guests</span>.
          Weddings, engagements, birthdays, corporate events & more.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            onClick={onBookNow}
            className="bg-orange-500 hover:bg-orange-600 text-white font-bold px-8 py-4 rounded-full text-lg shadow-xl hover:shadow-orange-500/40 transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0"
          >
            Book Your Event
          </button>
          <button
            onClick={() => {
              document.querySelector('#menu')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="border-2 border-white/40 hover:border-orange-400 text-white hover:text-orange-300 font-semibold px-8 py-4 rounded-full text-lg backdrop-blur-sm transition-all duration-300"
          >
            View Our Menu
          </button>
        </div>

        <div className="mt-16 grid grid-cols-3 gap-6 max-w-lg mx-auto">
          {[
            { value: '10+', label: 'Years Experience' },
            { value: '3000', label: 'Max Guests' },
            { value: '500+', label: 'Events Done' },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-3xl font-extrabold text-orange-400">{stat.value}</div>
              <div className="text-gray-400 text-xs mt-1 font-medium">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/40 rounded-full flex items-start justify-center pt-2">
          <div className="w-1.5 h-3 bg-white/60 rounded-full" />
        </div>
      </div>
    </section>
  );
}
