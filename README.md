# Tugas Pengembangan Web - React Routing & Component Refactoring

Tugas ini merupakan kelanjutan dari proyek sebelumnya, di mana struktur halaman yang tadinya menumpuk dalam satu file telah direfaktorisasi menjadi komponen-komponen mandiri dan diintegrasikan dengan **React Router v6**.

## 🛠️ Perubahan Utama

- **Refactoring Komponen**: Memindahkan konten dari section-section utama (`Home`, `Team`, `Contact`) ke dalam direktori khusus `src/pages/` untuk meningkatkan skalabilitas dan keterbacaan kode.
- **Implementasi React Router**: Menggunakan `BrowserRouter`, `Routes`, dan `Route` untuk menangani navigasi antar halaman tanpa *reload* (Single Page Application).
- **Declarative Routing**: Menyusun rute halaman secara rapi agar sesuai dengan kategori elemen masing-masing.
- **Enhanced Navigation**: Mengganti tag anchor standar (`<a>`) dengan `<Link>` dan `<NavLink>` dari `react-router-dom` untuk navigasi yang lebih cepat dan efisien.
- **Login Page**: Penambahan halaman login baru dengan desain yang selaras dengan tema aplikasi.

## 📂 Struktur Direktori Baru
```text
src/
├── components/     # Komponen penunjang (Navbar, Footer)
├── pages/          # Halaman utama hasil refactor
│   ├── Home.jsx
│   ├── Team.jsx
│   ├── Contact.jsx
│   └── Login.jsx
├── App.jsx         # Konfigurasi Routing Utama
└── App.css         # Styling navigasi dan layout


## 🛠️ Teknologi yang Digunakan
- [Bootstrap 5](https://getbootstrap.com/)
- Font Awesome (untuk ikon)



## 📸 Preview
- Landing Page
![Output Program](./img/landing.png)

- Team Page
![Output Program](./img/team.png)

- Contact Page
![Output Program](./img/contact.png)

- Login Page
![Output Program](./img/login.png)

---
*Dibuat oleh: Muhammad Amir Al Aqwa*