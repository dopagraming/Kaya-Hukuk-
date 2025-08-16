import React from "react";
import { Link } from "react-router-dom";
import {
  Shield,
  Clock,
  Target,
  Star,
  Users,
  TrendingUp,
  Phone,
  ArrowRight,
  CheckCircle,
} from "lucide-react";

const HomePage: React.FC = () => {
  const services = [
    {
      title: "Ceza Hukuku",
      description:
        "Soruşturma ve kovuşturma süreçlerinde proaktif savunma, acil müdahale.",
      icon: Shield,
    },
    {
      title: "Bilişim Hukuku",
      description:
        "Online dolandırıcılık (TCK 157), kişisel veriler, içerik kaldırma, BTK süreçleri.",
      icon: Target,
    },
    {
      title: "Ticaret Hukuku",
      description: "Sözleşmeler, şirketler hukuku, alacak—borç uyuşmazlıkları.",
      icon: TrendingUp,
    },
  ];

  const stats = [
    { number: "10+", text: "Yıl Tecrübe" },
    { number: "1500+", text: "Danışmanlık" },
    { number: "%95+", text: "Müvekkil Memnuniyeti" },
  ];

  const whyUs = [
    {
      title: "Tecrübe & Uzmanlık",
      description:
        "10+ yıllık tecrübe ile ceza, bilişim ve ticaret hukuku alanlarında derinlemesine uzmanlık.",
      icon: Shield,
    },
    {
      title: "Hızlı ve Şeffaf İletişim",
      description:
        "Dosya durumunuz hakkında düzenli bilgilendirme ve 7/24 erişilebilir destek.",
      icon: Clock,
    },
    {
      title: "Sonuç Odaklı Strateji",
      description:
        "Her dosya için özel strateji geliştirme ve müvekkilin menfaatini koruma odaklı yaklaşım.",
      icon: Target,
    },
  ];

  const testimonials = [
    {
      text: "Profesyonellik ve şeffaflık. Dosyamız kısa sürede çözüldü.",
      author: "Ahmet K.",
    },
    {
      text: "Bilişim hukuku konusundaki uzmanlıkları gerçekten etkileyici.",
      author: "Zehra M.",
    },
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-slate-900 to-slate-800 text-white overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-amber-600/10 to-transparent"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="font-playfair text-5xl lg:text-6xl font-bold leading-tight mb-6">
                Türkiye'de <span className="text-amber-400">Güvenilir</span>{" "}
                Hukuki Çözüm Ortağınız
              </h1>
              <p className="text-xl text-slate-300 mb-8 leading-relaxed">
                Ceza, Ticaret ve Bilişim Hukuku alanlarında uzman ekiple, hızlı
                ve etkili sonuçlar.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 mb-12">
                <Link to="/iletisim" className="btn-primary text-center">
                  <Phone className="w-5 h-5 inline mr-2" />
                  Ücretsiz Ön Değerlendirme
                </Link>
                <Link to="/iletisim" className="btn-outline text-center">
                  Hemen İletişim
                </Link>
              </div>

              {/* Trust Badges */}
              <div className="grid grid-cols-3 gap-6">
                {stats.map((stat, index) => (
                  <div key={index} className="text-center">
                    <div className="text-3xl font-bold text-amber-400 mb-1">
                      {stat.number}
                    </div>
                    <div className="text-sm text-slate-300">{stat.text}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="hidden lg:block">
              <div className="relative">
                <div className="w-full h-96 bg-gradient-to-br from-amber-400/20 to-slate-700/20 rounded-2xl backdrop-blur-sm border border-amber-400/30 flex items-center justify-center">
                  <Shield className="w-32 h-32 text-amber-400/60" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="section-padding bg-slate-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-playfair text-4xl font-bold text-slate-800 mb-4">
              Öne Çıkan Hizmetlerimiz
            </h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              Uzman ekibimizle, hukuki süreçlerinizde size en iyi desteği
              sunuyoruz.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div key={index} className="card p-8 text-center">
                <div className="bg-amber-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-6">
                  <service.icon className="w-8 h-8 text-amber-600" />
                </div>
                <h3 className="text-xl font-semibold text-slate-800 mb-4">
                  {service.title}
                </h3>
                <p className="text-slate-600 mb-6">{service.description}</p>
                <Link
                  to="/hizmetler"
                  className="text-amber-600 hover:text-amber-700 font-medium inline-flex items-center"
                >
                  Detayları Gör <ArrowRight className="w-4 h-4 ml-1" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="section-padding">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-playfair text-4xl font-bold text-slate-800 mb-4">
              Neden Bizi Tercih Etmelisiniz?
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {whyUs.map((item, index) => (
              <div key={index} className="text-center">
                <div className="bg-slate-100 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-6">
                  <item.icon className="w-10 h-10 text-slate-700" />
                </div>
                <h3 className="text-2xl font-semibold text-slate-800 mb-4">
                  {item.title}
                </h3>
                <p className="text-slate-600 leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Success Stats Section */}
      <section className="section-padding bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="font-playfair text-4xl font-bold mb-8">
            Başarı İstatistiklerimiz
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div className="bg-slate-800 p-8 rounded-xl">
              <div className="flex items-center justify-center mb-4">
                <CheckCircle className="w-8 h-8 text-amber-400 mr-3" />
                <span className="text-2xl font-bold">200+</span>
              </div>
              <p className="text-slate-300">
                Bilişim hukuku uyuşmazlıklarında olumlu sonuç
              </p>
            </div>
            <div className="bg-slate-800 p-8 rounded-xl">
              <div className="flex items-center justify-center mb-4">
                <Clock className="w-8 h-8 text-amber-400 mr-3" />
                <span className="text-2xl font-bold">24 Saat</span>
              </div>
              <p className="text-slate-300">
                Cezai süreçlerde hızlı müdahale ve dosya yönetimi
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="section-padding bg-amber-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-playfair text-4xl font-bold text-slate-800 mb-4">
              Müvekkil Görüşleri
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-white p-8 rounded-xl shadow-lg">
                <div className="flex mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-5 h-5 text-amber-400 fill-current"
                    />
                  ))}
                </div>
                <blockquote className="text-slate-700 mb-4 italic">
                  "{testimonial.text}"
                </blockquote>
                <div className="text-slate-600 font-medium">
                  — {testimonial.author}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-gradient-to-r from-amber-600 to-amber-700 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-playfair text-4xl font-bold mb-6">
            Dosyanızı Birlikte Değerlendirelim
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Uzman hukuk ekibimizle 30 dakikalık ücretsiz görüşme planla,
            dosyanız hakkında ilk değerlendirmeyi hemen al.
          </p>
          <Link
            to="/iletisim"
            className="bg-white text-amber-600 hover:bg-slate-50 px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 shadow-xl hover:shadow-2xl transform hover:-translate-y-1 inline-flex items-center"
          >
            <Phone className="w-5 h-5 mr-2" />
            30 Dakikalık Ücretsiz Görüşme Planla
          </Link>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
