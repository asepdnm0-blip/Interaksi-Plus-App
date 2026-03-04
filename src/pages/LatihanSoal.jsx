import { motion } from 'framer-motion';
import { Brain, Calculator, Pencil, Apple, Handshake } from 'lucide-react';
import QuizCard from '../components/Cards/QuizCard';
import TabFilter from '../components/Layout/TabFilter';

const LatihanSoal = () => {
  const quizzes = [
    { id: 1, title: "Kuis Dasar Abjad", isComingSoon: false, icon: Brain },
    { id: 2, title: "Tebak Nama Buah", isComingSoon: true, icon: Apple },
    { id: 3, title: "Kuis Sapaan Sopan", isComingSoon: true, icon: Handshake },
    { id: 4, title: "Hitung Angka Isyarat", isComingSoon: true, icon: Calculator },
    { id: 5, title: "Latihan Kata Kerja", isComingSoon: true, icon: Pencil },
    { id: 6, title: "Ujian Akhir Level 1", isComingSoon: true, icon: Brain }
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="container mx-auto px-4 py-16"
    >
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-blue-dark mb-4">Mari Bermain Sambil Berlatih!</h1>
        <p className="text-lg text-slate-600 mb-8">Uji kemampuan isyaratmu dengan kuis interaktif</p>
        
        {/* Tab Filter Component */}
        <TabFilter />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {quizzes.map((quiz) => (
          <QuizCard key={quiz.id} {...quiz} />
        ))}
      </div>
    </motion.div>
  );
};

export default LatihanSoal;
