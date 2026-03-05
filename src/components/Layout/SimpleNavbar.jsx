import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { motion } from 'framer-motion';

const SimpleNavbar = ({ backTo = '/belajar' }) => {
  const navigate = useNavigate();
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled ? 'bg-white/80 backdrop-blur-md shadow-md py-3' : 'bg-transparent py-5'
    }`}>
      <div className="container mx-auto px-6 md:px-12 flex justify-between items-center">
        {/* Tombol Kembali */}
        <button 
          onClick={() => navigate(backTo)}
          className="flex items-center gap-2 text-blue-dark font-bold hover:text-primary-blue transition-colors group"
        >
          <div className="bg-white/50 p-2 rounded-xl group-hover:bg-white transition-colors shadow-sm">
            <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
          </div>
          <span className="text-lg">Kembali</span>
        </button>

        {/* Logo */}
        <motion.img 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          src="/logo/LOGO.png" 
          alt="InterPlus Logo" 
          className="h-10 md:h-12 cursor-pointer"
          onClick={() => navigate('/')}
        />
      </div>
    </nav>
  );
};

export default SimpleNavbar;
