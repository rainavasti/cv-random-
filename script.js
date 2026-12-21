// 1. Data Dinamis (Ubah daftar keahlian di sini saja)
const daftarKeahlian = [
  "HTML5 & CSS3",
  "JavaScript (ES6+)",
  "Figma",
  "Tailwind CSS",
  "Git & GitHub",
  "Responsive Design"
];

// Menampilkan daftar keahlian ke dalam HTML saat halaman dimuat
document.addEventListener("DOMContentLoaded", () => {
  const skillsContainer = document.getElementById("skills-list");
  
  if (skillsContainer) {
    skillsContainer.innerHTML = ""; // Bersihkan isi bawaan
    daftarKeahlian.forEach(skill => {
      const span = document.createElement("span");
      span.textContent = skill;
      skillsContainer.appendChild(span);
    });
  }
});

// 2. Fungsi Cetak / Simpan sebagai PDF
const btnPrint = document.getElementById("btn-print");
if (btnPrint) {
  btnPrint.addEventListener("click", () => {
    window.print();
  });
}

// 3. Fungsi Ganti Tema (Terang / Gelap ala VS Code)
const btnTheme = document.getElementById("btn-theme");
if (btnTheme) {
  btnTheme.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");
    
    // Ubah teks tombol sesuai kondisi tema
    if (document.body.classList.contains("dark-mode")) {
      btnTheme.textContent = "☀️ Mode Terang";
    } else {
      btnTheme.textContent = "🌙 Mode Gelap";
    }
  });
}