import { useState } from 'react';
import { Send, CheckCircle, User, Phone, Calendar, MapPin, Users, MessageSquare } from 'lucide-react';
import { allFoodItems } from './FoodMenu';

interface BookingFormProps {
  selectedFoodItems: string[];
}

interface FormData {
  name: string;
  phone: string;
  date: string;
  location: string;
  people: string;
  message: string;
}

interface FormErrors {
  name?: string;
  phone?: string;
  date?: string;
  location?: string;
  people?: string;
}

export default function BookingForm({ selectedFoodItems }: BookingFormProps) {
  const [form, setForm] = useState<FormData>({
    name: '',
    phone: '',
    date: '',
    location: '',
    people: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const validate = (): boolean => {
    const newErrors: FormErrors = {};
    if (!form.name.trim()) newErrors.name = 'Name is required';
    if (!form.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    } else if (!/^[6-9]\d{9}$/.test(form.phone.trim())) {
      newErrors.phone = 'Enter a valid 10-digit Indian mobile number';
    }
    if (!form.date) newErrors.date = 'Event date is required';
    else if (new Date(form.date) < new Date()) newErrors.date = 'Date must be in the future';
    if (!form.location.trim()) newErrors.location = 'Event location is required';
    if (!form.people.trim()) {
      newErrors.people = 'Number of people is required';
    } else if (Number(form.people) < 100 || Number(form.people) > 3000) {
      newErrors.people = 'We serve between 100 and 3000 guests';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const foodNames = selectedFoodItems
      .map((id) => allFoodItems.find((item) => item.id === id)?.name)
      .filter(Boolean)
      .join(', ') || 'Not selected yet';

    const message = `*New Catering Enquiry — Food Makers Kasaragod*

👤 *Name:* ${form.name}
📞 *Phone:* ${form.phone}
📅 *Event Date:* ${form.date}
📍 *Location:* ${form.location}
👥 *Number of Guests:* ${form.people}
🍽️ *Food Items:* ${foodNames}
💬 *Message:* ${form.message || 'No additional message'}`;

    const encoded = encodeURIComponent(message);
    window.open(`https://wa.me/919061005322?text=${encoded}`, '_blank');
    setSubmitted(true);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const foodNames = selectedFoodItems
    .map((id) => allFoodItems.find((item) => item.id === id)?.name)
    .filter(Boolean);

  if (submitted) {
    return (
      <section id="booking" className="py-20 bg-gray-50">
        <div className="max-w-lg mx-auto px-4 text-center">
          <div className="bg-white rounded-3xl p-12 shadow-xl">
            <div className="flex justify-center mb-6">
              <CheckCircle className="text-green-500" size={72} strokeWidth={1.5} />
            </div>
            <h3 className="text-2xl font-extrabold text-gray-900 mb-3">
              Enquiry Sent!
            </h3>
            <p className="text-gray-600 mb-8">
              Your booking enquiry has been sent to WhatsApp. Our team will get back to
              you shortly.
            </p>
            <button
              onClick={() => {
                setSubmitted(false);
                setForm({ name: '', phone: '', date: '', location: '', people: '', message: '' });
              }}
              className="bg-orange-500 hover:bg-orange-600 text-white font-bold px-8 py-3 rounded-full transition-colors"
            >
              Make Another Booking
            </button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="booking" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="inline-block bg-orange-100 text-orange-600 text-xs font-bold tracking-widest uppercase px-3 py-1.5 rounded-full mb-4">
            Get In Touch
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-4">
            Book Your <span className="text-orange-500">Catering Service</span>
          </h2>
          <p className="text-gray-600 max-w-lg mx-auto">
            Fill in your event details below and we'll get back to you via WhatsApp
            with a personalized quote.
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-10">
          <div className="lg:col-span-3">
            <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-8">
              <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                      <User size={14} className="inline mr-1.5 text-orange-500" />
                      Full Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Your full name"
                      className={`w-full border rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 transition-all ${
                        errors.name
                          ? 'border-red-400 focus:ring-red-200'
                          : 'border-gray-200 focus:ring-orange-200 focus:border-orange-400'
                      }`}
                    />
                    {errors.name && (
                      <p className="text-red-500 text-xs mt-1">{errors.name}</p>
                    )}
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                      <Phone size={14} className="inline mr-1.5 text-orange-500" />
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="10-digit mobile number"
                      className={`w-full border rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 transition-all ${
                        errors.phone
                          ? 'border-red-400 focus:ring-red-200'
                          : 'border-gray-200 focus:ring-orange-200 focus:border-orange-400'
                      }`}
                    />
                    {errors.phone && (
                      <p className="text-red-500 text-xs mt-1">{errors.phone}</p>
                    )}
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                      <Calendar size={14} className="inline mr-1.5 text-orange-500" />
                      Event Date *
                    </label>
                    <input
                      type="date"
                      name="date"
                      value={form.date}
                      onChange={handleChange}
                      min={new Date().toISOString().split('T')[0]}
                      className={`w-full border rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 transition-all ${
                        errors.date
                          ? 'border-red-400 focus:ring-red-200'
                          : 'border-gray-200 focus:ring-orange-200 focus:border-orange-400'
                      }`}
                    />
                    {errors.date && (
                      <p className="text-red-500 text-xs mt-1">{errors.date}</p>
                    )}
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                      <Users size={14} className="inline mr-1.5 text-orange-500" />
                      Number of Guests *
                    </label>
                    <input
                      type="number"
                      name="people"
                      value={form.people}
                      onChange={handleChange}
                      placeholder="100 – 3000"
                      min={100}
                      max={3000}
                      className={`w-full border rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 transition-all ${
                        errors.people
                          ? 'border-red-400 focus:ring-red-200'
                          : 'border-gray-200 focus:ring-orange-200 focus:border-orange-400'
                      }`}
                    />
                    {errors.people && (
                      <p className="text-red-500 text-xs mt-1">{errors.people}</p>
                    )}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                    <MapPin size={14} className="inline mr-1.5 text-orange-500" />
                    Event Location *
                  </label>
                  <input
                    type="text"
                    name="location"
                    value={form.location}
                    onChange={handleChange}
                    placeholder="Venue address or Google Maps link"
                    className={`w-full border rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 transition-all ${
                      errors.location
                        ? 'border-red-400 focus:ring-red-200'
                        : 'border-gray-200 focus:ring-orange-200 focus:border-orange-400'
                    }`}
                  />
                  {errors.location && (
                    <p className="text-red-500 text-xs mt-1">{errors.location}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                    Selected Food Items
                  </label>
                  {foodNames.length > 0 ? (
                    <div className="flex flex-wrap gap-2 p-3 bg-orange-50 border border-orange-200 rounded-xl">
                      {foodNames.map((name) => (
                        <span
                          key={name}
                          className="bg-orange-500 text-white text-xs font-semibold px-3 py-1 rounded-full"
                        >
                          {name}
                        </span>
                      ))}
                    </div>
                  ) : (
                    <div className="p-3 bg-gray-50 border border-dashed border-gray-300 rounded-xl text-gray-400 text-sm text-center">
                      No food items selected yet — choose from the menu above
                    </div>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                    <MessageSquare size={14} className="inline mr-1.5 text-orange-500" />
                    Additional Notes
                  </label>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Any special requirements, dietary restrictions, or event details..."
                    rows={4}
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-orange-200 focus:border-orange-400 transition-all resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-green-500 hover:bg-green-600 text-white font-bold py-4 rounded-xl flex items-center justify-center gap-3 transition-all duration-300 shadow-lg hover:shadow-green-300 text-base"
                >
                  <Send size={18} />
                  Send Enquiry via WhatsApp
                </button>
              </form>
            </div>
          </div>

          <div className="lg:col-span-2 space-y-5">
            <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-6">
              <img
                src="https://images.pexels.com/photos/958545/pexels-photo-958545.jpeg?auto=compress&cs=tinysrgb&w=600"
                alt="Catering spread"
                className="w-full h-40 object-cover rounded-xl mb-5"
              />
              <h3 className="font-bold text-gray-900 text-lg mb-4">Contact Us Directly</h3>
              <div className="space-y-3 text-sm">
                <a
                  href="tel:+919061005322"
                  className="flex items-center gap-3 text-gray-600 hover:text-orange-600 transition-colors"
                >
                  <div className="bg-orange-100 p-2 rounded-lg">
                    <Phone size={16} className="text-orange-600" />
                  </div>
                  <span className="font-medium">+91 90610 05322</span>
                </a>
                <a
                  href="https://wa.me/919061005322"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-3 text-gray-600 hover:text-green-600 transition-colors"
                >
                  <div className="bg-green-100 p-2 rounded-lg">
                    <MessageSquare size={16} className="text-green-600" />
                  </div>
                  <span className="font-medium">WhatsApp Us</span>
                </a>
                <div className="flex items-start gap-3 text-gray-600">
                  <div className="bg-blue-100 p-2 rounded-lg shrink-0">
                    <MapPin size={16} className="text-blue-600" />
                  </div>
                  <span className="font-medium">Kasaragod, Kerala, India</span>
                </div>
              </div>
            </div>

            <div className="bg-orange-500 rounded-3xl p-6 text-white">
              <h4 className="font-bold text-lg mb-3">Why Book With Us?</h4>
              <ul className="space-y-2 text-sm text-orange-100">
                {[
                  'Free consultation & menu planning',
                  'Transparent, competitive pricing',
                  'On-time delivery guaranteed',
                  'Experienced, professional team',
                  'Setup & cleanup included',
                ].map((point) => (
                  <li key={point} className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 bg-orange-200 rounded-full shrink-0" />
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
