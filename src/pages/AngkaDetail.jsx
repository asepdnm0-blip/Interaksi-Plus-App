import React from 'react';
import { useParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import SimpleNavbar from '../components/Layout/SimpleNavbar';

const AngkaDetail = () => {
  const { id } = useParams();

  const numberNames = {
    "1": "SATU",
    "2": "DUA",
    "3": "TIGA",
    "4": "EMPAT",
    "5": "LIMA",
    "6": "ENAM",
    "7": "TUJUH",
    "8": "DELAPAN",
    "9": "SEMBILAN",
    "10": "SEPULUH"
  };

  // Mapping for hand signal filenames if there are inconsistencies
  const getHandSignalImage = (num) => {
    if (num === "1") return "ISYARAT_!.png";
    return `ISYARAT_${num}.png`;
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col pt-24 overflow-x-hidden">
      {/* Simple Navbar (Back to /belajar/angka-list) */}
      <SimpleNavbar backTo="/belajar/angka-list" />

      <main className="flex-grow container mx-auto px-6 md:px-12 py-12 flex flex-col items-center justify-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={id}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.4 }}
            className="w-full max-w-5xl bg-white rounded-[3rem] md:rounded-[40px] shadow-2xl shadow-blue-100/50 p-10 md:p-16 flex flex-col md:flex-row items-center justify-around gap-12 border border-white/50"
          >
            {/* Sisi Kiri: Angka */}
            <div className="flex-1 flex flex-col items-center w-full">
              <h3 className="text-xl font-bold text-slate-400 mb-8 uppercase tracking-[0.3em]">Angka</h3>
              <motion.div 
                initial={{ x: -30, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="bg-slate-50 p-10 rounded-[2.5rem] aspect-square w-full max-w-[320px] flex items-center justify-center shadow-inner overflow-hidden"
              >
                <img 
                  src={`/dist/assets/Public/images/ABJAD & ANGKA/ASSETS_ANGKA/ANGKA/ANGKA_${id}.png`} 
                  alt={`Angka ${id}`} 
                  className="w-full h-full object-contain mix-blend-multiply transition-transform duration-500 hover:scale-105"
                />
              </motion.div>
            </div>

            {/* Divider Vertikal (Identik dengan Abjad) */}
            <div className="hidden md:block h-72 w-1.5 bg-slate-100 rounded-full opacity-60"></div>
            <div className="md:hidden w-full h-1 bg-slate-100 rounded-full opacity-60"></div>

            {/* Sisi Kanan: Tangan Isyarat */}
            <div className="flex-1 flex flex-col items-center w-full">
              <h3 className="text-xl font-bold text-slate-400 mb-8 uppercase tracking-[0.3em]">Bahasa Isyarat</h3>
              <motion.div 
                initial={{ x: 30, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="bg-slate-50 p-10 rounded-[2.5rem] aspect-square w-full max-w-[320px] flex items-center justify-center shadow-inner overflow-hidden"
              >
                <img 
                  src={`/dist/assets/Public/images/ABJAD & ANGKA/ASSETS_ANGKA/ISYARAT_ANGKA/${getHandSignalImage(id)}`} 
                  alt={`Isyarat Tangan Angka ${id}`} 
                  className="w-full h-full object-contain mix-blend-multiply transition-transform duration-500 hover:scale-105"
                />
              </motion.div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Label Nama Angka Bawah (Modern Blue Box) */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="mt-12 flex flex-col items-center"
        >
          <div className="bg-blue-600 text-white px-16 py-4 rounded-2xl shadow-xl shadow-blue-200">
            <h2 className="text-3xl md:text-4xl font-black tracking-[0.2em] uppercase">
              {numberNames[id] || id}
            </h2>
          </div>
          <p className="mt-6 text-slate-500 font-medium italic tracking-wide">
            "Teruslah berlatih untuk menguasai isyarat angka ini!"
          </p>
        </motion.div>
      </main>
    </div>
  );
};

export default AngkaDetail;
