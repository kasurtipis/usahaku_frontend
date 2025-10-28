import React from 'react';

export default function TermsPage() {
  return (
    <main className="min-h-screen bg-gray-50 text-gray-900 p-6 md:p-12">
      <div className="max-w-5xl mx-auto bg-white shadow-md rounded-2xl p-6 md:p-12">
        <header className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold mb-2">Syarat &amp; Ketentuan dan Kebijakan Privasi</h1>
          <p className="text-sm text-gray-600">Usahaku.id — Layanan pembuatan website untuk UMKM dan usaha kecil</p>
        </header>

        <nav className="mb-8">
          <ul className="flex gap-4 flex-wrap text-sm">
            <li><a className="text-blue-600 hover:underline" href="#terms">Syarat &amp; Ketentuan</a></li>
            <li><a className="text-blue-600 hover:underline" href="#definition">Definisi</a></li>
            <li><a className="text-blue-600 hover:underline" href="#scope">Ruang Lingkup</a></li>
            <li><a className="text-blue-600 hover:underline" href="#privacy">Kebijakan Privasi</a></li>
          </ul>
        </nav>

        <article id="terms" className="prose prose-sm md:prose lg:prose-lg max-w-none">
          <h2>Syarat &amp; Ketentuan Penggunaan Platform Usahaku.id</h2>
          <p>
            Syarat &amp; Ketentuan berikut disusun sebagai dasar hukum dan pedoman penggunaan platform <strong>Usahaku.id</strong>.
            Dengan mengakses, menggunakan, atau mendaftarkan diri di platform ini, Pengguna dianggap telah membaca, memahami, dan
            menyetujui seluruh isi dokumen ini. Syarat &amp; Ketentuan ini merupakan perjanjian sah antara Pengguna dan pengelola
            <strong> Usahaku.id</strong>.
          </p>

          <h3 id="definition">1. Definisi</h3>
          <ol>
            <li><strong>Usahaku.id</strong> adalah platform digital yang menyediakan layanan pembuatan dan pengelolaan website bagi pelaku UMKM dan usaha kecil di Indonesia.</li>
            <li><strong>Pengguna</strong> adalah setiap individu, badan usaha, atau pihak lain yang mengakses atau menggunakan layanan di Usahaku.id, baik yang telah mendaftar maupun belum.</li>
            <li><strong>Layanan</strong> mencakup seluruh produk dan fitur yang disediakan oleh Usahaku.id, termasuk pembuatan website, hosting, domain, konsultasi digital, dan layanan tambahan lainnya.</li>
            <li><strong>Akun Pengguna</strong> adalah akses individual yang dibuat melalui proses pendaftaran di platform Usahaku.id.</li>
          </ol>

          <h3 id="scope">2. Ruang Lingkup Layanan</h3>
          <p>Usahaku.id menyediakan layanan utama berupa:</p>
          <ul>
            <li><strong>Pembuatan Website UMKM</strong>: Pembuatan situs web profesional dengan fitur profil usaha, katalog produk, kontak, dan promosi digital.</li>
            <li><strong>Hosting &amp; Domain</strong>: Penyediaan domain dan server sesuai paket layanan.</li>
            <li><strong>Kustomisasi &amp; Pengembangan</strong>: Penambahan fitur sesuai kebutuhan Pengguna melalui kesepakatan khusus dengan tim Usahaku.id.</li>
            <li><strong>Konsultasi Digital</strong>: Pendampingan dalam strategi branding dan pemasaran online.</li>
          </ul>

          <h3>3. Pendaftaran Pengguna</h3>
          <ol>
            <li>Pengguna wajib memberikan data yang benar, akurat, dan terkini saat melakukan pendaftaran.</li>
            <li>Pengguna bertanggung jawab penuh atas keamanan akun dan kata sandi yang dimiliki.</li>
            <li>Pengguna yang berusia di bawah 17 tahun wajib memperoleh izin dari orang tua atau wali sah.</li>
            <li>Usahaku.id berhak menolak, menangguhkan, atau menghapus akun apabila ditemukan pelanggaran, penyalahgunaan, atau penggunaan yang tidak sesuai dengan hukum.</li>
          </ol>

          <h3>4. Biaya, Pembayaran, dan Pengembalian Dana</h3>
          <ol>
            <li>Sebagian layanan Usahaku.id dapat digunakan secara gratis. Namun, untuk layanan premium atau kustom, biaya akan dikenakan sesuai paket yang dipilih.</li>
            <li>Pembayaran dilakukan melalui metode resmi yang disediakan oleh Usahaku.id.</li>
            <li>Setelah pembayaran dikonfirmasi, tidak ada pengembalian dana kecuali jika disetujui secara tertulis oleh Usahaku.id.</li>
            <li>Apabila Pengguna melanggar ketentuan hukum atau hak kekayaan intelektual, Usahaku.id berhak menonaktifkan akun tanpa kewajiban pengembalian dana.</li>
          </ol>

          <h3>5. Penghentian Akun</h3>
          <ol>
            <li>Akun bersifat pribadi dan tidak dapat dipindahtangankan.</li>
            <li>Usahaku.id berhak menangguhkan atau menghapus akun Pengguna apabila:
              <ul>
                <li>Melanggar Syarat &amp; Ketentuan;</li>
                <li>Menyebarkan konten yang melanggar hukum, SARA, atau berpotensi menimbulkan kerugian bagi pihak lain;</li>
                <li>Menyalahgunakan layanan untuk aktivitas penipuan atau tindakan ilegal lainnya.</li>
              </ul>
            </li>
            <li>Penghentian akun tidak menghapus tanggung jawab hukum atas pelanggaran yang telah terjadi.</li>
          </ol>

          <h3>6. Kerahasiaan Data</h3>
          <p>Data pribadi Pengguna akan dikumpulkan, digunakan, dan dilindungi sesuai dengan Kebijakan Privasi yang ditetapkan oleh Usahaku.id.</p>

          <h3>7. Batasan Tanggung Jawab</h3>
          <ol>
            <li>Usahaku.id berupaya menjaga keamanan, kestabilan, dan keakuratan informasi di platform. Namun, kami tidak menjamin layanan akan selalu bebas dari gangguan, kesalahan, atau penundaan.</li>
            <li>Pengguna menggunakan layanan dengan risiko sendiri.</li>
            <li>Kami tidak bertanggung jawab atas kerugian akibat:
              <ul>
                <li>Kesalahan input data oleh Pengguna;</li>
                <li>Gangguan pihak ketiga (server, domain, atau penyedia pembayaran);</li>
                <li>Akses tidak sah terhadap akun Pengguna.</li>
              </ul>
            </li>
          </ol>

          <h3>8. Hukum yang Berlaku</h3>
          <p>Syarat &amp; Ketentuan ini tunduk pada dan ditafsirkan berdasarkan hukum Negara Kesatuan Republik Indonesia.</p>

          <h3>9. Penyelesaian Sengketa</h3>
          <ol>
            <li>Perselisihan akan diselesaikan terlebih dahulu melalui musyawarah dalam waktu 30 (tiga puluh) hari kalender.</li>
            <li>Jika tidak tercapai kesepakatan, sengketa akan diselesaikan melalui jalur hukum di wilayah hukum Republik Indonesia.</li>
          </ol>

          <h3>10. Lain-lain</h3>
          <ol>
            <li>Syarat &amp; Ketentuan ini merupakan keseluruhan perjanjian antara Pengguna dan Usahaku.id.</li>
            <li>Jika ada ketentuan yang tidak sah atau tidak dapat dilaksanakan, ketentuan lainnya tetap berlaku.</li>
            <li>Usahaku.id berhak mengubah isi Syarat &amp; Ketentuan ini sewaktu-waktu tanpa pemberitahuan. Pengguna diimbau untuk memeriksa pembaruan secara berkala.</li>
          </ol>

          <div className="mt-12 border-t pt-8">
            <h2 id="privacy">Kebijakan Privasi Usahaku.id</h2>
            <p>Dokumen ini menjelaskan bagaimana Usahaku.id mengumpulkan, menggunakan, menyimpan, dan melindungi informasi pribadi Pengguna.</p>

            <h3>1. Informasi yang Kami Kumpulkan</h3>
            <ul>
              <li><strong>Data Identitas</strong>: nama, alamat email, nomor telepon, nama usaha, dan informasi relevan lainnya.</li>
              <li><strong>Data Teknis</strong>: alamat IP, jenis perangkat, sistem operasi, dan aktivitas penggunaan di platform.</li>
              <li><strong>Data Pembayaran</strong>: informasi transaksi, metode pembayaran, dan bukti pembayaran (tidak termasuk data kartu kredit secara langsung).</li>
            </ul>

            <h3>2. Penggunaan Informasi</h3>
            <p>Data Pengguna digunakan untuk:</p>
            <ul>
              <li>Menyediakan dan memelihara layanan Usahaku.id;</li>
              <li>Menghubungi Pengguna terkait dukungan teknis, pembaruan layanan, dan promosi;</li>
              <li>Meningkatkan kualitas layanan dan pengalaman pengguna;</li>
              <li>Memenuhi kewajiban hukum dan administratif.</li>
            </ul>

            <h3>3. Perlindungan Data</h3>
            <p>Kami menggunakan langkah teknis dan organisasi yang wajar untuk melindungi data dari akses tidak sah, kehilangan, atau penyalahgunaan. Namun, Pengguna memahami bahwa tidak ada sistem keamanan yang sepenuhnya bebas risiko di jaringan internet.</p>

            <h3>4. Pengungkapan kepada Pihak Ketiga</h3>
            <p>Kami tidak akan menjual atau menyebarkan data pribadi kepada pihak ketiga tanpa persetujuan Pengguna, kecuali apabila diperlukan oleh hukum atau untuk kerja sama dengan mitra layanan (misalnya hosting, domain, atau pembayaran) sejauh relevan dengan kebutuhan layanan.</p>

            <h3>5. Penyimpanan dan Penghapusan Data</h3>
            <ol>
              <li>Data Pengguna disimpan selama akun aktif atau selama diperlukan untuk keperluan administratif.</li>
              <li>Pengguna berhak meminta penghapusan data pribadi dengan mengajukan permohonan resmi melalui kontak dukungan Usahaku.id.</li>
            </ol>

            <h3>6. Hak Pengguna</h3>
            <p>Pengguna berhak untuk:</p>
            <ul>
              <li>Memperbarui atau memperbaiki data pribadi yang tidak akurat;</li>
              <li>Meminta penghapusan akun dan data terkait;</li>
              <li>Menolak penggunaan data untuk kepentingan promosi tertentu dengan menghubungi tim Usahaku.id.</li>
            </ul>

            <h3>7. Perubahan Kebijakan Privasi</h3>
            <p>Kebijakan ini dapat diperbarui sewaktu-waktu. Perubahan akan diumumkan melalui situs resmi Usahaku.id. Dengan tetap menggunakan layanan, Pengguna dianggap menyetujui pembaruan tersebut.</p>

            <h3>8. Kontak Kami</h3>
            <p>
              Untuk pertanyaan, permintaan, atau pengaduan terkait data pribadi, silakan hubungi:
            </p>
            <address>
              <strong>Email:</strong> <a className="text-blue-600" href="mailto:support@usahaku.id">support@usahaku.id</a><br />
              <strong>Website:</strong> <a className="text-blue-600" href="https://usahaku.id">https://usahaku.id</a>
            </address>

            <div className="mt-8 text-sm text-gray-600">Dokumen ini disusun untuk kebutuhan publikasi pada halaman Syarat &amp; Ketentuan dan Kebijakan Privasi Usahaku.id. Gunakan bagian ini sebagai konten langsung untuk halaman <code>/terms</code> atau <code>/privacy</code>.</div>
          </div>
        </article>

        <footer className="mt-10 text-xs text-gray-500">
          © {new Date().getFullYear()} Usahaku.id. Semua hak dilindungi.
        </footer>
      </div>
    </main>
  );
}
