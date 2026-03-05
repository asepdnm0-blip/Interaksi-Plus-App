import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import SimpleNavbar from '../components/Layout/SimpleNavbar';

const AbjadAngka = () => {
  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col pt-24">
      {/* Simple Navbar Component (Kembali ke /belajar) */}
      <SimpleNavbar backTo="/belajar" />

      <main className="flex-grow container mx-auto px-6 md:px-12 flex flex-col items-center justify-center py-12">
        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-slate-800 tracking-tight">
            Ayo Pilih Petualangan Mu
          </h1>
        </motion.div>

        {/* Selection Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-16 w-full max-w-5xl">
          {/* Card 1: ABC (Abjad) */}
          <Link to="/belajar/abjad-list" className="group block w-full">
            <motion.div
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              className="relative aspect-square rounded-[3rem] overflow-hidden shadow-2xl bg-[#1D2B53]"
            >
              {/* Image Full Cover: Hapus padding, gunakan object-cover absolute inset-0 */}
              <img 
                src="/dist/assets/Public/images/ABJAD & ANGKA/ABJAD.png" 
                alt="ABC (Abjad)" 
                className="w-full h-full object-cover absolute inset-0 z-0 group-hover:scale-110 transition-transform duration-700"
              />
              {/* Gradient Overlay for Text Readability */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent z-10 opacity-80"></div>
              
              <div className="absolute inset-0 flex items-end justify-center pb-12 z-20">
                <span className="text-white text-3xl md:text-4xl font-bold tracking-wide drop-shadow-lg">ABC (Abjad)</span>
              </div>
            </motion.div>
          </Link>

          {/* Card 2: 123 (Angka) */}
          <Link to="/belajar/abjad-angka/angka" className="group block w-full">
            <motion.div
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              className="relative aspect-square rounded-[3rem] overflow-hidden shadow-2xl bg-[#7E2553]"
            >
              {/* Image Full Cover: Hapus padding, gunakan object-cover absolute inset-0 */}
              <img 
                src="/dist/assets/Public/images/ABJAD & ANGKA/ANGKA.png" 
                alt="123 (Angka)" 
                className="w-full h-full object-cover absolute inset-0 z-0 group-hover:scale-110 transition-transform duration-700"
              />
              {/* Gradient Overlay for Text Readability */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent z-10 opacity-80"></div>
              
              <div className="absolute inset-0 flex items-end justify-center pb-12 z-20">
                <span className="text-white text-3xl font-bold tracking-wide drop-shadow-lg">123 (Angka)</span>
              </div>
            </motion.div>
          </Link>
        </div>
      </main>
    </div>
  );
};

export default AbjadAngka;
