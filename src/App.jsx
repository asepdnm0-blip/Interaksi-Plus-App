import { Routes, Route } from 'react-router-dom';
import Header from './components/Layout/Header';
import Footer from './components/Layout/Footer';
import Home from './pages/Home';
import Belajar from './pages/Belajar';
import RuangVisual from './pages/RuangVisual';
import LatihanSoal from './pages/LatihanSoal';
import { AnimatePresence } from 'framer-motion';

function App() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow">
        <AnimatePresence mode="wait">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/belajar" element={<Belajar />} />
            <Route path="/ruang-visual" element={<RuangVisual />} />
            <Route path="/latihan-soal" element={<LatihanSoal />} />
          </Routes>
        </AnimatePresence>
      </main>
      <Footer />
    </div>
  );
}

export default App;
