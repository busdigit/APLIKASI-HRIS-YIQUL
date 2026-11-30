# Discovery PRD Aplikasi HRIS YIQUL dalam Satu Akun

## Konteks dan Fakta Terkonfirmasi

Bagian ini hanya memuat fakta dari konteks workspace. Keberadaan file, adapter, aset, atau pengujian tidak otomatis membuktikan fitur aktif, arsitektur produksi, atau kesiapan operasional.

| Area | Fakta terkonfirmasi | Batas interpretasi |
|---|---|---|
| Identitas workspace | Workspace bernama **APLIKASI HRIS YIQUL**. | Nama workspace belum membuktikan nama produk final atau merek publik. |
| Deskripsi package | Deskripsi package menyebut **HRIS Mobile System untuk Yayasan Islam Qudwatul Ummah**. | Deskripsi belum membuktikan cakupan modul, kelompok pengguna, atau platform distribusi. |
| Implementasi | Workspace memiliki implementasi **Google Apps Script**. | Peran, cakupan, status penggunaan, dan lingkungan implementasi belum terkonfirmasi. |
| Penyimpanan data | Workspace memiliki **Firestore adapter**. | Keberadaan adapter belum membuktikan Firestore sebagai basis data utama atau produksi. |
| Pengembangan lokal | Workspace memiliki **server lokal**. | Fungsi, teknologi, dan penggunaannya di luar pengembangan belum terkonfirmasi. |
| Deployment web | Workspace memiliki aset **Vercel**. | Keberadaan aset belum membuktikan deployment aktif, domain produksi, atau pola hosting. |
| Kemampuan web | Workspace memiliki **service worker**. | Dukungan offline, cache, sinkronisasi latar belakang, dan strategi pembaruan belum terkonfirmasi. |
| Metadata aplikasi | Workspace memiliki **manifest**. | Keberadaan manifest belum membuktikan aplikasi telah memenuhi seluruh kriteria PWA atau dapat dipasang pada semua perangkat target. |
| Eksperimen atau pengujian | Workspace memiliki **uji kamera biometrik**. | Keberadaan uji belum membuktikan biometrik menjadi fitur produk, metode autentikasi, atau bagian scope MVP. |

### Fakta yang Belum Terkonfirmasi

Konteks workspace belum memberikan bukti untuk menetapkan hal berikut sebagai fakta:

- Definisi **“satu akun”**.
- Tujuan bisnis dan hasil produk yang diharapkan.
- Kelompok pengguna, peran, dan hak akses.
- Masalah pengguna yang harus diselesaikan.
- Modul HRIS yang tersedia atau akan disatukan.
- Alur autentikasi, otorisasi, pemulihan akun, dan pengelolaan sesi.
- Hubungan identitas pengguna dengan organisasi, unit, jabatan, atau perangkat.
- Sumber data utama dan alur sinkronisasi antarimplementasi.
- Arsitektur sistem produksi.
- Status deployment, lingkungan produksi, dan kesiapan operasional.
- Penggunaan kamera atau biometrik dalam produk.
- Dukungan offline dan perilaku sinkronisasi.
- Platform target, perangkat target, dan metode distribusi.
- Scope MVP, batasan produk, dependensi, serta kriteria keberhasilan.
- Persyaratan keamanan, privasi, audit, retensi data, dan kepatuhan.

Semua butir tersebut tetap berstatus **asumsi** atau **pertanyaan terbuka** sampai dikonfirmasi melalui bukti workspace tambahan atau validasi pemangku kepentingan.

## Tujuan Produk

### Tujuan Discovery

Memvalidasi hasil bisnis dan kebutuhan pengguna dari penyatuan akses fitur HRIS YIQUL sebelum scope MVP, spesifikasi, dan acceptance criteria ditetapkan.

Discovery harus menjawab:

- Hasil bisnis apa yang ingin dicapai?
- Pengguna mana yang paling terdampak?
- Masalah akses apa yang terjadi saat ini?
- Apa arti “satu akun” bagi YIQUL?
- Perubahan perilaku pengguna apa yang diharapkan?
- Bagaimana keberhasilan diukur?
- Berapa kondisi awal, target, dan tenggat setiap indikator?

### Hipotesis Tujuan Produk

> **Asumsi, perlu konfirmasi:** YIQUL ingin mengurangi friksi akses ke fitur HRIS dengan menyediakan identitas pengguna yang konsisten, akses sesuai kewenangan, dan pengalaman masuk yang lebih sederhana.

Hipotesis hasil yang perlu divalidasi:

- Pegawai mengakses fitur HRIS relevan tanpa membuat atau mengingat beberapa kredensial.
- Admin HR mengelola identitas dan hak akses dengan lebih sedikit pekerjaan manual.
- Pengguna multi-peran berpindah peran atau konteks tanpa membuat akun duplikat.
- Organisasi mengurangi akun ganda, kegagalan login, dan permintaan bantuan terkait akses.
- Tim YIQUL memiliki sumber identitas yang jelas untuk autentikasi, otorisasi, dan audit.

Hipotesis ini belum menjadi komitmen produk sampai bukti kondisi saat ini, kebutuhan pengguna, dan nilai bisnis tersedia.

### Klarifikasi Arti “Satu Akun”

Istilah “satu akun” masih ambigu. Pilihan berikut dapat berlaku sendiri atau bersamaan:

| Interpretasi | Definisi | Pertanyaan validasi |
|---|---|---|
| Satu kredensial untuk semua fitur | Satu metode login membuka seluruh fitur HRIS yang diizinkan | Apakah fitur saat ini memakai kredensial atau sesi berbeda? |
| Satu akun per pegawai | Satu identitas unik mewakili satu pegawai | Bagaimana pegawai dengan beberapa kontrak, jabatan, atau unit dicatat? |
| Satu akun organisasi | Satu identitas atau tenant dipakai bersama pada tingkat organisasi | Apakah yang dimaksud akun organisasi ialah tenant, bukan kredensial bersama? |
| Akses multi-peran | Satu identitas memiliki beberapa peran dan izin | Apakah peran aktif perlu dipilih atau izin digabung otomatis? |
| Akses multi-organisasi | Satu identitas dapat terhubung ke lebih dari satu organisasi | Apakah konsultan, vendor, atau pegawai grup perusahaan membutuhkan ini? |
| Single sign-on | Pengguna masuk melalui penyedia identitas organisasi | Apakah SSO bagian tujuan awal atau kebutuhan lanjutan? |
| Satu sesi terpadu | Login sekali berlaku pada seluruh modul atau aplikasi YIQUL | Apakah modul berada pada domain, aplikasi, atau sistem autentikasi berbeda? |

Kredensial bersama untuk banyak orang tidak boleh dianggap sebagai “satu akun”. Pola tersebut menghilangkan akuntabilitas individu, memperlemah audit, dan menaikkan risiko keamanan.

### Pertanyaan Hasil Bisnis

Pemilik produk dan pemangku kepentingan perlu menjawab:

1. Masalah bisnis utama apa yang ingin diselesaikan?
2. Mengapa masalah ini perlu diselesaikan sekarang?
3. Proses atau biaya apa yang ingin dikurangi?
4. Pendapatan, retensi, adopsi, kepatuhan, atau efisiensi apa yang ingin ditingkatkan?
5. Segmen pelanggan atau organisasi mana yang menjadi prioritas?
6. Apa dampak jika produk tidak diubah?
7. Apakah penyatuan akun menjadi kebutuhan pelanggan, strategi platform, syarat penjualan, atau perbaikan operasional?
8. Keputusan apa yang akan diambil berdasarkan hasil discovery?

### Pengguna dan Hasil yang Diharapkan

| Pengguna | Hasil yang perlu divalidasi | Pertanyaan utama |
|---|---|---|
| Pegawai | Akses fitur relevan dengan satu identitas | Fitur apa yang dipakai, seberapa sering, dan friksi apa yang terjadi? |
| Atasan | Akses fungsi persetujuan dan data tim sesuai kewenangan | Apakah atasan juga bertindak sebagai pegawai atau memegang beberapa peran? |
| Admin HR | Pengelolaan identitas, status pegawai, dan akses lebih efisien | Pekerjaan manual dan kesalahan apa yang terjadi sekarang? |
| Admin organisasi | Kontrol anggota, peran, kebijakan, dan audit | Siapa berwenang membuat, mengubah, menonaktifkan, atau memulihkan akun? |
| Pengguna multi-peran | Penggunaan beberapa peran tanpa akun duplikat | Apakah pengguna perlu mengganti konteks dan melihat peran aktif? |
| Tim dukungan YIQUL | Penanganan masalah akses lebih cepat | Jenis tiket akses apa yang dominan dan berapa volumenya? |
| Tim keamanan atau kepatuhan | Identitas dan aktivitas dapat ditelusuri | Standar audit, retensi, pemisahan tugas, dan pencabutan akses apa yang berlaku? |

Daftar pengguna masih asumsi sampai peran aktual dalam workspace dan proses pelanggan dikonfirmasi.

### Indikator Keberhasilan

Setiap indikator wajib memiliki definisi operasional, sumber data, kondisi saat ini, target, dan tenggat. Angka tidak boleh ditetapkan tanpa data atau keputusan pemilik bisnis.

| Indikator | Definisi awal | Kondisi saat ini | Target | Tenggat | Sumber data |
|---|---|---:|---:|---|---|
| Tingkat login berhasil | Persentase percobaan login sah yang menghasilkan sesi aktif | Belum tersedia | Belum ditetapkan | Belum ditetapkan | Log autentikasi |
| Waktu menuju fitur | Median waktu dari mulai login sampai fitur tujuan terbuka | Belum tersedia | Belum ditetapkan | Belum ditetapkan | Analitik produk |
| Akun duplikat | Persentase pengguna dengan lebih dari satu identitas yang tidak diperlukan | Belum tersedia | Belum ditetapkan | Belum ditetapkan | Data akun dan pegawai |
| Tiket masalah akses | Jumlah tiket login, pemulihan akun, dan hak akses per periode | Belum tersedia | Belum ditetapkan | Belum ditetapkan | Sistem dukungan |
| Waktu administrasi akun | Waktu median untuk membuat, mengubah, atau menonaktifkan akses | Belum tersedia | Belum ditetapkan | Belum ditetapkan | Observasi proses atau log admin |
| Adopsi akun terpadu | Persentase pengguna sasaran yang memakai identitas terpadu | Belum tersedia | Belum ditetapkan | Belum ditetapkan | Data akun dan sesi |
| Keberhasilan akses multi-peran | Persentase pengguna multi-peran yang menyelesaikan tugas tanpa akun tambahan | Belum tersedia | Belum ditetapkan | Belum ditetapkan | Analitik dan riset pengguna |
| Insiden akses tidak tepat | Jumlah kejadian pengguna mendapat akses kurang atau berlebih | Belum tersedia | Belum ditetapkan | Belum ditetapkan | Audit dan laporan insiden |

Metrik pengaman minimum:

- Tidak ada kenaikan akses tanpa izin.
- Tidak ada kehilangan keterlacakan tindakan pengguna.
- Tidak ada kenaikan akun yang gagal dipulihkan.
- Pengguna yang dinonaktifkan kehilangan akses sesuai kebijakan yang disepakati.
- Aksesibilitas alur login dan pemulihan tidak menurun.

### Kondisi Saat Ini yang Harus Dipetakan

Data berikut diperlukan sebagai baseline:

- Jumlah aplikasi, modul, dan metode login yang aktif.
- Relasi antara akun, pegawai, organisasi, peran, dan kredensial.
- Jumlah pengguna dengan akun ganda.
- Jumlah pengguna dengan beberapa peran atau organisasi.
- Alur pembuatan, aktivasi, perubahan, penonaktifan, dan pemulihan akun.
- Volume login, kegagalan login, reset kredensial, dan tiket akses.
- Waktu kerja admin untuk pengelolaan akun.
- Sistem yang menjadi sumber kebenaran identitas pegawai.
- Aturan keamanan, audit, privasi, dan retensi data yang berlaku.
- Integrasi autentikasi atau penyedia identitas yang sudah tersedia.

### Rumusan Tujuan yang Harus Disepakati

Gunakan format berikut setelah baseline tersedia:

> Pada **[tenggat]**, **[segmen pengguna]** dapat **[hasil pengguna]** menggunakan **[definisi satu akun]**, sehingga **[hasil bisnis]** berubah dari **[kondisi saat ini]** menjadi **[target]**, tanpa meningkatkan **[metrik pengaman]**.

Contoh struktur, bukan target final:

> Pada **[tanggal]**, pegawai pada **[segmen organisasi]** dapat mengakses **[fitur prioritas]** dengan satu identitas dan akses sesuai peran, sehingga tiket masalah akses turun dari **[baseline]** menjadi **[target]**, tanpa menaikkan insiden akses tidak tepat.

### Keputusan yang Wajib Dihasilkan

Bagian tujuan produk selesai setelah pemangku kepentingan menyepakati:

- Hasil bisnis utama dan urutan prioritasnya.
- Pengguna sasaran MVP.
- Masalah pengguna yang terbukti.
- Definisi operasional “satu akun”.
- Cakupan organisasi, fitur, peran, dan platform yang terdampak.
- Baseline, target, tenggat, serta sumber data.
- Metrik pengaman keamanan, audit, dan pengalaman pengguna.
- Pemilik keputusan dan pemilik setiap indikator.

Tanpa keputusan tersebut, scope MVP, spesifikasi solusi, dan acceptance criteria tetap prematur.

## Pengguna dan Peran

### Tujuan Validasi

Memastikan YIQUL melayani pengguna tepat, memberi akses sesuai tanggung jawab, dan mendukung satu pengguna dengan beberapa peran tanpa akun terpisah.

Daftar peran berikut masih kandidat. Keberadaan, jumlah, kewenangan, dan kebutuhan tiap peran harus dikonfirmasi melalui wawancara serta data organisasi.

### Kandidat Pengguna Utama

| Peran | Kebutuhan Utama | Perkiraan Akses | Status |
|---|---|---|---|
| Pegawai | Melihat profil, data kepegawaian, absensi, cuti, dokumen, dan layanan mandiri lain | Data pribadi dan layanan pegawai | Asumsi |
| Admin HR | Mengelola data pegawai, struktur organisasi, absensi, cuti, dokumen, dan laporan | Data pegawai sesuai unit atau organisasi | Asumsi |
| Atasan | Meninjau data tim dan memproses pengajuan bawahan | Data serta transaksi anggota tim | Asumsi |
| Pengurus yayasan | Memantau kondisi SDM, laporan, dan indikator organisasi | Data agregat; data individual bila berwenang | Asumsi |

### Kandidat Pengguna Sekunder

| Peran | Kebutuhan Utama | Perkiraan Akses | Status |
|---|---|---|---|
| Pimpinan unit atau kepala sekolah | Memantau pegawai dalam unit dan menyetujui pengajuan | Data unit yang dipimpin | Asumsi |
| Staf administrasi unit | Membantu input atau verifikasi data operasional | Data terbatas sesuai delegasi | Asumsi |
| Admin sistem | Mengelola akun, peran, konfigurasi, dan dukungan teknis | Konfigurasi sistem; akses data sensitif harus dibatasi | Asumsi |
| Keuangan atau payroll | Mengakses data yang diperlukan untuk penggajian dan administrasi keuangan | Data pegawai terkait payroll | Asumsi |
| Auditor atau pengawas | Memeriksa riwayat perubahan, kepatuhan, dan laporan | Akses baca terbatas dan tercatat | Asumsi |
| Pegawai kontrak, honorer, magang, atau tenaga eksternal | Menggunakan layanan tertentu sesuai hubungan kerja | Fitur dan periode akses terbatas | Pertanyaan terbuka |

### Definisi Awal “Satu Akun”

“Satu akun” perlu divalidasi sebelum desain solusi. Definisi awal:

- Satu identitas pengguna memiliki satu kredensial masuk.
- Satu akun dapat memuat satu atau beberapa peran.
- Pengguna tidak perlu keluar dan masuk dengan akun lain saat menjalankan peran berbeda.
- Hak akses mengikuti peran, unit organisasi, lokasi kerja, status kepegawaian, dan delegasi yang berlaku.
- Pengguna hanya melihat data dan tindakan yang diizinkan.
- Perubahan peran tidak membuat identitas atau riwayat pengguna baru.
- Aktivitas penting mencatat pengguna, peran aktif, waktu, dan tindakan.
- Penonaktifan hubungan kerja mencabut akses sesuai kebijakan tanpa menghapus riwayat audit.

Definisi ini belum memastikan apakah “satu akun” juga mencakup:

- Satu akun untuk beberapa unit, sekolah, cabang, atau badan hukum.
- Satu akun untuk profil pegawai dan profil nonpegawai.
- Integrasi akun lama melalui migrasi, penautan akun, atau Single Sign-On.
- Pemilihan peran aktif setelah login atau penggabungan semua menu dalam satu tampilan.
- Penggunaan email, nomor telepon, nomor induk pegawai, atau identitas lain sebagai ID login.

### Pengguna dengan Beberapa Peran

Skenario berikut perlu diuji:

- Pegawai sekaligus atasan.
- Atasan sekaligus admin HR unit.
- Admin HR sekaligus pegawai yang mengajukan cuti.
- Pengurus yayasan sekaligus pimpinan unit.
- Pengguna menangani lebih dari satu unit atau lokasi.
- Pengguna menerima peran sementara melalui delegasi.

Prinsip awal:

1. Satu identitas dapat memiliki beberapa peran bila organisasi memerlukannya.
2. Hak akses efektif berasal dari kombinasi peran dan cakupan organisasi.
3. Aksi pribadi dan aksi administratif harus dapat dibedakan.
4. Sistem harus mencegah persetujuan pengajuan milik sendiri bila kebijakan melarangnya.
5. Peran sementara harus memiliki tanggal mulai, tanggal berakhir, pemberi delegasi, dan jejak audit.
6. Konflik hak akses harus memakai aturan eksplisit. Akses paling luas tidak boleh berlaku otomatis tanpa konfirmasi kebijakan.

### Dimensi Profil Pengguna yang Harus Divalidasi

#### Jumlah dan Pertumbuhan Pengguna

Kumpulkan:

- Jumlah pegawai aktif.
- Jumlah admin HR, atasan, pengurus yayasan, dan peran lain.
- Jumlah pengguna aktif harian dan bulanan.
- Perkiraan pengguna serentak pada jam sibuk.
- Pertumbuhan pengguna per tahun.
- Jumlah akun lama, akun ganda, akun tidak aktif, dan data tanpa akun.
- Distribusi pengguna per unit, lokasi, dan status kerja.

Belum ada angka tervalidasi dalam brief.

#### Perangkat dan Kanal Akses

Validasi perangkat utama:

- Ponsel Android.
- iPhone.
- Laptop atau desktop.
- Perangkat bersama di kantor atau unit kerja.
- Browser dan versi minimum yang digunakan.
- Kebutuhan aplikasi web responsif, Progressive Web App, atau aplikasi native.

Tentukan fitur yang paling sering digunakan melalui ponsel dan fitur administratif yang memerlukan layar besar.

#### Lokasi dan Kondisi Kerja

Validasi:

- Jumlah lokasi, unit, sekolah, cabang, atau kantor.
- Pengguna tetap, berpindah lokasi, bekerja lapangan, atau bekerja jarak jauh.
- Kualitas internet per lokasi.
- Kebutuhan akses pada koneksi lambat atau tidak stabil.
- Zona waktu bila lokasi tersebar.
- Aturan akses berdasarkan jaringan, lokasi, atau perangkat.

Dukungan offline belum masuk scope sampai kebutuhan dan risikonya terbukti.

#### Literasi Digital dan Aksesibilitas

Validasi:

- Kemampuan pengguna memakai email, kata sandi, OTP, dan pemulihan akun.
- Pengalaman memakai aplikasi HRIS sebelumnya.
- Bahasa antarmuka yang dibutuhkan.
- Kebutuhan panduan, pelatihan, atau bantuan admin.
- Kebutuhan aksesibilitas visual, motorik, pendengaran, atau kognitif.
- Kemampuan pengguna menerima notifikasi melalui email, SMS, WhatsApp, atau notifikasi aplikasi.

Literasi digital tidak boleh diasumsikan seragam antarperan atau lokasi.

#### Kebutuhan Akses

Untuk setiap peran, petakan:

- Data yang boleh dilihat.
- Data yang boleh dibuat atau diubah.
- Transaksi yang boleh diajukan, diverifikasi, disetujui, ditolak, atau dibatalkan.
- Laporan yang boleh diunduh.
- Cakupan unit dan lokasi.
- Batas akses data sensitif.
- Kebutuhan ekspor, cetak, dan integrasi.
- Kebutuhan akses sementara atau delegasi.
- Persetujuan yang memerlukan pemisahan tugas.
- Aktivitas yang wajib masuk log audit.

### Matriks Akses Awal

Matriks ini alat discovery, bukan keputusan final.

| Kapabilitas | Pegawai | Atasan | Admin HR | Pengurus Yayasan | Admin Sistem |
|---|---:|---:|---:|---:|---:|
| Melihat data pribadi | Ya | Ya | Ya | Perlu validasi | Perlu validasi |
| Mengubah data pribadi | Terbatas | Terbatas | Ya | Tidak diasumsikan | Tidak diasumsikan |
| Mengajukan layanan HR | Ya | Ya sebagai pegawai | Ya sebagai pegawai | Perlu validasi | Tidak diasumsikan |
| Menyetujui pengajuan | Tidak | Sesuai tim | Sesuai proses | Perlu validasi | Tidak |
| Melihat data tim | Tidak | Ya | Ya | Perlu validasi | Tidak diasumsikan |
| Mengelola data pegawai | Tidak | Terbatas bila diperlukan | Ya | Tidak diasumsikan | Tidak diasumsikan |
| Melihat laporan organisasi | Tidak | Sesuai unit | Sesuai kewenangan | Ya | Tidak diasumsikan |
| Mengelola akun dan peran | Tidak | Tidak | Perlu validasi | Tidak | Ya |
| Melihat log audit | Tidak | Tidak | Terbatas | Perlu validasi | Terbatas |

### Asumsi Awal untuk Discovery

- Pegawai menjadi kelompok pengguna terbesar.
- Mayoritas pegawai membutuhkan akses mandiri melalui ponsel.
- Admin HR membutuhkan akses web melalui laptop atau desktop.
- Atasan membutuhkan akses pribadi dan akses manajerial dalam akun sama.
- Struktur organisasi menentukan cakupan data.
- Data HR bersifat sensitif; akses minimum dan log audit wajib.
- Satu pengguna mungkin memiliki beberapa peran.
- Tidak semua pengguna memiliki email organisasi pribadi.

Semua asumsi memerlukan konfirmasi.

### Pertanyaan Terbuka

1. Berapa jumlah pengguna per peran saat ini dan dalam tiga tahun?
2. Peran apa saja yang resmi dalam struktur organisasi?
3. Apakah seluruh pegawai mendapat akun, termasuk kontrak, honorer, magang, dan tenaga eksternal?
4. Apakah satu orang dapat terdaftar pada beberapa unit, lokasi, atau badan hukum?
5. Kombinasi peran apa yang umum dan apa yang dilarang?
6. Siapa yang membuat, mengubah, menonaktifkan, dan memulihkan akun?
7. Identitas apa yang stabil dan unik untuk login?
8. Apakah pengguna lama memiliki beberapa akun yang perlu digabung?
9. Bagaimana konflik data diselesaikan saat akun digabung?
10. Perangkat dan browser apa yang paling banyak digunakan?
11. Apakah perangkat dipakai bersama?
12. Bagaimana kualitas internet pada tiap lokasi?
13. Apakah akses luar jaringan kantor diizinkan?
14. Apakah autentikasi multifaktor diperlukan untuk semua pengguna atau peran tertentu?
15. Kanal pemulihan akun apa yang tersedia bagi pengguna tanpa email organisasi?
16. Data apa yang dianggap sensitif dan siapa yang boleh mengaksesnya?
17. Apakah atasan boleh melihat riwayat lengkap pegawai atau hanya data operasional tim?
18. Apakah admin HR dibatasi berdasarkan unit atau memiliki akses seluruh organisasi?
19. Apakah pengurus yayasan memerlukan data individual atau cukup data agregat?
20. Apakah pengguna boleh menyetujui transaksi yang dia buat sendiri?
21. Apakah delegasi kewenangan diperlukan saat pejabat tidak aktif?
22. Berapa lama akses dipertahankan setelah mutasi, cuti panjang, atau terminasi?
23. Apakah audit membutuhkan pencatatan peran aktif saat setiap tindakan dilakukan?
24. Kebutuhan aksesibilitas dan bahasa apa yang wajib didukung?
25. Siapa pemilik keputusan final untuk definisi peran dan matriks akses?

### Keluaran Discovery yang Diharapkan

Bagian pengguna dan peran dianggap tervalidasi setelah tersedia:

- Daftar peran resmi beserta jumlah pengguna.
- Persona berbasis riset untuk kelompok utama.
- Peta perangkat, lokasi, konektivitas, dan literasi digital.
- Definisi final “satu akun”.
- Aturan pengguna dengan beberapa peran.
- Matriks peran, izin, dan cakupan data.
- Daftar konflik kepentingan serta pemisahan tugas.
- Aturan siklus hidup akun.
- Kebutuhan autentikasi, pemulihan akun, dan audit.
- Bukti persetujuan dari pemilik proses HR, keamanan, dan pimpinan organisasi.

Spesifikasi fitur dan acceptance criteria belum ditetapkan sebelum keluaran ini dikonfirmasi.

## Masalah Pengguna

Belum ada fakta workspace yang cukup untuk menetapkan masalah pengguna sebagai kebutuhan tervalidasi. Temuan berikut harus dikonfirmasi melalui wawancara, observasi alur kerja, data dukungan, dan analitik penggunaan.

### Hipotesis Masalah Utama

| ID | Hipotesis masalah | Jenis kebutuhan | Status |
|---|---|---|---|
| MP-01 | Pengguna memakai kredensial berbeda untuk mengakses fitur HRIS YIQUL. | Autentikasi satu akun | Asumsi |
| MP-02 | Pengguna harus login ulang saat berpindah fitur atau modul. | Autentikasi atau manajemen sesi | Asumsi |
| MP-03 | Pengguna sulit mengetahui fitur yang dapat diakses dari akun yang dimiliki. | Otorisasi dan navigasi | Asumsi |
| MP-04 | Admin mengelola identitas, status pengguna, atau hak akses di beberapa tempat. | Administrasi akun | Asumsi |
| MP-05 | Data pengguna atau karyawan tidak konsisten antar-modul. | Integrasi data modul | Asumsi |
| MP-06 | Proses lintas modul memerlukan input ulang atau pemindahan data manual. | Integrasi proses modul | Asumsi |
| MP-07 | Pengguna bergantung pada bantuan admin untuk pemulihan akses atau perpindahan modul. | Dukungan akun | Asumsi |

Hipotesis tidak menjadi dasar scope MVP sebelum dampak, frekuensi, dan bukti terkonfirmasi.

### Arti Masalah “Satu Akun”

Istilah **satu akun** perlu dipisahkan menjadi kebutuhan berikut:

1. **Satu identitas**  
   Satu pengguna memiliki satu identitas utama di seluruh fitur HRIS YIQUL.

2. **Satu kredensial**  
   Pengguna memakai kredensial yang sama untuk masuk ke fitur yang berhak diakses.

3. **Satu sesi masuk**  
   Pengguna tidak perlu login ulang saat berpindah fitur dalam batas sesi dan kebijakan keamanan.

4. **Satu pengelolaan akses**  
   Admin mengaktifkan, menonaktifkan, dan mengatur hak akses pengguna dari satu sumber kendali.

5. **Satu profil pengguna**  
   Data identitas inti dikelola dari satu sumber kebenaran dan digunakan oleh modul terkait.

6. **Integrasi modul**  
   Data dan proses bisnis mengalir antar-modul tanpa input ulang.

Poin 1–4 merupakan masalah autentikasi, sesi, dan otorisasi. Poin 5–6 menyangkut integrasi data atau proses. Keberhasilan autentikasi satu akun tidak otomatis menyelesaikan duplikasi data, sinkronisasi status, atau alur lintas modul.

### Alur Kerja Saat Ini yang Harus Dipetakan

Pemetaan dilakukan per peran, fitur, perangkat, dan konteks penggunaan.

| Tahap | Pertanyaan discovery | Bukti yang dicari |
|---|---|---|
| Mendapatkan akun | Siapa membuat akun? Apakah setiap modul membuat akun sendiri? Data apa yang diminta berulang? | SOP onboarding, formulir, rekaman proses |
| Aktivasi | Bagaimana pengguna menerima dan mengaktifkan akses? Berapa lama prosesnya? | Log aktivasi, waktu penyelesaian, tiket bantuan |
| Login | Kredensial apa yang dipakai? Berapa kali login dalam satu hari? Di titik mana login ulang terjadi? | Log autentikasi, rekaman observasi |
| Berpindah fitur | Bagaimana pengguna menemukan dan membuka fitur lain? Apakah sesi tetap aktif? | Peta perjalanan pengguna, analitik navigasi |
| Mendapatkan hak akses | Siapa menyetujui akses? Apakah hak akses diatur ulang pada setiap modul? | Matriks peran, jejak persetujuan |
| Memperbarui profil | Data mana yang dapat diubah pengguna atau admin? Apakah perubahan tersebar otomatis? | Perbandingan data antar-modul, log perubahan |
| Pemulihan akses | Bagaimana reset kata sandi atau pemulihan akun dilakukan? Apakah dilakukan per modul? | Tiket reset, durasi pemulihan |
| Perubahan status | Apa yang terjadi saat mutasi, perubahan jabatan, cuti panjang, atau terminasi? | Log provisioning dan deprovisioning |
| Dukungan | Masalah apa yang dilaporkan? Siapa menanganinya? Solusi sementara apa yang dipakai? | Tiket bantuan, percakapan dukungan |
| Audit | Bisakah organisasi mengetahui siapa memiliki akses ke fitur tertentu? | Laporan akses, temuan audit |

### Pertanyaan Validasi per Kelompok Pengguna

#### Karyawan

- Fitur HRIS apa yang digunakan dalam satu hari, minggu, dan bulan?
- Berapa akun atau kredensial yang harus diingat?
- Kapan login ulang terjadi?
- Berapa lama waktu hilang akibat pencarian tautan, login ulang, atau pemulihan akun?
- Apakah data profil berbeda antar-fitur?
- Solusi sementara apa yang digunakan, seperti menyimpan kata sandi, memakai tautan langsung, atau meminta bantuan admin?
- Masalah mana yang paling menghambat penyelesaian pekerjaan?

#### Atasan dan Penyetuju

- Berapa fitur yang digunakan untuk melihat dan menyetujui permintaan?
- Apakah notifikasi mengarahkan ke sesi dan akun yang benar?
- Apakah perpindahan fitur menyebabkan persetujuan tertunda?
- Apakah informasi pendukung tersedia tanpa membuka modul lain?
- Berapa sering persetujuan gagal atau terlambat akibat masalah akses?

#### HR dan Admin Organisasi

- Berapa tempat yang harus diperbarui saat pengguna bergabung, pindah peran, atau keluar?
- Berapa lama provisioning dan deprovisioning berlangsung?
- Apakah akun ganda atau data identitas berbeda sering ditemukan?
- Bagaimana hak akses ditetapkan dan diaudit?
- Berapa banyak pekerjaan manual diperlukan untuk menjaga konsistensi akun?
- Risiko apa yang muncul saat akses mantan karyawan tidak segera dicabut?

#### Tim Dukungan dan Operasional YIQUL

- Berapa volume tiket terkait login, reset kata sandi, akun ganda, sesi, dan hak akses?
- Modul mana yang menghasilkan tiket terbanyak?
- Apa akar masalah paling umum?
- Berapa waktu penyelesaian rata-rata?
- Berapa banyak tiket berulang dari pengguna yang sama?
- Solusi sementara apa yang diberikan saat ini?

#### Pemilik Bisnis atau Pengambil Keputusan

- Hasil bisnis apa yang diharapkan dari satu akun?
- Apakah prioritas utama berupa kemudahan pengguna, pengurangan biaya dukungan, percepatan onboarding, keamanan, atau adopsi modul?
- Risiko apa yang tidak dapat diterima?
- Metrik apa yang menentukan kelayakan investasi?

### Frekuensi dan Dampak

Setiap masalah harus memiliki data berikut:

- **Frekuensi:** jumlah kejadian per pengguna atau admin dalam periode tertentu.
- **Jangkauan:** jumlah dan persentase pengguna terdampak.
- **Dampak waktu:** menit kerja hilang per kejadian.
- **Dampak operasional:** tiket bantuan, pekerjaan manual, atau keterlambatan proses.
- **Dampak bisnis:** penurunan adopsi, transaksi gagal, atau proses HR tertunda.
- **Dampak keamanan:** akun bersama, kata sandi tidak aman, akses berlebih, atau keterlambatan pencabutan akses.
- **Dampak kepatuhan:** kesulitan audit atau ketidakjelasan pemilik akses.

Skala awal untuk wawancara:

| Nilai | Frekuensi | Dampak |
|---|---|---|
| 1 | Kurang dari sekali per kuartal | Gangguan kecil; tidak menghambat tugas |
| 2 | Bulanan | Tugas melambat; solusi sementara mudah |
| 3 | Mingguan | Tugas rutin tertunda atau perlu bantuan |
| 4 | Harian | Banyak pengguna atau proses utama terdampak |
| 5 | Beberapa kali per hari | Pekerjaan terhenti, risiko keamanan, atau proses kritis gagal |

### Solusi Sementara yang Perlu Diperiksa

Solusi sementara menunjukkan masalah nyata, tetapi juga dapat menyembunyikan frekuensi kejadian.

- Pengguna menyimpan beberapa kata sandi di browser, catatan, atau aplikasi lain.
- Admin membuat ulang akun pada setiap modul.
- Pengguna memakai akun bersama.
- Tim dukungan melakukan reset atau pemetaan akun secara manual.
- HR menyalin data pengguna antar-sistem.
- Pengguna membuka fitur melalui bookmark karena tidak ada navigasi terpadu.
- Admin mempertahankan spreadsheet pemetaan akun dan hak akses.
- Pengguna menghubungi admin setiap kali berpindah jabatan atau unit.
- Organisasi menunda pencabutan akses karena proses tersebar.

Praktik yang memengaruhi keamanan harus dicatat sebagai risiko, bukan diterima sebagai kebutuhan produk.

### Bukti yang Diperlukan

Masalah dianggap tervalidasi jika didukung minimal dua sumber bukti yang konsisten:

- wawancara pengguna dari peran dan organisasi berbeda;
- observasi langsung penyelesaian tugas;
- log login, kegagalan autentikasi, dan perpindahan sesi;
- jumlah reset kata sandi dan tiket akses;
- waktu provisioning dan deprovisioning;
- jumlah akun ganda atau identitas tidak cocok;
- data penggunaan lintas modul;
- temuan audit akses;
- survei pengguna;
- biaya kerja manual admin;
- kasus proses HR yang tertunda atau gagal.

Pernyataan seperti “pengguna ingin satu akun” belum cukup. Bukti harus menunjukkan tugas yang gagal atau melambat, penyebab, frekuensi, dampak, dan pengguna terdampak.

### Prioritas Masalah

Prioritas awal dihitung setelah data tersedia:

`Skor prioritas = dampak × frekuensi × jangkauan × keyakinan bukti`

Setiap faktor memakai skala 1–5. Risiko keamanan atau kepatuhan kritis ditinjau terpisah dan dapat mengalahkan skor numerik.

Urutan sementara untuk divalidasi:

1. Kegagalan pencabutan atau perubahan hak akses yang menimbulkan risiko keamanan.
2. Pekerjaan admin berulang untuk membuat, memperbarui, dan menonaktifkan akun.
3. Pengguna gagal mengakses tugas utama karena kredensial, sesi, atau hak akses terpisah.
4. Login ulang dan pemulihan akun yang sering menghambat pekerjaan.
5. Ketidakjelasan fitur yang tersedia bagi pengguna.
6. Duplikasi data atau input ulang antar-modul.

Urutan ini masih asumsi. Data dampak dan frekuensi menentukan prioritas final.

### Kriteria Masalah Layak Masuk MVP

Masalah masuk kandidat scope MVP jika:

- dialami pengguna sasaran yang jelas;
- terjadi cukup sering atau memiliki risiko besar;
- menghambat tugas HRIS utama;
- memiliki bukti terukur;
- akar masalah berada pada identitas, autentikasi, sesi, atau pengelolaan akses;
- dapat diperbaiki tanpa mewajibkan integrasi penuh seluruh data dan proses modul;
- hasil perbaikan dapat diukur.

Masalah integrasi modul tetap dicatat, tetapi tidak otomatis masuk MVP satu akun. Integrasi hanya masuk jika wajib untuk menjaga identitas inti, hak akses, keamanan, atau alur masuk yang konsisten.

### Pertanyaan Terbuka

- Siapa pengguna sasaran pertama: karyawan, atasan, HR, admin, atau mitra eksternal?
- Modul HRIS YIQUL apa saja yang masuk cakupan?
- Apakah modul memakai penyimpanan identitas, metode autentikasi, dan domain yang sama?
- Apakah satu akun berarti satu kredensial, satu sesi, satu profil, atau seluruhnya?
- Apakah organisasi memerlukan SSO dengan penyedia identitas eksternal?
- Apakah satu orang dapat memiliki beberapa hubungan kerja, organisasi, atau peran?
- Apakah pengguna dapat berpindah organisasi dalam sesi sama?
- Siapa sumber kebenaran identitas pengguna dan data karyawan?
- Bagaimana akun lama, akun ganda, dan konflik data akan dipetakan?
- Apakah hak akses dikelola global atau tetap per modul?
- Kebijakan keamanan, MFA, durasi sesi, dan audit apa yang berlaku?
- Apa bukti kuantitatif bahwa masalah akses lebih penting daripada masalah integrasi modul?
- Metrik dasar apa yang tersedia sebelum perubahan produk dilakukan?

## Fakta, Asumsi, dan Pertanyaan Terbuka

### Fakta

- Nama produk: **HRIS YIQUL**.  
  Sumber: brief pengguna.

- Inisiatif produk bertujuan menyatukan akses fitur HRIS YIQUL dalam **satu akun**.  
  Sumber: brief pengguna.

- Dokumen masih berada pada tahap **discovery PRD**.  
  Sumber: brief pengguna.

- Discovery wajib memvalidasi:
  - tujuan produk;
  - pengguna;
  - masalah pengguna;
  - scope MVP;
  - batasan produk;
  - definisi “satu akun”.  
  Sumber: brief pengguna.

- Spesifikasi solusi dan acceptance criteria belum boleh ditetapkan sebelum hasil discovery dikonfirmasi.  
  Sumber: brief pengguna.

- Kebutuhan yang tidak tersedia dalam konteks pengguna atau workspace harus diperlakukan sebagai asumsi atau pertanyaan terbuka.  
  Sumber: brief pengguna.

### Asumsi

- **“Satu akun” berarti satu identitas pengguna dapat mengakses beberapa fitur atau modul HRIS YIQUL tanpa membuat akun terpisah.**  
  Alasan: selaras dengan tujuan penyatuan akses.  
  Risiko jika salah: desain identitas, autentikasi, migrasi, dan otorisasi dapat dibangun untuk masalah yang berbeda.

- **Saat ini terdapat fragmentasi akses, seperti akun, kredensial, atau sesi terpisah antarfitur.**  
  Alasan: inisiatif penyatuan akun biasanya muncul dari fragmentasi tersebut.  
  Risiko jika salah: produk mungkin tidak perlu mengubah sistem akun; masalah utama dapat berada pada navigasi, izin, atau pengalaman pengguna.

- **Pengguna dapat memiliki lebih dari satu peran, jabatan, atau hubungan organisasi.**  
  Alasan: sistem HRIS umumnya melayani karyawan, atasan, HR, administrator, atau pemilik bisnis.  
  Risiko jika salah: model akses menjadi terlalu rumit dan memperbesar scope MVP.

- **Hak akses tetap berbeda berdasarkan peran meskipun akun disatukan.**  
  Alasan: satu identitas tidak otomatis berarti seluruh pengguna memiliki akses sama.  
  Risiko jika salah: pengguna dapat kehilangan akses yang dibutuhkan atau memperoleh akses ke data sensitif.

- **Penyatuan akun memerlukan autentikasi terpusat atau sesi bersama.**  
  Alasan: akses lintas modul biasanya membutuhkan sumber identitas dan mekanisme login konsisten.  
  Risiko jika salah: perubahan teknis besar dilakukan padahal penyatuan hanya membutuhkan pengaitan akun atau navigasi terpadu.

- **Sebagian pengguna sudah memiliki akun lama pada satu atau beberapa modul.**  
  Alasan: kebutuhan penyatuan akses mengindikasikan sistem atau basis pengguna telah tersedia.  
  Risiko jika salah: pekerjaan migrasi dan penggabungan akun menambah scope tanpa manfaat.

- **Data pengguna atau data kepegawaian dapat tersebar pada beberapa modul atau organisasi.**  
  Alasan: fragmentasi akun sering berkaitan dengan duplikasi profil dan data.  
  Risiko jika salah: aturan sinkronisasi dan kepemilikan data menjadi kompleks tanpa kebutuhan nyata.

- **MVP memprioritaskan akses terpadu, bukan penyatuan seluruh data dan proses bisnis HRIS.**  
  Alasan: pembatasan ini menjaga discovery dan implementasi awal tetap terukur.  
  Risiko jika salah: MVP tidak menyelesaikan kebutuhan utama apabila pengguna mengharapkan profil, data, dan alur kerja terpadu.

- **Keamanan, privasi, audit, dan pemisahan data antarorganisasi menjadi batasan wajib.**  
  Alasan: HRIS memproses data pribadi dan data ketenagakerjaan sensitif.  
  Risiko jika salah: desain dapat terlalu berat; jika diabaikan, terjadi akses lintas organisasi atau kebocoran data.

### Pertanyaan Terbuka

#### Tujuan dan masalah

- Hasil bisnis apa yang ingin dicapai: mengurangi akun ganda, menurunkan kegagalan login, mempercepat akses modul, meningkatkan penggunaan fitur, atau tujuan lain?
- Masalah pengguna mana yang sudah terbukti melalui data, tiket dukungan, wawancara, atau analitik?
- Seberapa sering pengguna berpindah modul, organisasi, atau peran?
- Metrik apa yang menentukan keberhasilan MVP?
- Kondisi awal metrik tersebut tersedia dari sumber mana?

#### Pengguna dan organisasi

- Siapa pengguna utama MVP: karyawan, manajer, HR, administrator perusahaan, pemilik bisnis, kandidat, atau mitra?
- Apakah satu orang dapat terhubung ke beberapa perusahaan, unit, cabang, atau tenant?
- Apakah identitas pengguna tetap sama saat pindah perusahaan atau status kerja?
- Apakah pengguna eksternal membutuhkan akun yang sama dengan pengguna internal?
- Siapa yang berwenang membuat, mengaktifkan, menonaktifkan, atau menghapus hubungan pengguna dengan organisasi?

#### Arti “satu akun”

- Apakah “satu akun” berarti:
  - satu kredensial;
  - satu identitas global;
  - satu sesi login;
  - satu profil;
  - satu halaman utama;
  - satu akun untuk beberapa organisasi;
  - atau kombinasi beberapa hal tersebut?
- Apakah pengguna harus dapat berpindah modul tanpa login ulang?
- Apakah pengguna harus dapat berpindah organisasi tanpa login ulang?
- Apakah profil pribadi bersifat global atau berbeda untuk setiap organisasi?
- Apakah satu alamat email atau nomor telepon selalu mewakili satu orang?
- Bagaimana sistem menangani email bersama, nomor telepon daur ulang, perubahan nama, atau perubahan kontak?
- Apakah akun tetap aktif saat pengguna tidak lagi terhubung dengan organisasi mana pun?

#### Sumber identitas

- Sistem mana yang menjadi sumber identitas utama: direktori YIQUL, data karyawan, modul tertentu, penyedia identitas eksternal, atau sistem perusahaan pelanggan?
- Atribut apa yang menjadi pengenal unik: ID internal, email, nomor telepon, NIK, employee ID, atau ID dari penyedia identitas?
- Apakah pengenal unik berlaku global atau hanya unik dalam satu organisasi?
- Sistem mana yang berwenang memperbarui nama, kontak, status akun, dan hubungan organisasi?
- Bagaimana konflik data antar sumber diselesaikan?
- Apakah perubahan data identitas perlu disinkronkan secara langsung atau berkala?

#### Metode login

- Metode login apa yang harus didukung dalam MVP: email dan kata sandi, nomor telepon dan OTP, magic link, Google, Microsoft, SAML, OIDC, atau metode lain?
- Apakah metode login berbeda berdasarkan organisasi atau jenis pengguna?
- Apakah autentikasi multifaktor wajib, opsional, atau tidak masuk MVP?
- Apakah organisasi dapat menerapkan kebijakan login sendiri?
- Berapa lama sesi berlaku, dan kapan pengguna wajib login ulang?
- Apakah sesi harus berakhir serentak pada seluruh modul setelah logout, perubahan kata sandi, atau penonaktifan akun?
- Apakah modul lama mampu menerima sesi atau token dari sistem identitas terpusat?

#### Pemulihan akun

- Kanal pemulihan apa yang tersedia jika pengguna kehilangan akses ke email, nomor telepon, perangkat, atau autentikasi multifaktor?
- Siapa yang dapat membantu pemulihan: pengguna sendiri, administrator organisasi, tim dukungan YIQUL, atau gabungan pihak tersebut?
- Bukti apa yang diperlukan untuk memverifikasi kepemilikan akun?
- Bagaimana pemulihan dilakukan saat kontak pengguna dikelola oleh perusahaan lama?
- Apakah pemulihan satu akun memulihkan akses ke seluruh organisasi dan modul?
- Kontrol apa yang mencegah pengambilalihan akun melalui proses pemulihan?
- Apakah seluruh tindakan pemulihan harus tercatat dalam audit log?

#### Multi-peran dan otorisasi

- Dapatkah satu akun memiliki beberapa peran dalam satu organisasi?
- Dapatkah satu akun memiliki peran berbeda pada beberapa organisasi?
- Apakah pengguna memilih konteks peran dan organisasi, atau sistem menentukannya otomatis?
- Apa sumber kebenaran hak akses: sistem identitas, setiap modul, atau layanan otorisasi terpusat?
- Bagaimana konflik izin antarperan diselesaikan?
- Apakah perubahan peran berlaku langsung pada seluruh modul?
- Bagaimana akses dicabut ketika hubungan kerja berakhir tanpa menghapus identitas pribadi pengguna?
- Apakah administrator organisasi dapat melihat atau mengelola hubungan pengguna dengan organisasi lain?

#### Modul yang disatukan

- Modul HRIS YIQUL mana yang tersedia saat ini?
- Modul mana yang wajib masuk MVP?
- Modul mana yang dikecualikan, dan mengapa?
- Apakah penyatuan mencakup login, navigasi, profil, notifikasi, data, atau seluruh pengalaman lintas modul?
- Apakah setiap modul memakai teknologi autentikasi, model pengguna, dan tenant yang sama?
- Modul mana yang memiliki dependensi teknis atau regulasi yang menghambat penyatuan?
- Apakah pengguna dapat melihat modul yang tidak berhak diakses?
- Bagaimana pengalaman pengguna saat satu modul tidak tersedia atau sesi lintas modul gagal?

#### Migrasi akun lama

- Berapa banyak akun lama, pengguna unik, duplikasi, dan akun tidak aktif pada setiap modul?
- Bagaimana akun lama dipadankan: email, nomor telepon, employee ID, data organisasi, atau verifikasi manual?
- Apa aturan ketika satu orang memiliki beberapa akun dengan data berbeda?
- Apa aturan ketika satu email atau nomor telepon dipakai beberapa orang?
- Apakah migrasi dilakukan otomatis, bertahap, atau melalui klaim akun oleh pengguna?
- Apakah pengguna harus memverifikasi ulang identitas setelah migrasi?
- Bagaimana kata sandi lama ditangani jika format atau kebijakan keamanan berbeda?
- Apakah tersedia periode transisi dan mekanisme rollback?
- Bagaimana akun yang gagal dipadankan ditangani tanpa menghilangkan akses atau data?
- Siapa yang menyetujui hasil penggabungan akun?
- Apakah riwayat audit dan referensi ID lama wajib dipertahankan?

#### Kepemilikan dan pengelolaan data

- Siapa pemilik identitas akun: pengguna, organisasi pelanggan, atau YIQUL?
- Siapa pengendali dan pemroses data untuk setiap kategori data?
- Data mana yang melekat pada individu, organisasi, hubungan kerja, atau modul?
- Apakah organisasi dapat mengubah atau menghapus profil global pengguna?
- Apa yang terjadi pada data ketika pengguna keluar dari organisasi?
- Data apa yang tetap dapat diakses pengguna setelah hubungan kerja berakhir?
- Bagaimana permintaan koreksi, ekspor, retensi, dan penghapusan data diproses?
- Bagaimana data dipisahkan antarorganisasi saat satu akun terhubung ke beberapa tenant?
- Siapa yang bertanggung jawab menyelesaikan konflik data dan insiden akses?
- Persyaratan hukum, kontraktual, lokasi penyimpanan, retensi, dan audit apa yang berlaku?

#### Scope dan batasan MVP

- Alur pengguna minimum apa yang wajib berfungsi dari pendaftaran sampai akses modul?
- Apakah pendaftaran mandiri masuk MVP, atau akun hanya dibuat melalui undangan?
- Apakah pengaitan beberapa akun lama masuk MVP?
- Apakah dukungan multi-organisasi dan multi-peran masuk MVP?
- Platform mana yang dicakup: web, aplikasi seluler, atau keduanya?
- Integrasi mana yang wajib tersedia pada peluncuran awal?
- Batasan teknis, waktu, anggaran, kepatuhan, dan kapasitas tim apa yang berlaku?
- Risiko apa yang membuat peluncuran harus dihentikan?
- Fitur apa yang secara tegas tidak masuk MVP?

#### Validasi discovery

- Siapa pengambil keputusan untuk definisi “satu akun”, scope MVP, dan kepemilikan data?
- Pemangku kepentingan mana yang wajib diwawancarai?
- Bukti apa yang diperlukan sebelum asumsi diubah menjadi kebutuhan?
- Artefak workspace mana yang menjadi sumber resmi: diagram arsitektur, daftar modul, skema data, analitik, tiket dukungan, kebijakan keamanan, atau kontrak pelanggan?
- Keputusan mana yang harus selesai sebelum spesifikasi dan acceptance criteria ditulis?


## Scope MVP

### Tujuan Validasi

Menentukan fitur minimum agar pegawai dapat mengakses modul HRIS YIQUL terpilih menggunakan satu akun. Scope final belum ditetapkan sampai masalah pengguna, modul prioritas, arti satu akun, dan kebutuhan keamanan dikonfirmasi.

### Pertanyaan Penentu Scope

1. Siapa pengguna rilis pertama: pegawai, atasan, HR, admin, atau kombinasi?
2. Masalah utama saat ini apa: banyak kredensial, login berulang, akun tidak sinkron, akses salah, atau pemulihan akun sulit?
3. Modul HRIS mana yang wajib dapat diakses pada rilis pertama?
4. Apakah pengguna harus login sekali untuk seluruh modul, atau cukup memakai kredensial sama pada setiap modul?
5. Apakah akun mewakili satu pegawai, satu identitas lintas perusahaan, atau keanggotaan pegawai pada perusahaan tertentu?
6. Apakah satu pengguna dapat memiliki beberapa perusahaan, unit, jabatan, atau peran?
7. Siapa yang membuat, mengaktifkan, menonaktifkan, dan memulihkan akun?
8. Metode login apa yang sudah tersedia: email, nomor pegawai, nomor telepon, username, SSO, atau lainnya?
9. Apakah modul HRIS saat ini memakai sistem identitas dan izin berbeda?
10. Persyaratan sesi apa yang wajib: durasi, logout seluruh perangkat, pembatasan perangkat, atau autentikasi ulang?
11. Apakah pemulihan akun mandiri wajib untuk rilis pertama?
12. Apakah ada kewajiban audit, keamanan, privasi, atau kepatuhan yang membatasi solusi?

### Arti “Satu Akun” yang Perlu Dikonfirmasi

Kandidat definisi MVP:

- Satu identitas pengguna dipakai untuk mengakses modul HRIS terpilih.
- Satu set kredensial aktif per pengguna.
- Hak akses tetap dibatasi berdasarkan perusahaan, unit, jabatan, atau peran.
- Penonaktifan akun menghentikan akses ke seluruh modul dalam scope.
- Perubahan profil dan status akun memiliki sumber data utama yang jelas.

Hal berikut belum otomatis termasuk:

- Satu sesi tanpa login ulang pada semua aplikasi.
- Penggabungan akun lama secara otomatis.
- Satu akun untuk beberapa perusahaan.
- SSO dengan penyedia identitas eksternal.
- Penyatuan seluruh data pegawai antar-modul.

### Kandidat Must-Have

Status seluruh kandidat: **perlu validasi**. Kandidat masuk MVP hanya jika mendukung masalah utama dan alur pengguna rilis pertama.

| Kandidat | Hasil minimum | Validasi yang dibutuhkan |
|---|---|---|
| Login satu akun | Pengguna terautentikasi memakai satu identitas untuk mengakses modul dalam scope | Metode login, sumber identitas, kebutuhan SSO, dan perlakuan akun lama |
| Profil pegawai dasar | Pengguna dan sistem dapat mengaitkan akun dengan data pegawai minimum | Field wajib, sumber data utama, pihak yang boleh mengubah, dan kebutuhan sinkronisasi |
| Kontrol akses berbasis peran | Pengguna hanya melihat tindakan dan data sesuai kewenangan | Daftar peran, aturan akses, cakupan perusahaan/unit, dan pemilik persetujuan |
| Manajemen sesi | Sesi dibuat, diperpanjang, berakhir, dan dicabut secara aman | Durasi sesi, logout, autentikasi ulang, jumlah perangkat, dan kebutuhan lintas modul |
| Pemulihan akun | Pengguna atau admin dapat memulihkan akses melalui jalur terverifikasi | Kanal pemulihan, verifikasi identitas, ketergantungan pada HR/admin, dan risiko penyalahgunaan |
| Akses ke modul HRIS terpilih | Pengguna dapat membuka dan memakai alur utama pada modul prioritas | Nama modul, alur minimum, urutan prioritas, integrasi, dan kesiapan modul |

### Usulan Batas Minimum Rilis Pertama

Scope minimum dapat ditetapkan setelah jawaban discovery tersedia. Baseline kandidat:

1. Pengguna sasaran dapat login dengan satu identitas.
2. Akun terhubung ke profil pegawai yang benar.
3. Hak akses diterapkan pada modul HRIS terpilih.
4. Pengguna dapat berpindah ke modul dalam scope sesuai definisi sesi yang disepakati.
5. Sesi dapat diakhiri dan dicabut.
6. Akses dapat dipulihkan melalui proses terverifikasi.
7. Akun pegawai nonaktif tidak dapat mengakses modul dalam scope.

Baseline ini bukan komitmen fitur. Pengurangan diperbolehkan bila alur tetap aman dan menyelesaikan masalah tervalidasi.

### Nice-to-Have

Masukkan setelah must-have tervalidasi dan risiko integrasi dipahami:

- Login biometrik pada perangkat yang mendukung.
- MFA opsional atau adaptif, kecuali diwajibkan keamanan.
- Pemilihan perusahaan atau unit setelah login.
- Riwayat perangkat dan sesi aktif untuk pengguna.
- Notifikasi login, perubahan kredensial, atau aktivitas mencurigakan.
- Penggabungan akun lama dengan bantuan pengguna.
- Personalisasi beranda berdasarkan peran.
- Akses cepat ke modul yang sering dipakai.
- Delegasi akses sementara.
- Sinkronisasi profil hampir real-time antar-modul.

### Out of Scope Kandidat

Tetap di luar MVP kecuali discovery membuktikan kebutuhan kritis:

- Pembuatan modul HRIS baru.
- Redesain penuh modul HRIS yang sudah ada.
- Penyatuan seluruh data historis antar-modul.
- Migrasi massal tanpa aturan pencocokan identitas tervalidasi.
- Marketplace atau integrasi pihak ketiga umum.
- SSO eksternal untuk semua pelanggan.
- Sistem role builder fleksibel.
- Delegasi kompleks dan hierarki persetujuan baru.
- Analitik lintas modul.
- Aplikasi mobile baru.
- Dukungan offline.
- Perubahan proses bisnis HR yang tidak terkait langsung dengan akses satu akun.
- Penggantian seluruh sistem autentikasi jika integrasi minimum sudah memenuhi tujuan.

### Batasan yang Perlu Divalidasi

- Arsitektur autentikasi dan identitas yang sudah digunakan tiap modul.
- Kualitas serta keunikan email, nomor pegawai, nomor telepon, atau identifier lain.
- Kemungkinan satu orang memiliki lebih dari satu data pegawai.
- Ketergantungan pada sistem pelanggan atau penyedia identitas eksternal.
- Dukungan modul terhadap token, sesi, logout, dan pencabutan akses terpusat.
- Aturan penyimpanan data pribadi dan kredensial.
- Kebutuhan audit atas login, perubahan peran, pemulihan, dan penonaktifan akun.
- Kompatibilitas web, mobile web, dan aplikasi yang sudah tersedia.
- Strategi transisi agar pengguna lama tidak kehilangan akses.

### Kriteria Penetapan Scope

Kandidat masuk must-have hanya bila memenuhi seluruh kondisi berikut:

- Mendukung masalah pengguna yang sudah tervalidasi.
- Dibutuhkan untuk menyelesaikan alur utama rilis pertama.
- Tidak dapat ditunda tanpa menyebabkan akses gagal, tidak aman, atau salah kewenangan.
- Memiliki pengguna sasaran dan pemilik bisnis yang jelas.
- Dapat diuji dengan data serta modul yang tersedia.
- Tidak menambah modul atau proses baru tanpa kebutuhan tervalidasi.

### Keputusan yang Harus Dihasilkan

Sebelum spesifikasi dan acceptance criteria dibuat, discovery harus menetapkan:

- Definisi resmi “satu akun”.
- Pengguna dan peran rilis pertama.
- Modul HRIS yang masuk MVP.
- Metode login dan sumber identitas utama.
- Data profil minimum.
- Model akses dan batas organisasi.
- Aturan sesi dan logout.
- Jalur pemulihan akun.
- Perlakuan akun lama, akun ganda, dan pegawai nonaktif.
- Daftar final must-have, nice-to-have, dan out of scope.

## Batasan dan Risiko

Bagian ini belum menetapkan keputusan teknis final. Semua batasan dan mitigasi perlu dikonfirmasi sebelum spesifikasi, arsitektur, dan acceptance criteria disusun.

### Status Informasi

| Area | Status saat discovery | Validasi yang dibutuhkan |
|---|---|---|
| Platform HRIS YIQUL | Fakta: akses fitur akan disatukan dalam satu akun | Definisi teknis dan batas cakupan “satu akun” |
| Anggaran | Belum diketahui | Anggaran pengembangan, operasional, lisensi, dan dukungan |
| Jadwal | Belum diketahui | Target MVP, tenggat bisnis, dan toleransi perubahan jadwal |
| Tim | Belum diketahui | Komposisi, kapasitas, pemilik teknis, dan pemilik operasional |
| Hosting | Belum diputuskan | Lingkungan produksi, staging, lokasi data, dan tanggung jawab operasional |
| Google Apps Script | Perlu dikonfirmasi | Peran, batas kuota, kepemilikan skrip, dan ketergantungannya |
| Firestore | Perlu dikonfirmasi | Penggunaan, struktur data, aturan akses, lokasi data, dan biaya |
| Vercel | Perlu dikonfirmasi | Penggunaan, paket layanan, batas fungsi, region, dan biaya |
| Konektivitas dan perangkat | Belum diketahui | Kondisi jaringan, perangkat utama, browser, dan kebutuhan seluler |
| Privasi, keamanan, kepatuhan | Belum tervalidasi | Klasifikasi data pegawai, dasar pemrosesan, retensi, audit, dan kewajiban hukum |

### Definisi “Satu Akun” yang Harus Dikonfirmasi

“Satu akun” belum boleh langsung diartikan sebagai satu kredensial untuk semua orang. Makna yang perlu dipilih:

- Satu identitas unik per pegawai untuk mengakses seluruh fitur sesuai peran.
- Satu proses login dengan sesi terpadu atau single sign-on.
- Satu profil pengguna yang menghubungkan data pegawai lintas modul.
- Satu akun dapat memiliki beberapa peran, unit, atau perusahaan.
- Satu akun organisasi dipakai bersama banyak pengguna.

Pilihan terakhir membawa risiko keamanan dan audit tinggi. Akun bersama sebaiknya tidak digunakan untuk akses data pegawai karena tindakan tidak dapat dikaitkan secara andal ke individu.

Pertanyaan keputusan:

1. Apakah setiap pegawai mendapat akun individual?
2. Apakah satu akun berlaku lintas modul, perusahaan, cabang, dan lingkungan?
3. Apakah pengguna eksternal, mantan pegawai, kandidat, atau vendor termasuk?
4. Apakah autentikasi memakai email, nomor pegawai, Google Workspace, atau penyedia identitas lain?
5. Apakah satu orang dapat memiliki beberapa identitas pegawai?
6. Bagaimana akun dibuat, diaktifkan, dipindahkan, dinonaktifkan, dan dipulihkan?
7. Siapa pemilik akun dan sumber data identitas utama?
8. Apakah multi-factor authentication wajib untuk peran sensitif?

### Batasan Platform dan Arsitektur

Hal berikut perlu dikonfirmasi:

- Platform yang sudah digunakan: web, aplikasi seluler, spreadsheet, portal internal, atau kombinasi.
- Modul HRIS yang masuk MVP dan modul yang tetap terpisah.
- Dukungan browser, sistem operasi, ukuran layar, dan perangkat lama.
- Kebutuhan akses seluler, instalasi aplikasi, atau Progressive Web App.
- Kebutuhan integrasi dengan sistem payroll, absensi, rekrutmen, email, atau direktori pegawai.
- Ketersediaan API dari sistem yang sudah ada.
- Batas perubahan terhadap sistem lama.
- Kebutuhan staging, produksi, pencadangan, pemulihan, dan observabilitas.
- Sumber data utama ketika data berbeda antar sistem.
- Batas waktu respons dan jumlah pengguna aktif yang diharapkan.

Risiko utama:

| Risiko | Dampak | Mitigasi awal |
|---|---|---|
| Platform lama tidak menyediakan API stabil | Integrasi manual atau rapuh | Audit integrasi dan lakukan proof of concept sebelum komitmen MVP |
| Identitas berbeda antar modul | Akun ganda, data salah terhubung | Tetapkan ID pegawai unik dan aturan pencocokan |
| Sumber data utama tidak jelas | Konflik dan perubahan data saling menimpa | Tetapkan pemilik dan otoritas tiap jenis data |
| Scope lintas modul terlalu besar | MVP terlambat | Batasi MVP pada alur akses dan modul bernilai tertinggi |
| Dukungan perangkat terlalu luas | Biaya pengujian naik | Tetapkan matriks perangkat dan browser minimum |

### Anggaran, Jadwal, dan Kapasitas Tim

Pertanyaan terbuka:

- Berapa anggaran pembangunan MVP?
- Berapa batas biaya bulanan untuk hosting, database, autentikasi, log, cadangan, dan dukungan?
- Apakah tersedia anggaran lisensi layanan berbayar?
- Kapan MVP harus tersedia dan apa alasan tenggat tersebut?
- Apakah jadwal mencakup migrasi data, pelatihan, uji keamanan, dan peluncuran bertahap?
- Siapa product owner, pengembang, desainer, penguji, administrator, dan penanggung jawab keamanan?
- Siapa menangani insiden dan dukungan setelah peluncuran?
- Berapa kapasitas nyata tim per periode?

Risiko:

- Tenggat ditetapkan sebelum scope dan dependensi tervalidasi.
- Tim kecil menanggung pengembangan sekaligus operasi.
- Biaya layanan meningkat karena penggunaan, penyimpanan, log, atau transfer data.
- Tidak ada pemilik operasional setelah MVP selesai.
- Pengujian migrasi dan keamanan dipangkas untuk mengejar jadwal.

Mitigasi awal:

- Tetapkan scope MVP setelah alur kritis dan dependensi tervalidasi.
- Sisihkan kapasitas untuk migrasi, pengujian, dokumentasi operasi, dan perbaikan pascapeluncuran.
- Tetapkan batas biaya dan notifikasi penggunaan.
- Tentukan pemilik keputusan produk, data, keamanan, dan operasi.

### Hosting dan Ketergantungan Layanan

Penggunaan Google Apps Script, Firestore, dan Vercel belum dianggap keputusan final sampai dikonfirmasi.

#### Google Apps Script

Pertanyaan:

- Apakah Google Apps Script menjalankan proses produksi, otomatisasi, integrasi, atau prototipe?
- Skrip dimiliki akun individu atau akun organisasi?
- Apakah proses bergantung pada Google Sheets sebagai penyimpanan data?
- Berapa volume eksekusi, durasi proses, dan kebutuhan terjadwal?
- Apa dampak saat kuota, izin, atau sesi akun Google berakhir?
- Siapa dapat melihat, mengubah, dan menerbitkan skrip?

Risiko:

- Kuota eksekusi, pemanggilan API, waktu proses, atau trigger terlampaui.
- Kepemilikan skrip hilang saat pegawai keluar.
- Perubahan spreadsheet merusak proses tanpa validasi.
- Kredensial atau data sensitif tersimpan di kode, sheet, atau log.
- Proses sulit dipantau dan dipulihkan.

Mitigasi awal:

- Gunakan kepemilikan organisasi dan akses berbasis peran.
- Catat kuota relevan berdasarkan paket Google Workspace.
- Hindari penyimpanan rahasia di kode atau spreadsheet.
- Tetapkan logging, notifikasi kegagalan, retry terbatas, dan prosedur pemulihan.
- Siapkan jalur migrasi jika volume melebihi batas Apps Script.

#### Firestore

Pertanyaan:

- Data apa yang akan disimpan di Firestore?
- Apakah data pegawai sensitif, dokumen, atau data payroll termasuk?
- Region mana yang digunakan?
- Bagaimana aturan akses dan pemisahan organisasi diterapkan?
- Apakah akses dilakukan langsung dari klien atau melalui backend?
- Berapa kebutuhan baca, tulis, penyimpanan, backup, dan retensi?
- Bagaimana ekspor, pemulihan, dan penghapusan data dilakukan?

Risiko:

- Security Rules terlalu longgar membuka data antar pengguna atau organisasi.
- Pola query menghasilkan biaya baca tinggi.
- Model data menyulitkan perubahan, audit, atau migrasi.
- Penghapusan aplikasi ikut menghapus data tanpa pemulihan memadai.
- Region penyimpanan tidak sesuai kewajiban organisasi.
- Indeks, kuota, atau batas transaksi menghambat alur kritis.

Mitigasi awal:

- Terapkan default deny dan uji Security Rules.
- Batasi akses data berdasarkan identitas, organisasi, dan peran.
- Hindari data sensitif yang tidak diperlukan.
- Aktifkan prosedur backup, ekspor, pemulihan, dan uji restore.
- Pantau biaya dan penggunaan.
- Dokumentasikan model data, retensi, dan kepemilikan koleksi.

#### Vercel

Pertanyaan:

- Apakah Vercel digunakan untuk frontend, API, fungsi serverless, atau seluruh aplikasi?
- Paket layanan apa yang tersedia?
- Region eksekusi dan penyimpanan apa yang dibutuhkan?
- Berapa batas build, bandwidth, durasi fungsi, ukuran payload, dan concurrency?
- Bagaimana secrets, domain, log, preview deployment, dan akses tim dikelola?
- Apakah preview deployment boleh memakai data produksi?

Risiko:

- Batas fungsi atau bandwidth mengganggu proses HRIS.
- Preview deployment membocorkan data atau konfigurasi produksi.
- Log menyimpan data pribadi atau token.
- Ketergantungan pada fitur khusus menyulitkan perpindahan hosting.
- Biaya meningkat tanpa batas penggunaan.

Mitigasi awal:

- Pisahkan konfigurasi dan data tiap lingkungan.
- Larang data produksi pada preview kecuali ada kontrol setara produksi.
- Minimalkan data sensitif dalam log.
- Terapkan notifikasi biaya dan penggunaan.
- Simpan prosedur deployment, rollback, ekspor konfigurasi, dan pemulihan domain.

### Konektivitas, Perangkat, dan Kuota

Pertanyaan:

- Apakah pengguna bekerja melalui jaringan kantor, rumah, atau seluler?
- Apakah ada lokasi dengan koneksi lambat atau tidak stabil?
- Apakah akses wajib tersedia saat offline?
- Perangkat milik perusahaan atau pribadi?
- Browser dan versi minimum apa yang didukung?
- Apakah perangkat dipakai bersama?
- Berapa jumlah pengguna, pengguna serentak, dan transaksi harian?
- Kuota layanan apa yang berlaku pada paket saat ini?

Risiko:

- Login atau penyimpanan data gagal pada jaringan tidak stabil.
- Pengguna pada perangkat bersama meninggalkan sesi aktif.
- Antarmuka tidak berfungsi pada perangkat lama.
- Proses besar gagal akibat timeout atau kuota.
- Retry tanpa batas membuat data duplikat atau biaya melonjak.

Mitigasi awal:

- Rancang alur kritis dengan status proses dan pesan kegagalan jelas.
- Gunakan operasi idempoten untuk proses yang dapat dikirim ulang.
- Tetapkan timeout sesi dan logout aman pada perangkat bersama.
- Uji pada matriks perangkat dan kondisi jaringan minimum.
- Pantau kuota serta hentikan proses secara aman sebelum data menjadi inkonsisten.

### Privasi, Keamanan, dan Kepatuhan Data Pegawai

Data pegawai dapat mencakup data pribadi dan data sensitif. Klasifikasi final harus dilakukan sebelum desain penyimpanan dan akses.

Pertanyaan wajib:

1. Data pegawai apa yang diproses, untuk tujuan apa, dan siapa pemiliknya?
2. Apakah data mencakup identitas resmi, alamat, kontak, kesehatan, biometrik, payroll, pajak, rekening, atau dokumen keluarga?
3. Apa dasar pemrosesan dan kewajiban hukum yang berlaku?
4. Berapa masa retensi tiap kategori data?
5. Bagaimana permintaan akses, koreksi, ekspor, dan penghapusan ditangani?
6. Apakah data boleh diproses atau disimpan di luar wilayah tertentu?
7. Vendor mana yang menjadi pemroses data?
8. Apakah dibutuhkan persetujuan, perjanjian pemrosesan data, atau penilaian dampak privasi?
9. Berapa target waktu pelaporan dan penanganan insiden?
10. Aktivitas apa yang wajib masuk audit log?

Kontrol minimum yang perlu divalidasi:

- Akun individual; hindari akun bersama.
- Role-based access control dengan prinsip least privilege.
- Pemisahan peran pegawai, atasan, HR, payroll, administrator, dan auditor.
- Multi-factor authentication untuk administrator dan akses sensitif.
- Enkripsi saat transit dan saat tersimpan.
- Secrets disimpan pada secret manager atau mekanisme platform yang sesuai.
- Audit log untuk login, perubahan peran, akses sensitif, ekspor, dan perubahan data penting.
- Masking data sensitif pada UI, log, analitik, dan lingkungan nonproduksi.
- Retensi dan penghapusan data terjadwal.
- Review akses berkala dan pencabutan akses segera saat pegawai keluar.
- Prosedur respons insiden, backup, restore, dan pemulihan bencana.

### Daftar Risiko Utama

| ID | Risiko | Dampak | Kemungkinan awal | Mitigasi discovery |
|---|---|---|---|---|
| R-01 | Autentikasi salah atau sesi diambil alih | Akses tanpa izin ke data pegawai | Belum dinilai | Validasi metode login, MFA, sesi, pemulihan akun, dan rate limiting |
| R-02 | Akun dipakai bersama | Audit tidak andal, akses sulit dicabut | Tinggi jika diizinkan | Wajibkan akun individual dan larang berbagi kredensial |
| R-03 | Hak akses terlalu luas | Kebocoran atau perubahan data sensitif | Tinggi | Definisikan matriks peran dan uji least privilege |
| R-04 | Akun pegawai keluar tetap aktif | Akses pascakerja | Sedang | Otomatiskan atau tetapkan SLA deprovisioning |
| R-05 | Pencocokan identitas salah | Data pegawai tertukar | Sedang | Gunakan ID unik; lakukan rekonsiliasi sebelum migrasi |
| R-06 | Data hilang saat migrasi | Gangguan operasi dan hilangnya riwayat | Sedang | Backup, dry run, validasi jumlah dan checksum, rollback |
| R-07 | Data tertimpa akibat sinkronisasi | Rekam pegawai tidak konsisten | Sedang | Tetapkan sumber data utama dan aturan konflik |
| R-08 | Backup tersedia tetapi gagal dipulihkan | Kehilangan data permanen | Sedang | Uji restore berkala dan catat hasil |
| R-09 | Kuota Apps Script, Firestore, atau Vercel terlampaui | Fitur berhenti atau biaya naik | Belum dinilai | Ukur beban, pasang alert, tetapkan batas biaya |
| R-10 | Ketergantungan layanan eksternal | Gangguan saat vendor bermasalah | Sedang | Graceful failure, retry terbatas, prosedur manual, status layanan |
| R-11 | Vendor lock-in | Migrasi mahal dan lambat | Sedang | Gunakan format data portabel dan dokumentasikan ekspor |
| R-12 | Data sensitif masuk log atau preview | Kebocoran data | Sedang | Redaksi log dan isolasi lingkungan |
| R-13 | Kepatuhan belum dipetakan | Risiko hukum dan reputasi | Belum dinilai | Review legal, privasi, retensi, dan lokasi data |
| R-14 | Scope “satu akun” ambigu | Solusi salah dan pekerjaan ulang | Tinggi | Tetapkan definisi operasional sebelum spesifikasi |
| R-15 | Koneksi tidak stabil | Transaksi gagal atau duplikat | Sedang | Idempotensi, status transaksi, retry terkendali |
| R-16 | Administrator tunggal | Operasi terhenti saat personel tidak tersedia | Sedang | Minimal dua admin terotorisasi dan prosedur pemulihan |

### Batasan MVP yang Disarankan untuk Validasi

Asumsi awal, bukan keputusan final:

- MVP memakai akun individual, bukan akun bersama.
- MVP menyatukan autentikasi dan otorisasi untuk modul terpilih, bukan seluruh proses HRIS.
- Migrasi hanya mencakup data identitas dan akses yang diperlukan.
- Data historis tetap pada sistem lama jika tidak dibutuhkan alur MVP.
- Offline penuh tidak termasuk kecuali kondisi konektivitas membuktikan kebutuhan.
- Integrasi baru dibatasi pada layanan yang punya API stabil atau jalur ekspor yang dapat diuji.
- Laporan lanjutan, automasi nonkritis, dan kustomisasi per unit ditunda.
- Peluncuran dilakukan bertahap dengan kelompok pengguna terbatas.

### Kriteria Keluar Discovery

Bagian batasan dan risiko dianggap cukup untuk masuk spesifikasi setelah:

- Definisi “satu akun” disetujui.
- Scope modul dan pengguna MVP disepakati.
- Matriks peran dan akses awal tersedia.
- Sumber data identitas utama ditetapkan.
- Platform, hosting, dan layanan yang digunakan dikonfirmasi.
- Kuota, biaya, region, dan kepemilikan layanan diperiksa.
- Kebutuhan konektivitas dan perangkat minimum dicatat.
- Kategori data pegawai, retensi, dan kewajiban kepatuhan dipetakan.
- Strategi migrasi, backup, restore, dan rollback disetujui.
- Pemilik setiap risiko dan target mitigasi ditentukan.
- Risiko tinggi memiliki keputusan: dimitigasi, diterima, dipindahkan, atau mengubah scope.

## Alur Utama dan Spesifikasi

> Status: belum siap difinalkan. Alur dan spesifikasi berikut hanya dapat ditetapkan setelah pertanyaan kritis pada bagian **Prasyarat Konfirmasi** terjawab. Nilai yang belum didukung konteks workspace ditandai **Asumsi** atau **Pertanyaan terbuka**. Acceptance criteria belum ditetapkan pada tahap discovery.

### Prasyarat Konfirmasi

| Topik | Pertanyaan kritis | Dampak keputusan |
|---|---|---|
| Arti satu akun | Apakah satu akun berarti satu kredensial per orang, satu identitas global, atau satu sesi untuk seluruh modul? | Menentukan model identitas, login, dan pemulihan akun. |
| Cakupan organisasi | Dapatkah satu pengguna terhubung ke lebih dari satu perusahaan, entitas, cabang, atau tenant? | Menentukan pemilihan konteks organisasi dan isolasi data. |
| Identitas unik | Data apa yang menjadi identitas utama: email, nomor ponsel, NIK karyawan, ID pengguna, atau identitas lain? | Menentukan deduplikasi dan penggabungan akun. |
| Kepemilikan akun | Apakah akun dimiliki individu atau dibuat dan dikelola organisasi? | Menentukan perubahan identitas, penonaktifan, dan pemulihan. |
| Metode autentikasi | Metode apa yang berlaku: kata sandi, OTP, SSO, atau kombinasi? | Menentukan input login dan kontrol keamanan. |
| Peran | Dapatkah pengguna memiliki beberapa peran sekaligus? Apakah peran berlaku global atau per organisasi? | Menentukan pemilihan peran dan evaluasi izin. |
| Modul | Modul HRIS apa yang masuk MVP? | Menentukan tujuan setelah login dan batas akses. |
| Akun lama | Apakah pengguna saat ini memiliki akun terpisah per modul atau organisasi? | Menentukan kebutuhan migrasi dan penggabungan akun. |
| Penggabungan | Siapa yang boleh menggabungkan akun dan bukti apa yang diperlukan? | Mencegah pengambilalihan akun atau kebocoran data. |
| Sumber data | Sistem mana menjadi sumber utama identitas, hubungan kerja, peran, dan izin? | Mencegah konflik data antarmodul. |
| Status pengguna | Status apa yang berlaku: aktif, belum aktif, ditangguhkan, keluar, atau dihapus? | Menentukan hasil login dan akses data historis. |
| Logout | Apakah logout mengakhiri seluruh sesi YIQUL atau hanya modul aktif? | Menentukan arti sesi satu akun. |
| Pemulihan | Kanal pemulihan mana yang telah diverifikasi dan siapa yang menangani kegagalan pemulihan? | Menentukan keamanan serta jalur dukungan. |
| Audit | Aktivitas autentikasi dan perubahan akses apa yang wajib dicatat? | Menentukan kebutuhan audit dan investigasi. |

### Definisi Kerja Sementara: Satu Akun

**Asumsi untuk validasi:** satu akun berarti satu identitas pengguna dan satu kredensial yang dapat digunakan untuk mengakses modul HRIS YIQUL yang diizinkan, tanpa membuat kredensial terpisah pada setiap modul.

Satu akun tidak otomatis berarti:

- satu peran;
- akses ke semua modul;
- akses ke semua organisasi;
- penggabungan otomatis seluruh akun lama;
- satu profil ketenagakerjaan untuk seluruh organisasi;
- izin yang sama pada setiap modul;
- data lintas organisasi dapat saling terlihat.

Definisi final wajib menyebut:

1. cakupan identitas;
2. cakupan sesi;
3. hubungan akun dengan organisasi;
4. hubungan akun dengan peran;
5. aturan akun lama;
6. sumber utama data identitas dan izin.

### Entitas Minimum

| Entitas | Fungsi | Atribut minimum | Sumber data |
|---|---|---|---|
| Akun | Menyimpan identitas autentikasi pengguna. | ID akun, pengenal login, status akun, metode autentikasi | Pertanyaan terbuka |
| Pengguna | Mewakili individu pemilik akun. | ID pengguna, nama tampil, kontak terverifikasi | Pertanyaan terbuka |
| Keanggotaan organisasi | Menghubungkan pengguna dengan perusahaan, entitas, atau tenant. | ID pengguna, ID organisasi, status hubungan | Pertanyaan terbuka |
| Peran | Mengelompokkan tanggung jawab pengguna. | ID peran, nama peran, cakupan organisasi | Pertanyaan terbuka |
| Izin | Menentukan tindakan yang boleh dilakukan. | modul, sumber daya, tindakan, cakupan | Pertanyaan terbuka |
| Modul | Mewakili fitur HRIS yang dapat diakses. | ID modul, nama, status ketersediaan | Pertanyaan terbuka |
| Sesi | Menyimpan status autentikasi aktif. | ID sesi, ID akun, waktu dibuat, waktu kedaluwarsa | Sistem autentikasi, belum dikonfirmasi |

Entitas tambahan tidak dibuat sebelum kebutuhan nyata terkonfirmasi.

### Status Minimum

#### Status akun

| Status | Makna | Dampak |
|---|---|---|
| Belum aktif | Akun dibuat tetapi aktivasi belum selesai. | Login ditolak atau diarahkan ke aktivasi. |
| Aktif | Akun dapat diautentikasi. | Akses tetap mengikuti keanggotaan dan izin. |
| Ditangguhkan | Akses dihentikan sementara. | Login atau penggunaan sesi ditolak. |
| Dinonaktifkan | Akun tidak lagi boleh digunakan. | Seluruh sesi dicabut sesuai kebijakan. |
| Terkunci | Login dibatasi akibat kontrol keamanan. | Pemulihan atau bantuan admin diperlukan. |

Nama dan transisi status masih perlu dikonfirmasi terhadap sistem yang tersedia.

#### Status keanggotaan organisasi

| Status | Makna | Dampak |
|---|---|---|
| Diundang | Hubungan dengan organisasi belum diterima atau diaktifkan. | Akses organisasi belum tersedia. |
| Aktif | Pengguna memiliki hubungan aktif dengan organisasi. | Modul tampil sesuai izin. |
| Ditangguhkan | Hubungan sementara tidak dapat digunakan. | Akses organisasi ditolak. |
| Berakhir | Hubungan kerja atau akses telah selesai. | Akses operasional dihentikan; data historis mengikuti kebijakan. |

### Alur 1: Login

#### Tujuan

Mengautentikasi pengguna sekali untuk mengakses modul HRIS YIQUL yang diizinkan.

#### Input

- pengenal login sesuai metode yang dikonfirmasi;
- bukti autentikasi, seperti kata sandi, OTP, atau respons SSO;
- konteks keamanan yang tersedia, seperti perangkat dan alamat IP.

#### Proses

1. Sistem menerima pengenal login.
2. Sistem mencari akun pada sumber identitas utama.
3. Sistem memeriksa status akun.
4. Sistem memverifikasi bukti autentikasi.
5. Sistem membuat sesi bila autentikasi berhasil.
6. Sistem memuat organisasi, peran, izin, dan modul yang tersedia.
7. Sistem menentukan tujuan berikutnya:
   - langsung ke beranda bila hanya satu konteks valid;
   - ke pemilihan organisasi atau peran bila terdapat beberapa konteks;
   - ke halaman tanpa akses bila akun valid tetapi tidak memiliki akses modul.

#### Output

- sesi aktif;
- identitas pengguna;
- daftar konteks organisasi yang boleh dipilih;
- peran dan izin efektif;
- daftar modul yang dapat diakses;
- tujuan navigasi awal;
- pesan error aman bila gagal.

#### Aturan bisnis

- Autentikasi berhasil tidak otomatis memberikan akses modul.
- Akun nonaktif, ditangguhkan, atau terkunci tidak boleh membuat sesi baru.
- Pesan kegagalan tidak boleh mengungkap apakah pengenal login terdaftar.
- Izin selalu dihitung dari data terbaru pada sumber yang disepakati.
- Sesi lama harus mengikuti kebijakan pencabutan saat status akun atau izin berubah.
- Batas percobaan login, durasi sesi, dan autentikasi tambahan merupakan pertanyaan terbuka.

### Alur 2: Identifikasi Pengguna

#### Tujuan

Menghubungkan kredensial yang berhasil diverifikasi dengan satu individu yang benar.

#### Input

- pengenal login terverifikasi;
- ID dari penyedia identitas bila memakai SSO;
- data akun lama bila migrasi diperlukan;
- atribut organisasi yang telah dikonfirmasi.

#### Proses

1. Sistem mencocokkan pengenal dengan akun.
2. Sistem memverifikasi bahwa akun terhubung ke satu pengguna.
3. Sistem memuat seluruh keanggotaan organisasi yang sah.
4. Sistem mendeteksi konflik identitas atau kemungkinan akun ganda.
5. Sistem menghentikan penggabungan otomatis bila kecocokan tidak pasti.

#### Output

- satu ID pengguna;
- daftar keanggotaan organisasi;
- status konflik bila ditemukan;
- instruksi penyelesaian konflik.

#### Aturan bisnis

- Nama tidak boleh menjadi dasar tunggal pencocokan identitas.
- NIK karyawan belum boleh dianggap unik lintas organisasi tanpa konfirmasi.
- Email atau nomor ponsel belum boleh dianggap milik permanen pengguna tanpa aturan verifikasi.
- Konflik identitas tidak boleh diselesaikan dengan penggabungan otomatis berdasarkan kemiripan data.
- Data sensitif dari akun kandidat tidak boleh ditampilkan sebelum kepemilikan terverifikasi.

### Alur 3: Pemilihan Organisasi dan Peran

#### Tujuan

Menetapkan konteks kerja sebelum pengguna membuka modul.

#### Input

- ID pengguna;
- daftar keanggotaan organisasi aktif;
- daftar peran aktif;
- izin pada setiap organisasi;
- konteks terakhir, bila penyimpanan konteks diizinkan.

#### Proses

1. Sistem menyaring keanggotaan yang tidak aktif.
2. Sistem menampilkan organisasi yang dapat diakses.
3. Pengguna memilih organisasi bila lebih dari satu tersedia.
4. Sistem menentukan peran efektif dalam organisasi tersebut.
5. Sistem meminta pemilihan peran hanya bila peran harus digunakan secara terpisah.
6. Sistem memuat modul berdasarkan izin efektif.

#### Output

- organisasi aktif;
- peran efektif;
- izin efektif;
- daftar modul;
- konteks sesi yang diperbarui.

#### Aturan bisnis

- Pemilihan organisasi tidak boleh mengubah kepemilikan akun.
- Data dan izin satu organisasi tidak boleh terbawa ke organisasi lain.
- Bila beberapa peran dapat digabung, izin efektif mengikuti aturan penggabungan yang harus dikonfirmasi.
- Bila peran wajib dipisah, pengguna harus memilih peran aktif sebelum masuk modul.
- Konflik izin, prioritas penolakan, dan dukungan pergantian konteks tanpa login ulang masih terbuka.

### Alur 4: Penggabungan Akun atau Peran

#### Tujuan

Mengurangi akun ganda tanpa menggabungkan identitas atau akses yang tidak sah.

#### Kondisi pemicu

- pengguna memiliki kredensial berbeda untuk modul berbeda;
- pengguna memiliki akun lama pada beberapa organisasi;
- admin menemukan duplikasi;
- migrasi menghasilkan lebih dari satu kandidat akun.

#### Input

- akun sumber dan akun tujuan;
- bukti kepemilikan setiap akun;
- identitas pengguna;
- keanggotaan organisasi;
- peran dan izin;
- riwayat data yang harus dipertahankan.

#### Proses yang perlu dikonfirmasi

1. Pengguna atau admin memulai permintaan penggabungan.
2. Sistem memverifikasi kepemilikan seluruh akun terkait.
3. Sistem mendeteksi konflik identitas, organisasi, peran, dan data.
4. Sistem menampilkan dampak penggabungan.
5. Pihak berwenang mengonfirmasi penggabungan.
6. Sistem menetapkan satu akun utama.
7. Sistem memindahkan atau menautkan akses sesuai aturan migrasi.
8. Sistem menonaktifkan kredensial duplikat.
9. Sistem mencatat audit dan memberi notifikasi.

#### Output

- satu akun utama;
- daftar organisasi, peran, dan modul yang tetap berlaku;
- status akun lama;
- catatan audit;
- hasil konflik yang tidak dapat digabung.

#### Aturan bisnis

- Penggabungan akun merupakan tindakan sensitif dan tidak boleh otomatis tanpa bukti kepemilikan memadai.
- Penggabungan tidak boleh menaikkan izin melebihi izin sah sebelum proses.
- Data historis tidak boleh dihapus hanya karena kredensial digabung.
- Pembatalan, pemisahan ulang, otoritas admin, dan strategi migrasi merupakan pertanyaan terbuka.
- Bila kebutuhan penggabungan belum terbukti, MVP cukup memakai satu login untuk akun baru dan jalur manual bagi akun lama.

### Alur 5: Akses Modul

#### Tujuan

Memberi akses hanya ke modul dan tindakan yang diizinkan dalam konteks aktif.

#### Input

- sesi aktif;
- ID pengguna;
- organisasi aktif;
- peran efektif;
- izin terbaru;
- status modul.

#### Proses

1. Sistem memvalidasi sesi.
2. Sistem memvalidasi status akun dan keanggotaan.
3. Sistem menghitung atau mengambil izin efektif.
4. Sistem menampilkan modul yang tersedia.
5. Saat modul dibuka, sistem memeriksa izin pada server.
6. Sistem mengizinkan atau menolak tindakan.

#### Output

- halaman modul;
- data sesuai cakupan izin;
- status akses ditolak;
- tujuan login ulang bila sesi tidak valid.

#### Aturan bisnis

- Penyembunyian menu bukan kontrol keamanan.
- Setiap API modul wajib memeriksa autentikasi, organisasi, dan izin.
- Pengguna tidak boleh mengakses data organisasi lain dengan mengubah URL, ID, atau payload.
- Modul nonaktif atau di luar MVP tidak ditampilkan.
- Perubahan peran dan izin harus berlaku sesuai kebijakan propagasi yang dikonfirmasi.
- Sumber data modul tetap milik sistem terkait; akun terpadu tidak otomatis menyatukan seluruh data bisnis.

### Alur 6: Pergantian Organisasi atau Peran

#### Tujuan

Memindahkan konteks tanpa mencampur data dan izin.

#### Input

- sesi aktif;
- organisasi atau peran tujuan;
- daftar konteks yang diizinkan.

#### Proses

1. Pengguna memilih konteks tujuan.
2. Sistem memvalidasi akses ke konteks tersebut.
3. Sistem mengganti organisasi dan peran aktif.
4. Sistem memuat ulang izin serta modul.
5. Sistem membersihkan data antarmuka dari konteks sebelumnya.
6. Sistem mengarahkan pengguna ke tujuan yang valid.

#### Output

- konteks aktif baru;
- izin dan modul baru;
- pesan penolakan bila konteks tidak lagi tersedia.

#### Aturan bisnis

- Konteks tujuan harus diverifikasi pada server.
- URL yang tidak valid pada konteks baru harus diarahkan ke beranda atau halaman tanpa akses.
- Draft, cache, dan data lokal tidak boleh bocor antarorganisasi.
- Dukungan pergantian konteks dalam MVP perlu dikonfirmasi.

### Alur 7: Logout

#### Tujuan

Mengakhiri akses pengguna secara aman.

#### Input

- sesi aktif;
- pilihan cakupan logout bila lebih dari satu jenis sesi didukung.

#### Proses

1. Pengguna memilih logout.
2. Sistem mencabut sesi sesuai cakupan yang dikonfirmasi.
3. Sistem menghapus token dan data autentikasi dari klien.
4. Sistem mengarahkan pengguna ke halaman login.
5. Sistem mencegah halaman terlindungi dibuka kembali dari cache.

#### Output

- sesi tidak valid;
- halaman login;
- catatan audit bila diwajibkan.

#### Aturan bisnis

- **Asumsi MVP:** logout mengakhiri sesi untuk seluruh modul YIQUL pada perangkat tersebut.
- Logout seluruh perangkat hanya tersedia bila kebutuhan dikonfirmasi.
- Sesi pada penyedia SSO dapat tetap aktif; perilaku logout SSO wajib dijelaskan kepada pengguna.
- Token yang dicabut tidak boleh diterima kembali oleh API.

### Alur 8: Pemulihan Akun

#### Tujuan

Mengembalikan akses kepada pemilik akun tanpa membuka jalur pengambilalihan.

#### Input

- pengenal akun;
- kanal pemulihan terverifikasi;
- kode atau tautan pemulihan;
- bukti tambahan bila kanal utama tidak tersedia.

#### Proses

1. Pengguna meminta pemulihan.
2. Sistem memberi respons netral.
3. Sistem mengirim instruksi melalui kanal terverifikasi.
4. Pengguna membuktikan kepemilikan.
5. Sistem memperbarui kredensial atau membuka akun sesuai kasus.
6. Sistem mencabut sesi lama sesuai kebijakan.
7. Sistem memberi notifikasi keamanan.

#### Output

- akses dipulihkan;
- kredensial diperbarui;
- sesi lama dicabut bila diwajibkan;
- rujukan dukungan bila verifikasi gagal.

#### Aturan bisnis

- Sistem tidak boleh mengungkap keberadaan akun.
- Tautan atau kode pemulihan harus sekali pakai dan memiliki masa berlaku.
- Perubahan email atau nomor ponsel tidak boleh dilakukan hanya melalui kanal yang sudah tidak dapat diakses.
- Admin tidak boleh melihat atau menetapkan kata sandi pengguna.
- Pemulihan manual memerlukan verifikasi identitas dan audit.
- Kanal, masa berlaku, batas percobaan, serta SLA dukungan masih perlu dikonfirmasi.

### Alur 9: Penanganan Error

| Kondisi | Status pengguna | Respons sistem | Aksi pengguna |
|---|---|---|---|
| Kredensial salah | Belum terautentikasi | Pesan netral; percobaan dicatat | Coba lagi atau pulihkan akun |
| Akun belum aktif | Teridentifikasi, belum aktif | Arahkan ke aktivasi | Selesaikan aktivasi |
| Akun terkunci | Tidak dapat login | Tampilkan jalur pemulihan | Pulihkan akun atau hubungi dukungan |
| Akun ditangguhkan | Tidak dapat mengakses | Tampilkan alasan umum dan jalur bantuan | Hubungi admin berwenang |
| Tidak punya organisasi aktif | Login berhasil, tanpa konteks | Tampilkan halaman tanpa akses | Hubungi admin organisasi |
| Tidak punya izin modul | Terautentikasi | HTTP `403`; jangan tampilkan data | Pilih modul lain atau minta akses |
| Sesi kedaluwarsa | Sesi tidak valid | Arahkan ke login; lindungi data belum tersimpan | Login ulang |
| Organisasi tidak valid | Konteks ditolak | Hapus konteks; minta pemilihan ulang | Pilih organisasi lain |
| Konflik identitas | Proses dihentikan | Jangan gabungkan akun; buat kasus dukungan | Verifikasi kepemilikan |
| Layanan autentikasi gagal | Status tidak pasti | Jangan membuat sesi; tampilkan error sementara | Coba lagi |
| Data izin tidak tersedia | Akses tidak dapat diverifikasi | Tolak akses secara aman | Coba lagi atau hubungi dukungan |
| Modul gagal dimuat | Sesi tetap valid | Tampilkan error modul tanpa logout otomatis | Muat ulang atau buka modul lain |

#### Format error minimum

- kode error internal untuk penelusuran;
- pesan pengguna yang aman;
- tindakan berikutnya;
- ID korelasi bila tersedia;
- timestamp;
- log teknis tanpa kredensial, token, OTP, atau data sensitif.

### Matriks Izin Minimum

| Tindakan | Pengguna | Admin organisasi | Admin platform | Catatan |
|---|---:|---:|---:|---|
| Login ke akun sendiri | Ya | Ya | Ya | Bergantung status akun |
| Melihat organisasi sendiri | Ya | Ya | Ya | Hanya organisasi yang diizinkan |
| Memilih organisasi | Jika lebih dari satu | Jika lebih dari satu | Jika diizinkan | Tidak mengubah keanggotaan |
| Membuka modul | Sesuai izin | Sesuai izin | Sesuai izin | Perlu pemeriksaan server |
| Mengubah peran pengguna | Tidak | Pertanyaan terbuka | Pertanyaan terbuka | Harus diaudit |
| Menggabungkan akun | Pertanyaan terbuka | Pertanyaan terbuka | Pertanyaan terbuka | Wajib verifikasi kepemilikan |
| Menangguhkan akun | Tidak | Pertanyaan terbuka | Pertanyaan terbuka | Cakupan tindakan perlu ditetapkan |
| Memulihkan akun sendiri | Ya | Ya | Ya | Melalui kanal terverifikasi |
| Mencabut semua sesi | Pertanyaan terbuka | Pertanyaan terbuka | Pertanyaan terbuka | Kebutuhan MVP belum pasti |

Nama peran pada tabel bersifat sementara. Peran final harus mengikuti model akses YIQUL yang telah dikonfirmasi.

### Sumber Data dan Kepemilikan

| Data | Sumber utama yang harus ditetapkan | Konsumen |
|---|---|---|
| Kredensial dan status akun | Sistem identitas YIQUL atau penyedia identitas | Login, logout, pemulihan |
| Profil pengguna | Pertanyaan terbuka | Navigasi, tampilan profil |
| Hubungan kerja | Sistem HR utama per organisasi | Keanggotaan dan status akses |
| Organisasi | Master organisasi | Pemilihan konteks |
| Peran | Sistem otorisasi yang disepakati | Seluruh modul |
| Izin | Sistem otorisasi yang disepakati | UI dan API modul |
| Data modul | Sistem pemilik modul | Modul terkait |
| Audit autentikasi | Sistem audit atau log keamanan | Operasional dan investigasi |

Bila dua sumber memberi nilai berbeda, sistem tidak boleh memilih berdasarkan urutan respons. Pemilik data dan aturan resolusi konflik wajib ditetapkan.

### Scope Alur MVP yang Diusulkan

**Asumsi, menunggu konfirmasi:**

- satu identitas dan satu metode login untuk modul yang masuk MVP;
- satu sesi lintas modul YIQUL;
- pemilihan organisasi bila pengguna memiliki lebih dari satu keanggotaan aktif;
- akses modul berdasarkan peran dan izin;
- logout seluruh modul pada perangkat aktif;
- pemulihan melalui satu kanal terverifikasi;
- penolakan aman untuk akun, organisasi, atau izin tidak valid;
- penanganan akun ganda melalui dukungan manual, bukan penggabungan otomatis.

### Di Luar Scope Sampai Dikonfirmasi

- penggabungan akun otomatis;
- pemisahan kembali akun yang telah digabung;
- delegasi akses;
- impersonasi pengguna;
- peran sementara;
- persetujuan akses bertingkat;
- logout terkoordinasi dari seluruh penyedia SSO;
- sinkronisasi profil dua arah;
- akses lintas organisasi tanpa pergantian konteks;
- rekonsiliasi otomatis konflik data;
- konfigurasi izin khusus per individu;
- migrasi massal akun lama.

### Keputusan yang Wajib Dicatat Sebelum Spesifikasi Final

| ID | Keputusan | Status |
|---|---|---|
| DEC-01 | Definisi final satu akun | Terbuka |
| DEC-02 | Pengenal unik pengguna | Terbuka |
| DEC-03 | Metode autentikasi MVP | Terbuka |
| DEC-04 | Sumber utama identitas | Terbuka |
| DEC-05 | Model organisasi atau tenant | Terbuka |
| DEC-06 | Model peran dan penggabungan izin | Terbuka |
| DEC-07 | Daftar modul MVP | Terbuka |
| DEC-08 | Aturan akun lama dan penggabungan | Terbuka |
| DEC-09 | Cakupan logout dan pencabutan sesi | Terbuka |
| DEC-10 | Kanal serta kebijakan pemulihan | Terbuka |
| DEC-11 | Status akun dan keanggotaan | Terbuka |
| DEC-12 | Kebutuhan audit dan retensi log | Terbuka |

Spesifikasi final dan acceptance criteria dibuat setelah keputusan `DEC-01` sampai `DEC-12` memiliki pemilik, jawaban, sumber fakta, dan persetujuan.

## Acceptance Criteria

Acceptance criteria berikut berstatus **draf bersyarat**. Kriteria menjadi final hanya setelah fakta, scope MVP, definisi “satu akun”, matriks peran, kebijakan sesi, metode pemulihan akun, kewajiban audit, dan standar perlindungan data disetujui. Nilai dalam `[kurung siku]` wajib diisi dari keputusan produk, keamanan, legal, atau konteks workspace.

### Prasyarat Persetujuan

Acceptance criteria dapat diuji setelah keputusan berikut terdokumentasi:

- Identitas utama akun: `[email/nomor telepon/ID karyawan/lainnya]`.
- Cakupan “satu akun”: `[satu perusahaan/beberapa perusahaan/seluruh modul HRIS/lainnya]`.
- Daftar peran dan izin setiap peran.
- Status pengguna yang boleh login: `[aktif/nonaktif/ditangguhkan/lainnya]`.
- Metode autentikasi: `[kata sandi/SSO/MFA/lainnya]`.
- Durasi sesi aktif dan sesi tidak aktif.
- Aturan sesi paralel serta perangkat yang diizinkan.
- Metode pemulihan akun dan kanal verifikasi.
- Modul yang masuk scope MVP.
- Peristiwa yang wajib masuk audit log.
- Masa retensi audit log.
- Batas waktu respons untuk login, logout, dan pemulihan akun.
- Perilaku saat jaringan lambat, terputus, atau permintaan berulang.
- Klasifikasi data pribadi dan data perusahaan.
- Aturan isolasi data antarperusahaan atau tenant.
- Pesan kesalahan yang boleh ditampilkan tanpa membocorkan informasi sensitif.

### Login dengan Kredensial Valid

**Given** pengguna terdaftar, berstatus boleh login, dan memiliki kredensial valid sesuai metode autentikasi yang disetujui  
**When** pengguna mengirim permintaan login  
**Then** sistem memverifikasi identitas pengguna, membuat sesi sesuai kebijakan sesi, dan membuka halaman awal yang disetujui dalam waktu maksimal `[nilai]` pada kondisi jaringan normal.

**Given** pengguna memiliki akses ke lebih dari satu perusahaan atau konteks kerja sesuai definisi “satu akun” yang disetujui  
**When** login berhasil  
**Then** sistem menampilkan atau memilih konteks kerja sesuai aturan `[aturan pemilihan konteks]` tanpa meminta pembuatan akun terpisah.

**Given** pengguna hanya memiliki satu konteks kerja  
**When** login berhasil  
**Then** sistem membuka konteks tersebut tanpa langkah pemilihan yang tidak diperlukan.

### Login dengan Kredensial Tidak Valid

**Given** identitas akun tidak terdaftar atau kredensial salah  
**When** pengguna mencoba login  
**Then** sistem menolak login, tidak membuat sesi, dan menampilkan pesan umum yang tidak mengungkap apakah identitas akun terdaftar.

**Given** pengguna gagal login sebanyak `[jumlah]` kali dalam `[durasi]`  
**When** pengguna mencoba login kembali  
**Then** sistem menerapkan kontrol `[penundaan/pembatasan/penguncian/verifikasi tambahan]` sesuai kebijakan keamanan yang disetujui.

**Given** akun berstatus tidak boleh login  
**When** kredensial yang benar dikirim  
**Then** sistem menolak login, tidak membuat sesi, dan menampilkan tindakan lanjutan sesuai status akun tanpa membuka data yang tidak berhak diakses.

**Given** autentikasi memerlukan MFA atau verifikasi tambahan  
**When** verifikasi tambahan tidak valid, kedaluwarsa, atau melewati batas percobaan  
**Then** sistem menolak login dan tidak membuat sesi terautentikasi.

### Akses Sesuai Peran

**Given** pengguna telah login dan memiliki peran `[peran]` pada konteks kerja `[konteks]`  
**When** pengguna membuka fitur `[fitur dalam scope MVP]`  
**Then** sistem hanya menampilkan data dan tindakan yang tercantum dalam matriks izin untuk kombinasi peran dan konteks tersebut.

**Given** satu akun memiliki peran berbeda pada dua konteks kerja  
**When** pengguna berpindah konteks  
**Then** sistem menerapkan izin konteks tujuan dan tidak mempertahankan izin dari konteks sebelumnya.

**Given** izin pengguna berubah saat sesi masih aktif  
**When** pengguna meminta data atau menjalankan tindakan berikutnya  
**Then** sistem menerapkan perubahan izin dalam waktu `[nilai]` sesuai keputusan sinkronisasi izin.

### Penolakan Akses

**Given** pengguna telah login tetapi tidak memiliki izin untuk fitur, data, atau tindakan tertentu  
**When** pengguna mengaksesnya melalui antarmuka, URL langsung, atau API  
**Then** sistem menolak permintaan dengan respons yang disetujui, tidak mengembalikan data terlindungi, dan tidak menjalankan perubahan.

**Given** pengguna memiliki akses pada perusahaan atau tenant A tetapi tidak pada perusahaan atau tenant B  
**When** pengguna mengganti ID konteks, parameter, atau URL untuk meminta data tenant B  
**Then** sistem menolak permintaan dan tidak mengungkap keberadaan maupun isi data tenant B.

**Given** akses ditolak  
**When** sistem menampilkan pesan kesalahan  
**Then** pesan memberi arahan yang dapat ditindaklanjuti tanpa membocorkan data, struktur izin internal, kredensial, token, atau detail keamanan.

### Sesi

**Given** login berhasil  
**When** sesi dibuat  
**Then** token atau pengenal sesi memenuhi kebijakan keamanan yang disetujui, tidak tampil pada URL, dan hanya berlaku untuk cakupan serta durasi yang ditetapkan.

**Given** sesi tidak aktif selama `[durasi]` atau mencapai batas maksimum `[durasi]`  
**When** pengguna mengirim permintaan berikutnya  
**Then** sistem menolak sesi yang kedaluwarsa, meminta autentikasi ulang, dan tidak memproses tindakan terlindungi.

**Given** kebijakan mengizinkan atau melarang sesi paralel  
**When** akun login dari perangkat atau browser lain  
**Then** sistem menjalankan perilaku `[mempertahankan/mencabut/membatasi]` sesi sesuai kebijakan yang disetujui.

**Given** pengguna berpindah konteks kerja dalam satu sesi  
**When** konteks tujuan aktif  
**Then** setiap permintaan berikutnya memakai konteks tujuan dan tidak mencampur data, cache, izin, atau navigasi dari konteks sebelumnya.

**Given** token sesi tidak valid, telah dicabut, atau telah kedaluwarsa  
**When** token digunakan  
**Then** sistem menolak permintaan tanpa memperpanjang atau mengaktifkan kembali token tersebut.

### Logout

**Given** pengguna memiliki sesi aktif  
**When** pengguna memilih logout  
**Then** sistem mencabut sesi sesuai cakupan logout yang disetujui, menghapus artefak autentikasi sisi klien yang relevan, dan mengarahkan pengguna ke halaman publik yang ditetapkan.

**Given** logout berhasil  
**When** pengguna memakai tombol kembali, membuka URL terlindungi, atau memakai ulang token sesi lama  
**Then** sistem tidak menampilkan data terlindungi dan meminta autentikasi ulang.

**Given** permintaan logout mengalami gangguan jaringan  
**When** koneksi tersedia kembali  
**Then** aplikasi menjalankan perilaku pemulihan `[nilai yang disetujui]` dan tidak menyatakan logout berhasil sebelum status sesi dapat dipastikan.

### Pemulihan Akun

**Given** pengguna memenuhi syarat pemulihan akun  
**When** pengguna meminta pemulihan melalui kanal yang disetujui  
**Then** sistem mengirim instruksi atau bukti verifikasi hanya melalui kanal terverifikasi dan menampilkan respons yang tidak mengungkap apakah akun terdaftar.

**Given** kode atau tautan pemulihan valid dan belum digunakan  
**When** pengguna menyelesaikan verifikasi dalam masa berlaku `[durasi]`  
**Then** sistem mengizinkan tindakan pemulihan yang disetujui dan membatalkan kode atau tautan setelah digunakan.

**Given** kode atau tautan pemulihan salah, telah digunakan, atau kedaluwarsa  
**When** pengguna mengirimnya  
**Then** sistem menolak pemulihan tanpa mengubah akun atau sesi.

**Given** pemulihan akun berhasil  
**When** kebijakan pencabutan sesi mensyaratkannya  
**Then** sistem mencabut sesi lama dalam waktu `[nilai]` dan memberi notifikasi melalui kanal yang disetujui.

**Given** permintaan pemulihan melebihi batas `[jumlah]` dalam `[durasi]`  
**When** permintaan baru dikirim  
**Then** sistem menerapkan pembatasan sesuai kebijakan keamanan tanpa mengunci pengguna sah secara permanen.

### Kondisi Jaringan Buruk

**Given** jaringan lambat melebihi `[ambang waktu]`  
**When** pengguna mengirim login, logout, pemulihan akun, atau tindakan perubahan data  
**Then** aplikasi menampilkan status proses atau kegagalan yang jelas dan tidak menganggap operasi berhasil tanpa konfirmasi server.

**Given** koneksi terputus sebelum server menerima permintaan  
**When** aplikasi mendeteksi kegagalan  
**Then** aplikasi tidak mengubah status lokal menjadi berhasil dan menyediakan tindakan coba lagi yang aman.

**Given** koneksi terputus setelah server memproses permintaan tetapi sebelum respons diterima  
**When** pengguna mencoba ulang  
**Then** operasi yang berisiko menghasilkan duplikasi memakai mekanisme idempotensi atau pemeriksaan status sesuai keputusan teknis yang disetujui.

**Given** jaringan kembali tersedia  
**When** pengguna melanjutkan penggunaan aplikasi  
**Then** aplikasi memvalidasi ulang sesi dan izin sebelum menampilkan atau mengirim data terlindungi.

**Given** data lama tersimpan pada cache antarmuka  
**When** sesi berakhir, konteks kerja berubah, atau pengguna logout  
**Then** aplikasi tidak menampilkan data cache yang tidak lagi boleh diakses.

### Pencatatan Audit

Kriteria bagian ini berlaku hanya jika pencatatan audit ditetapkan wajib.

**Given** peristiwa `[daftar peristiwa wajib]` terjadi  
**When** sistem memproses peristiwa tersebut  
**Then** audit log mencatat minimal `[waktu, ID aktor, konteks kerja, jenis peristiwa, hasil, sumber permintaan, metadata yang disetujui]`.

**Given** autentikasi atau akses gagal  
**When** peristiwa termasuk kategori yang wajib diaudit  
**Then** audit log mencatat hasil kegagalan tanpa menyimpan kata sandi, token, kode pemulihan, atau data sensitif terlarang.

**Given** audit log telah dibuat  
**When** pengguna tanpa izin audit mencoba membaca, mengubah, atau menghapusnya  
**Then** sistem menolak akses.

**Given** masa retensi audit berakhir  
**When** proses retensi berjalan  
**Then** data audit dihapus atau diarsipkan sesuai kebijakan retensi yang disetujui dan kewajiban hukum yang berlaku.

**Given** audit log wajib tetapi layanan pencatatan gagal  
**When** peristiwa kritis terjadi  
**Then** sistem menjalankan perilaku `[gagal tertutup/antrean aman/peringatan operasional]` sesuai keputusan risiko yang disetujui.

### Perlindungan Data

**Given** data dikirim antara klien dan layanan  
**When** komunikasi berlangsung  
**Then** data memakai protokol dan konfigurasi enkripsi transit yang disetujui.

**Given** data sensitif disimpan  
**When** sistem menulis data ke penyimpanan, cadangan, cache, atau log  
**Then** data dilindungi sesuai klasifikasi, kebijakan enkripsi, retensi, dan pembatasan akses yang disetujui.

**Given** pengguna meminta data melalui UI atau API  
**When** sistem membentuk respons  
**Then** respons hanya memuat field yang diperlukan dan diizinkan untuk peran serta konteks aktif.

**Given** aplikasi mencatat error atau telemetri  
**When** log dibuat  
**Then** log tidak memuat kata sandi, token sesi, kode MFA, tautan pemulihan lengkap, atau data pribadi yang dilarang.

**Given** pengguna logout, sesi berakhir, atau konteks kerja berubah  
**When** aplikasi membersihkan status lokal  
**Then** token dan data terlindungi dihapus dari penyimpanan klien sesuai kebijakan yang disetujui.

**Given** pengguna mencoba mengakses data melalui manipulasi parameter, ID objek, URL, atau payload API  
**When** permintaan diterima  
**Then** server memvalidasi identitas, konteks, dan izin tanpa bergantung pada kontrol antarmuka.

### Kriteria Kelulusan

- Semua skenario yang berlaku lulus pada lingkungan uji yang disetujui.
- Tidak ada temuan keamanan berstatus `[tingkat yang tidak dapat diterima]`.
- Tidak ada kebocoran data lintas pengguna, peran, perusahaan, atau tenant.
- Nilai `[kurung siku]` telah diganti keputusan terkonfirmasi.
- Skenario yang tidak berlaku ditandai beserta alasan dan persetujuannya.
- Bukti uji memuat input, hasil aktual, hasil harapan, waktu uji, dan versi sistem.
- Acceptance criteria final mendapat persetujuan pemilik produk, keamanan, dan pihak lain yang diwajibkan oleh tata kelola workspace.

## Metrik dan Validasi

Metrik memvalidasi apakah konsep **satu akun** mengurangi hambatan akses tanpa menambah risiko izin. Target numerik belum ditetapkan karena baseline workspace belum tersedia. Semua target berstatus asumsi sampai dikonfirmasi pemilik produk, tim HR, TI, keamanan, dan perwakilan pengguna.

### Hipotesis yang Diuji

1. Pengguna dapat masuk sekali dan mengakses seluruh modul HRIS YIQUL yang menjadi haknya.
2. Waktu dari halaman masuk sampai modul tujuan berkurang.
3. Jumlah akun ganda per pengguna berkurang.
4. Tiket bantuan terkait login, aktivasi akun, pemulihan akses, dan perpindahan modul berkurang.
5. Penyatuan akun tidak meningkatkan akses tanpa izin, eskalasi hak akses, atau insiden keamanan.
6. Pengguna memahami bahwa **satu akun** tidak berarti akses otomatis ke semua modul, perusahaan, unit, atau data.

### Metrik Keberhasilan Utama

| Metrik | Definisi operasional | Metode ukur | Arah keberhasilan |
|---|---|---|---|
| Tingkat login berhasil | Persentase percobaan login yang menghasilkan sesi valid tanpa bantuan admin | Log autentikasi; pisahkan kegagalan kredensial, akun nonaktif, gangguan sistem, dan pembatalan pengguna | Naik |
| Waktu mengakses modul | Median dan persentil ke-90 waktu dari mulai login atau membuka portal sampai halaman utama modul tujuan siap digunakan | Telemetri alur; uji tugas terkontrol | Turun |
| Akun ganda | Jumlah pengguna unik yang memiliki lebih dari satu identitas aktif untuk konteks organisasi yang sama | Rekonsiliasi ID pengguna, data karyawan, email, nomor pegawai, dan tenant | Turun |
| Tiket akses | Jumlah tiket per 100 pengguna aktif terkait login, lupa kata sandi, aktivasi, akun terkunci, modul tidak terlihat, dan hak akses | Klasifikasi tiket help desk | Turun |
| Insiden izin | Jumlah kejadian akses tanpa hak, akses berlebih, kehilangan akses sah, atau perubahan izin yang salah | Audit log, laporan keamanan, tiket eskalasi | Tidak naik; insiden kritis nol |
| Keberhasilan akses modul | Persentase pengguna yang berhasil membuka modul tujuan sesuai haknya | Telemetri portal dan modul | Naik |
| Penyelesaian tugas tanpa bantuan | Persentase peserta yang dapat login, memilih organisasi bila relevan, menemukan modul, dan membukanya tanpa bantuan moderator | Uji pengguna dan pilot | Naik |
| Pemulihan akses berhasil | Persentase proses lupa kata sandi atau pemulihan akun yang selesai tanpa intervensi admin | Log pemulihan akun | Naik |
| Pengguna aktif dengan identitas terhubung | Persentase pengguna sasaran yang telah dipetakan ke satu identitas utama dan hak akses yang benar | Laporan migrasi dan rekonsiliasi | Naik |

### Metrik Pengaman

Metrik pengaman mencegah optimasi kemudahan login dengan mengorbankan keamanan atau operasional.

- Jumlah insiden akses lintas perusahaan, unit, atau tenant.
- Jumlah pengguna yang mendapat modul atau peran melebihi kewenangan.
- Jumlah pengguna sah yang kehilangan akses setelah penggabungan identitas.
- Tingkat kegagalan pemetaan akun dan konflik data identitas.
- Waktu pemulihan akses setelah kesalahan migrasi atau perubahan izin.
- Ketersediaan layanan autentikasi dan portal modul.
- Latensi autentikasi dan pemuatan daftar modul.
- Jumlah penggabungan akun yang harus dibatalkan.
- Jumlah perubahan izin tanpa jejak audit memadai.

Insiden akses tanpa izin berprioritas lebih tinggi daripada peningkatan metrik kenyamanan. Temuan kritis menghentikan perluasan pilot sampai penyebab dan dampak ditangani.

### Segmentasi Pengukuran

Hasil agregat dapat menyembunyikan masalah kelompok tertentu. Semua metrik, bila data tersedia, dipisahkan menurut:

- Peran pengguna, misalnya karyawan, atasan, HR, admin, atau peran lain yang dikonfirmasi.
- Perusahaan, unit organisasi, atau tenant.
- Modul tujuan.
- Pengguna dengan satu akun lama dan pengguna dengan akun ganda.
- Pengguna baru dan pengguna hasil migrasi.
- Perangkat dan kanal akses, misalnya web atau kanal lain yang dikonfirmasi.
- Metode autentikasi yang digunakan.
- Lokasi atau jaringan kerja bila relevan dan diizinkan.

Segmentasi wajib menjaga privasi. Laporan tidak boleh mengekspos data pribadi yang tidak diperlukan.

### Baseline

Baseline diambil sebelum perubahan MVP agar perbandingan memakai definisi dan periode yang sama.

1. Tetapkan populasi pengguna, modul, organisasi, dan periode pengamatan.
2. Inventarisasi sumber data: log autentikasi, data identitas, audit izin, analitik modul, dan tiket help desk.
3. Samakan definisi pengguna unik, percobaan login, login berhasil, akun aktif, akun ganda, tiket akses, dan insiden izin.
4. Ukur minimal satu siklus operasional yang mewakili pola normal. Hindari periode gangguan besar, migrasi lain, atau aktivitas musiman tanpa penandaan.
5. Catat kualitas data, data hilang, duplikasi, perubahan konfigurasi, dan keterbatasan pelacakan.
6. Bekukan hasil baseline yang telah disetujui sebagai pembanding pilot.

Bila telemetri belum tersedia, baseline sementara memakai kombinasi sampel log, audit manual, tiket bantuan, wawancara, dan uji tugas. Keterbatasan dicatat; hasil tidak diperlakukan sebagai fakta populasi penuh.

### Uji Pengguna

Uji pengguna memvalidasi pemahaman dan alur sebelum pilot produksi. Peserta harus mewakili peran, organisasi, tingkat literasi digital, dan kondisi akun yang masuk scope MVP.

Tugas minimum:

1. Masuk menggunakan identitas yang tersedia.
2. Menemukan dan membuka modul yang menjadi hak pengguna.
3. Memastikan modul yang bukan hak pengguna tidak tersedia.
4. Berpindah antar-modul tanpa login ulang, bila termasuk definisi satu akun yang disepakati.
5. Memilih perusahaan, unit, atau konteks kerja yang benar, bila pengguna memiliki lebih dari satu konteks.
6. Memulihkan akses saat lupa kredensial atau akun terkunci.
7. Menjelaskan dengan kata sendiri arti **satu akun** dan batas hak aksesnya.

Data yang dicatat:

- Keberhasilan tiap tugas.
- Waktu penyelesaian.
- Jumlah kesalahan, kebuntuan, dan permintaan bantuan.
- Pemahaman label modul, status akses, dan pesan kesalahan.
- Ekspektasi pengguna tentang sesi, perpindahan organisasi, dan hak akses.
- Temuan akses berlebih atau akses sah yang hilang.

Kelulusan uji tidak hanya berdasarkan penyelesaian tugas. Pengguna juga harus memahami bahwa satu identitas tidak menghapus pembatasan peran, organisasi, atau data.

### Pilot

Pilot memakai kelompok terbatas dengan data dan proses operasional nyata. Cakupan pilot dipilih berdasarkan risiko terkendali, keterwakilan pengguna, dan kemampuan dukungan.

Prasyarat pilot:

- Pemetaan identitas dan hak akses telah direkonsiliasi.
- Pemilik data menyetujui daftar peserta dan akses.
- Audit log tersedia untuk login, perubahan identitas, perubahan peran, dan akses modul.
- Prosedur dukungan, eskalasi, rollback, dan pemulihan akun terdokumentasi.
- Kanal pelaporan masalah tersedia.
- Pengguna diberi penjelasan tentang perubahan dan batas arti satu akun.

Pelaksanaan pilot:

1. Ambil snapshot identitas dan izin sebelum migrasi.
2. Aktifkan MVP untuk kelompok pilot secara bertahap.
3. Pantau metrik harian pada fase awal, lalu sesuaikan frekuensi berdasarkan risiko.
4. Bandingkan hasil dengan baseline dan, bila memungkinkan, kelompok pembanding yang belum memakai MVP.
5. Tinjau semua insiden izin secara individual; angka agregat saja tidak cukup.
6. Kumpulkan umpan balik terstruktur dari pengguna, help desk, admin, HR, TI, dan keamanan.
7. Lakukan rekonsiliasi akhir antara identitas, hak akses, dan penggunaan aktual.

### Pemantauan

Dashboard operasional minimum memuat:

- Percobaan dan keberhasilan login.
- Penyebab kegagalan login.
- Waktu menuju modul tujuan.
- Keberhasilan membuka modul.
- Akun ganda terdeteksi, digabung, gagal digabung, atau dibatalkan.
- Tiket akses berdasarkan kategori dan tingkat keparahan.
- Perubahan izin dan identitas.
- Insiden akses berlebih, akses lintas konteks, dan kehilangan akses sah.
- Ketersediaan serta latensi layanan terkait.

Alert diperlukan untuk lonjakan kegagalan login, penurunan keberhasilan akses modul, konflik identitas, perubahan izin dalam jumlah tidak biasa, dan indikasi akses tanpa hak. Retensi log, akses ke dashboard, dan penggunaan data mengikuti kebijakan keamanan serta privasi yang berlaku.

### Kriteria Keputusan

#### Lanjut ke perluasan

MVP dapat diperluas bila:

- Metrik utama membaik terhadap baseline atau memenuhi target yang telah disepakati.
- Tidak ada insiden izin kritis yang belum selesai.
- Temuan akses berlebih dan kehilangan akses sah berada dalam ambang yang disetujui.
- Pengguna dapat menyelesaikan tugas inti tanpa bantuan berlebihan.
- Beban tiket akses menurun atau tetap terkendali selama masa transisi.
- Tim operasional mampu menangani dukungan, audit, dan pemulihan.

#### Revisi MVP

MVP direvisi bila:

- Login berhasil, tetapi pengguna tetap sulit menemukan atau membuka modul.
- Waktu akses tidak membaik secara bermakna.
- Akun ganda tetap terbentuk karena proses provisioning atau data sumber.
- Pengguna salah memahami satu akun sebagai akses ke semua data.
- Tiket berpindah dari masalah login menjadi masalah izin atau konteks organisasi.
- Segmentasi menunjukkan kelompok tertentu mengalami hasil lebih buruk.
- Data pengukuran belum cukup andal untuk mengambil keputusan.

#### Hentikan atau rollback

Pilot dihentikan atau di-rollback bila terjadi:

- Akses tanpa izin berisiko tinggi.
- Kebocoran data lintas perusahaan, unit, tenant, atau pengguna.
- Kehilangan akses luas yang menghambat proses kerja penting.
- Konflik identitas yang tidak dapat dipulihkan secara aman.
- Audit log tidak memadai untuk menyelidiki perubahan atau insiden.
- Mekanisme pemulihan gagal menjaga data dan akses pengguna.

### Target yang Harus Dikonfirmasi

Target berikut belum boleh dianggap komitmen:

- Persentase minimum login berhasil.
- Batas median dan persentil ke-90 waktu mengakses modul.
- Persentase penurunan akun ganda.
- Persentase penurunan tiket akses per 100 pengguna aktif.
- Ambang insiden izin nonkritis.
- Durasi baseline dan pilot.
- Jumlah serta komposisi peserta uji pengguna.
- Modul, organisasi, dan peran yang masuk pilot.
- Masa pengamatan setelah migrasi.
- Definisi dan tingkat keparahan insiden keamanan.

Target ditetapkan setelah baseline tersedia, risiko disepakati, dan arti **satu akun** dikonfirmasi. Keputusan MVP memakai gabungan data kuantitatif, temuan kualitatif, dan tinjauan keamanan; satu metrik tidak cukup.
