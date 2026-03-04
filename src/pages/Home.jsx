import { motion } from 'framer-motion';
import HeroSection from '../components/Sections/HeroSection';
import FeaturesSection from '../components/Sections/FeaturesSection';

const Home = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      <HeroSection />
      <FeaturesSection />
      
      {/* CTA Section - FULL CENTERED REVISION */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 flex items-center justify-center">
          <div className="w-full max-w-5xl bg-[#4169E1] rounded-[3rem] p-16 text-white relative overflow-hidden flex flex-col items-center justify-center text-center shadow-2xl">
            {/* Background Decoration */}
            <div className="absolute top-0 right-0 w-80 h-80 bg-white/10 rounded-full -mr-40 -mt-40"></div>
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-white/10 rounded-full -ml-32 -mb-32"></div>
            
            <div className="relative z-10">
              <h2 className="text-4xl md:text-5xl font-bold mb-8">Siap untuk memulai petualangan?</h2>
              <p className="text-xl text-blue-100 mb-12 max-w-2xl mx-auto">
                Bergabunglah dengan ribuan siswa lainnya yang sudah belajar di InterPlus dan tingkatkan kemampuan bahasamu hari ini.
              </p>
              <button className="btn bg-[#FDE047] text-[#1E3A8A] hover:scale-110 shadow-xl px-12 py-5 text-xl font-bold mx-auto">
                Daftar Sekarang Secara Gratis
              </button>
            </div>
          </div>
        </div>
      </section>
    </motion.div>
  );
};

export default Home;
