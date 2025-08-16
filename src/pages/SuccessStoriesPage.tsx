import React from "react";
import { Link } from "react-router-dom";
import { CheckCircle, Clock, Scale, Phone, ArrowRight } from "lucide-react";

const SuccessStoriesPage: React.FC = () => {
  const successStories = [
    {
      title: "Online Dolandırıcılıkta Hızlı Sonuç (TCK 157)",
      category: "Bilişim Hukuku",
      summary:
        "Müvekkilimiz FAST yoluyla yapılan 5.000 TL transfer sonrası hiçbir hizmet alamamıştır.",
      process:
        "Deliller toparlandı (IBAN, dekont, yazışmalar), BTK ve banka başvuruları yapıldı, savcılığa suç duyurusu verildi.",
      result:
        "Kısa sürede erişim kısıtlama sağlandı ve iade süreci başlatıldı.",
      duration: "2 Hafta",
      law: "TCK 157",
      status: "Başarılı",
    },
    {
      title: "Şirket Ortaklık Uyuşmazlığı",
      category: "Ticaret Hukuku",
      summary:
        "İki ortağın sermaye paylaşımı ve yönetim yetkileri konusunda anlaşmazlık yaşadığı davada müvekkilimizi temsil ettik.",
      process:
        "Ana sözleşme analizi, şirket defterlerinin incelenmesi, uzlaşma görüşmeleri yürütüldü.",
      result:
        "Mahkeme dışı çözümle ortaklığın adil şekilde sonlandırılması sağlandı.",
      duration: "3 Ay",
      law: "TTK",
      status: "Başarılı",
    },
    {
      title: "Boşanma ve Velayet Davası",
      category: "Aile Hukuku",
      summary:
        "Çekişmeli boşanma davasında müvekkilimizin çocukların velayetini alması ve nafaka düzenlemesi.",
      process:
        "Sosyal inceleme raporları, tanık beyanları ve delil toplama süreci yönetildi.",
      result:
        "Çocukların velayeti müvekkilimize verildi, uygun nafaka miktarı belirlendi.",
      duration: "6 Ay",
      law: "TMK",
      status: "Başarılı",
    },
    {
      title: "Bilişim Suçu Beraat Davası",
      category: "Ceza Hukuku",
      summary:
        "Müvekkilimiz hakkında bilgisayar sistemlerine yetkisiz giriş suçlaması (TCK 243) üzerine açılan davada savunma.",
      process:
        "Teknik bilirkişi raporları, dijital delil analizi ve güçlü savunma stratejisi uygulandı.",
      result: "Suçlamanın asılsız olduğu kanıtlanarak beraat kararı alındı.",
      duration: "1 Yıl",
      law: "TCK 243",
      status: "Beraat",
    },
    {
      title: "E-Ticaret Sözleşme Uyuşmazlığı",
      category: "Ticaret Hukuku",
      summary:
        "Online mağaza işletmecisi müvekkilimizin tedarikçi firma ile yaşadığı sözleşme ihlali davası.",
      process:
        "Sözleşme maddeleri analizi, hasar tespit raporları ve tazminat hesaplaması yapıldı.",
      result:
        "150.000 TL tazminat hükmü alınarak müvekkilin zararları karşılandı.",
      duration: "8 Ay",
      law: "TBK",
      status: "Başarılı",
    },
    {
      title: "KVKK İhlali Savunması",
      category: "Bilişim Hukuku",
      summary:
        "Kişisel Verileri Koruma Kurulu'nda müvekkilimiz hakkında açılan idari para cezası soruşturması.",
      process:
        "Veri işleme faaliyetlerinin mevzuata uygunluğu analiz edildi, savunma dosyası hazırlandı.",
      result: "İdari para cezasından kurtulma ve uyum sürecinin tamamlanması.",
      duration: "4 Ay",
      law: "KVKK",
      status: "Başarılı",
    },
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-slate-800 to-slate-900 text-white section-padding">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="font-playfair text-5xl font-bold mb-6">
            <span className="text-amber-400">Başarı Hikayelerimiz</span>
          </h1>
          <p className="text-xl text-slate-300 max-w-3xl mx-auto">
            Müvekkillerimiz için elde ettiğimiz sonuçlardan örnekler
          </p>
        </div>
      </section>

      {/* Success Stories Grid */}
      <section className="section-padding">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {successStories.map((story, index) => (
              <div key={index} className="card p-8">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center">
                    <span className="bg-amber-100 text-amber-700 px-3 py-1 rounded-full text-sm font-medium">
                      {story.category}
                    </span>
                    <span className="ml-3 text-sm text-slate-500">
                      {story.law}
                    </span>
                  </div>
                  <div className="flex items-center">
                    <CheckCircle className="w-5 h-5 text-green-500 mr-1" />
                    <span className="text-green-600 font-medium text-sm">
                      {story.status}
                    </span>
                  </div>
                </div>

                <h3 className="text-xl font-semibold text-slate-800 mb-3">
                  {story.title}
                </h3>

                <div className="space-y-4 mb-6">
                  <div>
                    <h4 className="font-medium text-slate-700 mb-1">Özet:</h4>
                    <p className="text-slate-600 text-sm">{story.summary}</p>
                  </div>

                  <div>
                    <h4 className="font-medium text-slate-700 mb-1">Süreç:</h4>
                    <p className="text-slate-600 text-sm">{story.process}</p>
                  </div>

                  <div>
                    <h4 className="font-medium text-slate-700 mb-1">Sonuç:</h4>
                    <p className="text-slate-600 text-sm">{story.result}</p>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-slate-200">
                  <div className="flex items-center text-slate-500 text-sm">
                    <Clock className="w-4 h-4 mr-1" />
                    <span>{story.duration}</span>
                  </div>
                  <Scale className="w-5 h-5 text-amber-600" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Important Notice */}
      <section className="section-padding bg-slate-50">
        <div className="max-w-4xl mx-auto">
          <div className="bg-amber-50 border border-amber-200 rounded-lg p-6">
            <h3 className="font-semibold text-amber-800 mb-2">Önemli Uyarı</h3>
            <p className="text-amber-700 text-sm">
              Bu sayfada yer alan başarı hikayeleri genel bilgi amaçlıdır ve her
              dosyanın kendine özgü koşulları vardır. Benzer sonuçların elde
              edileceği garanti edilmemektedir. Sonuçlar dosyanın özelliklerine
              ve ilgili mercilerin takdirine göre değişebilir. Hukuki tavsiye
              için mutlaka uzman danışmanlık alınmalıdır.
            </p>
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="section-padding bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="font-playfair text-4xl font-bold mb-4">
              Genel Başarı İstatistiklerimiz
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { number: "1500+", label: "Tamamlanan Dosya" },
              { number: "%95", label: "Müvekkil Memnuniyeti" },
              { number: "200+", label: "Bilişim Hukuku Dosyası" },
              { number: "10+", label: "Yıl Tecrübe" },
            ].map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl font-bold text-amber-400 mb-2">
                  {stat.number}
                </div>
                <div className="text-slate-300">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-gradient-to-r from-amber-600 to-amber-700 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-playfair text-4xl font-bold mb-6">
            Siz de Başarı Hikayemizin Parçası Olun
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Dosyanızın özellikleriyle ilgili detaylı değerlendirme için bizimle
            iletişime geçin.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/iletisim"
              className="bg-white text-amber-600 hover:bg-slate-50 px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 shadow-xl hover:shadow-2xl transform hover:-translate-y-1 inline-flex items-center justify-center"
            >
              <Phone className="w-5 h-5 mr-2" />
              Ücretsiz Değerlendirme
            </Link>
            <Link
              to="/vaka-tck-157"
              className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-amber-600 px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 inline-flex items-center justify-center"
            >
              Detaylı Vaka İnceleyin <ArrowRight className="w-4 h-4 ml-2" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default SuccessStoriesPage;
