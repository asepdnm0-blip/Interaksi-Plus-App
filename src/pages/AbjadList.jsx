import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import SimpleNavbar from '../components/Layout/SimpleNavbar';

const AbjadList = () => {
  const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");
  const assetPath = "/dist/assets/Public/images/ABJAD & ANGKA/ASSETS_ABJAD/HURUF_ABJAD/";

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05
      }
    }
  };

  const item = {
    hidden: { opacity: 0, scale: 0.8 },
    show: { opacity: 1, scale: 1 }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col pt-24">
      {/* Simple Navbar (Back to /belajar/abjad-angka) */}
      <SimpleNavbar backTo="/belajar/abjad-angka" />

      <main className="container mx-auto px-6 md:px-12 py-12">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl md:text-5xl font-extrabold text-slate-800 tracking-tight">
            Pilih Huruf Untuk Belajar Isyarat
          </h1>
        </motion.div>

        <motion.div 
          variants={container}
          initial="hidden"
          animate="show"
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6 md:gap-8"
        >
          {alphabet.map((letter) => (
            <Link key={letter} to={`/belajar/abjad-list/${letter.toLowerCase()}`}>
              <motion.div
                variants={item}
                whileHover={{ scale: 1.1, rotate: 2 }}
                className="bg-white p-6 rounded-[2rem] shadow-lg hover:shadow-xl transition-shadow flex flex-col items-center justify-center border-b-4 border-slate-200 group"
              >
                <div className="aspect-square w-full mb-4 bg-slate-50 rounded-2xl p-4 overflow-hidden">
                  <img 
                    src={`${assetPath}${letter}.png`} 
                    alt={letter} 
                    className="w-full h-full object-contain transform group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <span className="text-2xl font-black text-slate-800">{letter}</span>
              </motion.div>
            </Link>
          ))}
        </motion.div>
      </main>
    </div>
  );
};

export default AbjadList;
