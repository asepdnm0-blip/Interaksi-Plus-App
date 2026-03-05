import { Routes, Route, useLocation } from 'react-router-dom';
import Header from './components/Layout/Header';
import Footer from './components/Layout/Footer';
import Home from './pages/Home';
import Belajar from './pages/Belajar';
import AbjadAngka from './pages/AbjadAngka';
import AbjadList from './pages/AbjadList';
import AbjadDetail from './pages/AbjadDetail';
import RuangVisual from './pages/RuangVisual';
import LatihanSoal from './pages/LatihanSoal';
import { AnimatePresence } from 'framer-motion';

function App() {
  const location = useLocation();
  // Sembunyikan Header/Footer untuk semua halaman di bawah /belajar/abjad-angka atau /belajar/abjad-list
  const isSpecialPage = location.pathname.startsWith('/belajar/abjad-angka') || 
                        location.pathname.startsWith('/belajar/abjad-list');

  return (
    <div className="flex flex-col min-h-screen">
      {!isSpecialPage && <Header />}
      <main className="flex-grow">
        <AnimatePresence mode="wait">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/belajar" element={<Belajar />} />
            <Route path="/belajar/abjad-angka" element={<AbjadAngka />} />
            <Route path="/belajar/abjad-list" element={<AbjadList />} />
            <Route path="/belajar/abjad-list/:id" element={<AbjadDetail />} />
            <Route path="/ruang-visual" element={<RuangVisual />} />
            <Route path="/latihan-soal" element={<LatihanSoal />} />
          </Routes>
        </AnimatePresence>
      </main>
      {!isSpecialPage && <Footer />}
    </div>
  );
}

export default App;
