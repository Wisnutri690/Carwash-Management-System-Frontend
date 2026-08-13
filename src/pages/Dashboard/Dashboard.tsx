import { useNavigate } from "react-router-dom";
import { HiOutlineLogout, HiOutlineUser, HiOutlineSparkles, HiOutlineTruck, HiOutlineClipboardList, HiOutlineCurrencyDollar } from "react-icons/hi";

const Dashboard = () => {
    const navigate = useNavigate();

    // 1. Ambil data admin dari localStorage
    const adminDataString = localStorage.getItem("admin");
    const admin = adminDataString ? JSON.parse(adminDataString) : { name: "Admin APEX", email: "admin@apexcarwash.com" };

    // 2. Fungsi Logout
    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("admin");
        navigate("/login", { replace: true });
    };

    return (
        <div className="min-h-screen bg-black text-white p-6 md:p-10 relative overflow-hidden">
            {/* Ambient Glow Effect */}
            <div className="absolute top-0 right-1/4 w-[400px] h-[400px] bg-purple-900/15 blur-[140px] pointer-events-none rounded-full" />

            {/* Header Bar */}
            <header className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-10 pb-6 border-b border-neutral-800/80">
                <div>
                    <h1 className="text-3xl font-extrabold tracking-[0.25em] text-white">
                        APEX<span className="text-purple-500">.</span>
                    </h1>
                    <p className="text-xs font-semibold uppercase tracking-[0.3em] text-purple-400">
                        Management System
                    </p>
                </div>

                <div className="flex items-center gap-4">
                    <div className="flex items-center gap-3 bg-neutral-900/80 border border-neutral-800 rounded-xl px-4 py-2">
                        <div className="w-8 h-8 rounded-lg bg-purple-900/40 border border-purple-500/30 flex items-center justify-center text-purple-400 font-bold">
                            <HiOutlineUser className="w-4 h-4" />
                        </div>
                        <div className="text-left">
                            <p className="text-xs font-bold text-white">{admin.name || "Admin APEX"}</p>
                            <p className="text-[10px] text-neutral-400">{admin.email}</p>
                        </div>
                    </div>

                    <button
                        onClick={handleLogout}
                        className="flex items-center gap-2 bg-neutral-900 hover:bg-rose-950/40 border border-neutral-800 hover:border-rose-500/50 text-neutral-300 hover:text-rose-400 px-4 py-2.5 rounded-xl transition-all font-semibold text-xs"
                    >
                        <HiOutlineLogout className="w-4 h-4" />
                        Logout
                    </button>
                </div>
            </header>

            {/* Welcome Banner */}
            <div className="mb-10 bg-neutral-950/90 border border-neutral-800/80 backdrop-blur-xl rounded-2xl p-8 shadow-2xl relative overflow-hidden">
                <div className="relative z-10">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-[0.2em] bg-purple-500/10 border border-purple-500/20 text-purple-400 mb-3">
                        <HiOutlineSparkles className="w-3.5 h-3.5" /> Welcome Back
                    </span>
                    <h2 className="text-2xl md:text-3xl font-extrabold text-white mb-2">
                        Selamat Datang, {admin.name || "Admin"}!
                    </h2>
                    <p className="text-neutral-400 text-sm max-w-xl">
                        Sistem manajemen operasional pencucian dan detailing kendaraan APEX siap digunakan.
                    </p>
                </div>
            </div>

            {/* Overview Cards Placeholder */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                <div className="bg-neutral-950/90 border border-neutral-800/80 backdrop-blur-xl rounded-2xl p-6 shadow-2xl hover:border-purple-500/40 transition-all">
                    <div className="flex items-center justify-between mb-4">
                        <span className="text-xs font-semibold uppercase tracking-wider text-neutral-400">Total Transaksi</span>
                        <div className="p-2.5 bg-purple-900/30 border border-purple-500/20 rounded-xl text-purple-400">
                            <HiOutlineClipboardList className="w-5 h-5" />
                        </div>
                    </div>
                    <p className="text-3xl font-extrabold text-white mb-1">0</p>
                    <p className="text-xs text-neutral-500">Order masuk hari ini</p>
                </div>

                <div className="bg-neutral-950/90 border border-neutral-800/80 backdrop-blur-xl rounded-2xl p-6 shadow-2xl hover:border-purple-500/40 transition-all">
                    <div className="flex items-center justify-between mb-4">
                        <span className="text-xs font-semibold uppercase tracking-wider text-neutral-400">Pendapatan</span>
                        <div className="p-2.5 bg-emerald-900/30 border border-emerald-500/20 rounded-xl text-emerald-400">
                            <HiOutlineCurrencyDollar className="w-5 h-5" />
                        </div>
                    </div>
                    <p className="text-3xl font-extrabold text-white mb-1">Rp 0</p>
                    <p className="text-xs text-neutral-500">Total estimasi omset</p>
                </div>

                <div className="bg-neutral-950/90 border border-neutral-800/80 backdrop-blur-xl rounded-2xl p-6 shadow-2xl hover:border-purple-500/40 transition-all">
                    <div className="flex items-center justify-between mb-4">
                        <span className="text-xs font-semibold uppercase tracking-wider text-neutral-400">Kendaraan</span>
                        <div className="p-2.5 bg-blue-900/30 border border-blue-500/20 rounded-xl text-blue-400">
                            <HiOutlineTruck className="w-5 h-5" />
                        </div>
                    </div>
                    <p className="text-3xl font-extrabold text-white mb-1">0</p>
                    <p className="text-xs text-neutral-500">Kendaraan terdaftar</p>
                </div>

                <div className="bg-neutral-950/90 border border-neutral-800/80 backdrop-blur-xl rounded-2xl p-6 shadow-2xl hover:border-purple-500/40 transition-all">
                    <div className="flex items-center justify-between mb-4">
                        <span className="text-xs font-semibold uppercase tracking-wider text-neutral-400">Layanan</span>
                        <div className="p-2.5 bg-amber-900/30 border border-amber-500/20 rounded-xl text-amber-400">
                            <HiOutlineSparkles className="w-5 h-5" />
                        </div>
                    </div>
                    <p className="text-3xl font-extrabold text-white mb-1">0</p>
                    <p className="text-xs text-neutral-500">Layanan cuci & detailing</p>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
