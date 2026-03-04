import { motion } from 'framer-motion';
import { Play, Video, Star } from 'lucide-react';
import { Link } from 'react-router-dom';

const HeroSection = () => {
  // Star positions scattered around the character area
  const starPositions = [
    { top: '10%', right: '25%' },
    { top: '25%', right: '10%' },
    { top: '40%', right: '30%' },
    { top: '15%', right: '45%' },
    { bottom: '35%', right: '20%' },
  ];

  const bgStyle = {
    backgroundImage: "url('/dist/assets/Public/images/BACKGROUND/bg-utama.png')",
    backgroundSize: 'cover',
    backgroundPosition: 'center bottom',
    backgroundRepeat: 'no-repeat',
    backgroundColor: '#4169E1', // Fallback color
  };

  return (
    <section 
      className="relative overflow-hidden min-h-[700px] md:min-h-[850px] flex items-center pt-16 pb-0"
      style={bgStyle}
    >
      {/* Stars Layer - z-0 (Paling Belakang) */}
      <div className="absolute inset-0 z-0 pointer-events-none hidden lg:block">
        {starPositions.map((pos, i) => (
          <motion.div
            key={i}
            className="absolute text-[#FFD700] drop-shadow-[0_0_15px_rgba(255,215,0,0.8)]"
            style={pos}
            initial={{ opacity: 0 }}
            animate={{ 
              opacity: [0.4, 1, 0.4],
              scale: [0.8, 1.1, 0.8]
            }}
            transition={{ 
              duration: 3, 
              repeat: Infinity,
              delay: i * 0.7,
              ease: "easeInOut"
            }}
          >
            <Star fill="#FFD700" size={i % 2 === 0 ? 50 : 35} />
          </motion.div>
        ))}
      </div>

      <div className="container mx-auto px-4 relative z-10 h-full">
        <div className="grid grid-cols-1 md:grid-cols-2 items-center gap-12 h-full min-h-[600px]">
          {/* Left Content - Text with Drop Shadows */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="py-20 md:py-32 z-10"
          >
            <h1 className="text-4xl md:text-7xl font-bold text-white leading-tight mb-8 drop-shadow-[0_4px_10px_rgba(0,0,0,0.5)]">
              Langkah Seru Menjadi Hebat Bersama <span className="text-[#FDE047]">Interaksi Plus</span>
            </h1>
            <p className="text-xl md:text-2xl text-white mb-12 max-w-xl leading-relaxed drop-shadow-[0_2px_8px_rgba(0,0,0,0.5)]">
              Kembangkan kemampuan komunikasi dan motorik melalui berbagai materi dan kuis interaktif yang dirancang khusus untuk teman tuli di SLB Ceria Mandiri Blora.
            </p>
            <div className="flex flex-wrap gap-6">
              <Link to="/belajar" className="btn bg-white text-[#4169E1] hover:bg-[#FFD700] hover:text-blue-dark shadow-2xl px-12 py-5 text-xl font-bold transition-all">
                <Play fill="currentColor" size={28} />
                Mulai Belajar
              </Link>
              <Link to="/ruang-visual" className="btn border-2 border-white text-white hover:bg-white/10 px-12 py-5 text-xl font-bold transition-all backdrop-blur-sm">
                <Video size={28} />
                Lihat Video
              </Link>
            </div>
          </motion.div>

          {/* Right Content - Character positioned at bottom right (z-50 - Paling Depan) */}
          <div className="relative md:absolute md:bottom-0 md:right-0 md:w-1/2 h-full flex items-end justify-center md:justify-end overflow-visible pointer-events-none z-50">
            <motion.div 
              className="relative z-50 flex items-end h-full pt-20"
              initial={{ opacity: 0, y: 100 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
            >
              <img
                src="/dist/assets/Public/ORANG/orang 2.png"
                alt="Karakter InterPlus"
                className="w-auto h-[550px] md:h-[750px] lg:h-[850px] object-contain object-bottom drop-shadow-[0_20px_50px_rgba(0,0,0,0.3)] translate-y-4 pointer-events-auto"
              />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
