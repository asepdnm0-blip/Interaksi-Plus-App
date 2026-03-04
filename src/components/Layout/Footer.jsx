import { Mail, Phone, Instagram, Facebook, Twitter } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-blue-dark text-white py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-1">
            <h3 className="text-2xl font-bold mb-4">Inter<span className="text-yellow-accent">Plus</span></h3>
            <p className="text-blue-100 mb-6">
              Kembangkan kemampuan komunikasi dan motorik melalui berbagai materi dan kuis interaktif.
            </p>
            <div className="flex gap-4">
              <a href="#" className="hover:text-yellow-accent transition-colors"><Instagram size={20} /></a>
              <a href="#" className="hover:text-yellow-accent transition-colors"><Facebook size={20} /></a>
              <a href="#" className="hover:text-yellow-accent transition-colors"><Twitter size={20} /></a>
            </div>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-4">Navigasi</h4>
            <ul className="space-y-2">
              <li><a href="/" className="hover:text-yellow-accent transition-colors">Home</a></li>
              <li><a href="/belajar" className="hover:text-yellow-accent transition-colors">Belajar</a></li>
              <li><a href="/ruang-visual" className="hover:text-yellow-accent transition-colors">Ruang Visual</a></li>
              <li><a href="/latihan-soal" className="hover:text-yellow-accent transition-colors">Latihan Soal</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-4">Bantuan</h4>
            <ul className="space-y-2">
              <li><a href="#" className="hover:text-yellow-accent transition-colors">FAQ</a></li>
              <li><a href="#" className="hover:text-yellow-accent transition-colors">Panduan Belajar</a></li>
              <li><a href="#" className="hover:text-yellow-accent transition-colors">Kebijakan Privasi</a></li>
              <li><a href="#" className="hover:text-yellow-accent transition-colors">Syarat & Ketentuan</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-4">Kontak Kami</h4>
            <ul className="space-y-4">
              <li className="flex items-center gap-2">
                <Phone size={18} className="text-yellow-accent" />
                <span>+62 812 3456 7890</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail size={18} className="text-yellow-accent" />
                <span>info@interplus.id</span>
              </li>
              <li className="text-blue-100 text-sm">
                SLB Ceria Mandiri Blora<br />
                Jl. Raya Blora No. 123, Jawa Tengah
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-blue-400/30 mt-12 pt-8 text-center text-blue-200 text-sm">
          <p>&copy; {new Date().getFullYear()} InterPlus. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
