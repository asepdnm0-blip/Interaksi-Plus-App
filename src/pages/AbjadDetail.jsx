import React from 'react';
import { motion } from 'framer-motion';
import { useParams } from 'react-router-dom';
import SimpleNavbar from '../components/Layout/SimpleNavbar';

const AbjadDetail = () => {
  const { id } = useParams();
  const letter = id.toUpperCase();
  
  const letterPath = "/dist/assets/Public/images/ABJAD & ANGKA/ASSETS_ABJAD/HURUF_ABJAD/";
  const tanganPath = "/dist/assets/Public/images/ABJAD & ANGKA/ASSETS_ABJAD/TANGAN_ABJAD/";

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col pt-24">
      {/* Simple Navbar (Back to /belajar/abjad-list) */}
      <SimpleNavbar backTo="/belajar/abjad-list" />

      <main className="flex-grow container mx-auto px-6 md:px-12 py-12 flex flex-col items-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="w-full max-w-5xl bg-white rounded-[3rem] shadow-2xl p-8 md:p-16 flex flex-col md:flex-row items-center justify-around gap-12"
        >
          {/* Sisi Kiri: Huruf */}
          <div className="flex-1 flex flex-col items-center">
            <h3 className="text-xl font-bold text-slate-400 mb-6 uppercase tracking-widest">Huruf</h3>
            <motion.div 
              initial={{ x: -50, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="bg-slate-50 p-8 rounded-[2rem] aspect-square w-full max-w-[300px] flex items-center justify-center shadow-inner"
            >
              <img 
                src={`${letterPath}${letter}.png`} 
                alt={`Huruf ${letter}`} 
                className="w-full h-full object-contain"
              />
            </motion.div>
          </div>

          {/* Divider (Mobile: Horizontal, Desktop: Vertical) */}
          <div className="h-1 w-full md:h-64 md:w-1 bg-slate-100 rounded-full"></div>

          {/* Sisi Kanan: Tangan Isyarat */}
          <div className="flex-1 flex flex-col items-center">
            <h3 className="text-xl font-bold text-slate-400 mb-6 uppercase tracking-widest">Isyarat Tangan</h3>
            <motion.div 
              initial={{ x: 50, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="bg-slate-50 p-8 rounded-[2rem] aspect-square w-full max-w-[300px] flex items-center justify-center shadow-inner"
            >
              <img 
                src={`${tanganPath}Tangan_${letter}.png`} 
                alt={`Isyarat Tangan ${letter}`} 
                className="w-full h-full object-contain"
              />
            </motion.div>
          </div>
        </motion.div>

        {/* Info Tambahan */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="mt-12 text-center"
        >
          <h2 className="text-3xl font-black text-slate-800 mb-2">Huruf {letter}</h2>
          <p className="text-slate-500 font-medium italic">Perhatikan posisi jari dengan saksama!</p>
        </motion.div>
      </main>
    </div>
  );
};

export default AbjadDetail;
