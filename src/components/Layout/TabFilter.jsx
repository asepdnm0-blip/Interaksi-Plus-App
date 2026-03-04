import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';

const TabFilter = () => {
  const location = useLocation();
  
  const tabs = [
    { name: 'Belajar', path: '/belajar' },
    { name: 'Ruang Visual', path: '/ruang-visual' },
    { name: 'Latihan Soal', path: '/latihan-soal' },
  ];

  return (
    <div className="flex justify-center gap-4 mb-12">
      {tabs.map((tab) => {
        const isActive = location.pathname === tab.path;
        return (
          <Link
            key={tab.path}
            to={tab.path}
            className={`px-8 py-3 rounded-full font-semibold transition-all duration-300 ${
              isActive 
                ? 'bg-[#5B7FFF] text-white shadow-lg shadow-blue-400/30' 
                : 'bg-gray-200 text-gray-600 hover:bg-gray-300'
            }`}
          >
            <motion.span
              animate={isActive ? { scale: 1.05 } : { scale: 1 }}
            >
              {tab.name}
            </motion.span>
          </Link>
        );
      })}
    </div>
  );
};

export default TabFilter;
