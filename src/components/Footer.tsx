import React from "react";
import { Link } from "react-router-dom";
import { Scale, MapPin, Phone, Mail } from "lucide-react";

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Logo ve Açıklama */}
          <div className="lg:col-span-2">
            <div className="flex items-center space-x-3 mb-4">
              <div className="bg-amber-600 p-2 rounded-lg">
                <Scale className="w-6 h-6 text-white" />
              </div>
              <div>
                <div className="font-playfair text-lg font-bold">
                  Kaya Hukuk & Danışmanlık
                </div>
                <div className="text-sm text-amber-400">
                  Adalet için yanınızdayız
                </div>
              </div>
            </div>
            <p className="text-slate-300 mb-6 max-w-md">
              Ceza, Bilişim ve Ticaret Hukuku alanlarında uzman ekibimizle,
              müvekkillerimize hızlı, şeffaf ve etkili çözümler sunuyoruz.
            </p>
          </div>

          {/* Hızlı Linkler */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Hızlı Linkler</h3>
            <ul className="space-y-2">
              <li>
                <Link
                  to="/hakkimizda"
                  className="text-slate-300 hover:text-amber-400 transition-colors"
                >
                  Hakkımızda
                </Link>
              </li>
              <li>
                <Link
                  to="/hizmetler"
                  className="text-slate-300 hover:text-amber-400 transition-colors"
                >
                  Hizmetler
                </Link>
              </li>
              <li>
                <Link
                  to="/basari-hikayeleri"
                  className="text-slate-300 hover:text-amber-400 transition-colors"
                >
                  Başarı Hikayeleri
                </Link>
              </li>
              <li>
                <Link
                  to="/vaka-tck-157"
                  className="text-slate-300 hover:text-amber-400 transition-colors"
                >
                  Vaka: TCK 157
                </Link>
              </li>
              <li>
                <Link
                  to="/sss"
                  className="text-slate-300 hover:text-amber-400 transition-colors"
                >
                  Sıkça Sorulan Sorular
                </Link>
              </li>
            </ul>
          </div>

          {/* İletişim Bilgileri */}
          <div>
            <h3 className="text-lg font-semibold mb-4">İletişim</h3>
            <ul className="space-y-3">
              <li className="flex items-center space-x-3">
                <MapPin className="w-4 h-4 text-amber-400" />
                <span className="text-slate-300">Kızılay, Çankaya/Ankara</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-700 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-slate-400 text-sm">
              © {new Date().getFullYear()} Kaya Hukuk & Danışmanlık – Tüm
              hakları saklıdır.
            </p>
            <p className="text-slate-500 text-sm mt-2 md:mt-0">
              This website is a demo created by Web Developer.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
