import React, { useState } from "react";
import { Link } from "react-router-dom";
import { ChevronDown, ChevronUp, Phone, HelpCircle } from "lucide-react";

interface FAQItem {
  question: string;
  answer: string;
  category: string;
}

const FAQPage: React.FC = () => {
  const [openItem, setOpenItem] = useState<number | null>(null);

  const faqItems: FAQItem[] = [
    {
      question: "Online dolandırıcılık mağduru olduysam ilk ne yapmalıyım?",
      answer:
        "İlk olarak delilleri toplayın (IBAN bilgileri, transfer dekontları, yazışmaların ekran görüntüleri). Ardından derhal bankanıza itiraz edin ve durumu BTK/CİMER'e bildirin. Hukuki danışmanlık almakta fayda vardır çünkü ilk 48 saat kritik önem taşır.",
      category: "Bilişim Hukuku",
    },
    {
      question: "FAST ile gönderilen tutar geri alınabilir mi?",
      answer:
        "FAST sistemiyle yapılan transferlerin geri alınması, normal EFT'lere göre daha zordur ancak imkansız değildir. Başarı oranı hızlı müdahale, doğru delil yönetimi ve karşı bankanın yaklaşımına bağlıdır. Banka itirazları ve BTK başvuruları eş zamanlı yürütülmelidir.",
      category: "Bilişim Hukuku",
    },
    {
      question: "Ücretsiz ön değerlendirme nasıl çalışır?",
      answer:
        "30 dakikalık ücretsiz ön görüşmede, dosyanızın temel unsurları değerlendirilir ve size yol haritası sunulur. Bu görüşme herhangi bir ücret taahhüdü getirmez. İstediğiniz takdirde devam edebilir, istemezseniz herhangi bir yükümlülüğünüz olmaz.",
      category: "Genel",
    },
    {
      question: "TCK 157 kapsamında dolandırıcılık suçunun cezası nedir?",
      answer:
        "TCK 157. maddeye göre dolandırıcılık suçu 1 yıldan 5 yıla kadar hapis ve adli para cezasını gerektiren bir suçtur. Suçun miktar ve şekline göre ceza artabilir. Mağdurun zararını tazmin etme gibi etkenler ceza indiriminde dikkate alınabilir.",
      category: "Ceza Hukuku",
    },
    {
      question: "BTK başvurusu ne kadar sürede sonuçlanır?",
      answer:
        "BTK erişim kısıtlama başvuruları genellikle 5-15 iş günü içinde değerlendirilir. Ancak dosyanın karmaşıklığına ve delillerin yeterliliğine göre bu süre değişebilir. Gerekli durumlarda başvuru takip edilmeli ve ek bilgiler sunulmalıdır.",
      category: "Bilişim Hukuku",
    },
    {
      question: "Boşanma davası ne kadar sürer?",
      answer:
        "Anlaşmalı boşanma davaları 2-4 ay, çekişmeli boşanma davaları ise 6 ay ile 2 yıl arasında sürebilir. Süre, davadaki anlaşmazlık konularına, delil toplamaya ve mahkemenin iş yüküne bağlıdır. Velayet ve mal paylaşımı anlaşmazlıkları süreci uzatabilir.",
      category: "Aile Hukuku",
    },
    {
      question: "Hukuki danışmanlık ücretleri nasıl belirlenir?",
      answer:
        "Ücretler, dosyanın karmaşıklığı, gereken iş yükü ve süreye göre belirlenir. İlk görüşmede size net bir ücret teklifi sunulur. Saatlik danışmanlık, dosya bazlı çalışma veya maktu ücret seçenekleri mevcuttur. Şeffaf fiyatlandırma ilkesi uygularız.",
      category: "Genel",
    },
    {
      question: "İcra takibinde ne zaman itiraz edebilirim?",
      answer:
        "İcra emri tebliğinden itibaren 7 gün içinde icra mahkemesine itiraz edebilirsiniz. Geç itirazlar ancak haklı nedenlerle kabul edilebilir. İtiraz dilekçesinde, borcun miktarı, varlığı veya ödenmişliği gibi geçerli nedenler belirtilmelidir.",
      category: "İcra & İflas",
    },
    {
      question: "KVKK ihlalinde ne tür cezalar var?",
      answer:
        "KVKK ihlalleri için idari para cezaları 5.000 TL ile 1.000.000 TL arasında değişir. Cezanın miktarı, ihlalin ağırlığına, etkilenen kişi sayısına ve kurumun büyüklüğüne göre belirlenir. İhlal durumunda derhal uyum sağlanması önemlidir.",
      category: "Bilişim Hukuku",
    },
    {
      question: "Online dosya takibi imkanı var mı?",
      answer:
        "Evet, müvekkillerimize özel portal üzerinden dosya durumunu takip etme imkanı sunuyoruz. Ayrıca önemli gelişmelerde SMS ve e-posta bildirimleri gönderilir. Avukatınızla doğrudan iletişim kurma imkanı da mevcuttur.",
      category: "Genel",
    },
  ];

  const categories = [
    "Tümü",
    "Bilişim Hukuku",
    "Ceza Hukuku",
    "Aile Hukuku",
    "İcra & İflas",
    "Genel",
  ];
  const [activeCategory, setActiveCategory] = useState("Tümü");

  const filteredFAQs =
    activeCategory === "Tümü"
      ? faqItems
      : faqItems.filter((item) => item.category === activeCategory);

  const toggleItem = (index: number) => {
    setOpenItem(openItem === index ? null : index);
  };

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-slate-800 to-slate-900 text-white section-padding">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="font-playfair text-5xl font-bold mb-6">
            <span className="text-amber-400">Sıkça Sorulan</span> Sorular
          </h1>
          <p className="text-xl text-slate-300 max-w-3xl mx-auto">
            En çok merak edilen hukuki konularda detaylı cevaplar
          </p>
        </div>
      </section>

      {/* Filter Categories */}
      <section className="py-8 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-6 py-2 rounded-full font-medium transition-colors duration-200 ${
                  activeCategory === category
                    ? "bg-amber-600 text-white"
                    : "bg-slate-100 hover:bg-amber-100 text-slate-700 hover:text-amber-700"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Items */}
      <section className="section-padding">
        <div className="max-w-4xl mx-auto">
          <div className="space-y-4">
            {filteredFAQs.map((item, index) => (
              <div key={index} className="card overflow-hidden">
                <button
                  onClick={() => toggleItem(index)}
                  className="w-full p-6 text-left flex items-center justify-between hover:bg-slate-50 transition-colors duration-200"
                >
                  <div>
                    <div className="flex items-center mb-2">
                      <span className="bg-amber-100 text-amber-700 px-2 py-1 rounded text-xs font-medium mr-3">
                        {item.category}
                      </span>
                    </div>
                    <h3 className="text-lg font-semibold text-slate-800">
                      {item.question}
                    </h3>
                  </div>
                  {openItem === index ? (
                    <ChevronUp className="w-5 h-5 text-slate-500 flex-shrink-0" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-slate-500 flex-shrink-0" />
                  )}
                </button>

                {openItem === index && (
                  <div className="px-6 pb-6">
                    <p className="text-slate-600 leading-relaxed">
                      {item.answer}
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quick Help Section */}
      <section className="section-padding bg-slate-50">
        <div className="max-w-4xl mx-auto">
          <div className="card p-8 text-center">
            <HelpCircle className="w-16 h-16 text-amber-600 mx-auto mb-6" />
            <h2 className="font-playfair text-3xl font-bold text-slate-800 mb-4">
              Cevabını Bulamadınız mı?
            </h2>
            <p className="text-slate-600 mb-8 text-lg">
              Aradığınız soruyu bulamadıysanız, uzman ekibimizle doğrudan
              iletişime geçebilirsiniz.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/iletisim" className="btn-primary">
                <Phone className="w-4 h-4 mr-2" />
                Doğrudan Sorun
              </Link>
              <Link to="/vaka-tck-157" className="btn-outline">
                Vaka Örneğini İnceleyin
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Important Notice */}
      <section className="section-padding">
        <div className="max-w-4xl mx-auto">
          <div className="bg-amber-50 border border-amber-200 rounded-lg p-6">
            <h3 className="font-semibold text-amber-800 mb-2">Önemli Uyarı</h3>
            <p className="text-amber-700 text-sm">
              Bu sayfadaki cevaplar genel bilgilendirme amaçlıdır ve hukuki
              tavsiye niteliği taşımaz. Her dosyanın kendine özgü koşulları
              olduğundan, spesifik durumunuz için mutlaka profesyonel hukuki
              danışmanlık alınmalıdır.
            </p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-gradient-to-r from-amber-600 to-amber-700 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-playfair text-4xl font-bold mb-6">
            Hemen Danışmanlık Almak İster misiniz?
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Özel durumunuz için 30 dakikalık ücretsiz ön değerlendirme ile
            başlayın.
          </p>
          <Link
            to="/iletisim"
            className="bg-white text-amber-600 hover:bg-slate-50 px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 shadow-xl hover:shadow-2xl transform hover:-translate-y-1 inline-flex items-center"
          >
            <Phone className="w-5 h-5 mr-2" />
            Ücretsiz Ön Değerlendirme
          </Link>
        </div>
      </section>
    </div>
  );
};

export default FAQPage;
