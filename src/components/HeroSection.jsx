import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// Import your local images directly from the assets folder
import ArangKel from '../assets/ArangKel.webp';
import FairyMeadows from '../assets/Fairy medows.jpg';
import Gawdar from '../assets/Gawdar.jpg';
import Hunza from '../assets/Hunza.jpg';
import Islamabad from '../assets/Islamabad.jpg';
import Kaghan from '../assets/Kaghan.webp';
import Kalash from '../assets/Kalash.jpg';
import Lahore from '../assets/Lahore.jpg';
import Skardu from '../assets/Skardu.jpg';
import SwatValley from '../assets/Swat-valley.webp';

// Local data using the imported images
const PAKISTAN_DESTINATIONS = [
  { name: "Hunza Valley", location: "Gilgit-Baltistan", image: Hunza, desc: "Switzerland of the East" },
  { name: "Skardu", location: "Gilgit-Baltistan", image: Skardu, desc: "Land of Giants" },
  { name: "Swat Valley", location: "KPK", image: SwatValley, desc: "The Switzerland of Pakistan" },
  { name: "Naran Kaghan", location: "KPK", image: Kaghan, desc: "Lush Green Meadows" },
  { name: "Lahore", location: "Punjab", image: Lahore, desc: "The Heart of Pakistan" },
  { name: "Arang Kel", location: "Azad Kashmir", image: ArangKel, desc: "Pearl of Neelum Valley" },
  { name: "Fairy Meadows", location: "Gilgit-Baltistan", image: FairyMeadows, desc: "Nanga Parbat Base" },
  { name: "Islamabad", location: "ICT", image: Islamabad, desc: "The Beautiful Capital" },
  { name: "Kalash Valley", location: "KPK", image: Kalash, desc: "Unique Kalasha Culture" },
  { name: "Gwadar", location: "Balochistan", image: Gawdar, desc: "The Deep Sea Port" }
];

const HeroSection = () => {
  const [departure, setDeparture] = useState('');
  const [destination, setDestination] = useState('');
  const [duration, setDuration] = useState('');
  const [budgetType, setBudgetType] = useState('');
  const [loading, setLoading] = useState(false);
  const [estimate, setEstimate] = useState(null);

  const handleEstimate = () => {
    if (!departure || !destination || !duration || !budgetType) {
      alert('Please fill all fields: From, To, Duration, and Budget');
      return;
    }
    setLoading(true);
    
    setTimeout(() => {
      const days = parseInt(duration);
      // Transport: Economy (Bus), Mid (Private Car), Luxury (Flight/Premium)
      const transportBase = budgetType === 'economy' ? 4000 : budgetType === 'mid' ? 12000 : 35000;
      // Daily Accommodation rates (PKR)
      const hotelRate = budgetType === 'economy' ? 2500 : budgetType === 'mid' ? 8000 : 25000;
      const totalHotel = hotelRate * days;
      const foodAndMisc = (budgetType === 'economy' ? 1500 : budgetType === 'mid' ? 4000 : 10000) * days;

      setEstimate({
        from: departure,
        to: destination,
        days: days,
        transport: transportBase.toLocaleString(),
        hotel: totalHotel.toLocaleString(),
        food: foodAndMisc.toLocaleString(),
        total: (transportBase + totalHotel + foodAndMisc).toLocaleString()
      });
      setLoading(false);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-slate-900 text-white font-sans">
      <div className="relative h-[85vh] flex items-center justify-center overflow-hidden">
        <motion.div
          initial={{ scale: 1.1 }} animate={{ scale: 1 }} transition={{ duration: 10, repeat: Infinity, repeatType: "reverse" }}
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${Hunza})` }}
        />
        <div className="absolute inset-0 bg-black/50 z-10" />

        <div className="relative z-20 text-center px-4 w-full max-w-5xl">
          <h1 className="text-6xl font-black mb-4 drop-shadow-2xl">Discover <span className="text-teal-400">Pakistan</span></h1>
          <p className="text-xl text-gray-300 mb-10">Estimate your journey with accurate local expenses.</p>

          <div className="bg-white/10 backdrop-blur-xl border border-white/20 p-6 rounded-[2.5rem] grid grid-cols-1 md:grid-cols-5 gap-4 items-end shadow-2xl">
            <div className="text-left px-2">
              <label className="text-[10px] uppercase font-bold text-teal-300">From?</label>
              <input placeholder="Departure" className="w-full bg-transparent border-b border-white/30 py-2 outline-none focus:border-teal-400"
                     value={departure} onChange={(e) => setDeparture(e.target.value)} />
            </div>
            <div className="text-left px-2">
              <label className="text-[10px] uppercase font-bold text-teal-300">Where to?</label>
              <input list="pak-spots" placeholder="Select City" className="w-full bg-transparent border-b border-white/30 py-2 outline-none focus:border-teal-400"
                     value={destination} onChange={(e) => setDestination(e.target.value)} />
              <datalist id="pak-spots">{PAKISTAN_DESTINATIONS.map(d => <option key={d.name} value={d.name} />)}</datalist>
            </div>
            <div className="text-left px-2">
              <label className="text-[10px] uppercase font-bold text-teal-300">Days</label>
              <input type="number" placeholder="0" className="w-full bg-transparent border-b border-white/30 py-2 outline-none focus:border-teal-400"
                     value={duration} onChange={(e) => setDuration(e.target.value)} />
            </div>
            <div className="text-left px-2">
              <label className="text-[10px] uppercase font-bold text-teal-300">Style</label>
              <select className="w-full bg-transparent border-b border-white/30 py-2 outline-none focus:border-teal-400 appearance-none"
                      value={budgetType} onChange={(e) => setBudgetType(e.target.value)}>
                <option value="" className="text-black">Select...</option>
                <option value="economy" className="text-black">Economy</option>
                <option value="mid" className="text-black">Mid-Range</option>
                <option value="luxury" className="text-black">Luxury</option>
              </select>
            </div>
            <button onClick={handleEstimate} className="bg-teal-500 hover:bg-teal-400 text-slate-900 font-bold py-4 rounded-2xl shadow-lg transition-all active:scale-95">
              {loading ? "Calculating..." : "Get Estimate"}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {estimate && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="max-w-4xl mx-auto py-10 px-6">
            <div className="bg-teal-500/5 border border-teal-500/20 p-8 rounded-3xl">
              <h3 className="text-2xl font-bold text-teal-400 mb-6">Trip Summary: {estimate.from} to {estimate.to}</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8 text-sm">
                <div className="bg-white/5 p-4 rounded-xl">
                  <p className="text-gray-400 uppercase text-[10px] mb-1">Transport</p>
                  <p className="text-xl font-bold">PKR {estimate.transport}</p>
                </div>
                <div className="bg-white/5 p-4 rounded-xl">
                  <p className="text-gray-400 uppercase text-[10px] mb-1">Accommodation</p>
                  <p className="text-xl font-bold">PKR {estimate.hotel}</p>
                </div>
                <div className="bg-white/5 p-4 rounded-xl">
                  <p className="text-gray-400 uppercase text-[10px] mb-1">Food & Misc</p>
                  <p className="text-xl font-bold">PKR {estimate.food}</p>
                </div>
              </div>
              <div className="bg-teal-500 text-slate-900 p-6 rounded-2xl flex justify-between items-center">
                <span className="text-lg font-bold">Grand Total</span>
                <span className="text-3xl font-black italic text-right">PKR {estimate.total}</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="max-w-7xl mx-auto py-20 px-6">
        <h2 className="text-3xl font-bold mb-10 text-teal-400 underline decoration-teal-400/20 underline-offset-8">Must Visit Destinations</h2>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
          {PAKISTAN_DESTINATIONS.map((spot, idx) => (
            <motion.div key={idx} whileHover={{ y: -10 }} className="group cursor-pointer" onClick={() => setDestination(spot.name)}>
              <div className="relative h-60 rounded-3xl overflow-hidden mb-3 shadow-xl">
                <img src={spot.image} alt={spot.name} className="w-full h-full object-cover transition-transform group-hover:scale-110 duration-500" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4">
                  <p className="text-[10px] font-bold text-teal-300 uppercase tracking-widest">{spot.location}</p>
                  <h3 className="font-bold text-lg leading-tight">{spot.name}</h3>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default HeroSection;