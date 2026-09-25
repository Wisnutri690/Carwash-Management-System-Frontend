// frontend/src/utils/soundEffects.ts

// Inisialisasi AudioContext browser (singleton)
let audioCtx: AudioContext | null = null;

const getAudioContext = (): AudioContext | null => {
  if (typeof window === "undefined") return null;

  if (!audioCtx) {
    const AudioContextClass =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (AudioContextClass) {
      audioCtx = new AudioContextClass();
    }
  }

  // Jika browser menangguhkan audio sebelum interaksi pertama user
  if (audioCtx && audioCtx.state === "suspended") {
    audioCtx.resume().catch(() => {
      // Menunggu interaksi klik pertama user
    });
  }

  return audioCtx;
};

/**
 * Suara "Ding" Notifikasi Lembut
 * Cocok untuk: Status berubah jadi IN_PROGRESS (mobil dipanggil/dicuci) atau Pesanan Baru Masuk di Kasir
 */
export const playNotificationDing = () => {
  try {
    const ctx = getAudioContext();
    if (!ctx) return;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = "sine";
    // Nada manis: frekuensi 880 Hz (A5) meluncur halus ke 1320 Hz (E6)
    osc.frequency.setValueAtTime(880, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(1320, ctx.currentTime + 0.12);

    // Fade out lembut agar suaranya elegan dan tidak menusuk telinga
    gain.gain.setValueAtTime(0.25, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.35);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start();
    osc.stop(ctx.currentTime + 0.35);
  } catch (err) {
    console.warn("Audio autoplay blocked or not supported:", err);
  }
};

/**
 * Suara Melodi Sukses Ceria
 * Cocok untuk: Status berubah jadi COMPLETED (mobil selesai dicuci)
 */
export const playSuccessChime = () => {
  try {
    const ctx = getAudioContext();
    if (!ctx) return;

    // Arpeggio 3 nada beruntun naik (C5 -> E5 -> G5)
    const notes = [523.25, 659.25, 783.99];

    notes.forEach((freq, index) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const startTime = ctx.currentTime + index * 0.1;

      osc.type = "triangle";
      osc.frequency.setValueAtTime(freq, startTime);

      gain.gain.setValueAtTime(0.2, startTime);
      gain.gain.exponentialRampToValueAtTime(0.001, startTime + 0.35);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(startTime);
      osc.stop(startTime + 0.35);
    });
  } catch (err) {
    console.warn("Audio autoplay blocked or not supported:", err);
  }
};

/**
 * Suara Nada Peringatan Lembut
 * Cocok untuk: Status CANCELLED (pesanan dibatalkan)
 */
export const playWarningTone = () => {
  try {
    const ctx = getAudioContext();
    if (!ctx) return;

    const notes = [440, 349.23]; // Nada menurun (A4 -> F4)

    notes.forEach((freq, index) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const startTime = ctx.currentTime + index * 0.12;

      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, startTime);

      gain.gain.setValueAtTime(0.2, startTime);
      gain.gain.exponentialRampToValueAtTime(0.001, startTime + 0.25);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(startTime);
      osc.stop(startTime + 0.25);
    });
  } catch (err) {
    console.warn("Audio autoplay blocked or not supported:", err);
  }
};
