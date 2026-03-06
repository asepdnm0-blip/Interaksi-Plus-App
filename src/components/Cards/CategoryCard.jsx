import { motion } from 'framer-motion';
import { useNavigate, Link } from 'react-router-dom';

const CategoryCard = ({ title, icon: Icon, gradient, pattern, bgImage, link }) => {
  const CardContent = (
    <motion.div
      whileHover={link ? { scale: 1.05 } : {}}
      className={`relative overflow-hidden rounded-[2rem] p-8 h-64 flex flex-col justify-between text-white shadow-xl bg-gradient-to-br ${gradient} group ${link ? 'cursor-pointer' : ''}`}
    >
      {/* Background Image Asset - Full Cover Revision */}
      {bgImage && (
        <div className="absolute inset-0 z-0 overflow-hidden">
          <img 
            src={bgImage} 
            alt={title} 
            className="w-full h-full object-cover object-center opacity-80 mix-blend-soft-light transform scale-110 group-hover:scale-125 transition-transform duration-700"
          />
          {/* Extra Overlay for Readability */}
          <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors duration-300"></div>
        </div>
      )}

      {/* Background Pattern */}
      <div className="absolute top-0 right-0 opacity-10 pointer-events-none z-0">
        {pattern}
      </div>
      
      <div className="bg-white/20 w-16 h-16 rounded-2xl flex items-center justify-center backdrop-blur-sm z-10 relative">
        <Icon size={32} />
      </div>
      
      <div className="z-10 relative">
        <h3 className="text-2xl font-bold mb-2 drop-shadow-lg">{title}</h3>
        <button className="text-sm font-semibold bg-white/20 border border-white/30 px-4 py-2 rounded-full hover:bg-white/40 transition-all backdrop-blur-md">
          Mulai Belajar
        </button>
      </div>
    </motion.div>
  );

  if (link) {
    return <Link to={link}>{CardContent}</Link>;
  }

  return CardContent;
};

export default CategoryCard;
