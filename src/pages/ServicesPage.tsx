import React from "react";
import { Link } from "react-router-dom";
import {
  Shield,
  Laptop,
  Briefcase,
  Heart,
  FileText,
  Users,
  Phone,
  ArrowRight,
} from "lucide-react";

const ServicesPage: React.FC = () => {
  const services = [
    {
      title: "Ceza Hukuku",
      description:
        "Soruşturma ve kovuşturma süreçlerinde proaktif savunma, acil müdahale.",
      details: [
        "Soruşturma aşamasında müdafilik",
        "Duruşma ve savunma stratejisi",
        "İfade alma süreçleri",
        "Beraat ve ceza indirim talepleri",
        "7/24 acil hukuki destek",
      ],
      icon: Shield,
    },
    {
      title: "Bilişim Hukuku",
      description:
        "Online dolandırıcılık (TCK 157), kişisel veriler, içerik kaldırma, BTK süreçleri.",
      details: [
        "Online dolandırıcılık davaları (TCK 157)",
        "Kişisel verilerin korunması (KVKK)",
        "İçerik kaldırma ve BTK başvuruları",
        "Dijital delil toplama ve analiz",
        "E-ticaret hukuki danışmanlık",
      ],
      icon: Laptop,
    },
    {
      title: "Ticaret Hukuku",
      description: "Sözleşmeler, şirketler hukuku, alacak—borç uyuşmazlıkları.",
      details: [
        "Şirket kuruluş ve fesih işlemleri",
        "Ticari sözleşme hazırlanması",
        "Ortaklık uyuşmazlıkları",
        "Alacak-borç takibi",
        "Ticari dava ve icra takibi",
      ],
      icon: Briefcase,
    },
    {
      title: "Aile Hukuku",
      description: "Boşanma, velayet, nafaka süreçlerinde danışmanlık.",
      details: [
        "Boşanma davaları (anlaşmalı/çekişmeli)",
        "Velayet ve kişisel ilişki düzenleme",
        "Nafaka hesaplama ve takibi",
        "Mal rejimi ve paylaşım",
        "Evlat edinme süreçleri",
      ],
      icon: Heart,
    },
    {
      title: "İcra & İflas",
      description: "Alacak takibi, haciz süreçleri, yeniden yapılandırma.",
      details: [
        "İcra takip başlatma",
        "Haciz ve satış süreçleri",
        "İtiraz ve şikayet başvuruları",
        "Konkordato süreçleri",
        "Borç yapılandırma danışmanlığı",
      ],
      icon: FileText,
    },
    {
      title: "Hukuki Danışmanlık",
      description: "Önleyici hukuk ve sözleşme denetimi hizmetleri.",
      details: [
        "Hukuki risk analizi",
        "Sözleşme hazırlama ve inceleme",
        "Mevzuat takibi ve uyum",
        "Kurumsal danışmanlık",
        "Eğitim ve seminer hizmetleri",
      ],
      icon: Users,
    },
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-slate-800 to-slate-900 text-white section-padding">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="font-playfair text-5xl font-bold mb-6">
            <span className="text-amber-400">Hizmetlerimiz</span>
          </h1>
          <p className="text-xl text-slate-300 max-w-3xl mx-auto">
            Geniş hizmet yelpazemizle, hukuki süreçlerinizin her aşamasında
            yanınızdayız.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="section-padding">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {services.map((service, index) => (
              <div key={index} className="card p-8">
                <div className="flex items-start mb-6">
                  <div className="bg-amber-100 rounded-lg p-3 mr-4">
                    <service.icon className="w-8 h-8 text-amber-600" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-semibold text-slate-800 mb-2">
                      {service.title}
                    </h3>
                    <p className="text-slate-600">{service.description}</p>
                  </div>
                </div>

                <div className="space-y-3 mb-6">
                  {service.details.map((detail, detailIndex) => (
                    <div key={detailIndex} className="flex items-start">
                      <ArrowRight className="w-4 h-4 text-amber-600 mt-1 mr-3 flex-shrink-0" />
                      <span className="text-slate-700">{detail}</span>
                    </div>
                  ))}
                </div>

                <Link
                  to="/iletisim"
                  className="bg-amber-600 hover:bg-amber-700 text-white px-6 py-3 rounded-lg font-medium transition-all duration-300 inline-flex items-center"
                >
                  <Phone className="w-4 h-4 mr-2" />
                  Ücretsiz Ön Değerlendirme Talep Et
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="section-padding bg-slate-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-playfair text-4xl font-bold text-slate-800 mb-4">
              Çalışma Sürecimiz
            </h2>
            <p className="text-xl text-slate-600">
              Sistematik yaklaşımımızla en iyi sonuçları elde ediyoruz
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              {
                step: "01",
                title: "İlk Görüşme",
                desc: "Ücretsiz ön değerlendirme ve durum analizi",
              },
              {
                step: "02",
                title: "Strateji",
                desc: "Dosyaya özel yaklaşım ve yol haritası belirleme",
              },
              {
                step: "03",
                title: "Uygulama",
                desc: "Hukuki süreçlerin titizlikle yürütülmesi",
              },
              {
                step: "04",
                title: "Sonuç",
                desc: "Müvekkil menfaatleri doğrultusunda sonuç alımı",
              },
            ].map((item, index) => (
              <div key={index} className="text-center">
                <div className="bg-amber-600 text-white rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                  {item.step}
                </div>
                <h3 className="text-lg font-semibold text-slate-800 mb-2">
                  {item.title}
                </h3>
                <p className="text-slate-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-gradient-to-r from-amber-600 to-amber-700 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-playfair text-4xl font-bold mb-6">
            Hangi Hizmetimize İhtiyacınız Var?
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Uzman ekibimiz, size en uygun hukuki çözümü sunmak için hazır.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/iletisim"
              className="bg-white text-amber-600 hover:bg-slate-50 px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 shadow-xl hover:shadow-2xl transform hover:-translate-y-1 inline-flex items-center justify-center"
            >
              <Phone className="w-5 h-5 mr-2" />
              Hemen Danışın
            </Link>
            <Link
              to="/vaka-tck-157"
              className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-amber-600 px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 inline-flex items-center justify-center"
            >
              Vaka Örneğini İnceleyin
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ServicesPage;
