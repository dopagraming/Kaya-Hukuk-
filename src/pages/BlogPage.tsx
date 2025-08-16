import React from "react";
import { Link } from "react-router-dom";
import { Calendar, User, ArrowRight, Phone } from "lucide-react";

const BlogPage: React.FC = () => {
  const blogPosts = [
    {
      title: "Online Dolandırıcılık Vakalarında İlk 48 Saatin Önemi",
      excerpt:
        "FAST ve EFT dolandırıcılığı mağduru olduğunuzda ilk 48 saatte atılması gereken adımlar ve hukuki süreçler.",
      category: "Bilişim Hukuku",
      date: "15 Aralık 2024",
      author: "Av. Mehmet Kaya",
      readTime: "5 dk okuma",
    },
    {
      title: "TCK 157 Kapsamında Dolandırıcılık Suçunun Unsurları",
      excerpt:
        "Türk Ceza Kanunu 157. maddesi kapsamında dolandırıcılık suçunun hukuki unsurları ve cezai yaptırımları.",
      category: "Ceza Hukuku",
      date: "10 Aralık 2024",
      author: "Av. Ayşe Demir",
      readTime: "7 dk okuma",
    },
    {
      title: "KVKK Uyumluluğu: İşletmeler İçin Pratik Rehber",
      excerpt:
        "Kişisel Verilerin Korunması Kanunu kapsamında işletmelerin alması gereken temel önlemler ve uyum süreci.",
      category: "Bilişim Hukuku",
      date: "5 Aralık 2024",
      author: "Av. Can Öztürk",
      readTime: "8 dk okuma",
    },
    {
      title: "Boşanma Davalarında Mal Rejimi ve Paylaşım Kuralları",
      excerpt:
        "Türk Medeni Kanunu çerçevesinde mal rejimi türleri ve boşanma halinde malvarlığının paylaşımı.",
      category: "Aile Hukuku",
      date: "1 Aralık 2024",
      author: "Av. Ayşe Demir",
      readTime: "6 dk okuma",
    },
    {
      title: "E-Ticaret Sitelerinde Hukuki Yükümlülükler",
      excerpt:
        "Online mağaza işletmecilerinin dikkat etmesi gereken hukuki düzenlemeler ve tüketici hakları.",
      category: "Ticaret Hukuku",
      date: "25 Kasım 2024",
      author: "Av. Mehmet Kaya",
      readTime: "9 dk okuma",
    },
    {
      title: "İcra Takibinde İtiraz Hakları ve Süreçleri",
      excerpt:
        "İcra ve İflas Kanunu kapsamında borçlunun itiraz hakları ve takip süreçlerinin durdurulması.",
      category: "İcra & İflas",
      date: "20 Kasım 2024",
      author: "Av. Can Öztürk",
      readTime: "4 dk okuma",
    },
  ];

  const categories = [
    "Tümü",
    "Bilişim Hukuku",
    "Ceza Hukuku",
    "Aile Hukuku",
    "Ticaret Hukuku",
    "İcra & İflas",
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-slate-800 to-slate-900 text-white section-padding">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="font-playfair text-5xl font-bold mb-6">
            <span className="text-amber-400">Hukuki Makaleler</span> ve Blog
          </h1>
          <p className="text-xl text-slate-300 max-w-3xl mx-auto">
            Hukuki gelişmeler, güncel mevzuat ve pratik bilgiler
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
                className="px-6 py-2 rounded-full bg-slate-100 hover:bg-amber-100 text-slate-700 hover:text-amber-700 transition-colors duration-200 font-medium"
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Blog Posts Grid */}
      <section className="section-padding">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {blogPosts.map((post, index) => (
              <article key={index} className="card p-8">
                <div className="flex items-center justify-between mb-4">
                  <span className="bg-amber-100 text-amber-700 px-3 py-1 rounded-full text-sm font-medium">
                    {post.category}
                  </span>
                  <span className="text-slate-500 text-sm">
                    {post.readTime}
                  </span>
                </div>

                <h2 className="font-playfair text-2xl font-bold text-slate-800 mb-3 leading-tight">
                  {post.title}
                </h2>

                <p className="text-slate-600 mb-6 leading-relaxed">
                  {post.excerpt}
                </p>

                <div className="flex items-center justify-between pt-4 border-t border-slate-200">
                  <div className="flex items-center text-slate-500 text-sm">
                    <Calendar className="w-4 h-4 mr-2" />
                    <span>{post.date}</span>
                    <User className="w-4 h-4 ml-4 mr-2" />
                    <span>{post.author}</span>
                  </div>
                  <button className="text-amber-600 hover:text-amber-700 font-medium inline-flex items-center">
                    Devamını Oku <ArrowRight className="w-4 h-4 ml-1" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="section-padding bg-slate-50">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-playfair text-4xl font-bold text-slate-800 mb-6">
            Hukuki Gelişmeleri Kaçırmayın
          </h2>
          <p className="text-xl text-slate-600 mb-8">
            Güncel mevzuat değişiklikleri ve hukuki analizleri e-posta ile alın
          </p>

          <div className="max-w-md mx-auto">
            <div className="flex flex-col sm:flex-row gap-4">
              <input
                type="email"
                placeholder="E-posta adresiniz"
                className="flex-1 px-4 py-3 rounded-lg border border-slate-300 focus:outline-none focus:border-amber-500 focus:ring focus:ring-amber-200"
              />
              <button className="btn-primary">Abone Ol</button>
            </div>
            <p className="text-slate-500 text-sm mt-2">
              Spam göndermiyoruz. İstediğiniz zaman aboneliğinizi iptal
              edebilirsiniz.
            </p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-gradient-to-r from-amber-600 to-amber-700 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-playfair text-4xl font-bold mb-6">
            Hukuki Konularda Profesyonel Destek
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Blog yazılarımızda genel bilgiler sunuyoruz. Özel durumunuz için
            uzman danışmanlık alın.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/iletisim"
              className="bg-white text-amber-600 hover:bg-slate-50 px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 shadow-xl hover:shadow-2xl transform hover:-translate-y-1 inline-flex items-center justify-center"
            >
              <Phone className="w-5 h-5 mr-2" />
              Hukuki Danışmanlık Alın
            </Link>
            <Link
              to="/hizmetler"
              className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-amber-600 px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 inline-flex items-center justify-center"
            >
              Tüm Hizmetlerimiz
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default BlogPage;
