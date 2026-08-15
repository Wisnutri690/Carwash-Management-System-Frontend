// Mapping foto mobil & motor berdasarkan kata kunci Model / Brand
const VEHICLE_IMAGE_MAP: Record<string, string> = {
    // SUV & Offroad
    fortuner: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=600&q=80",
    pajero: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=600&q=80",
    crv: "https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?auto=format&fit=crop&w=600&q=80",
    hrv: "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=600&q=80",

    // Sedan & Sport
    civic: "https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?auto=format&fit=crop&w=600&q=80",
    camry: "https://images.unsplash.com/photo-1617788138017-80ad40651399?auto=format&fit=crop&w=600&q=80",
    bmw: "https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=600&q=80",
    mercedes: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&w=600&q=80",

    // MPV & Family Car
    innova: "https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?auto=format&fit=crop&w=600&q=80",
    alphard: "https://images.unsplash.com/photo-1542282088-72c9c27ed0cd?auto=format&fit=crop&w=600&q=80",
    avanza: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=600&q=80",
    xpander: "https://images.unsplash.com/photo-1502877338535-766e1452684a?auto=format&fit=crop&w=600&q=80",

    // Hatchback & City Car
    brio: "https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?auto=format&fit=crop&w=600&q=80",
    yaris: "https://images.unsplash.com/photo-1590362891991-f776e747a588?auto=format&fit=crop&w=600&q=80",

};

// Fallback image jika jenis kendaraan belum terdaftar
const DEFAULT_CAR_IMAGE = "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=600&q=80";

/**
 * Fungsi cerdas untuk menentukan foto kendaraan berdasarkan brand, model, dan tipe*/
export const getVehicleImage = (brand: string = "", model: string = "", type: string = ""): string => {
    const searchTarget = `${brand} ${model} ${type}`.toLowerCase();

    // 1. Cari kecocokan kata kunci di mapping
    for (const [keyword, imageUrl] of Object.entries(VEHICLE_IMAGE_MAP)) {
        if (searchTarget.includes(keyword)) {
            return imageUrl;
        }
    }
    return DEFAULT_CAR_IMAGE;
};

/**
 * Helper untuk memberikan badge warna kategori kendaraan*/
export const getVehicleTypeBadge = (type: string = "CAR") => {
    const t = type?.toUpperCase();
    switch (t) {
        case "SUV":
            return { label: "SUV", bg: "bg-emerald-500/10 text-emerald-400 border-emerald-500/30" };
        case "SEDAN":
            return { label: "SEDAN", bg: "bg-blue-500/10 text-blue-400 border-blue-500/30" };
        case "HATCHBACK":
            return { label: "HATCHBACK", bg: "bg-cyan-500/10 text-cyan-400 border-cyan-500/30" };
        case "MPV":
            return { label: "MPV", bg: "bg-purple-500/10 text-purple-400 border-purple-500/30" };
        default:
            return { label: t || "CAR", bg: "bg-purple-500/10 text-purple-400 border-purple-500/30" };
    }
};
