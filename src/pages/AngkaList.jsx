import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import SimpleNavbar from '../components/Layout/SimpleNavbar';

const AngkaList = () => {
  const numbers = Array.from({ length: 10 }, (_, i) => i + 1);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] pt-24 pb-12">
      <SimpleNavbar backTo="/belajar/abjad-angka" />

      <main className="container mx-auto px-6 md:px-12">
        <header className="text-center mb-12">
          <motion.h1 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-extrabold text-slate-800"
          >
            Belajar Angka
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-slate-500 mt-4 text-lg"
          >
            Pilih angka untuk melihat isyarat tangannya
          </motion.p>
        </header>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6"
        >
          {numbers.map((num) => (
            <Link key={num} to={`/belajar/angka/${num}`}>
              <motion.div
                variants={itemVariants}
                whileHover={{ scale: 1.05 }}
                className="bg-white rounded-3xl p-6 shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-100 flex flex-col items-center justify-center aspect-square group"
              >
                <img 
                  src={`/dist/assets/Public/images/ABJAD & ANGKA/ASSETS_ANGKA/ANGKA/ANGKA_${num}.png`} 
                  alt={`Angka ${num}`}
                  className="w-full h-full object-contain group-hover:rotate-3 transition-transform duration-300"
                />
              </motion.div>
            </Link>
          ))}
        </motion.div>
      </main>
    </div>
  );
};

export default AngkaList;
