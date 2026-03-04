import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, PlayCircle } from 'lucide-react';
import { motion } from 'framer-motion';

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Belajar', path: '/belajar' },
    { name: 'Ruang Visual', path: '/ruang-visual' },
    { name: 'Latihan Soal', path: '/latihan-soal' },
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        <Link to="/" className="flex items-center gap-2">
          <img src="/dist/assets/public/logo/LOGO.png" alt="InterPlus" className="h-12 md:h-16 w-auto" />
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`font-medium transition-colors hover:text-primary-blue ${
                isActive(link.path) ? 'text-primary-blue' : 'text-slate-600'
              }`}
            >
              {link.name}
              {isActive(link.path) && (
                <motion.div
                  layoutId="activeTab"
                  className="h-1 bg-primary-blue rounded-full mt-0.5"
                />
              )}
            </Link>
          ))}
          <button className="btn btn-primary py-2 px-5 text-sm">Masuk</button>
        </nav>

        {/* Mobile Menu Toggle */}
        <button className="md:hidden text-slate-600" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-t overflow-hidden"
          >
            <div className="flex flex-col p-4 gap-4">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`font-medium ${
                    isActive(link.path) ? 'text-primary-blue' : 'text-slate-600'
                  }`}
                  onClick={() => setIsOpen(false)}
                >
                  {link.name}
                </Link>
              ))}
              <button className="btn btn-primary w-full">Masuk</button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

import { AnimatePresence } from 'framer-motion';
export default Header;
