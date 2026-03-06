import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import SimpleNavbar from '../components/Layout/SimpleNavbar';

const BuahList = () => {
  const [selectedFruit, setSelectedFruit] = useState(null);

  const fruits = [
    'ANGGUR', 'APEL', 'CERI', 'JERUK', 'MANGGA', 
    'NANAS', 'PEPAYA', 'PISANG', 'SEMANGKA', 'STRAWBERRY'
  ];

  return (
    <div className="min-h-screen bg-white flex flex-col pt-24 overflow-x-hidden">
      {/* SimpleNavbar transparan di atas banner (z-50) */}
      <SimpleNavbar onBack={selectedFruit ? () => setSelectedFruit(null) : undefined} backTo="/belajar" />

      <main className="flex-grow flex flex-col items-center">
        <AnimatePresence mode="wait">
          {!selectedFruit ? (
            // --- LIST VIEW (Daftar Buah Instant Load) ---
            <motion.div
              key="list-view"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="w-full flex flex-col items-center"
            >
              {/* HEADER BANNER BIRU MUDA (z-20 & overflow-visible agar tumpukan buah tidak terpotong) */}
              <div className="w-full bg-[#A3D8E5] relative z-20 overflow-visible h-[450px] md:h-[500px] flex items-center justify-center">
                
                {/* BACKGROUND PATTERN: Teks Berulang (Tetap dibatasi overflow jika perlu, tapi di sini kita ikuti instruksi) */}
                <div className="absolute inset-0 flex flex-col justify-center items-center pointer-events-none select-none opacity-20 rotate-[-3deg] scale-110 overflow-hidden">
                  {Array.from({ length: 14 }).map((_, i) => (
                    <div key={i} className={`flex whitespace-nowrap gap-16 py-4 ${i % 2 === 0 ? 'translate-x-20' : '-translate-x-20'}`}>
                      {Array.from({ length: 6 }).map((_, j) => (
                        <span 
                          key={j} 
                          className={`text-5xl md:text-7xl font-black tracking-[0.25em] uppercase ${
                            i % 2 === 0 ? 'text-white' : 'text-transparent'
                          }`}
                          style={i % 2 !== 0 ? { WebkitTextStroke: '2px white' } : {}}
                        >
                          BAHASA ISYARAT
                        </span>
                      ))}
                    </div>
                  ))}
                </div>

                {/* POSISI ASSET UTAMA: Layering z-20 & Negative Margin */}
                <motion.div
                  initial={{ scale: 0.9, opacity: 0, y: 50 }}
                  animate={{ scale: 1, opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, ease: "easeOut" }}
                  className="relative z-20 w-full max-w-6xl flex justify-center items-end px-12 h-full"
                >
                  {/* Dekorasi Sparkles */}
                  <motion.div
                    animate={{ opacity: [0.4, 1, 0.4], scale: [1, 1.3, 1], rotate: [0, 45, 0] }}
                    transition={{ repeat: Infinity, duration: 2 }}
                    className="absolute top-20 right-[15%] text-white"
                  >
                    <Sparkles size={64} fill="white" className="drop-shadow-[0_0_15px_rgba(255,255,255,0.8)]" />
                  </motion.div>
                  <motion.div
                    animate={{ opacity: [0, 1, 0], scale: [0.7, 1.1, 0.7] }}
                    transition={{ repeat: Infinity, duration: 2.5, delay: 0.5 }}
                    className="absolute top-40 left-[10%] text-white"
                  >
                    <Sparkles size={40} fill="white" />
                  </motion.div>

                  {/* Container Gambar dengan z-20 & Negative Margin Besar */}
                  <div className="relative z-20 mb-[-80px] md:mb-[-120px] w-full flex justify-center">
                    <img 
                      src="/dist/assets/Public/images/BUAH_BUAH_AN/MIX_FRUIT.png" 
                      alt="Kumpulan Buah-Buahan" 
                      className="w-full h-auto object-contain max-h-[400px] md:max-h-[550px] mix-blend-multiply drop-shadow-[0_35px_60px_rgba(0,0,0,0.3)]"
                    />
                  </div>
                </motion.div>
              </div>

              {/* SECTION GRID: Putih dengan z-10 & Padding Top Lebih Besar agar tidak tertutup */}
              <div className="relative z-10 w-full bg-white rounded-t-[50px] pt-32 md:pt-48 pb-24 shadow-t-xl">
                <div className="container mx-auto px-6 md:px-12">
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-8 md:gap-12">
                    {fruits.map((fruit, idx) => (
                      <motion.button
                        key={fruit}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: idx * 0.05 }}
                        whileHover={{ scale: 1.05, y: -10 }}
                        onClick={() => setSelectedFruit(fruit)}
                        className="bg-white rounded-[2.5rem] shadow-xl shadow-slate-200/50 p-8 flex flex-col items-center justify-center border border-slate-50 hover:shadow-2xl hover:shadow-sky-100 transition-all duration-500 aspect-square group overflow-hidden"
                      >
                        <div className="w-full h-full flex items-center justify-center">
                          <img 
                            src={`/dist/assets/Public/images/BUAH_BUAH_AN/BUAH/${fruit}.png`} 
                            alt={fruit} 
                            className="w-full h-full object-contain mix-blend-multiply group-hover:scale-110 group-hover:rotate-3 transition-transform duration-700"
                          />
                        </div>
                        <span className="mt-5 font-black text-slate-700 tracking-[0.25em] text-xs md:text-sm uppercase">{fruit}</span>
                      </motion.button>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ) : (
            // --- DETAIL VIEW (Konsisten Modern) ---
            <motion.div
              key="detail-view"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="container mx-auto px-6 md:px-12 py-16 flex flex-col items-center"
            >
              <motion.div 
                className="bg-white rounded-[40px] shadow-2xl shadow-sky-100/50 p-12 md:p-20 mb-20 w-full max-w-5xl flex flex-col items-center border border-white relative"
              >
                <div className="absolute top-0 right-0 w-80 h-80 bg-sky-50 rounded-bl-full -z-10 opacity-50"></div>
                <h2 className="text-xl font-black text-slate-300 uppercase tracking-[0.6em] mb-16 text-center">Belajar Bahasa Isyarat</h2>
                
                <div className="w-full h-80 md:h-[450px] flex items-center justify-center">
                  <img 
                    src={`/dist/assets/Public/images/BUAH_BUAH_AN/BUAH/${selectedFruit}.png`} 
                    alt={selectedFruit} 
                    className="w-full h-full object-contain mix-blend-multiply"
                  />
                </div>

                <div className="mt-16 bg-gradient-to-r from-sky-400 to-blue-500 text-white px-24 py-5 rounded-[2rem] font-black text-3xl md:text-5xl shadow-2xl shadow-blue-200 tracking-[0.3em] uppercase">
                  {selectedFruit}
                </div>
              </motion.div>

              <div className="w-full max-w-7xl">
                <h3 className="text-center text-xl font-bold text-slate-400 mb-16 uppercase tracking-[0.4em]">Ejaan Isyarat Tangan</h3>
                <div className="flex flex-wrap justify-center gap-8 md:gap-12">
                  {selectedFruit.split('').map((char, index) => (
                    <motion.div
                      key={`${char}-${index}`}
                      initial={{ opacity: 0, scale: 0.6 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: index * 0.1, type: "spring" }}
                      className="bg-white rounded-[2.5rem] shadow-xl shadow-slate-200/50 p-8 flex flex-col items-center justify-center w-36 md:w-48 aspect-[3/4.5] border border-slate-50 relative group"
                    >
                      <div className="absolute top-5 left-8 text-4xl font-black text-sky-400">{char}</div>
                      <div className="flex-grow w-full flex items-center justify-center mt-10">
                        <img 
                          src={`/dist/assets/Public/images/ABJAD & ANGKA/ASSETS_ABJAD/TANGAN_ABJAD/Tangan_${char}.png`} 
                          alt={char} 
                          className="w-full h-full object-contain mix-blend-multiply drop-shadow-md group-hover:scale-110 transition-transform duration-500"
                        />
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
};

export default BuahList;
