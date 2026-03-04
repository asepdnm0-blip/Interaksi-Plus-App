import { motion } from 'framer-motion';
import VideoCard from '../components/Cards/VideoCard';
import TabFilter from '../components/Layout/TabFilter';

const RuangVisual = () => {
  const videos = [
    {
      id: 1,
      title: "Mengenal Huruf A-Z dalam SIBI",
      thumbnail: "https://images.unsplash.com/photo-1516733725897-1aa73b87c8e8?w=800&auto=format&fit=crop",
      duration: "10:24",
      category: "Abjad"
    },
    {
      id: 2,
      title: "Cara Menyapa di Pagi Hari",
      thumbnail: "https://images.unsplash.com/photo-1490730141103-6cac27aaab94?w=800&auto=format&fit=crop",
      duration: "05:45",
      category: "Sapaan"
    },
    {
      id: 3,
      title: "Belajar Nama Buah Musiman",
      thumbnail: "https://images.unsplash.com/photo-1610832958506-aa56368176cf?w=800&auto=format&fit=crop",
      duration: "08:12",
      category: "Buah"
    },
    {
      id: 4,
      title: "Angka 1 sampai 10",
      thumbnail: "https://images.unsplash.com/photo-1509228468518-180dd4864904?w=800&auto=format&fit=crop",
      duration: "07:30",
      category: "Angka"
    },
    {
      id: 5,
      title: "Adab Sebelum Makan",
      thumbnail: "https://images.unsplash.com/photo-1547592166-23ac45744acd?w=800&auto=format&fit=crop",
      duration: "06:20",
      category: "Adab"
    },
    {
      id: 6,
      title: "Gerakan Olahraga Dasar",
      thumbnail: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=800&auto=format&fit=crop",
      duration: "12:15",
      category: "Aktivitas"
    }
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="container mx-auto px-4 py-16"
    >
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-blue-dark mb-4">Jelajahi Cerita dalam Isyarat!</h1>
        <p className="text-lg text-slate-600 mb-8">Tonton video pembelajaran dari praktisi profesional</p>
        
        {/* Tab Filter Component */}
        <TabFilter />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {videos.map((video) => (
          <VideoCard key={video.id} {...video} />
        ))}
      </div>
    </motion.div>
  );
};

export default RuangVisual;
