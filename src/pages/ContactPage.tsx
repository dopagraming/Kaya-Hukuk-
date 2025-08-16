import React, { useState } from "react";
import { MapPin, Phone, Mail, Clock, Send, CheckCircle } from "lucide-react";

const ContactPage: React.FC = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Form submission logic would go here
    setIsSubmitted(true);
  };

  const contactInfo = [
    {
      icon: MapPin,
      title: "Adres",
      content: ["Kızılay Mahallesi", "Çankaya/Ankara"],
    },
    {
      icon: Clock,
      title: "Çalışma Saatleri",
      content: ["Pazartesi-Cuma: 09:00  -18:00", "Cumartesi: 10:00-15:00"],
    },
  ];

  const subjects = [
    "Genel Danışmanlık",
    "Online Dolandırıcılık (TCK 157)",
    "Bilişim Hukuku",
    "Ceza Hukuku",
    "Ticaret Hukuku",
    "Aile Hukuku",
    "İcra & İflas",
    "Diğer",
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-slate-800 to-slate-900 text-white section-padding">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="font-playfair text-5xl font-bold mb-6">
            <span className="text-amber-400">İletişim</span>
          </h1>
          <p className="text-xl text-slate-300 max-w-3xl mx-auto">
            Hukuki danışmanlık için bizimle iletişime geçin. 30 dakikalık
            ücretsiz ön değerlendirme için randevu alın.
          </p>
        </div>
      </section>

      {/* Contact Form and Info */}
      <section className="section-padding">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Contact Form */}
            <div className="lg:col-span-2">
              <div className="card p-8">
                {!isSubmitted ? (
                  <>
                    <h2 className="font-playfair text-3xl font-bold text-slate-800 mb-6">
                      Bize Ulaşın
                    </h2>
                    <form onSubmit={handleSubmit} className="space-y-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                          <label
                            htmlFor="name"
                            className="block text-sm font-medium text-slate-700 mb-2"
                          >
                            Ad Soyad *
                          </label>
                          <input
                            type="text"
                            id="name"
                            name="name"
                            required
                            value={formData.name}
                            onChange={handleChange}
                            className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:outline-none focus:border-amber-500 focus:ring focus:ring-amber-200 transition-colors"
                            placeholder="Adınız ve soyadınız"
                          />
                        </div>
                        <div>
                          <label
                            htmlFor="email"
                            className="block text-sm font-medium text-slate-700 mb-2"
                          >
                            E-posta *
                          </label>
                          <input
                            type="email"
                            id="email"
                            name="email"
                            required
                            value={formData.email}
                            onChange={handleChange}
                            className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:outline-none focus:border-amber-500 focus:ring focus:ring-amber-200 transition-colors"
                            placeholder="ornek@email.com"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                          <label
                            htmlFor="phone"
                            className="block text-sm font-medium text-slate-700 mb-2"
                          >
                            Telefon
                          </label>
                          <input
                            type="tel"
                            id="phone"
                            name="phone"
                            value={formData.phone}
                            onChange={handleChange}
                            className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:outline-none focus:border-amber-500 focus:ring focus:ring-amber-200 transition-colors"
                            placeholder="0532 123 45 67"
                          />
                        </div>
                        <div>
                          <label
                            htmlFor="subject"
                            className="block text-sm font-medium text-slate-700 mb-2"
                          >
                            Konu *
                          </label>
                          <select
                            id="subject"
                            name="subject"
                            required
                            value={formData.subject}
                            onChange={handleChange}
                            className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:outline-none focus:border-amber-500 focus:ring focus:ring-amber-200 transition-colors"
                          >
                            <option value="">Konu seçiniz</option>
                            {subjects.map((subject) => (
                              <option key={subject} value={subject}>
                                {subject}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="message"
                          className="block text-sm font-medium text-slate-700 mb-2"
                        >
                          Mesajınız *
                        </label>
                        <textarea
                          id="message"
                          name="message"
                          required
                          rows={6}
                          value={formData.message}
                          onChange={handleChange}
                          className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:outline-none focus:border-amber-500 focus:ring focus:ring-amber-200 transition-colors resize-none"
                          placeholder="Durumunuzu detaylı şekilde açıklayın. Ne tür bir hukuki destek ihtiyacınız var?"
                        ></textarea>
                      </div>

                      <div className="bg-slate-50 p-4 rounded-lg">
                        <p className="text-sm text-slate-600">
                          <strong>Not:</strong> Bu form üzerinden gönderdiğiniz
                          bilgiler, size 30 dakikalık ücretsiz ön değerlendirme
                          sunmamız için kullanılacaktır. Kişisel verileriniz
                          KVKK kapsamında korunmaktadır.
                        </p>
                      </div>

                      <button
                        type="submit"
                        className="w-full bg-amber-600 hover:bg-amber-700 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 flex items-center justify-center"
                      >
                        <Send className="w-5 h-5 mr-2" />
                        Mesajı Gönder
                      </button>
                    </form>
                  </>
                ) : (
                  <div className="text-center py-12">
                    <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-6" />
                    <h2 className="font-playfair text-3xl font-bold text-slate-800 mb-4">
                      Mesajınız Alındı!
                    </h2>
                    <p className="text-slate-600 mb-6">
                      En kısa sürede size dönüş yapacağız. Acil durumlar için
                      telefon numaramızdan bize ulaşabilirsiniz.
                    </p>
                    <button
                      onClick={() => setIsSubmitted(false)}
                      className="btn-outline"
                    >
                      Yeni Mesaj Gönder
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* Contact Information */}
            <div className="space-y-6">
              {contactInfo.map((info, index) => (
                <div key={index} className="card p-6">
                  <div className="flex items-start">
                    <div className="bg-amber-100 rounded-lg p-3 mr-4">
                      <info.icon className="w-6 h-6 text-amber-600" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-slate-800 mb-2">
                        {info.title}
                      </h3>
                      <div className="space-y-1">
                        {info.content.map((item, itemIndex) => (
                          <p key={itemIndex} className="text-slate-600">
                            {item}
                          </p>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Map Placeholder */}
      <section className="section-padding bg-slate-100">
        <div className="max-w-7xl mx-auto">
          <h2 className="font-playfair text-3xl font-bold text-slate-800 text-center mb-8">
            Ofis Konumumuz
          </h2>
          <div className="bg-slate-300 rounded-xl h-96 flex items-center justify-center">
            <div className="text-center">
              <MapPin className="w-16 h-16 text-slate-500 mx-auto mb-4" />
              <p className="text-slate-600 font-medium">Harita Entegrasyonu</p>
              <p className="text-slate-500 text-sm">Kızılay, Çankaya/Ankara</p>
            </div>
          </div>
        </div>
      </section>

      {/* Office Hours & Additional Info */}
      <section className="section-padding">
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="card p-8">
              <h3 className="font-playfair text-2xl font-bold text-slate-800 mb-4">
                Randevu ve Görüşme
              </h3>
              <ul className="space-y-3 text-slate-600">
                <li className="flex items-start">
                  <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 mr-2 flex-shrink-0" />
                  30 dakikalık ücretsiz ön değerlendirme
                </li>
                <li className="flex items-start">
                  <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 mr-2 flex-shrink-0" />
                  Online görüşme imkanı
                </li>
                <li className="flex items-start">
                  <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 mr-2 flex-shrink-0" />
                  Esnek randevu saatleri
                </li>
                <li className="flex items-start">
                  <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 mr-2 flex-shrink-0" />
                  Acil durumlar için 7/24 iletişim
                </li>
              </ul>
            </div>

            <div className="card p-8">
              <h3 className="font-playfair text-2xl font-bold text-slate-800 mb-4">
                Önemli Bilgiler
              </h3>
              <div className="space-y-4 text-slate-600">
                <p className="text-sm">
                  <strong>Gizlilik:</strong> Tüm görüşmeleriniz avukatlık sırrı
                  kapsamında korunur.
                </p>
                <p className="text-sm">
                  <strong>Ön Değerlendirme:</strong> İlk görüşmede dosyanız için
                  yol haritası çıkarılır.
                </p>
                <p className="text-sm">
                  <strong>Şeffaflık:</strong> Tüm ücret ve süreçler net şekilde
                  açıklanır.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ContactPage;
