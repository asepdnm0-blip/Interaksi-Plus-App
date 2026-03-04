import { motion } from 'framer-motion';
import { HelpCircle, Lock } from 'lucide-react';

const QuizCard = ({ title, isComingSoon, icon: Icon = HelpCircle }) => {
  return (
    <motion.div
      whileHover={!isComingSoon ? { scale: 1.05 } : {}}
      className={`relative overflow-hidden rounded-3xl p-8 h-64 flex flex-col items-center justify-center text-center transition-all duration-300 ${
        isComingSoon 
          ? 'bg-blue-dark shadow-2xl' 
          : 'bg-white shadow-xl shadow-slate-200/50 border border-slate-100'
      }`}
    >
      {/* Coming Soon Background Asset */}
      {isComingSoon && (
        <div className="absolute inset-0 z-0">
          <img 
            src="/dist/assets/public/coming soon/Rectangle 49.png" 
            alt="Locked" 
            className="w-full h-full object-cover opacity-60 mix-blend-overlay"
          />
        </div>
      )}

      {/* Pattern Overlay */}
      <div className="absolute inset-0 opacity-5 pointer-events-none flex flex-wrap gap-4 p-4 z-0">
        {[...Array(12)].map((_, i) => (
          <HelpCircle key={i} size={40} />
        ))}
      </div>

      <div className={`mb-6 p-4 rounded-2xl z-10 relative ${isComingSoon ? 'bg-white/20 text-blue-200' : 'bg-primary-blue/10 text-primary-blue'}`}>
        {isComingSoon ? <Lock size={32} /> : <Icon size={32} />}
      </div>
      
      <h3 className={`text-xl font-bold mb-2 z-10 relative ${isComingSoon ? 'text-white' : 'text-blue-dark'}`}>{title}</h3>
      
      {isComingSoon && (
        <div className="z-10 relative">
          <span className="bg-yellow-accent/20 text-yellow-accent border border-yellow-accent/30 px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest mt-2 backdrop-blur-sm">
            Coming Soon
          </span>
        </div>
      )}
      
      {!isComingSoon && (
        <button className="btn btn-primary mt-4 py-2 px-6 text-sm relative z-10">Mulai Kuis</button>
      )}
    </motion.div>
  );
};

export default QuizCard;
