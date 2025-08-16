// DosyaTakip.tsx
import React, { useMemo, useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  ShieldCheck,
  FileText,
  Lock,
  Clock,
  Gavel,
  Eye,
  RefreshCcw,
  KeyRound,
  Download,
} from "lucide-react";

// ✅ الأكواد المسموح بها
const ACCEPTED_CODES = ["2018D483", "157FAST5000", "CODARA-157"] as const;

type CaseMeta = {
  fileNo: string;
  subject: string;
  status: string;
  lastUpdate: string;
  attorney: string;
};

type EvidenceImage = { src: string; alt: string };
type EvidencePDF = { href: string; label: string };

const CASE_META: CaseMeta = {
  fileNo: "2025D157",
  subject: "TCK 157 – Dolandırıcılık",
  status: "İnceleme Aşamasında",
  lastUpdate: "16/08/2025",
  attorney: "Av. Mehmet Yılmaz",
};

const IMAGES: EvidenceImage[] = [
  { src: "/images/chat.png", alt: "WhatsApp konuşma ekran görüntüsü" },
  { src: "/images/payment.png", alt: "Ödeme dekontu – 5.000 TL" },
];

const PDFS: EvidencePDF[] = [
  { href: "/pdfs/chat-record.pdf", label: "WhatsApp Konuşma Kayıtları (PDF)" },
  { href: "/pdfs/payment-proof.pdf", label: "Ödeme Dekontu (PDF)" },
];

export default function DosyaTakip(): JSX.Element {
  const [code, setCode] = useState("");
  const [unlocked, setUnlocked] = useState(false);
  const [loading, setLoading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState("");

  const prettyCode = useMemo(() => code.toUpperCase().trim(), [code]);

  function handleUnlock(e?: React.FormEvent) {
    e?.preventDefault();
    setError("");
    const ok = ACCEPTED_CODES.includes(
      prettyCode as (typeof ACCEPTED_CODES)[number]
    );
    if (ok) {
      setLoading(true);
      setProgress(0);
    } else {
      setError("Geçersiz dosya kodu. Lütfen kontrol edin.");
    }
  }

  // ⏳ محاكاة التحميل التدريجي
  useEffect(() => {
    if (loading) {
      const interval = setInterval(() => {
        setProgress((p) => {
          if (p >= 100) {
            clearInterval(interval);
            setLoading(false);
            setUnlocked(true);
            return 100;
          }
          return p + 5;
        });
      }, 150);
      return () => clearInterval(interval);
    }
  }, [loading]);

  function handleReset() {
    setCode("");
    setUnlocked(false);
    setError("");
    setProgress(0);
    setLoading(false);
  }

  return (
    <div className="min-h-screen bg-[var(--light-gray)]">
      {/* ✅ توب بار */}
      <header className="bg-[var(--navy)] text-white py-6 shadow-md">
        <div className="max-w-6xl mx-auto px-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-white/10 grid place-items-center">
              <Gavel className="w-6 h-6 text-[var(--gold)]" />
            </div>
            <div>
              <h1 className="font-playfair text-2xl font-bold text-[var(--gold)]">
                Hukuk Bürosu – Dosya Takip
              </h1>
              <p className="text-xs text-gray-300">
                Gizli erişim • Sadece yetkili kullanıcılar
              </p>
            </div>
          </div>
          <button
            onClick={handleReset}
            className="btn-secondary flex items-center gap-2"
          >
            <RefreshCcw className="w-4 h-4" /> Yeniden Başlat
          </button>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 pb-24 pt-10">
        {/* 🟡 مرحلة إدخال الكود */}
        {!unlocked && !loading && (
          <motion.section
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="mx-auto max-w-2xl"
          >
            <div className="card p-8 bg-white/90 backdrop-blur">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-[var(--navy)] grid place-items-center shadow-md">
                  <KeyRound className="w-6 h-6 text-[var(--gold)]" />
                </div>
                <div>
                  <h2 className="font-playfair text-2xl text-[var(--navy)]">
                    Dosya Kodu Doğrulaması
                  </h2>
                  <p className="text-sm text-gray-600 mt-1">
                    Lütfen size iletilen gizli dosya kodunu giriniz.
                  </p>
                </div>
              </div>

              <form onSubmit={handleUnlock} className="mt-6 grid gap-4">
                <input
                  value={code}
                  onChange={(e) => setCode(e.target.value)}
                  placeholder="Örn: 2025D157"
                  className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 tracking-widest uppercase focus:outline-none focus:ring-4 focus:ring-[var(--gold)]/30"
                />
                {error && <p className="text-sm text-red-600">{error}</p>}
                <button
                  type="submit"
                  className="btn-primary flex items-center gap-2"
                >
                  <ShieldCheck className="w-4 h-4" /> Erişimi Aç
                </button>
              </form>
            </div>
          </motion.section>
        )}

        {/* 🔵 شاشة اللودينغ */}
        {loading && (
          <motion.section
            key="loading"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="mx-auto max-w-lg mt-20 card p-8 text-center"
          >
            <h2 className="text-xl font-semibold text-[var(--navy)] mb-4">
              Dosya yükleniyor...
            </h2>
            <div className="w-full bg-gray-200 rounded-full h-4 overflow-hidden">
              <motion.div
                className="h-4 bg-[var(--gold)]"
                initial={{ width: "0%" }}
                animate={{ width: `${progress}%` }}
                transition={{ ease: "linear", duration: 0.15 }}
              />
            </div>
            <p className="mt-3 text-sm text-gray-700">{progress}%</p>
          </motion.section>
        )}

        {/* 🟢 عرض محتوى القضية */}
        {unlocked && !loading && (
          <motion.section
            key="case"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4 }}
            className="grid gap-8"
          >
            {/* Cards */}
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              <OverviewCard
                icon={<FileText className="w-5 h-5" />}
                label="Dosya No"
                value={CASE_META.fileNo}
              />
              <OverviewCard
                icon={<Gavel className="w-5 h-5" />}
                label="Konu"
                value={CASE_META.subject}
              />
              <OverviewCard
                icon={<Eye className="w-5 h-5" />}
                label="Durum"
                value={CASE_META.status}
              />
              <OverviewCard
                icon={<Clock className="w-5 h-5" />}
                label="Son Güncelleme"
                value={CASE_META.lastUpdate}
              />
            </div>

            {/* Attorney */}
            <div className="card p-6">
              <div className="flex items-center gap-3">
                <Lock className="w-5 h-5 text-[var(--gold)]" />
                <div>
                  <h3 className="font-semibold text-[var(--navy)]">
                    Sorumlu Avukat
                  </h3>
                  <p className="text-gray-700">{CASE_META.attorney}</p>
                </div>
              </div>
            </div>
            <div className="card p-6">
              <h3 className="text-lg font-semibold text-[var(--navy)] mb-4">
                Taraf Bilgileri
              </h3>
              <div className="grid md:grid-cols-2 gap-8 items-start">
                <div className="border-r-4 border-[var(--gold)] pr-4">
                  <h4 className="font-semibold text-[var(--navy)]">Mağdur </h4>
                  <ul className="text-gray-700 text-sm mt-2 space-y-1">
                    <li>👤 Abdelrahman Zourob</li>
                    <li>📞 +90 501 349 55 30</li>
                    <li>💳 TR12 3456 7890 1234 5678 9012 34</li>
                  </ul>
                </div>
                <div className="pl-4">
                  <h4 className="font-semibold text-[var(--navy)]">Şüpheli </h4>
                  <ul className="text-gray-700 text-sm mt-2 space-y-1">
                    <li>👤 Zehra dağ</li>
                    <li>📞 +90 554 279 31 67</li>
                    <li>💳 TR55 1234 5678 9012 3456 7890 12</li>
                  </ul>
                </div>
              </div>
            </div>
            {/* Evidence */}
            <div id="evidence" className="card p-6">
              <h3 className="text-lg font-semibold text-[var(--navy)] mb-2">
                📄 Kanıtlar
              </h3>
              <div className="grid md:grid-cols-2 gap-6">
                {IMAGES.map((img, i) => (
                  <motion.figure
                    key={i}
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    className="overflow-hidden rounded-xl border bg-white"
                  >
                    <img
                      src={img.src}
                      alt={img.alt}
                      className="w-full h-64 object-cover hover:scale-105 transition-transform duration-500"
                    />
                    <figcaption className="p-3 text-sm text-gray-700">
                      {img.alt}
                    </figcaption>
                  </motion.figure>
                ))}
              </div>
              <div className="mt-6 grid sm:grid-cols-2 gap-3">
                {PDFS.map((p, i) => (
                  <a
                    key={i}
                    href={p.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-outline flex items-center gap-2 justify-center"
                  >
                    <Download className="w-4 h-4" /> {p.label}
                  </a>
                ))}
              </div>
            </div>
          </motion.section>
        )}
      </main>
    </div>
  );
}

function OverviewCard({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="card p-5 bg-white/95">
      <div className="flex items-center gap-3 text-[var(--navy)]">
        <div className="w-10 h-10 rounded-lg bg-[var(--navy)]/5 grid place-items-center">
          {icon}
        </div>
        <div>
          <p className="text-xs uppercase tracking-wider text-gray-500">
            {label}
          </p>
          <p className="text-base font-semibold">{value}</p>
        </div>
      </div>
    </div>
  );
}
