import { motion } from 'framer-motion';
import { Type, Apple, Handshake, Accessibility } from 'lucide-react';
import CategoryCard from '../components/Cards/CategoryCard';
import TabFilter from '../components/Layout/TabFilter';

const Belajar = () => {
  const categories = [
    {
      id: 1,
      title: "Abjad & Angka",
      icon: Type,
      gradient: "from-blue-dark to-primary-blue",
      // pattern: <span className="text-9xl font-bold">ABC</span>,
      bgImage: "/CARD  MENU BELAJAR/Abjas & Angka.png",
      link: "/belajar/abjad-angka"
    },
    {
      id: 2,
      title: "Buah-Buahan",
      icon: Apple,
      gradient: "from-pink-800 to-pink-primary",
      // pattern: <Apple size={150} />,
      bgImage: "/dist/assets/Public/images/cards/Buah Buahan.png",
      link: "/belajar/buah"
    },
    {
      id: 3,
      title: "Sapaan & Adab",
      icon: Handshake,
      gradient: "from-orange-700 to-orange-primary",
      // pattern: <Handshake size={150} />,
      bgImage: "/CARD  MENU BELAJAR/Sapaan & Adab.png"
    },
    {
      id: 4,
      title: "Aktivitas Dasar",
      icon: Accessibility,
      gradient: "from-pink-800 to-pink-primary",
      // pattern: <Accessibility size={150} />,
      bgImage: "/CARD  MENU BELAJAR/Aktivitas Dasar.png"
    }
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      className="container mx-auto px-4 py-16"
    >
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold text-blue-dark mb-4">Mulai Petualangan Belajar Isyaratmu!</h1>
        <p className="text-lg text-slate-600 max-w-2xl mx-auto mb-8">
          Kuasai Bahasa Isyarat SIBI & BISINDO dengan materi visual yang seru, Belajar langsung dengan praktik!
        </p>
        
        {/* Tab Filter Component */}
        <TabFilter />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {categories.map((cat) => (
          <CategoryCard key={cat.id} {...cat} />
        ))}
      </div>
    </motion.div>
  );
};

export default Belajar;
