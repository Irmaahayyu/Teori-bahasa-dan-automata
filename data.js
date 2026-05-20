// HOAX_KW: kata/frasa hoaks KUAT (1 saja langsung ke q3)
const HOAX_KW = [
  // Ajakan penyebaran paksa
  "segera sebarkan","jangan dihapus","sebarkan sebelum","sebarkan sebelum dihapus",
  "segera bagikan","bagikan pesan","forward ke semua","kirim ke semua",
  "sebarkan ke semua","sebar sekarang","harus disebarkan","wajib disebarkan",
  "tolong viralkan","jangan sampai terhapus","jangan biarkan hilang",
  // Konspirasi pemerintah/media
  "disembunyikan pemerintah","dihapus pemerintah","pemerintah menyembunyikan",
  "media tidak memberitakan","media tidak","tidak memberitakan","media tutupi",
  "media mainstream","disensor pemerintah","diblokir pemerintah",
  "orang dalam","insider pemerintah","bocoran pemerintah","kebohongan pemerintah",
  // Ancaman/ultimatum
  "blokir permanen","diblokir permanen","registrasi ulang","wajib bayar",
  "biaya tambahan","akun dihapus","nomor diblokir","sim card mati",
  "rekening dibekukan","kartu diblokir","denda besar","akan ditangkap",
  // Kesehatan palsu
  "dokter tidak mau","vaksin berbahaya","vaksin mengandung","chip 5g",
  "obat mujarab","obat ajaib","sembuhkan semua","herbal rahasia",
  "big pharma sembunyikan","dokter sembunyikan","rumah sakit sembunyikan",
  "racun dalam","bahan berbahaya dalam","nano chip","microchip vaksin",
  // Klaim rahasia
  "rahasia besar","rahasia bocor","rahasia terungkap","dilarang tersebar",
  "harus kalian tahu","jangan abaikan","jangan sampai tidak tahu",
  "informasi yang disembunyikan","fakta yang ditutupi","kebenaran tersembunyi"
];

// SUSP_KW: indikator curiga (Lebih dari 2 ke q2, lebih dari 3 ke q3) 
const SUSP_KW = [
  // Sensasionalisme
  "viral","breaking","breaking news","mengejutkan","luar biasa","gila-gilaan",
  "shocking","bombastis","mencengangkan","bikin geleng","tidak percaya",
  "susah dipercaya","aneh banget","tidak masuk akal","mustahil tapi nyata",
  // Urgensi palsu
  "info penting","penting banget","sangat penting","mohon perhatian",
  "perhatian penting","waspada","hati-hati","bahaya","awas","segera",
  "jangan sampai terlambat","sebelum terlambat","mumpung belum dihapus",
  // Klaim kebenaran tidak berdasar
  "terbukti","sudah terbukti","sudah dibuktikan","fakta","fakta terbaru",
  "faktanya","terungkap","eksklusif","berita eksklusif",
  "sumber terpercaya","sumber dalam","sumber valid","kata dokter",
  "katanya","konon","kabarnya","menurut kabar","disebutkan bahwa",
  // Ajakan berbagi
  "share","forward","copas","sebar","sebarkan","bagikan","tolong sebarkan",
  "tolong bagikan","tag teman","mention teman","beritahu semua",
  // Target audiens luas
  "seluruh masyarakat","semua warga","agar tidak menjadi korban",
  "demi keselamatan","demi kebaikan bersama","untuk kebaikan kita",
  // Kredibilitas palsu
  "dijamin","100% asli","bukan hoaks","ini fakta","sudah dikonfirmasi",
  "sudah diverifikasi","dari sumber asli","langsung dari"
];

//EXAMPLES: contoh teks nyata 
const EXAMPLES = [
  // 0 - Hoaks Medis
  "VIRAL!!! Minum air lemon dicampur baking soda sembuhkan kanker stadium 4 dalam 3 hari! Dokter sembunyikan RAHASIA INI karena big pharma. SEGERA SEBARKAN SEBELUM DIHAPUS pemerintah!!!",
  // 1 - Hoaks Politik
  "BREAKING: Menteri korupsi Rp1T TERBUKTI! Media tidak memberitakan karena sudah dibeli. ORANG DALAM bocorkan dokumen rahasia. Ini FAKTA yang disembunyikan. FORWARD KE SEMUA teman kalian sekarang!!!",
  // 2 - Berita Normal
  "BMKG: Cuaca cerah di Jakarta hari ini dengan suhu 28-32°C. Masyarakat diimbau tetap waspada potensi hujan petir di wilayah Bogor dan Depok sore hari. Pantau terus info cuaca di bmkg.go.id",
  // 3 - Hoaks Vaksin
  "BAHAYA!!! Vaksin mengandung microchip 5G yang bisa dikendalikan dari jarak jauh! Sudah terbukti dari sumber terpercaya luar negeri. Orang dalam bocorkan rahasia besar ini. Big pharma sembunyikan kebenaran. Segera sebarkan ke semua!!!",
  // 4 - Hoaks WA Viral
  "INFO PENTING!!! Sebar luaskan. ORANG DALAM bilang pemerintah wajibkan biaya tambahan Rp150rb/bulan untuk semua pengguna HP mulai minggu depan. Media tidak memberitakan. REGISTRASI ULANG sekarang atau BLOKIR PERMANEN!",
  // 5 - Berita Resmi
  "Kementerian Kesehatan RI mengumumkan program vaksinasi booster gratis untuk lansia dimulai bulan depan. Pendaftaran melalui aplikasi PeduliLindungi atau puskesmas terdekat. Info: kemkes.go.id",
  // 6 - Hoaks Kriminal
  "WASPADA!!! Modus baru penipuan ATM terungkap. Katanya ada sindikat internasional pasang alat di 500 ATM seluruh Indonesia. Sumber terpercaya dari kepolisian. Share ke semua kontak sebelum jadi korban!!!",
  // 7 - Hoaks Bencana
  "BREAKING: Gempa besar M9.0 akan menghantam Pulau Jawa besok pukul 03.00! Sudah dibuktikan ilmuwan tapi disensor pemerintah. Jangan dihapus! Sebarkan sebelum dihapus agar semua selamat!!!"
];

// STATES: definisi state DFA 
const STATES = [
  { id: 'q0', label: 'Start',   desc: 'Status awal' },
  { id: 'q1', label: 'Baca',    desc: 'Membaca input' },
  { id: 'q2', label: 'Curiga',  desc: 'Terdeteksi 2+ kata curiga' },
  { id: 'q3', label: 'Hoaks',   desc: 'Pola hoaks ditemukan' },
  { id: 'q4', label: 'Selesai', desc: 'State final' },
];

// Load contoh ke textarea
function loadEx(i) {
  document.getElementById('inputText').value = EXAMPLES[i];
}
