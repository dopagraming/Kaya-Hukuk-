import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Scale, Menu, X, Phone } from "lucide-react";

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const navigation = [
    { name: "Ana Sayfa", href: "/" },
    { name: "Hizmetler", href: "/hizmetler" },
    { name: "Başarı Hikayeleri", href: "/basari-hikayeleri" },
    { name: "dosya takib", href: "/dosya-takib" },
    { name: "Blog", href: "/blog" },
    { name: "SSS", href: "/sss" },
    { name: "İletişim", href: "/iletisim" },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <header className="bg-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-3 ml-2">
            <div className="bg-amber-600 p-2 rounded-lg">
              <Scale className="w-8 h-8 text-white" />
            </div>
            <div>
              <div className="font-playfair text-xl font-bold text-slate-800">
                Kaya Hukuk & Danışmanlık
              </div>
              <div className="text-sm text-amber-600 font-medium">
                Adalet için yanınızdayız
              </div>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8">
            {navigation.map((item) => (
              <Link
                key={item.name}
                to={item.href}
                className={`font-medium transition-colors duration-200 ${
                  isActive(item.href)
                    ? "text-amber-600 border-b-2 border-amber-600 pb-1"
                    : "text-slate-700 hover:text-amber-600"
                }`}
              >
                {item.name}
              </Link>
            ))}
          </nav>

          {/* CTA Button */}
          <div className="hidden lg:flex items-center space-x-4">
            <Link
              to="/iletisim"
              className="btn-primary flex items-center space-x-2"
            >
              <Phone className="w-4 h-4" />
              <span>Ücretsiz Ön Değerlendirme (30 dk)</span>
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            className="lg:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Menüyü aç/kapat"
          >
            {isMenuOpen ? (
              <X className="w-6 h-6 text-slate-700" />
            ) : (
              <Menu className="w-6 h-6 text-slate-700" />
            )}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="lg:hidden pb-4">
            <nav className="flex flex-col space-y-2">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  to={item.href}
                  className={`py-2 px-4 rounded-lg font-medium transition-colors duration-200 ${
                    isActive(item.href)
                      ? "bg-amber-100 text-amber-700"
                      : "text-slate-700 hover:bg-slate-50"
                  }`}
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.name}
                </Link>
              ))}
              <Link
                to="/iletisim"
                className="btn-primary mt-4 text-center"
                onClick={() => setIsMenuOpen(false)}
              >
                Ücretsiz Ön Değerlendirme
              </Link>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
