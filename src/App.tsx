import { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import FoodMenu from './components/FoodMenu';
import BookingForm from './components/BookingForm';
import Footer from './components/Footer';

export default function App() {
  const [selectedFoodItems, setSelectedFoodItems] = useState<string[]>([]);

  const handleToggleFood = (id: string) => {
    setSelectedFoodItems((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  };

  const handleBookNow = () => {
    document.querySelector('#booking')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen font-sans antialiased">
      <Navbar />
      <Hero onBookNow={handleBookNow} />
      <About />
      <Services />
      <FoodMenu selectedItems={selectedFoodItems} onToggle={handleToggleFood} />
      <BookingForm selectedFoodItems={selectedFoodItems} />
      <Footer />
    </div>
  );
}
