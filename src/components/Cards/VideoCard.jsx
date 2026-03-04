import { motion } from 'framer-motion';
import { Play } from 'lucide-react';

const VideoCard = ({ thumbnail, title, duration, category }) => {
  return (
    <motion.div
      whileHover={{ y: -10 }}
      className="bg-white rounded-2xl overflow-hidden shadow-lg border border-slate-100 group"
    >
      <div className="relative aspect-video overflow-hidden">
        <img src={thumbnail} alt={title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
        <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors flex items-center justify-center">
          <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-primary-blue shadow-lg opacity-0 group-hover:opacity-100 transition-opacity transform scale-75 group-hover:scale-100 duration-300">
            <Play fill="currentColor" size={24} />
          </div>
        </div>
        <div className="absolute bottom-2 right-2 bg-black/70 text-white text-xs px-2 py-1 rounded">
          {duration}
        </div>
      </div>
      <div className="p-5">
        <span className="text-xs font-bold text-primary-blue uppercase tracking-wider">{category}</span>
        <h3 className="text-lg font-bold mt-1 text-blue-dark line-clamp-2">{title}</h3>
      </div>
    </motion.div>
  );
};

export default VideoCard;
