import React from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  HiOutlineSparkles,
  HiOutlineClock,
  HiOutlineShieldCheck,
  HiOutlineQrcode,
  HiOutlineArrowRight,
  HiOutlineExternalLink,
  HiOutlineCheckCircle,
  HiOutlineDeviceMobile,
  HiOutlinePhone
} from "react-icons/hi";

const LandingPage: React.FC = () => {
  const navigate = useNavigate();

  const targetUrl = typeof window !== "undefined" 
    ? `${window.location.origin}/login` 
    : "http://localhost:5173/login";

  const qrImageUrl = `https://api.qrserver.com/v1/create-qr-code/?size=260x260&margin=10&data=${encodeURIComponent(targetUrl)}`;

  const services = [
    {
      id: 1,
      name: "Hydro Foam Signature Wash",
      category: "Cuci Eksterior & Under-Chassis",
      duration: "45 Menit",
      price: "Rp 65.000",
      description: "Pencucian salju aktif pH netral, pembersihan kolong mobil bertekanan tinggi, velg detailing, dan semir ban premium.",
      image: "/assets/cars/porsche_911.jpg",
      features: ["Active Snow pH Neutral", "High-Pressure Chassis Wash", "Streak-Free Microfiber Dry", "Long-Lasting Tire Dressing"]
    },
    {
      id: 2,
      name: "Interior Deep Restoration",
      category: "Sanitasi & Detailing Kabin",
      duration: "90 Menit",
      price: "Rp 175.000",
      description: "Pembersihan jok, plafon, karpet dasar, sterilisasi ozon anti-bakteri, dan pelembap khusus jok kulit / fabric.",
      image: "/assets/cars/bmw_m4.jpg",
      features: ["Deep Interior Vacuum", "Leather & Vinyl Conditioning", "Ozone Sterilization", "Air Vent Sanitizing"]
    },
    {
      id: 3,
      name: "Multi-Stage Paint Correction",
      category: "Restorasi Kilau & Baret Halus",
      duration: "180 Menit",
      price: "Rp 450.000",
      description: "Proses pemolesan 2-3 tahap untuk menghilangkan swirl mark, baret halus (spider web), dan mengembalikan kilau orisinal cat mobil.",
      image: "/assets/cars/ferrari_sf90.jpg",
      features: ["Clay Bar Decontamination", "2-Step Machine Polish", "Swirl & Scratch Removal", "Clear Coat Deep Gloss"]
    },
    {
      id: 4,
      name: "Nano Ceramic Coating 9H",
      category: "Perlindungan Cat Jangka Panjang",
      duration: "1-2 Hari",
      price: "Rp 1.500.000",
      description: "Lapisan pelindung kaca keramik 9H yang mengunci kilau mobil, memberikan efek daun talas (hydrophobic), serta tahan sinar UV ekstrem.",
      image: "/assets/cars/mclaren_720s.jpg",
      features: ["9H Hardness Glass Shield", "Super Hydrophobic Effect", "Anti-UV & Oxidation Guard", "Garansi Ketahanan Kilau"]
    }
  ];

  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-900 font-sans selection:bg-slate-900 selection:text-white">
      
      {/* 1. Header Navigation */}
      <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-slate-900 flex items-center justify-center font-black text-xl text-white shadow-sm">
              A
            </div>
            <div>
              <span className="font-black text-xl tracking-tight text-slate-900 block leading-none">APEX.</span>
              <span className="text-[10px] text-slate-400 font-bold tracking-widest uppercase">Carwash &amp; Detailing Studio</span>
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-8 text-xs font-bold text-slate-600">
            <a href="#services" className="hover:text-slate-900 transition">Layanan Detailing</a>
            <a href="#qr-station" className="hover:text-slate-900 transition">
              Self-Service QR
            </a>
            <a href="#flow" className="hover:text-slate-900 transition">Alur Pengerjaan</a>
            <a href="#about" className="hover:text-slate-900 transition">Tentang Studio</a>
          </nav>

          <div className="flex items-center gap-3">
            <Link
              to="/login"
              className="text-xs font-bold text-slate-600 hover:text-slate-900 px-3.5 py-2 transition"
            >
              Masuk / Kasir
            </Link>
            <Link
              to="/portal"
              className="px-5 py-2.5 rounded-full bg-slate-900 text-white text-xs font-bold hover:bg-slate-800 transition shadow-sm flex items-center gap-2"
            >
              <span>Portal Pelanggan</span>
              <HiOutlineArrowRight className="text-sm" />
            </Link>
          </div>
        </div>
      </header>

      {/* 2. Hero Section */}
      <section className="relative pt-12 pb-20 lg:pt-20 lg:pb-28 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-100 border border-slate-200 text-[11px] font-bold text-slate-700">
                <HiOutlineSparkles className="text-sm text-slate-900" />
                <span>Smart Carwash &amp; Detailing Technology</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-slate-900 tracking-tight leading-[1.12]">
                Perawatan Mobil Presisi, <br />
                <span className="text-slate-500 font-bold">Pantau Real-Time dari HP.</span>
              </h1>

              <p className="text-slate-500 text-sm sm:text-base leading-relaxed max-w-xl mx-auto lg:mx-0">
                Tinggalkan cara lama menunggu di kasir. Ambil nomor antrean mandiri melalui QR code, pilih paket perawatan favorit, dan pantau setiap tahap pengerjaan langsung dari perangkat Anda.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5 pt-2">
                <a
                  href="#qr-station"
                  className="w-full sm:w-auto px-7 py-3.5 rounded-full bg-slate-900 text-white text-xs font-bold hover:bg-slate-800 transition shadow-md flex items-center justify-center gap-2.5"
                >
                  <HiOutlineQrcode className="text-base" />
                  <span>Ambil Antrean via QR Code</span>
                </a>
                <a
                  href="#services"
                  className="w-full sm:w-auto px-7 py-3.5 rounded-full bg-white border border-slate-200 text-slate-800 text-xs font-bold hover:bg-slate-50 transition flex items-center justify-center gap-2"
                >
                  <span>Lihat Paket Layanan</span>
                </a>
              </div>

              <div className="pt-6 border-t border-slate-200/80 grid grid-cols-3 gap-4 max-w-md mx-auto lg:mx-0 text-left">
                <div>
                  <div className="text-xl font-black text-slate-900">100%</div>
                  <div className="text-[11px] text-slate-400 font-medium">Air Bertekanan &amp; pH Netral</div>
                </div>
                <div>
                  <div className="text-xl font-black text-slate-900">Real-Time</div>
                  <div className="text-[11px] text-slate-400 font-medium">Tracking via Socket.IO</div>
                </div>
                <div>
                  <div className="text-xl font-black text-slate-900">Non-Tunai</div>
                  <div className="text-[11px] text-slate-400 font-medium">QRIS &amp; Transfer Bank</div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative rounded-3xl overflow-hidden border border-slate-200 shadow-[0_20px_50px_rgba(15,23,42,0.08)] bg-white p-3">
                <div className="relative rounded-2xl overflow-hidden bg-slate-100 aspect-[4/3]">
                  <img
                    src="/assets/login_hero_car.jpg"
                    alt="APEX Detailing Showcase"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent" />
                  
                  <div className="absolute bottom-4 left-4 right-4 text-white">
                    <div className="text-[10px] font-bold uppercase tracking-widest text-slate-300">Showcase Studio</div>
                    <div className="text-base font-black">Ceramic Coating &amp; Paint Shield</div>
                    <div className="text-xs text-slate-200 mt-0.5">Studio Detailing APEX - Bay 01</div>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 3. Interactive QR Code Lounge Section (Centerpiece for Video Pitch) */}
      <section id="qr-station" className="py-20 bg-white border-y border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-2xl mx-auto mb-14">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-100 border border-slate-200 text-[10px] font-bold text-slate-700 uppercase tracking-wider mb-3">
              <HiOutlineDeviceMobile className="text-sm text-slate-900" />
              <span>Self-Service Digital Lounge</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
              Scan QR di Lokasi Carwash
            </h2>
            <p className="text-slate-500 text-xs sm:text-sm mt-2 leading-relaxed">
              Sedang berada di area carwash atau ruang tunggu? Arahkan kamera smartphone Anda ke QR code di bawah ini untuk langsung mendaftarkan antrean mobil Anda secara mandiri.
            </p>
          </div>

          <div className="max-w-3xl mx-auto bg-[#f8fafc] border border-slate-200 rounded-[2.5rem] p-6 sm:p-10 shadow-sm">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
              
              {/* QR Code Presentation Box */}
              <div className="md:col-span-6 flex flex-col items-center justify-center p-6 bg-white rounded-3xl border border-slate-200/80 shadow-sm text-center">
                <div className="relative p-3 bg-white rounded-2xl border border-slate-200 shadow-inner">
                  <img
                    src={qrImageUrl}
                    alt="Scan QR to Register or Login"
                    className="w-56 h-56 object-contain"
                  />
                </div>

                <div className="mt-3 text-[11px] font-mono font-bold text-slate-400 uppercase tracking-widest">
                  APEX Self-Service Gate
                </div>
              </div>

              {/* Instructions and Direct Link */}
              <div className="md:col-span-6 space-y-5">
                <div>
                  <h3 className="text-xl font-black text-slate-900 tracking-tight">
                    Langkah Pemesanan Mandiri
                  </h3>
                  <p className="text-xs text-slate-500 mt-1">
                    Cepat, akurat, dan tanpa perlu repot berdiri di depan meja kasir.
                  </p>
                </div>

                <div className="space-y-3.5 text-xs">
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-slate-900 text-white font-black text-[11px] flex items-center justify-center shrink-0 mt-0.5">
                      1
                    </div>
                    <div>
                      <span className="font-bold text-slate-900 block">Scan dengan Kamera Smartphone</span>
                      <span className="text-slate-500 text-[11px]">Buka kamera bawaan HP Anda lalu arahkan ke kotak QR code di samping.</span>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-slate-900 text-white font-black text-[11px] flex items-center justify-center shrink-0 mt-0.5">
                      2
                    </div>
                    <div>
                      <span className="font-bold text-slate-900 block">Daftar Akun Baru (Hanya 15 Detik)</span>
                      <span className="text-slate-500 text-[11px]">Masukkan nama lengkap, nomor WhatsApp, dan email untuk verifikasi order.</span>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-slate-900 text-white font-black text-[11px] flex items-center justify-center shrink-0 mt-0.5">
                      3
                    </div>
                    <div>
                      <span className="font-bold text-slate-900 block">Pilih Paket &amp; Pantau dari Ruang Tunggu</span>
                      <span className="text-slate-500 text-[11px]">Sistem kasir dan teknisi otomatis menerima data mobil Anda.</span>
                    </div>
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-200">
                  <button
                    onClick={() => navigate("/login")}
                    className="w-full py-3 px-4 rounded-full bg-slate-900 text-white text-xs font-bold hover:bg-slate-800 transition flex items-center justify-center gap-2 shadow-sm cursor-pointer"
                  >
                    <span>Buka Portal Mandiri</span>
                    <HiOutlineExternalLink className="text-sm" />
                  </button>
                </div>
              </div>

            </div>
          </div>

        </div>
      </section>

      {/* 4. Services Catalog */}
      <section id="services" className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-2xl mx-auto mb-14">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-100 border border-slate-200 text-[10px] font-bold text-slate-700 uppercase tracking-wider mb-3">
              <HiOutlineShieldCheck className="text-sm text-slate-900" />
              <span>Menu Detailing Eksklusif</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
              Pilihan Layanan &amp; Paket Perawatan
            </h2>
            <p className="text-slate-500 text-xs sm:text-sm mt-2">
              Dikerjakan oleh teknisi bersertifikasi dengan chemical dan peralatan standar auto-detailing internasional.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((srv) => (
              <div
                key={srv.id}
                className="bg-white rounded-3xl border border-slate-200/80 p-5 shadow-sm hover:shadow-md transition flex flex-col justify-between"
              >
                <div>
                  <div className="relative rounded-2xl overflow-hidden aspect-[16/10] bg-slate-100 mb-4 border border-slate-100">
                    <img
                      src={srv.image}
                      alt={srv.name}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-2.5 right-2.5 px-2.5 py-1 rounded-full bg-slate-900/80 backdrop-blur-sm text-white text-[10px] font-bold flex items-center gap-1">
                      <HiOutlineClock className="text-xs" />
                      <span>{srv.duration}</span>
                    </div>
                  </div>

                  <div className="text-[10px] font-bold uppercase tracking-widest text-slate-400">
                    {srv.category}
                  </div>
                  <h3 className="text-base font-black text-slate-900 mt-1 leading-snug">
                    {srv.name}
                  </h3>
                  <p className="text-xs text-slate-500 mt-2 leading-relaxed">
                    {srv.description}
                  </p>

                  <div className="mt-4 pt-4 border-t border-slate-100 space-y-2">
                    {srv.features.map((ft, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-[11px] text-slate-600 font-medium">
                        <HiOutlineCheckCircle className="text-emerald-500 text-sm shrink-0" />
                        <span>{ft}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] text-slate-400 block font-bold">Mulai dari</span>
                    <span className="text-sm font-black text-slate-900">{srv.price}</span>
                  </div>
                  <Link
                    to="/portal"
                    className="px-4 py-2 rounded-full bg-slate-900 text-white text-[11px] font-bold hover:bg-slate-800 transition"
                  >
                    Pesan
                  </Link>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 5. Live Tracking Feature Highlight */}
      <section id="flow" className="py-20 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-xs text-slate-400 font-bold uppercase tracking-widest block mb-2">
              Transparansi Penuh
            </span>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight">
              Pantau Setiap Tahap Pengerjaan Mobil Anda
            </h2>
            <p className="text-slate-400 text-xs sm:text-sm mt-2">
              Tidak perlu berdiri menunggu di dekat area basah. Anda bisa bersantai di kafe atau ruang tunggu dan melihat progres secara langsung.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-slate-800/80 border border-slate-700/80 rounded-3xl p-6">
              <div className="text-xs font-mono font-bold text-slate-400 mb-2">TAHAP 01</div>
              <h3 className="text-base font-black mb-1">Check-in &amp; Antrean</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Nomor antrean dan data kendaraan Anda otomatis terdaftar ke layar monitor kasir.
              </p>
            </div>

            <div className="bg-slate-800/80 border border-slate-700/80 rounded-3xl p-6">
              <div className="text-xs font-mono font-bold text-sky-400 mb-2">TAHAP 02</div>
              <h3 className="text-base font-black mb-1">Pencucian Aktif</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Pembersihan menyeluruh mulai dari kolong kendaraan, roda, hingga foam wash pH balance.
              </p>
            </div>

            <div className="bg-slate-800/80 border border-slate-700/80 rounded-3xl p-6">
              <div className="text-xs font-mono font-bold text-amber-400 mb-2">TAHAP 03</div>
              <h3 className="text-base font-black mb-1">Detailing &amp; Finishing</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Pengeringan microfiber steril, vakum kabin, semir ban, dan quality check oleh staff.
              </p>
            </div>

            <div className="bg-slate-800/80 border border-slate-700/80 rounded-3xl p-6">
              <div className="text-xs font-mono font-bold text-emerald-400 mb-2">TAHAP 04</div>
              <h3 className="text-base font-black mb-1">Siap Diambil &amp; Invoice</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Notifikasi instan muncul di layar HP Anda. Faktur digital siap diunduh atau dibayar.
              </p>
            </div>
          </div>

        </div>
      </section>



      {/* 7. Footer */}
      <footer id="about" className="py-12 bg-white text-xs text-slate-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl bg-slate-900 flex items-center justify-center font-black text-white text-sm">
              A
            </div>
            <div>
              <span className="font-black text-slate-900 text-sm block">APEX Carwash &amp; Detailing</span>
              <span className="text-[10px] text-slate-400">Jl. Otomotif Raya No. 88, Jakarta Selatan</span>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-6 text-[11px] font-bold text-slate-600">
            <span className="flex items-center gap-1">
              <HiOutlineClock className="text-sm text-slate-400" />
              Buka Setiap Hari: 08.00 - 20.00 WIB
            </span>
            <span className="flex items-center gap-1">
              <HiOutlinePhone className="text-sm text-slate-400" />
              WhatsApp: +62 812-3456-7890
            </span>
          </div>

          <div className="text-[11px] text-slate-400">
            &copy; {new Date().getFullYear()} APEX Detailing Studio. All rights reserved.
          </div>
        </div>
      </footer>

    </div>
  );
};

export default LandingPage;
