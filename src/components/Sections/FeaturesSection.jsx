import { BookOpen, Video, PenTool } from 'lucide-react';
import StepCard from './StepCard';

const FeaturesSection = () => {
  const steps = [
    {
      number: 1,
      title: "Pilih Kelas Belajar",
      icon: BookOpen,
      preview: (
        <div className="grid grid-cols-2 gap-2 p-4 w-full">
          {[1, 2, 3, 4].map(i => (
            <div key={i} className="h-10 bg-blue-100 rounded-lg animate-pulse"></div>
          ))}
        </div>
      )
    },
    {
      number: 2,
      title: "Belajar Dengan Ruang Visual",
      icon: Video,
      preview: (
        <div className="grid grid-cols-3 gap-1 p-4 w-full h-full">
          {[1, 2, 3, 4, 5, 6].map(i => (
            <div key={i} className="bg-pink-100 rounded-sm"></div>
          ))}
        </div>
      )
    },
    {
      number: 3,
      title: "Kerjakan Latihan Soal",
      icon: PenTool,
      preview: (
        <div className="flex flex-col gap-2 p-4 w-full">
          <div className="h-4 bg-yellow-100 rounded w-3/4"></div>
          <div className="h-8 bg-yellow-100 rounded w-full"></div>
          <div className="h-8 bg-yellow-100 rounded w-full"></div>
        </div>
      )
    }
  ];

  return (
    <section className="py-24 bg-slate-50">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-16">Jelajahi Dunia Isyarat Dengan 3 Langkah Mudah</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((step) => (
            <StepCard key={step.number} {...step} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
