import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

const SimpleNavbar = ({ backTo = '/belajar', onBack }) => {
  const navigate = useNavigate();
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Threshold 10px untuk memicu perubahan background
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleBack = () => {
    if (onBack) {
      onBack();
    } else {
      navigate(backTo);
    }
  };

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 h-20 flex items-center transition-all duration-300 ease-in-out ${
      isScrolled 
        ? 'bg-white/80 backdrop-blur-md shadow-sm border-b border-gray-100' 
        : 'bg-transparent'
    }`}>
      <div className="container mx-auto px-6 md:px-12 flex justify-between items-center w-full">
        {/* Tombol Kembali dengan Ukuran Tetap */}
        <button 
          onClick={handleBack}
          className="flex items-center gap-3 text-slate-800 font-bold hover:text-blue-600 transition-colors group"
        >
          <div className="bg-white/60 p-2 rounded-xl group-hover:bg-white transition-all shadow-sm flex items-center justify-center w-10 h-10 border border-white/50">
            <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
          </div>
          <span className="text-lg hidden sm:inline">Kembali</span>
        </button>

        {/* Logo dengan Ukuran Tetap (Fixed Height) */}
        <img 
          src="/logo/LOGO.png" 
          alt="InterPlus Logo" 
          className="h-10 md:h-12 w-auto cursor-pointer transition-transform hover:scale-105"
          onClick={() => navigate('/')}
        />
      </div>
    </nav>
  );
};

export default SimpleNavbar;
