import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  getPublicServices,
  getMyActiveOrders,
  createCustomerOrder,
  getMyVehicles,
  addMyvehicles,
  updateMyVehicle,
  deleteMyVehicle,
  getMyOrderHistory,
  cancelMyOrder,
  getMyProfile,
  updateMyProfile,
} from "../../services/portalCustomer";
import type { Service } from "../../types/service";
import type { Vehicle } from "../../types/vehicle";
import type { Order } from "../../types/order";
import socket from "../../config/socket";
import { playNotificationDing, playSuccessChime, playWarningTone } from "../../utils/soundEffects";
import {
  HiOutlineSparkles,
  HiOutlineClock,
  HiOutlinePlus,
  HiOutlineTrash,
  HiOutlineReceiptTax,
  HiOutlineRefresh,
  HiOutlineLogout,
  HiOutlineLogin,
  HiOutlineChevronLeft,
  HiOutlineChevronRight,
  HiOutlineX,
  HiOutlineUser,
  HiOutlinePencilAlt,
  HiOutlinePhone,
  HiOutlineMail,
  HiCheck
} from "react-icons/hi";
import { createSnapPayment } from "../../services/snapCustomer";

declare global {
  interface Window {
    snap: any;
  }
}

const getCarArtwork = (vehicle?: { brand?: string; model?: string } | null): string => {
  if (!vehicle) return "/assets/cars/porsche_911.jpg";
  const name = `${vehicle.brand || ""} ${vehicle.model || ""}`.toLowerCase();

  if (name.includes("porsche") && (name.includes("taycan") || name.includes("turbo"))) {
    return "/assets/cars/porsche_taycan.jpg";
  }
  if (name.includes("porsche") || name.includes("911") || name.includes("gt3")) {
    return "/assets/cars/porsche_911.jpg";
  }
  if (name.includes("ferrari") || name.includes("sf90") || name.includes("roma")) {
    return "/assets/cars/ferrari_sf90.jpg";
  }
  if (name.includes("lambo") || name.includes("huracan") || name.includes("urus")) {
    return "/assets/cars/lamborghini_huracan.jpg";
  }
  if (name.includes("mclaren") || name.includes("720s")) {
    return "/assets/cars/mclaren_720s.jpg";
  }
  if (name.includes("bmw") || name.includes("m4") || name.includes("m8")) {
    return "/assets/cars/bmw_m4.jpg";
  }
  if (name.includes("nissan") || name.includes("gt-r") || name.includes("gtr")) {
    return "/assets/cars/nissan_gtr.jpg";
  }
  return "/assets/cars/porsche_911.jpg";
};

const CustomerPortal: React.FC = () => {
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState<"studio" | "history" | "profile">("studio");
  const [loading, setLoading] = useState<boolean>(true);

  const [customerToken, setCustomerToken] = useState<string | null>(
    localStorage.getItem("customerToken")
  );
  const [customerEmail, setCustomerEmail] = useState<string>(
    localStorage.getItem("customerEmail") || ""
  );

  const [services, setServices] = useState<Service[]>([]);
  const [selectedServices, setSelectedServices] = useState<{ [id: number]: number }>({});
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  const [selectedVehicleIndex, setSelectedVehicleIndex] = useState<number>(0);

  const [activeOrders, setActiveOrders] = useState<any[]>([]);
  const [orderHistory, setOrderHistory] = useState<Order[]>([]);
  const [profile, setProfile] = useState<any>(null);

  const [showAddVehicleModal, setShowAddVehicleModal] = useState<boolean>(false);
  const [newVehicleForm, setNewVehicleForm] = useState({
    plateNumber: "",
    brand: "",
    model: "",
    color: "",
  });

  const [editingVehicle, setEditingVehicle] = useState<Vehicle | null>(null);
  const [editVehicleForm, setEditVehicleForm] = useState({
    plateNumber: "",
    brand: "",
    model: "",
    color: "",
    year: "",
  });

  const [isEditingProfile, setIsEditingProfile] = useState<boolean>(false);
  const [profileForm, setProfileForm] = useState<{ name: string; phone: string }>({
    name: "",
    phone: "",
  });
  const [isSavingProfile, setIsSavingProfile] = useState<boolean>(false);

  const [selectedInvoiceOrder, setSelectedInvoiceOrder] = useState<any | null>(null);
  const [payingOrderId, setPayingOrderId] = useState<number | null>(null);

  const loadData = async () => {
    try {
      setLoading(true);
      const serviceData = await getPublicServices();
      setServices(serviceData);

      if (customerToken) {
        const [vehicleData, activeData, historyData, profileData] = await Promise.all([
          getMyVehicles().catch(() => []),
          getMyActiveOrders().catch(() => []),
          getMyOrderHistory().catch(() => []),
          getMyProfile().catch(() => null),
        ]);
        setVehicles(vehicleData);
        setActiveOrders(activeData);
        setOrderHistory(historyData);
        if (profileData) {
          setProfile(profileData);
          setProfileForm({
            name: profileData.name || "",
            phone: profileData.phone || "",
          });
        }
      }
    } catch (err) {
      console.error("Gagal memuat data:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, [customerToken]);

  useEffect(() => {
    const handleStatusUpdate = (updatedOrder?: any) => {
      const token = localStorage.getItem("customerToken");
      if (token) {
        getMyActiveOrders()
          .then((data) => setActiveOrders(data))
          .catch((err) => console.error("Error fetching active orders:", err));
        getMyOrderHistory()
          .then((data) => setOrderHistory(data))
          .catch((err) => console.error("Error fetching order history:", err));
      }

      // Suara notifikasi perubahan status untuk customer
      if (updatedOrder?.status === "COMPLETED") {
        playSuccessChime();
      } else if (updatedOrder?.status === "IN_PROGRESS") {
        playNotificationDing();
      } else if (updatedOrder?.status === "CANCELLED") {
        playWarningTone();
      }
    };

    socket.on("ORDER_STATUS_UPDATED", handleStatusUpdate);
    return () => {
      socket.off("ORDER_STATUS_UPDATED", handleStatusUpdate);
    };
  }, []);

  const currentVehicle = vehicles[selectedVehicleIndex] || null;

  const currentOrder =
    activeOrders.find(
      (o) => currentVehicle && Number(o.vehicleId) === Number(currentVehicle.id)
    ) ||
    activeOrders[0] ||
    null;

  const toggleService = (serviceId: number) => {
    setSelectedServices((prev) => {
      const updated = { ...prev };
      if (updated[serviceId]) {
        delete updated[serviceId];
      } else {
        updated[serviceId] = 1;
      }
      return updated;
    });
  };

  const calculateTotal = () => {
    return Object.entries(selectedServices).reduce((total, [id, qty]) => {
      const s = services.find((srv) => Number(srv.id) === Number(id));
      return total + (s ? Number(s.price) * qty : 0);
    }, 0);
  };

  const handleCheckout = async () => {
    if (!customerToken) {
      navigate("/login");
      return;
    }
    if (!currentVehicle) {
      alert("Silakan daftarkan kendaraan terlebih dahulu");
      setShowAddVehicleModal(true);
      return;
    }

    const servicePayload = Object.entries(selectedServices).map(([id, quantity]) => ({
      serviceId: Number(id),
      quantity,
    }));

    if (servicePayload.length === 0) {
      alert("Pilih minimal satu layanan cuci");
      return;
    }

    try {
      await createCustomerOrder({
        vehicleId: Number(currentVehicle.id),
        services: servicePayload,
      });
      alert("Pesanan cuci berhasil dibuat dan masuk antrean");
      setSelectedServices({});
      loadData();
    } catch (err: any) {
      alert(err.response?.data?.message || "Gagal membuat pesanan");
    }
  };

  const handlePayOrder = async (orderId: number | string) => {
    try {
      setPayingOrderId(Number(orderId));
      const res = await createSnapPayment(orderId);
      const token = res.data?.token;
      if (!token) {
        alert("Token pembayaran tidak ditemukan dari Midtrans");
        return;
      }
      if (window.snap) {
        window.snap.pay(token, {
          onSuccess: () => {
            alert("Pembayaran berhasil!");
            loadData();
          },
          onPending: () => {
            alert("Silakan selesaikan pembayaran Anda");
            loadData();
          },
          onError: () => {
            alert("Pembayaran gagal");
          },
          onClose: () => {},
        });
      } else {
        alert("Midtrans Snap belum siap. Silakan refresh halaman");
      }
    } catch (err: any) {
      alert(err.response?.data?.message || "Gagal memproses pembayaran");
    } finally {
      setPayingOrderId(null);
    }
  };

  const handleCancelOrder = async (orderId: number | string) => {
    if (!window.confirm("Batalkan antrean cuci ini?")) return;
    try {
      await cancelMyOrder(orderId);
      alert("Antrean berhasil dibatalkan");
      loadData();
    } catch (err: any) {
      alert(err.response?.data?.message || "Gagal membatalkan antrean");
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("customerToken");
    localStorage.removeItem("token");
    localStorage.removeItem("customerEmail");
    setCustomerToken(null);
    setCustomerEmail("");
    setActiveOrders([]);
    setVehicles([]);
    setProfile(null);
    navigate("/login");
  };

  const handleAddVehicleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await addMyvehicles(newVehicleForm);
      setShowAddVehicleModal(false);
      setNewVehicleForm({ plateNumber: "", brand: "", model: "", color: "" });
      const vList = await getMyVehicles();
      setVehicles(vList);
      setSelectedVehicleIndex(vList.length - 1);
      alert("Kendaraan berhasil ditambahkan");
      loadData();
    } catch (err: any) {
      alert(err.response?.data?.message || "Gagal menambah kendaraan");
    }
  };

  const handleOpenEditVehicle = (v: Vehicle) => {
    setEditingVehicle(v);
    setEditVehicleForm({
      plateNumber: v.plateNumber,
      brand: v.brand,
      model: v.model,
      color: v.color || "",
      year: v.year ? String(v.year) : "",
    });
  };

  const handleUpdateVehicleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingVehicle) return;
    try {
      await updateMyVehicle(editingVehicle.id, {
        plateNumber: editVehicleForm.plateNumber.trim().toUpperCase(),
        brand: editVehicleForm.brand.trim(),
        model: editVehicleForm.model.trim(),
        color: editVehicleForm.color.trim() || undefined,
        year: editVehicleForm.year ? parseInt(editVehicleForm.year, 10) : undefined,
      });
      alert("Data kendaraan berhasil diperbarui");
      setEditingVehicle(null);
      const vList = await getMyVehicles();
      setVehicles(vList);
      loadData();
    } catch (err: any) {
      alert(err.response?.data?.message || "Gagal memperbarui kendaraan");
    }
  };

  const handleDeleteVehicle = async (id: number | string) => {
    if (!window.confirm("Hapus kendaraan ini dari daftar Anda?")) return;
    try {
      await deleteMyVehicle(id);
      alert("Kendaraan berhasil dihapus");
      const vList = await getMyVehicles();
      setVehicles(vList);
      setSelectedVehicleIndex(0);
      loadData();
    } catch (err: any) {
      alert(err.response?.data?.message || "Gagal menghapus kendaraan");
    }
  };

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSavingProfile(true);
    try {
      await updateMyProfile(profileForm);
      alert("Profil berhasil diperbarui");
      setIsEditingProfile(false);
      const updated = await getMyProfile();
      setProfile(updated);
    } catch (err: any) {
      alert(err.response?.data?.message || "Gagal memperbarui profil");
    } finally {
      setIsSavingProfile(false);
    }
  };

  const getStepProgress = (status: string) => {
    switch (status) {
      case "WAITING":
        return 1;
      case "PROCESS":
      case "WASHING":
        return 2;
      case "DETAILING":
      case "DRYING":
        return 3;
      case "COMPLETED":
        return 4;
      default:
        return 1;
    }
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-900 font-sans flex flex-col relative pb-28 selection:bg-slate-900 selection:text-white">
      
      {/* 1. Header Bar */}
      <header className="sticky top-0 z-30 bg-white/90 backdrop-blur-md border-b border-slate-200/80 px-4 sm:px-8 py-3.5">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-2xl bg-slate-900 flex items-center justify-center font-black text-white text-base shadow-sm">
              A
            </div>
            <div>
              <div className="font-black text-base tracking-tight text-slate-900 flex items-center gap-2">
                <span>APEX Studio</span>
                {customerToken ? (
                  <span className="text-[11px] font-mono text-slate-400 font-semibold">
                    {profile?.name || customerEmail}
                  </span>
                ) : null}
              </div>
              <div className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">
                Digital Customer Portal
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={loadData}
              className="w-9 h-9 rounded-full bg-white border border-slate-200 flex items-center justify-center text-slate-600 hover:text-slate-900 hover:bg-slate-50 transition shadow-sm"
              title="Refresh Data"
            >
              <HiOutlineRefresh className={`w-4 h-4 ${loading ? "animate-spin text-slate-900" : ""}`} />
            </button>

            {customerToken ? (
              <button
                onClick={handleLogout}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 text-xs font-bold transition"
                title="Keluar Akun"
              >
                <HiOutlineLogout className="w-4 h-4" />
                <span className="hidden sm:inline">Keluar</span>
              </button>
            ) : (
              <button
                onClick={() => navigate("/login")}
                className="flex items-center gap-1.5 px-4 py-2 rounded-full bg-slate-900 text-white text-xs font-bold hover:bg-slate-800 transition shadow-sm"
              >
                <HiOutlineLogin className="w-4 h-4" />
                <span>Masuk / Daftar</span>
              </button>
            )}
          </div>
        </div>
      </header>

      {/* 2. Main Content Area */}
      <main className="flex-1 max-w-6xl w-full mx-auto p-4 sm:p-6 lg:p-8">
        
        {/* TAB 1: STUDIO (HOME, ORDER & LIVE TRACKING) */}
        {activeTab === "studio" && (
          <div className="space-y-4 sm:space-y-6">
            
            {/* 1. Compact Studio Vehicle Header */}
            <div className="bg-white border border-slate-200/90 rounded-3xl p-4 sm:p-6 shadow-sm space-y-3.5">
              {/* Top Row: Vehicle Switcher & Details */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-center gap-2.5 flex-wrap">
                  {currentVehicle && (
                    <span className="bg-slate-900 text-white font-mono text-xs sm:text-sm font-black px-3 py-1 rounded-full shadow-sm">
                      {currentVehicle.plateNumber}
                    </span>
                  )}
                  <h2 className="text-sm sm:text-base font-black text-slate-900">
                    {currentVehicle ? `${currentVehicle.brand} ${currentVehicle.model}` : "Daftarkan Kendaraan"}
                  </h2>
                  <span className="text-[10px] font-bold text-slate-400">
                    {currentVehicle?.color || "Studio Finish"}
                  </span>
                </div>

                {/* Quick Vehicle Switcher Pills */}
                <div className="flex items-center gap-1.5 overflow-x-auto py-0.5 max-w-full">
                  {vehicles.map((v, idx) => (
                    <button
                      key={v.id}
                      type="button"
                      onClick={() => setSelectedVehicleIndex(idx)}
                      className={`text-[11px] font-bold px-3 py-1 rounded-full transition whitespace-nowrap shrink-0 cursor-pointer ${
                        selectedVehicleIndex === idx
                          ? "bg-slate-900 text-white"
                          : "bg-slate-100 hover:bg-slate-200 text-slate-600"
                      }`}
                    >
                      {v.brand} • {v.plateNumber}
                    </button>
                  ))}
                  <button
                    type="button"
                    onClick={() => setShowAddVehicleModal(true)}
                    className="text-[11px] font-bold px-2.5 py-1 rounded-full border border-dashed border-slate-300 hover:border-slate-800 text-slate-600 transition flex items-center gap-1 shrink-0 cursor-pointer"
                  >
                    <HiOutlinePlus className="w-3.5 h-3.5" />
                    <span>Mobil</span>
                  </button>
                </div>
              </div>

              {/* Panoramic Studio Frame */}
              <div className="relative rounded-2xl overflow-hidden h-36 sm:h-44 w-full bg-slate-950 border border-slate-800 shadow-sm">
                <img
                  src={getCarArtwork(currentVehicle)}
                  alt={currentVehicle ? `${currentVehicle.brand} ${currentVehicle.model}` : "APEX Showcase Vehicle"}
                  className="w-full h-full object-cover"
                />

                {vehicles.length > 1 && (
                  <div className="absolute top-1/2 -translate-y-1/2 left-2 right-2 flex justify-between pointer-events-none">
                    <button
                      type="button"
                      onClick={() => setSelectedVehicleIndex((prev) => (prev > 0 ? prev - 1 : vehicles.length - 1))}
                      className="pointer-events-auto w-7 h-7 rounded-full bg-slate-900/80 hover:bg-slate-900 text-white flex items-center justify-center backdrop-blur-sm border border-slate-700 transition cursor-pointer"
                    >
                      <HiOutlineChevronLeft className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setSelectedVehicleIndex((prev) => (prev < vehicles.length - 1 ? prev + 1 : 0))}
                      className="pointer-events-auto w-7 h-7 rounded-full bg-slate-900/80 hover:bg-slate-900 text-white flex items-center justify-center backdrop-blur-sm border border-slate-700 transition cursor-pointer"
                    >
                      <HiOutlineChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* IF ACTIVE ORDER EXISTS: LIVE REAL-TIME TRACKER */}
            {currentOrder ? (
              <div className="bg-white border border-slate-200/90 rounded-3xl p-4 sm:p-6 shadow-sm space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3.5 border-b border-slate-100">
                  <div>
                    <div className="flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-emerald-600" />
                      <span className="text-[10px] font-bold text-emerald-800 uppercase tracking-wider">
                        Live Tracking
                      </span>
                    </div>
                    <h3 className="text-base sm:text-lg font-black text-slate-900 tracking-tight mt-0.5">
                      Status: {currentOrder.status}
                    </h3>
                    <p className="text-[11px] text-slate-400">
                      Order #{currentOrder.id} • Dibuat {new Date(currentOrder.createdAt).toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" })} WIB
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    {currentOrder.paymentStatus !== "PAID" && (
                      <button
                        onClick={() => handlePayOrder(currentOrder.id)}
                        disabled={payingOrderId === currentOrder.id}
                        className="px-4 py-2 rounded-full bg-slate-900 text-white text-xs font-bold hover:bg-slate-800 transition shadow-sm cursor-pointer"
                      >
                        {payingOrderId === currentOrder.id ? "Memproses..." : "Bayar Non-Tunai"}
                      </button>
                    )}
                    {currentOrder.status === "WAITING" && (
                      <button
                        onClick={() => handleCancelOrder(currentOrder.id)}
                        className="px-3.5 py-2 rounded-full border border-rose-200 text-rose-600 text-xs font-bold hover:bg-rose-50 transition cursor-pointer"
                      >
                        Batalkan
                      </button>
                    )}
                  </div>
                </div>

                {/* 4-Step Visual Progress Bar */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                  {[
                    { step: 1, label: "Antrean", desc: "Masuk monitor kasir" },
                    { step: 2, label: "Pencucian", desc: "Foam wash aktif" },
                    { step: 3, label: "Detailing", desc: "Kering & kabin" },
                    { step: 4, label: "Selesai", desc: "Siap diambil" },
                  ].map((st) => {
                    const currentStepNum = getStepProgress(currentOrder.status);
                    const isPassed = currentStepNum >= st.step;
                    const isCurrent = currentStepNum === st.step;

                    return (
                      <div
                        key={st.step}
                        className={`p-3 rounded-2xl border transition ${
                          isCurrent
                            ? "border-slate-900 bg-slate-50 shadow-sm"
                            : isPassed
                            ? "border-slate-200 bg-white"
                            : "border-slate-100 bg-slate-50/40 opacity-50"
                        }`}
                      >
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-[10px] font-mono font-bold text-slate-400">
                            0{st.step}
                          </span>
                          {isPassed && <HiCheck className="w-3.5 h-3.5 text-emerald-600" />}
                        </div>
                        <div className="text-xs font-black text-slate-900">{st.label}</div>
                        <div className="text-[10px] text-slate-500 mt-0.5">{st.desc}</div>
                      </div>
                    );
                  })}
                </div>

                {/* Order Summary */}
                <div className="bg-slate-50 p-3.5 rounded-2xl border border-slate-200/80 flex items-center justify-between text-xs">
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
                      Paket Dipesan
                    </span>
                    <span className="font-bold text-slate-800">
                      {currentOrder.orderItems?.map((it: any) => it.service?.name).join(", ") || "Paket Cuci APEX"}
                    </span>
                  </div>
                  <div className="text-right">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
                      Total
                    </span>
                    <span className="text-sm font-black text-slate-900">
                      Rp {Number(currentOrder.totalPrice).toLocaleString("id-ID")}
                    </span>
                  </div>
                </div>
              </div>
            ) : (
              /* IF NO ACTIVE ORDER: COMPACT 2-COLUMN SERVICES GRID */
              <div className="bg-white border border-slate-200/90 rounded-3xl p-4 sm:p-6 shadow-sm space-y-3.5">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-sm sm:text-base font-black text-slate-900 tracking-tight">
                      Pilih Paket Layanan
                    </h3>
                    <p className="text-[11px] text-slate-400">
                      Pilih satu atau beberapa paket cuci untuk mobil Anda
                    </p>
                  </div>
                  {Object.keys(selectedServices).length > 0 && (
                    <span className="text-[10px] font-bold text-slate-900 bg-slate-100 px-2.5 py-1 rounded-full">
                      {Object.keys(selectedServices).length} Terpilih
                    </span>
                  )}
                </div>

                {/* Dense 2-Column Mobile Grid */}
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2.5 sm:gap-3">
                  {services.map((srv) => {
                    const isSelected = !!selectedServices[Number(srv.id)];

                    return (
                      <div
                        key={srv.id}
                        onClick={() => toggleService(Number(srv.id))}
                        className={`p-3 rounded-2xl border transition cursor-pointer flex flex-col justify-between select-none ${
                          isSelected
                            ? "border-slate-900 bg-slate-50 ring-1 ring-slate-900 shadow-sm"
                            : "border-slate-200 hover:border-slate-300 bg-white"
                        }`}
                      >
                        <div>
                          <div className="flex items-start justify-between gap-1.5 mb-1.5">
                            <span className="text-[10px] font-bold text-slate-400 flex items-center gap-1">
                              <HiOutlineClock className="w-3 h-3" />
                              {srv.duration || 45}m
                            </span>
                            <div
                              className={`w-4 h-4 rounded-full border flex items-center justify-center shrink-0 ${
                                isSelected
                                  ? "bg-slate-900 border-slate-900 text-white"
                                  : "border-slate-300 bg-white"
                              }`}
                            >
                              {isSelected && <HiCheck className="w-2.5 h-2.5" />}
                            </div>
                          </div>

                          <h4 className="text-xs font-black text-slate-900 leading-snug line-clamp-2">
                            {srv.name}
                          </h4>
                        </div>

                        <div className="mt-3 pt-2 border-t border-slate-100 text-right">
                          <span className="text-xs font-black text-slate-900 block">
                            Rp {Number(srv.price).toLocaleString("id-ID")}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

          </div>
        )}

        {/* TAB 2: RIWAYAT TRANSAKSI */}
        {activeTab === "history" && (
          <div className="bg-white border border-slate-200/90 rounded-[2.5rem] p-6 sm:p-8 shadow-sm space-y-6">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400 block mb-1">
                Catatan Transaksi
              </span>
              <h3 className="text-xl font-black text-slate-900 tracking-tight">
                Riwayat Pengerjaan &amp; Faktur
              </h3>
              <p className="text-xs text-slate-500 mt-1">
                Daftar perawatan mobil yang telah selesai dilakukan di APEX Detailing Studio.
              </p>
            </div>

            <div className="divide-y divide-slate-100">
              {orderHistory.length > 0 ? (
                orderHistory.map((ord) => (
                  <div key={ord.id} className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-mono font-black text-slate-900">
                          #{ord.id}
                        </span>
                        <span className="font-mono text-slate-500 font-bold">
                          {ord.vehicle ? ord.vehicle.plateNumber : "-"}
                        </span>
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-slate-100 text-slate-700">
                          {ord.status}
                        </span>
                      </div>
                      <p className="text-slate-500 mt-1 text-[11px]">
                        {new Date(ord.createdAt).toLocaleDateString("id-ID", {
                          day: "numeric",
                          month: "long",
                          year: "numeric",
                        })}
                      </p>
                    </div>

                    <div className="flex items-center gap-4 justify-between sm:justify-end">
                      <div className="text-right">
                        <span className="font-black text-sm text-slate-900 block">
                          Rp {Number(ord.totalPrice).toLocaleString("id-ID")}
                        </span>
                        <span className={`text-[10px] font-bold uppercase ${
                          ord.paymentStatus === "PAID" ? "text-emerald-600" : "text-amber-600"
                        }`}>
                          {ord.paymentStatus === "PAID" ? "Lunas" : "Belum Bayar"}
                        </span>
                      </div>

                      <button
                        onClick={() => setSelectedInvoiceOrder(ord)}
                        className="px-3.5 py-1.5 rounded-full border border-slate-200 hover:border-slate-900 text-slate-800 text-[11px] font-bold transition flex items-center gap-1"
                      >
                        <HiOutlineReceiptTax className="w-3.5 h-3.5" />
                        <span>Faktur</span>
                      </button>
                    </div>
                  </div>
                ))
              ) : (
                <div className="py-12 text-center text-xs text-slate-400">
                  Belum ada riwayat transaksi yang tercatat.
                </div>
              )}
            </div>
          </div>
        )}

        {/* TAB 3: PROFIL & GARASI KENDARAAN */}
        {activeTab === "profile" && (
          <div className="space-y-6">
            
            {/* Customer Info Card */}
            <div className="bg-white border border-slate-200/90 rounded-[2.5rem] p-6 sm:p-8 shadow-sm">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-100">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-2xl bg-slate-900 text-white font-black text-xl flex items-center justify-center shadow-sm">
                    {profile?.name ? profile.name.charAt(0).toUpperCase() : "A"}
                  </div>
                  <div>
                    <h3 className="text-lg font-black text-slate-900 tracking-tight">
                      {profile?.name || "Customer APEX"}
                    </h3>
                    <p className="text-xs text-slate-400 font-medium">
                      Member Loyalitas APEX Carwash
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => setIsEditingProfile(!isEditingProfile)}
                  className="px-4 py-2 rounded-full border border-slate-200 hover:border-slate-900 text-slate-800 text-xs font-bold transition flex items-center gap-1.5 self-start sm:self-center"
                >
                  <HiOutlinePencilAlt className="w-4 h-4" />
                  <span>{isEditingProfile ? "Tutup Form" : "Edit Profil"}</span>
                </button>
              </div>

              {isEditingProfile ? (
                <form onSubmit={handleSaveProfile} className="pt-6 space-y-4 max-w-md">
                  <div>
                    <label className="text-xs font-bold text-slate-700 block mb-1">
                      Nama Lengkap
                    </label>
                    <input
                      type="text"
                      value={profileForm.name}
                      onChange={(e) => setProfileForm({ ...profileForm, name: e.target.value })}
                      required
                      className="w-full text-xs p-3 rounded-2xl border border-slate-200 outline-none focus:border-slate-900"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-bold text-slate-700 block mb-1">
                      Nomor WhatsApp
                    </label>
                    <input
                      type="text"
                      value={profileForm.phone}
                      onChange={(e) => setProfileForm({ ...profileForm, phone: e.target.value })}
                      required
                      className="w-full text-xs p-3 rounded-2xl border border-slate-200 outline-none focus:border-slate-900"
                    />
                  </div>

                  <div className="flex gap-2 pt-2">
                    <button
                      type="submit"
                      disabled={isSavingProfile}
                      className="px-5 py-2.5 rounded-full bg-slate-900 text-white text-xs font-bold hover:bg-slate-800 transition"
                    >
                      {isSavingProfile ? "Menyimpan..." : "Simpan Perubahan"}
                    </button>
                  </div>
                </form>
              ) : (
                <div className="pt-6 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                  <div className="flex items-center gap-3 p-3.5 rounded-2xl bg-slate-50 border border-slate-100">
                    <HiOutlineMail className="w-5 h-5 text-slate-400 shrink-0" />
                    <div>
                      <span className="text-[10px] text-slate-400 font-bold block">Email Terdaftar</span>
                      <span className="font-semibold text-slate-800">{profile?.email || customerEmail}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 p-3.5 rounded-2xl bg-slate-50 border border-slate-100">
                    <HiOutlinePhone className="w-5 h-5 text-slate-400 shrink-0" />
                    <div>
                      <span className="text-[10px] text-slate-400 font-bold block">Nomor WhatsApp</span>
                      <span className="font-semibold text-slate-800">{profile?.phone || "-"}</span>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Garage Management Card */}
            <div className="bg-white border border-slate-200/90 rounded-[2.5rem] p-6 sm:p-8 shadow-sm space-y-4">
              <div className="flex items-center justify-between pb-4 border-b border-slate-100">
                <div>
                  <h3 className="text-lg font-black text-slate-900 tracking-tight">
                    Garasi Mobil Terdaftar
                  </h3>
                  <p className="text-xs text-slate-400">
                    Kelola data kendaraan Anda untuk kemudahan pemesanan antrean berikutnya.
                  </p>
                </div>
                <button
                  onClick={() => setShowAddVehicleModal(true)}
                  className="px-4 py-2 rounded-full bg-slate-900 text-white text-xs font-bold hover:bg-slate-800 transition flex items-center gap-1.5"
                >
                  <HiOutlinePlus className="w-4 h-4" />
                  <span>Tambah Mobil</span>
                </button>
              </div>

              <div className="divide-y divide-slate-100">
                {vehicles.map((v) => (
                  <div key={v.id} className="py-3.5 flex items-center justify-between text-xs">
                    <div>
                      <div className="font-black text-slate-900 text-sm">{v.brand} {v.model}</div>
                      <div className="text-[11px] font-mono text-slate-400">{v.plateNumber} • {v.color || "Standar"}</div>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleOpenEditVehicle(v)}
                        className="px-3 py-1.5 rounded-full border border-slate-200 hover:border-slate-900 text-slate-700 text-xs font-bold transition"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDeleteVehicle(v.id)}
                        className="p-1.5 rounded-full text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition"
                        title="Hapus Mobil"
                      >
                        <HiOutlineTrash className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        )}

      </main>

      {/* 3. Bottom 3-Tab Navigation Bar */}
      <div className="fixed bottom-4 left-0 right-0 z-40 flex justify-center px-4 pointer-events-none">
        <nav className="pointer-events-auto bg-slate-900/95 backdrop-blur-md text-white border border-slate-800 rounded-full px-4 py-2 shadow-xl flex items-center gap-2 sm:gap-4">
          <button
            onClick={() => setActiveTab("studio")}
            className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold transition ${
              activeTab === "studio"
                ? "bg-white text-slate-900 shadow-sm"
                : "text-slate-400 hover:text-white"
            }`}
          >
            <HiOutlineSparkles className="w-4 h-4" />
            <span>Studio Cuci</span>
          </button>

          <button
            onClick={() => setActiveTab("history")}
            className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold transition ${
              activeTab === "history"
                ? "bg-white text-slate-900 shadow-sm"
                : "text-slate-400 hover:text-white"
            }`}
          >
            <HiOutlineReceiptTax className="w-4 h-4" />
            <span>Riwayat</span>
          </button>

          <button
            onClick={() => setActiveTab("profile")}
            className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold transition ${
              activeTab === "profile"
                ? "bg-white text-slate-900 shadow-sm"
                : "text-slate-400 hover:text-white"
            }`}
          >
            <HiOutlineUser className="w-4 h-4" />
            <span>Profil Saya</span>
          </button>
        </nav>
      </div>

      {/* STICKY BOTTOM CHECKOUT BAR (WHEN SERVICES ARE SELECTED IN STUDIO) */}
      {activeTab === "studio" && !currentOrder && Object.keys(selectedServices).length > 0 && (
        <div className="fixed bottom-20 left-0 right-0 z-40 flex justify-center px-4 pointer-events-none">
          <div className="pointer-events-auto max-w-md w-full bg-slate-900 text-white rounded-2xl p-3 sm:p-3.5 shadow-2xl border border-slate-800 flex items-center justify-between gap-3">
            <div>
              <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">
                {Object.keys(selectedServices).length} Layanan Terpilih
              </span>
              <span className="text-sm sm:text-base font-black">
                Rp {calculateTotal().toLocaleString("id-ID")}
              </span>
            </div>
            <button
              onClick={handleCheckout}
              className="px-5 py-2.5 rounded-xl bg-white text-slate-900 text-xs font-bold hover:bg-slate-100 transition shadow-sm flex items-center gap-1.5 shrink-0 cursor-pointer"
            >
              <span>Pesan Antrean</span>
              <HiOutlineChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* MODAL: TAMBAH KENDARAAN */}
      {showAddVehicleModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 max-w-md w-full shadow-2xl space-y-4">
            <div className="flex justify-between items-center pb-3 border-b border-slate-100">
              <h3 className="text-lg font-black text-slate-900">Tambah Kendaraan Baru</h3>
              <button
                onClick={() => setShowAddVehicleModal(false)}
                className="text-slate-400 hover:text-slate-700"
              >
                <HiOutlineX className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAddVehicleSubmit} className="space-y-3.5 text-xs">
              <div>
                <label className="font-bold text-slate-700 block mb-1">Nomor Plat Mobil</label>
                <input
                  type="text"
                  placeholder="Contoh: B 1234 APX"
                  required
                  value={newVehicleForm.plateNumber}
                  onChange={(e) => setNewVehicleForm({ ...newVehicleForm, plateNumber: e.target.value.toUpperCase() })}
                  className="w-full p-3 rounded-2xl border border-slate-200 font-mono font-bold outline-none focus:border-slate-900"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Merek</label>
                  <input
                    type="text"
                    placeholder="Porsche, BMW..."
                    required
                    value={newVehicleForm.brand}
                    onChange={(e) => setNewVehicleForm({ ...newVehicleForm, brand: e.target.value })}
                    className="w-full p-3 rounded-2xl border border-slate-200 outline-none focus:border-slate-900"
                  />
                </div>
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Model / Tipe</label>
                  <input
                    type="text"
                    placeholder="911, M4, Civic..."
                    required
                    value={newVehicleForm.model}
                    onChange={(e) => setNewVehicleForm({ ...newVehicleForm, model: e.target.value })}
                    className="w-full p-3 rounded-2xl border border-slate-200 outline-none focus:border-slate-900"
                  />
                </div>
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">Warna</label>
                <input
                  type="text"
                  placeholder="Hitam, Putih, Silver..."
                  value={newVehicleForm.color}
                  onChange={(e) => setNewVehicleForm({ ...newVehicleForm, color: e.target.value })}
                  className="w-full p-3 rounded-2xl border border-slate-200 outline-none focus:border-slate-900"
                />
              </div>

              <div className="flex justify-end gap-2 pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setShowAddVehicleModal(false)}
                  className="px-4 py-2 font-bold text-slate-500 hover:text-slate-800"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-full bg-slate-900 text-white font-bold hover:bg-slate-800 transition"
                >
                  Simpan Mobil
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL: EDIT KENDARAAN */}
      {editingVehicle && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 max-w-md w-full shadow-2xl space-y-4">
            <div className="flex justify-between items-center pb-3 border-b border-slate-100">
              <h3 className="text-lg font-black text-slate-900">Edit Data Mobil</h3>
              <button
                onClick={() => setEditingVehicle(null)}
                className="text-slate-400 hover:text-slate-700"
              >
                <HiOutlineX className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleUpdateVehicleSubmit} className="space-y-3.5 text-xs">
              <div>
                <label className="font-bold text-slate-700 block mb-1">Nomor Plat Mobil</label>
                <input
                  type="text"
                  required
                  value={editVehicleForm.plateNumber}
                  onChange={(e) => setEditVehicleForm({ ...editVehicleForm, plateNumber: e.target.value.toUpperCase() })}
                  className="w-full p-3 rounded-2xl border border-slate-200 font-mono font-bold outline-none focus:border-slate-900"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Merek</label>
                  <input
                    type="text"
                    required
                    value={editVehicleForm.brand}
                    onChange={(e) => setEditVehicleForm({ ...editVehicleForm, brand: e.target.value })}
                    className="w-full p-3 rounded-2xl border border-slate-200 outline-none focus:border-slate-900"
                  />
                </div>
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Model</label>
                  <input
                    type="text"
                    required
                    value={editVehicleForm.model}
                    onChange={(e) => setEditVehicleForm({ ...editVehicleForm, model: e.target.value })}
                    className="w-full p-3 rounded-2xl border border-slate-200 outline-none focus:border-slate-900"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setEditingVehicle(null)}
                  className="px-4 py-2 font-bold text-slate-500 hover:text-slate-800"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-full bg-slate-900 text-white font-bold hover:bg-slate-800 transition"
                >
                  Simpan Perubahan
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL: FAKTUR DIGITAL / INVOICE */}
      {selectedInvoiceOrder && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white border border-slate-200 rounded-3xl max-w-md w-full p-6 sm:p-8 shadow-2xl space-y-5">
            <div className="flex justify-between items-start pb-4 border-b border-slate-100">
              <div>
                <span className="text-[10px] font-mono font-bold tracking-widest text-slate-400 uppercase block">
                  FAKTUR PEMBAYARAN RESMI
                </span>
                <h3 className="text-xl font-black text-slate-900 tracking-tight mt-0.5">
                  APEX Carwash Studio
                </h3>
                <p className="text-xs font-mono font-bold text-slate-500 mt-1">
                  INV-{new Date(selectedInvoiceOrder.createdAt).toISOString().slice(0, 10).replace(/-/g, "")}-{selectedInvoiceOrder.id}
                </p>
              </div>
              <button
                onClick={() => setSelectedInvoiceOrder(null)}
                className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 flex items-center justify-center"
              >
                <HiOutlineX className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-2 text-xs bg-slate-50 p-4 rounded-2xl border border-slate-100">
              <div className="flex justify-between">
                <span className="text-slate-400">Kendaraan:</span>
                <span className="font-bold text-slate-900">
                  {selectedInvoiceOrder.vehicle ? `${selectedInvoiceOrder.vehicle.brand} ${selectedInvoiceOrder.vehicle.model}` : "-"} (
                  {selectedInvoiceOrder.vehicle ? selectedInvoiceOrder.vehicle.plateNumber : "-"})
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Status Pembayaran:</span>
                <span className="font-bold text-emerald-700">
                  {selectedInvoiceOrder.paymentStatus === "PAID" ? "Lunas" : "Belum Bayar"}
                </span>
              </div>
            </div>

            <div className="border-t border-b border-slate-100 py-3 space-y-2 text-xs">
              {selectedInvoiceOrder.orderItems?.map((it: any, idx: number) => (
                <div key={idx} className="flex justify-between items-center">
                  <div>
                    <span className="font-bold text-slate-900">{it.service?.name}</span>
                    <span className="text-slate-400 text-[11px] block">{it.quantity} x Rp {Number(it.price).toLocaleString("id-ID")}</span>
                  </div>
                  <span className="font-black text-slate-900">
                    Rp {Number(it.subtotal || it.price * it.quantity).toLocaleString("id-ID")}
                  </span>
                </div>
              ))}
            </div>

            <div className="flex justify-between items-baseline pt-1 text-xs">
              <span className="font-bold text-slate-700 text-sm">Total Dibayar:</span>
              <span className="text-xl font-black text-slate-900">
                Rp {Number(selectedInvoiceOrder.totalPrice).toLocaleString("id-ID")}
              </span>
            </div>

            <div className="pt-3 border-t border-slate-100 flex justify-end gap-2">
              <button
                onClick={() => setSelectedInvoiceOrder(null)}
                className="px-4 py-2 text-xs font-bold text-slate-500 hover:text-slate-800"
              >
                Tutup
              </button>
              <button
                onClick={() => window.print()}
                className="px-5 py-2.5 rounded-full bg-slate-900 text-white text-xs font-bold hover:bg-slate-800 transition"
              >
                Cetak Faktur
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default CustomerPortal;
