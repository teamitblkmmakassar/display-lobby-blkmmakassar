/**
 * REKAYASA DATA / INTEGRASI API LARAVEL PREPARATION
 * Jika nanti ingin dihubungkan ke backend Laravel, Anda cukup mengubah fungsi
 * fetchDataFromAPI() untuk memperbarui variabel state di bawah ini secara realtime.
 */

// 1. DATA SLIDER CONFIGURATION
const slidesData = [
  {
    type: "image",
    url: "https://images.unsplash.com/photo-1517646287270-a5a9ca602e5c?auto=format&fit=crop&w=1200&q=80", // Replace with real "Foto Gedung Balai Labkesmas"
    title: "Gedung Balai Labkesmas Makassar",
    desc: "Fasilitas laboratorium terpadu dengan standar biosafety tingkat tinggi guna mendukung kesehatan masyarakat regional.",
  },
  {
    type: "youtube",
    url: "https://www.youtube.com/embed/vvkcvhwTFek?autoplay=1&mute=1&controls=0&rel=0&loop=1&playlist=vvkcvhwTFek&enablejsapi=1",
    title: "Profil Balai Labkesmas Makassar",
    desc: "Komitmen penuh dalam optimalisasi mutu pengujian dan transformasi layanan kesehatan primer Indonesia.",
  },
  {
    type: "image",
    url: "https://images.unsplash.com/photo-1579154204601-01588f351167?auto=format&fit=crop&w=1200&q=80", // Replace with real "Foto Pelayanan Laboratorium"
    title: "Pelayanan Laboratorium Modern",
    desc: "Menggunakan instrumen mutakhir dan otomatisasi sistem informasi untuk akurasi data yang optimal.",
  },
  {
    type: "image",
    url: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1200&q=80", // Replace with real "Foto Kegiatan Pegawai"
    title: "Kegiatan Operasional & Riset Pegawai",
    desc: "SDM Aparatur yang kompeten, berintegritas tinggi, dan responsif terhadap ancaman penyakit menular.",
  },
];

// 2. DATA DUMMY KEHADIRAN (Akan dioverwrite saat API aktif)
let statistikKehadiran = { hadir: 84, pulang: 12, izin: 4, alpa: 0 };
let dataPegawai = [
  { no: 1, nama: "Andi Saputra, S.Tr.Kes", masuk: "07:25", status: "Hadir" },
  { no: 2, nama: "Dr. Rina Handayani", masuk: "07:28", status: "Hadir" },
  { no: 3, nama: "Budi Setiawan, Amd.AK", masuk: "07:30", status: "Hadir" },
  { no: 4, nama: "Siti Aminah, SKM", masuk: "07:35", status: "Hadir" },
  { no: 5, nama: "Hendra Wijaya, M.Si", masuk: "07:40", status: "Hadir" },
  { no: 6, nama: "Dewi Lestari, S.Farm", masuk: "07:42", status: "Hadir" },
  { no: 7, nama: "Fajar Nugraha", masuk: "07:45", status: "Hadir" },
  { no: 8, nama: "Rini Anggraini, Amd.Kes", masuk: "07:48", status: "Hadir" },
  { no: 9, nama: "Agus Kurniawan", masuk: "07:50", status: "Hadir" },
  { no: 10, nama: "Putri Wahyuni, SKM", masuk: "07:52", status: "Hadir" },
];

// --- CORE FUNCTIONS ---

// REALTIME CLOCK & DATE INDONESIA
function initClock() {
  const clockEl = document.getElementById("digital-clock");
  const dateEl = document.getElementById("digital-date");

  const days = ["Minggu", "Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"];
  const months = [
    "Januari",
    "Februari",
    "Maret",
    "April",
    "Mei",
    "Juni",
    "Juli",
    "Agustus",
    "September",
    "Oktober",
    "November",
    "Desember",
  ];

  setInterval(() => {
    const now = new Date();

    // Jam
    let h = String(now.getHours()).padStart(2, "0");
    let m = String(now.getMinutes()).padStart(2, "0");
    let s = String(now.getSeconds()).padStart(2, "0");
    clockEl.textContent = `${h}:${m}:${s}`;

    // Tanggal
    let dayName = days[now.getDay()];
    let dayNum = now.getDate();
    let monthName = months[now.getMonth()];
    let year = now.getUTCFullYear() < 2026 ? 2026 : now.getFullYear(); // Menyesuaikan timeline target berjalan

    dateEl.textContent = `${dayName}, ${dayNum} ${monthName} ${year}`;
  }, 1000);
}

// HERO SLIDER LOGIC
let currentSlideIndex = 0;
let slideInterval;
const durationPerSlide = 10000; // 10 Detik

function renderSlider() {
  const container = document.getElementById("slider-container");
  container.innerHTML = "";

  slidesData.forEach((slide, idx) => {
    const slideDiv = document.createElement("div");
    slideDiv.className = `slide ${idx === 0 ? "active" : ""}`;

    if (slide.type === "image") {
      slideDiv.innerHTML = `<img src="${slide.url}" class="w-full h-full object-cover" alt="Slide">`;
    } else if (slide.type === "youtube") {
      slideDiv.innerHTML = `<iframe src="${slide.url}" frameborder="0" allow="autoplay; encrypted-media" allowfullscreen></iframe>`;
    } else if (slide.type === "video") {
      slideDiv.innerHTML = `<video src="${slide.url}" autoplay muted playsinline></video>`;
    }
    container.appendChild(slideDiv);
  });
  updateSliderText(0);
  startSliderTimer();
}

function updateSliderText(index) {
  const titleEl = document.getElementById("slide-title");
  const descEl = document.getElementById("slide-desc");

  titleEl.style.transform = "translateY(20px)";
  titleEl.style.opacity = "0";
  descEl.style.transform = "translateY(20px)";
  descEl.style.opacity = "0";

  setTimeout(() => {
    titleEl.textContent = slidesData[index].title;
    descEl.textContent = slidesData[index].desc;

    titleEl.style.transform = "translateY(0)";
    titleEl.style.opacity = "1";
    descEl.style.transform = "translateY(0)";
    descEl.style.opacity = "1";
  }, 400);
}

function changeSlide() {
  const slides = document.querySelectorAll(".slide");
  if (slides.length === 0) return;

  slides[currentSlideIndex].classList.remove("active");

  // Check if the current slide has video to stop or let it play (Optional handling)
  currentSlideIndex = (currentSlideIndex + 1) % slides.length;
  slides[currentSlideIndex].classList.add("active");

  updateSliderText(currentSlideIndex);
}

function startSliderTimer() {
  clearInterval(slideInterval);
  slideInterval = setInterval(changeSlide, durationPerSlide);
}

// STATISTIK COUNTER ANIMATION
function animateCounters() {
  const targets = [
    { id: "count-hadir", val: statistikKehadiran.hadir },
    { id: "count-pulang", val: statistikKehadiran.pulang },
    { id: "count-izin", val: statistikKehadiran.izin },
    { id: "count-alpa", val: statistikKehadiran.alpa },
  ];

  targets.forEach((item) => {
    const el = document.getElementById(item.id);
    let start = 0;
    let end = item.val;
    if (end === 0) {
      el.textContent = 0;
      return;
    }
    let duration = 1500;
    let steps = Math.min(end, 30);
    let stepTime = Math.floor(duration / steps);

    let timer = setInterval(() => {
      start += Math.ceil(end / steps);
      if (start >= end) {
        el.textContent = end;
        clearInterval(timer);
      } else {
        el.textContent = start;
      }
    }, stepTime);
  });
}

// RENDER TABEL & AUTO SCROLLING SMOOTH
function renderAttendanceTable() {
  const tbody = document.getElementById("attendance-table-body");
  tbody.innerHTML = "";

  // Gandakan data dummy agar putaran scroll lancar tanpa memutus tampilan visual
  const displayData = [...dataPegawai, ...dataPegawai, ...dataPegawai];

  displayData.forEach((pegawai, index) => {
    const tr = document.createElement("tr");
    tr.className = "border-b border-white/5 hover:bg-white/5 transition py-1";
    tr.innerHTML = `
            <td class="py-2 text-slate-400 font-mono">${index + 1}</td>
            <td class="py-2 font-medium truncate max-w-[120px]">${pegawai.nama}</td>
            <td class="py-2 text-center text-cyan-300 font-mono">${pegawai.masuk}</td>
            <td class="py-2 text-center">
                <span class="px-2 py-0.5 bg-emerald-500/20 text-emerald-400 rounded-full text-[10px] border border-emerald-500/30">
                    ${pegawai.status}
                </span>
            </td>
        `;
    tbody.appendChild(tr);
  });

  initTableAutoScroll();
}

let tableScrollInterval;
function initTableAutoScroll() {
  const tbody = document.getElementById("attendance-table-body");
  let currentY = 0;

  clearInterval(tableScrollInterval);
  tableScrollInterval = setInterval(() => {
    currentY -= 35; // Jarak tinggi per Baris tabel (px)
    tbody.style.transform = `translateY(${currentY}px)`;

    // Reset ke atas secara instant ketika mencapai sepertiga total data buatan
    if (Math.abs(currentY) >= tbody.scrollHeight / 3) {
      tbody.style.transition = "none";
      currentY = 0;
      tbody.style.transform = `translateY(${currentY}px)`;
      // Berikan sedikit delay untuk mengaktifkan kembali transisi smooth
      setTimeout(() => {
        tbody.style.transition = "all 1000s ease-linear";
      }, 50);
    }
  }, 3000); // Bergerak naik setiap 3 detik
}

// INTEGRASI LARAVEL API SYNC (REFRESH DATA TIAP 60 DETIK)
async function fetchUpdateFromAPI() {
  try {
    /**
     * Contoh pemanggilan API Riil:
     * const response = await fetch('https://alamat-api-laravel.com/api/lobby-stats');
     * const result = await response.json();
     * * statistikKehadiran = result.statistik;
     * dataPegawai = result.pegawai;
     */

    console.log("Data dashboard di-refresh otomatis melalui server API lokal.");

    // Memperbarui UI komponen setelah data ditarik
    animateCounters();
    renderAttendanceTable();
  } catch (error) {
    console.error("Gagal sinkronisasi data API Laravel:", error);
  }
}

// INITIALIZATION CALLS
document.addEventListener("DOMContentLoaded", () => {
  initClock();
  renderSlider();
  fetchUpdateFromAPI();

  // Auto Refresh seluruh modul data setiap 60 detik (Sesuai parameter instruksi)
  setInterval(fetchUpdateFromAPI, 60000);
});
