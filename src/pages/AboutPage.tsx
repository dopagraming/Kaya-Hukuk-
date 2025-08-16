import React from "react";
import { Link } from "react-router-dom";
import { Scale, Target, Eye, Users, Award, Phone } from "lucide-react";

const AboutPage: React.FC = () => {
  const teamMembers = [
    {
      name: "Av. Mehmet Kaya",
      title: "Kurucu Ortak",
      specialization: "Ceza ve Bilişim Hukuku",
      experience: "15+ Yıl",
    },
    {
      name: "Av. Ayşe Demir",
      title: "Ortak",
      specialization: "Ticaret ve Aile Hukuku",
      experience: "10+ Yıl",
    },
    {
      name: "Av. Can Öztürk",
      title: "Avukat",
      specialization: "İcra İflas ve Danışmanlık",
      experience: "8+ Yıl",
    },
  ];

  const values = [
    {
      title: "Uzmanlık",
      description: "Her alanda derinlemesine bilgi ve güncel mevzuat takibi",
      icon: Award,
    },
    {
      title: "Güvenilirlik",
      description: "Müvekkil sırlarının korunması ve etik değerlere bağlılık",
      icon: Scale,
    },
    {
      title: "Sonuç Odaklılık",
      description: "Her dosya için en iyi sonucu elde etme amacıyla çalışma",
      icon: Target,
    },
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-slate-800 to-slate-900 text-white section-padding">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="font-playfair text-5xl font-bold mb-6">
                <span className="text-amber-400">Hakkımızda</span>
              </h1>
              <p className="text-xl text-slate-300 leading-relaxed">
                10+ yıllık tecrübemizle, hukuki süreçlerinizde güvenilir çözüm
                ortağınızız.
              </p>
            </div>
            <div className="hidden lg:block">
              <div className="bg-gradient-to-br from-amber-400/20 to-slate-700/20 rounded-2xl p-12 text-center backdrop-blur-sm border border-amber-400/30">
                <Scale className="w-24 h-24 text-amber-400 mx-auto mb-4" />
                <div className="text-2xl font-semibold">
                  Adalet için yanınızdayız
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Company Description */}
      <section className="section-padding">
        <div className="max-w-4xl mx-auto">
          <div className="prose prose-lg max-w-none">
            <p className="text-xl text-slate-700 leading-relaxed mb-8">
              <strong>Kaya Hukuk & Danışmanlık</strong>; Ceza, Ticaret ve
              Bilişim Hukuku başta olmak üzere çeşitli alanlarda hizmet veren,
              çözüm odaklı ve şeffaf yaklaşımıyla öne çıkan bir hukuk bürosudur.
              Müvekkillerimize, en güncel mevzuata uygun, hızlı ve etkili
              çözümler sunmayı taahhüt ediyoruz.
            </p>

            <p className="text-lg text-slate-600 leading-relaxed mb-8">
              2014 yılında kurulan büromuz, özellikle dijitalleşen dünyanın
              getirdiği yeni hukuki sorunlara odaklanarak bilişim hukuku
              alanında öncü çalışmalar yapmaktadır. Online dolandırıcılık (TCK
              157), kişisel verilerin korunması, BTK süreçleri ve dijital haklar
              konularında sağladığımız uzman danışmanlık hizmetleri ile
              müvekkillerimizin haklarını koruyoruz.
            </p>

            <p className="text-lg text-slate-600 leading-relaxed">
              Geleneksel hukuk alanlarında da güçlü bir alt yapıya sahip olan
              ekibimiz, ceza hukuku, ticaret hukuku, aile hukuku ve icra-iflas
              süreçlerinde deneyimli kadrosuyla hizmet vermektedir.
            </p>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="section-padding bg-slate-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div className="card p-8">
              <div className="flex items-center mb-6">
                <Eye className="w-8 h-8 text-amber-600 mr-3" />
                <h2 className="font-playfair text-3xl font-bold text-slate-800">
                  Vizyonumuz
                </h2>
              </div>
              <p className="text-lg text-slate-600 leading-relaxed">
                "Adalete erişimde güven ve kalite standardı olmak, Türkiye'de
                hukuki danışmanlık alanında öncü ve güvenilir bir marka haline
                gelmek."
              </p>
            </div>

            <div className="card p-8">
              <div className="flex items-center mb-6">
                <Target className="w-8 h-8 text-amber-600 mr-3" />
                <h2 className="font-playfair text-3xl font-bold text-slate-800">
                  Misyonumuz
                </h2>
              </div>
              <p className="text-lg text-slate-600 leading-relaxed">
                "Her müvekkilin dosyasını kendi dosyamız gibi sahiplenmek,
                hukuki süreçlerde şeffaflık ve etik değerleri ön planda tutarak,
                en iyi sonuçları elde etmek."
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section-padding">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-playfair text-4xl font-bold text-slate-800 mb-4">
              Değerlerimiz
            </h2>
            <p className="text-xl text-slate-600">
              Çalışmalarımızda bizi yönlendiren temel ilkeler
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <div key={index} className="text-center">
                <div className="bg-amber-100 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-6">
                  <value.icon className="w-10 h-10 text-amber-600" />
                </div>
                <h3 className="text-2xl font-semibold text-slate-800 mb-4">
                  {value.title}
                </h3>
                <p className="text-slate-600 leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="section-padding bg-slate-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-playfair text-4xl font-bold text-slate-800 mb-4">
              Uzman Ekibimiz
            </h2>
            <p className="text-xl text-slate-600">
              Alanında uzman, deneyimli hukukçulardan oluşan güçlü kadromuz
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {teamMembers.map((member, index) => (
              <div key={index} className="card p-8 text-center">
                <div className="w-24 h-24 bg-gradient-to-br from-slate-200 to-slate-300 rounded-full mx-auto mb-6 flex items-center justify-center">
                  <Users className="w-12 h-12 text-slate-600" />
                </div>
                <h3 className="text-xl font-semibold text-slate-800 mb-2">
                  {member.name}
                </h3>
                <p className="text-amber-600 font-medium mb-2">
                  {member.title}
                </p>
                <p className="text-slate-600 mb-2">{member.specialization}</p>
                <p className="text-sm text-slate-500">
                  {member.experience} Tecrübe
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-gradient-to-r from-amber-600 to-amber-700 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-playfair text-4xl font-bold mb-6">
            Hukuki Danışmanlığa İhtiyacınız mı Var?
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Deneyimli ekibimizle tanışın ve dosyanız için en iyi stratejiyi
            birlikte belirleyin.
          </p>
          <Link
            to="/iletisim"
            className="bg-white text-amber-600 hover:bg-slate-50 px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 shadow-xl hover:shadow-2xl transform hover:-translate-y-1 inline-flex items-center"
          >
            <Phone className="w-5 h-5 mr-2" />
            Hemen İletişime Geçin
          </Link>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;
