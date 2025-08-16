import React from 'react';
import { Link } from 'react-router-dom';
import { AlertTriangle, Shield, CheckCircle, Clock, Phone, FileText, Scale, Users } from 'lucide-react';

const CaseStudyPage: React.FC = () => {
  const steps = [
    {
      title: 'Delil Derleme',
      description: 'IBAN bilgileri, transfer dekontları, yazışmaların toplanması ve sistematik arşivleme',
      icon: FileText,
    },
    {
      title: 'Banka İtirazı',
      description: 'İlgili bankaya resmi itiraz başvurusu ve karşı banka ile yazışma süreci',
      icon: Shield,
    },
    {
      title: 'BTK/CİMER Başvuruları',
      description: 'BTK\'ya erişim kısıtlama talebi, CİMER üzerinden resmi şikayetler',
      icon: Scale,
    },
    {
      title: 'Hukuki Süreç',
      description: 'Gerekirse savcılığa suç duyurusu ve takip eden hukuki işlemler',
      icon: Users,
    },
  ];

  const preventionTips = [
    'Bilinmeyen sitelerden alışveriş yapmadan önce araştırma yapın',
    'FAST ve EFT işlemlerinde alıcı bilgilerini mutlaka kontrol edin',
    'Online ödemelerde güvenli ödeme yöntemlerini tercih edin',
    'Şüpheli durumlarda paranızı göndermeden önce hukuki danışmanlık alın',
    'Tüm yazışma ve işlemleri kayıt altına alın',
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-slate-800 to-slate-900 text-white section-padding">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="bg-amber-600 text-white px-4 py-2 rounded-full text-sm font-medium inline-block mb-4">
                Vaka İncelemesi
              </div>
              <h1 className="font-playfair text-5xl font-bold mb-6">
                Online Dolandırıcılık <span className="text-amber-400">(TCK 157)</span>
              </h1>
              <p className="text-xl text-slate-300 leading-relaxed">
                FAST transferi ile gerçekleşen dolandırıcılık vakasında izlenen hukuki süreç ve alınan sonuçlar
              </p>
            </div>
            <div className="hidden lg:block">
              <div className="bg-gradient-to-br from-amber-400/20 to-slate-700/20 rounded-2xl p-12 text-center backdrop-blur-sm border border-amber-400/30">
                <AlertTriangle className="w-24 h-24 text-amber-400 mx-auto mb-4" />
                <div className="text-xl font-semibold">TCK 157. Madde</div>
                <div className="text-slate-300 mt-2">Dolandırıcılık Suçu</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Case Overview */}
      <section className="section-padding">
        <div className="max-w-4xl mx-auto">
          <div className="card p-8 mb-12">
            <h2 className="font-playfair text-3xl font-bold text-slate-800 mb-6">Vaka Özeti</h2>
            <div className="prose prose-lg max-w-none">
              <p className="text-slate-700 leading-relaxed mb-4">
                Dijital platformlar üzerinden gerçekleşen dolandırıcılık vakaları günümüzde hızla artmaktadır. 
                Bu vakada müvekkilimiz, bir web sitesi ve WhatsApp üzerinden yönlendirilerek FAST sistemi 
                ile 5.000 TL transfer yapmış, ancak karşılığında hiçbir hizmet alamamıştır.
              </p>
              
              <p className="text-slate-700 leading-relaxed mb-4">
                Olay, sosyal medya reklamları üzerinden başlamış, müvekkil bir online eğitim platformuna 
                kaydolmak için bağlantıya tıklamıştır. Platform, güvenilir görünüm sağlamak için sahte 
                referanslar ve görsel malzemeler kullanmıştır.
              </p>
              
              <p className="text-slate-700 leading-relaxed">
                Transfer işleminin ardından, müvekkilin platform yetkilileri ile iletişimi kesilmiş ve 
                web sitesine erişim sağlanamamıştır. Bu durumda hızlı hukuki müdahale gerekli hale gelmiştir.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Legal Framework */}
      <section className="section-padding bg-slate-50">
        <div className="max-w-7xl mx-auto">
          <h2 className="font-playfair text-4xl font-bold text-slate-800 text-center mb-12">
            Hukuki Çerçeve
          </h2>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="card p-8">
              <h3 className="text-2xl font-semibold text-slate-800 mb-4">TCK 157. Madde - Dolandırıcılık</h3>
              <div className="space-y-4">
                <div className="bg-amber-50 p-4 rounded-lg border border-amber-200">
                  <p className="text-slate-700 text-sm">
                    <strong>Ceza:</strong> 1 yıldan 5 yıla kadar hapis ve adli para cezası
                  </p>
                </div>
                <p className="text-slate-600">
                  Hileli davranışlarla bir kimseyi aldatarak, onun veya başkasının zararına olacak şekilde, 
                  kendisine veya başkasına yarar sağlayan kişiler dolandırıcılık suçunu işlemiş sayılır.
                </p>
              </div>
            </div>
            
            <div className="card p-8">
              <h3 className="text-2xl font-semibold text-slate-800 mb-4">Bilişim Hukuku Boyutu</h3>
              <ul className="space-y-2">
                <li className="flex items-start">
                  <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 mr-2 flex-shrink-0" />
                  <span className="text-slate-600">BTK erişim kısıtlama başvuruları</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 mr-2 flex-shrink-0" />
                  <span className="text-slate-600">İçerik kaldırma talepleri</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 mr-2 flex-shrink-0" />
                  <span className="text-slate-600">Alan adı ve hosting bildirimleri</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 mr-2 flex-shrink-0" />
                  <span className="text-slate-600">Dijital delil toplama süreçleri</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Process Steps */}
      <section className="section-padding">
        <div className="max-w-7xl mx-auto">
          <h2 className="font-playfair text-4xl font-bold text-slate-800 text-center mb-12">
            İzlenen Adımlar
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, index) => (
              <div key={index} className="text-center">
                <div className="bg-amber-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                  <step.icon className="w-8 h-8 text-amber-600" />
                </div>
                <h3 className="text-lg font-semibold text-slate-800 mb-2">{step.title}</h3>
                <p className="text-slate-600 text-sm">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Results Section */}
      <section className="section-padding bg-green-50">
        <div className="max-w-4xl mx-auto">
          <div className="card p-8">
            <div className="flex items-center mb-6">
              <CheckCircle className="w-8 h-8 text-green-500 mr-3" />
              <h2 className="font-playfair text-3xl font-bold text-slate-800">Sonuç & Çıkarımlar</h2>
            </div>
            
            <div className="space-y-4">
              <p className="text-slate-700 leading-relaxed">
                <strong>Elde Edilen Sonuç:</strong> Web sitesine BTK tarafından erişim kısıtlaması getirildi. 
                Banka itiraz süreci sonucunda, dolandırıcı hesabın dondurulması ve kısmi iade süreci başlatıldı.
              </p>
              
              <p className="text-slate-700 leading-relaxed">
                <strong>Süre:</strong> İlk başvurudan sonuç alınmasına kadar geçen süre: 2-3 hafta
              </p>
              
              <p className="text-slate-700 leading-relaxed">
                <strong>Temel Çıkarım:</strong> Hızlı hareket, doğru delil yönetimi ve çok kanallı başvuru 
                süreçleriyle etkili sonuçlar alınabilmektedir. Özellikle ilk 48 saat kritik önem taşımaktadır.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Prevention Tips */}
      <section className="section-padding">
        <div className="max-w-7xl mx-auto">
          <h2 className="font-playfair text-4xl font-bold text-slate-800 text-center mb-12">
            Korunma Yolları
          </h2>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="space-y-4">
              {preventionTips.map((tip, index) => (
                <div key={index} className="flex items-start">
                  <Shield className="w-5 h-5 text-amber-600 mt-0.5 mr-3 flex-shrink-0" />
                  <span className="text-slate-700">{tip}</span>
                </div>
              ))}
            </div>
            
            <div className="card p-8 bg-amber-50 border border-amber-200">
              <h3 className="text-xl font-semibold text-amber-800 mb-4">Acil Durum Checklist</h3>
              <div className="space-y-3">
                <div className="flex items-center">
                  <Clock className="w-4 h-4 text-amber-600 mr-2" />
                  <span className="text-amber-700 text-sm">Delilleri hemen toplayın ve kaydedin</span>
                </div>
                <div className="flex items-center">
                  <Clock className="w-4 h-4 text-amber-600 mr-2" />
                  <span className="text-amber-700 text-sm">Bankaya derhal itiraz edin</span>
                </div>
                <div className="flex items-center">
                  <Clock className="w-4 h-4 text-amber-600 mr-2" />
                  <span className="text-amber-700 text-sm">Uzman hukuki danışmanlık alın</span>
                </div>
                <div className="flex items-center">
                  <Clock className="w-4 h-4 text-amber-600 mr-2" />
                  <span className="text-amber-700 text-sm">BTK/CİMER başvurularını yapın</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Disclaimer */}
      <section className="section-padding bg-slate-100">
        <div className="max-w-4xl mx-auto">
          <div className="bg-slate-200 border border-slate-300 rounded-lg p-6">
            <div className="flex items-start">
              <AlertTriangle className="w-6 h-6 text-slate-600 mt-0.5 mr-3 flex-shrink-0" />
              <div>
                <h3 className="font-semibold text-slate-800 mb-2">Önemli Uyarı</h3>
                <p className="text-slate-700 text-sm">
                  Bu sayfada yer alan bilgiler örnek vaka kurgusudur ve genel bilgilendirme amaçlıdır. 
                  Hukuki tavsiye niteliğinde değildir. Her dosyanın kendine özgü koşulları vardır ve 
                  benzer sonuçların alınacağının garantisi verilemez. Hukuki süreçlerle ilgili 
                  profesyonel danışmanlık için mutlaka uzman avukatlara başvurmanız gerekmektedir.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-gradient-to-r from-amber-600 to-amber-700 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-playfair text-4xl font-bold mb-6">
            Benzer Bir Durumla Karşı Karşıya mısınız?
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Online dolandırıcılık mağduru olduysanız, hemen harekete geçin. Uzman ekibimiz size yardımcı olacaktır.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/iletisim" className="bg-white text-amber-600 hover:bg-slate-50 px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 shadow-xl hover:shadow-2xl transform hover:-translate-y-1 inline-flex items-center justify-center">
              <Phone className="w-5 h-5 mr-2" />
              Acil Hukuki Danışmanlık
            </Link>
            <Link to="/sss" className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-amber-600 px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 inline-flex items-center justify-center">
              Sıkça Sorulan Sorular
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default CaseStudyPage;