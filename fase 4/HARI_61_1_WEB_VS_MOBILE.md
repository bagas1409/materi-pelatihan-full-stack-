# Hari 61.1: Arsitektur Web vs Mobile
## Memahami Perbedaan Mendasar Lingkungan Browser Web dengan Runtime Native Handphone

Selamat datang di Hari 61.1! Ini adalah materi tambahan penting untuk menjembatani pola pikir Anda dari web developer menjadi mobile developer.

Banyak developer web mengira menulis aplikasi mobile React Native sama persis dengan menulis website React biasa karena keduanya sama-sama menggunakan sintaks JavaScript dan JSX. Padahal, di bawah kap mesinnya, browser internet komputer dan sistem operasi HP (Android/iOS) bekerja dengan cara yang **100% berbeda**. Mari kita pelajari perbedaannya agar Anda tidak bingung saat menemukan error khas mobile.

---

## 1. Perbedaan Lingkungan Render (Rendering Engine)

### 💡 Analogi Dunia Nyata: "Melukis di Atas Kanvas vs Merakit Balok Lego"
*   **Web Browser (Melukis di Atas Kanvas)**: Browser (Chrome/Safari) bertindak sebagai pelukis kuas. Browser membaca instruksi HTML (`<div>`, `<span>`) lalu melukis piksel warna di atas layar digital secara bebas. Anda bisa menyisipkan sembarang teks tanpa pembungkus, dan browser akan tetap mencetak teks tersebut di pojok layar.
*   **Mobile Native (Merakit Balok Lego)**: Android dan iOS tidak memiliki mesin pelukis HTML. Di HP, yang terpasang adalah komponen GUI asli pabrikan handphone (seperti tombol button fisik, kotak kontainer Java/Swift).
    *   React Native tidak menggambar HTML. React Native bertindak sebagai **mandor penerjemah**.
    *   Saat Anda menulis tag `<View>` di React Native $\rightarrow$ Mandor menerjemahkannya menjadi balok beton asli bernama **`ViewGroup`** di Android, dan **`UIView`** di iOS.
    *   Jika Anda menaruh teks polos di luar tag `<Text>`, HP Anda akan langsung mengalami crash karena tidak ada komponen lego penerjemah teks polos di tingkat sistem operasi HP.

---

## 2. Tabel Perbandingan Fitur Kunci: Web vs Mobile

| Karakteristik | Lingkungan Web | Lingkungan Mobile (React Native) |
| :--- | :--- | :--- |
| **Elemen Dasar** | `<div>`, `<span>`, `<p>`, `<a>` | `<View>`, `<Text>`, `<TouchableOpacity>` |
| **Mesin Layout** | CSS Grid, Flexbox, Block, Inline | **Hanya Flexbox** (dikontrol oleh engine bernama **Yoga**) |
| **Arah Flex Default** | Mendatar (`flexDirection: "row"`) | Menurun tegak (`flexDirection: "column"`) |
| **Akses Objek Global**| `window`, `document`, `localStorage` | **Tidak ada!** (Diganti API native HP seperti `SecureStore`) |
| **Sistem Navigasi** | URL Browser (`/about`, `/contact`) | Tumpukan Layar Stack & Tab Bar (Expo Router) |

---

## 3. Bahaya Menggunakan API Web di Mobile

Salah satu penyebab crash terbesar bagi pemula adalah memanggil variabel web global di dalam kode React Native:

```javascript
// KODE INI AKAN CRASH DI MOBILE:
const token = window.localStorage.getItem("token"); // ERROR: window is not defined!
```

### Penjelasan:
Di dalam handphone Android/iOS, tidak ada yang namanya objek `window` (jendela browser) atau `document` (halaman DOM web). JavaScript di handphone berjalan di atas mesin runtime mandiri di dalam sistem operasi HP yang terisolasi. Untuk menyimpan data lokal, Anda wajib menggunakan modul khusus HP seperti `expo-secure-store` atau `AsyncStorage`.

---

## 4. Latihan Soal Mandiri
1. Berdasarkan penjelasan di atas, mengapa penulisan baris kode `<Text>Halo Relawan</Text>` di dalam React Native wajib berada di dalam pembungkus komponen teks, sedangkan di React Web kita bebas menulis teks langsung di dalam tag `<div>`?
2. Secara default di CSS Web, elemen flexbox berbaris mendatar (*row*). Jelaskan mengapa React Native sengaja merubah arah bawaan (default) Flexbox menjadi menurun vertikal (*column*).

---

## 5. Kunci Jawaban Soal & Penjelasan

### Jawaban 1:
React Native tidak merender teks ke atas layar browser secara langsung. React Native melainkan menerjemahkan komponen tersebut menjadi widget native bawaan sistem operasi HP (yaitu `TextView` di Android dan `UILabel` di iOS). Kedua widget native HP tersebut membutuhkan parameter masukan objek string yang terstruktur ketat. Jika kita menulis teks polos tanpa tag `<Text>`, jembatan penerjemah (bridge) React Native akan kebingungan mencocokkan widget native-nya, sehingga OS HP akan melempar error pengecualian (*Null Pointer Exception*) yang mengakibatkan aplikasi langsung mati seketika.

### Jawaban 2:
React Native secara default menggunakan arah menurun vertikal (`flexDirection: "column"`) karena **proporsi layar handphone berbentuk tegak vertikal (Portrait)**. Mayoritas aplikasi mobile (seperti daftar list kontak, umpan feed media sosial, menu profil) disusun menumpuk ke bawah untuk kenyamanan jempol tangan pengguna saat melakukan scroll. Menetapkan arah vertikal sebagai default mempercepat proses perancangan tata letak mobile tanpa perlu menulis baris properti flex berulang kali di setiap kartu komponen.
