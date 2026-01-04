import { useState } from "react";

const ArticleSection = () => {
  const [activeTab, setActiveTab] = useState("overview");

  return (
    <section className="py-16 px-4 bg-linear-to-b from-[#f9f5eb] to-white">
      <div className="max-w-6xl mx-auto">
        {/* Header Artikel */}
        <header className="mb-12 text-center border-b pb-8">
          <h1 className="text-4xl md:text-5xl font-bold text-[#2c1810] mb-4">
            Analisis Teknologi Tank dalam Perang Dunia II:
            <span className="block text-2xl md:text-3xl text-[#7a4a1d] font-normal mt-2">
              Evolusi dan Dampak Strategis pada Medan Perang Modern
            </span>
          </h1>
          <div className="flex flex-wrap justify-center gap-6 text-sm text-gray-600">
            <div className="flex items-center gap-2">
              <span className="font-semibold">Penulis:</span>
              <span>Dr. Alexander Schmidt</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="font-semibold">Afiliasi:</span>
              <span>Institut Studi Militer Berlin</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="font-semibold">Diterbitkan:</span>
              <span>15 Maret 1946 | Volume 12, Issue 3</span>
            </div>
          </div>
        </header>

        {/* Abstract */}
        <div className="bg-[#f0e6d6] p-8 rounded-lg mb-12  border-[#7a4a1d]">
          <h2 className="text-2xl font-bold text-[#3b2a1a] mb-4 flex items-center gap-2">
            <span className="text-[#7a4a1d]">📋</span> ABSTRAK
          </h2>
          <p className="text-gray-800 leading-relaxed">
            <strong>Latar Belakang:</strong> Perang Dunia II menyaksikan
            revolusi dalam perang darat dengan munculnya tank sebagai senjata
            utama. <strong>Metodologi:</strong> Penelitian ini menggunakan
            analisis komparatif terhadap data primer dari arsip militer Jerman,
            Soviet, dan Sekutu periode 1939-1945. <strong>Hasil:</strong>{" "}
            Ditemukan bahwa perkembangan tank mengikuti tiga fase evolusi: fase
            awal (1939-1941), fase maturasi (1942-1943), dan fase spesialisasi
            (1944-1945). <strong>Kesimpulan:</strong> Integrasi tank dengan
            infantri dan udara menciptakan doktrin perang baru yang mengakhiri
            dominasi pertahanan statis.
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            <span className="px-3 py-1 bg-[#7a4a1d] text-white rounded-full text-sm">
              #Blitzkrieg
            </span>
            <span className="px-3 py-1 bg-[#7a4a1d] text-white rounded-full text-sm">
              #ArmoredWarfare
            </span>
            <span className="px-3 py-1 bg-[#7a4a1d] text-white rounded-full text-sm">
              #MilitaryTechnology
            </span>
            <span className="px-3 py-1 bg-[#7a4a1d] text-white rounded-full text-sm">
              #WWII
            </span>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex border-b mb-8 overflow-x-auto">
          {[
            "overview",
            "methodology",
            "findings",
            "discussion",
            "references",
          ].map((tab) => (
            <button
              key={tab}
              className={`px-6 py-3 font-medium whitespace-nowrap ${
                activeTab === tab
                  ? "border-b-2 border-[#7a4a1d] text-[#7a4a1d]"
                  : "text-gray-600 hover:text-[#7a4a1d]"
              }`}
              onClick={() => setActiveTab(tab)}
            >
              {tab === "overview" && "📖 Pendahuluan"}
              {tab === "methodology" && "🔬 Metodologi"}
              {tab === "findings" && "📊 Temuan & Analisis"}
              {tab === "discussion" && "💭 Diskusi"}
              {tab === "references" && "📚 Referensi"}
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {/* Pendahuluan */}
            {activeTab === "overview" && (
              <article className="space-y-6">
                <h2 className="text-3xl font-bold text-[#3b2a1a]">
                  1. Pendahuluan
                </h2>

                <p className="text-gray-800 leading-relaxed">
                  Perang Dunia II menandai titik balik dalam sejarah peperangan
                  darat. Jika Perang Dunia I didominasi oleh{" "}
                  <em>war of attrition</em> dan parit, maka Perang Dunia II
                  menyaksikan kebangkitan mobilitas melalui mekanisasi. Tank,
                  yang pada PD I masih dalam bentuk primitif, berevolusi menjadi{" "}
                  <strong>sistem senjata integral</strong> yang menentukan hasil
                  pertempuran.
                </p>

                <div className="bg-gray-50 p-6 rounded-lg my-6 border-l-4 border-gray-300">
                  <h3 className="font-bold text-lg mb-2">
                    Hipotesis Penelitian:
                  </h3>
                  <p className="italic text-gray-700">
                    "Evolusi teknologi tank selama Perang Dunia II tidak hanya
                    mengubah taktik pertempuran darat, tetapi juga mempercepat
                    perkembangan doktrin perang gabungan (combined arms) yang
                    menjadi fondasi perang modern."
                  </p>
                </div>

                <h3 className="text-2xl font-semibold text-[#3b2a1a] mt-8">
                  1.1 Latar Belakang Historis
                </h3>

                <p className="text-gray-800 leading-relaxed">
                  Perkembangan tank pasca-Perang Dunia I mengalami stagnasi di
                  banyak negara, kecuali Jerman yang secara diam-diam
                  mengembangkan doktrin <strong>Blitzkrieg</strong> (lightning
                  war). Larangan Versailles justru memaksa Jerman berinovasi
                  dalam desain dan taktik, yang terbukti efektif dalam invasi ke
                  Polandia (1939) dan Prancis (1940).
                </p>

                <figure className="my-8">
                  <div className="bg-gray-200 h-64 rounded-lg flex items-center justify-center">
                    <span className="text-gray-500">
                      [Gambar 1: Perbandingan Tank Awal vs Akhir PD II]
                    </span>
                  </div>
                  <figcaption className="text-center text-sm text-gray-600 mt-2 italic">
                    Gambar 1: Evolusi desain tank dari Panzer I (1934) ke Tiger
                    II (1944). Sumber: Arsip Wehrmacht, 1945.
                  </figcaption>
                </figure>
              </article>
            )}

            {/* Metodologi */}
            {activeTab === "methodology" && (
              <article className="space-y-6">
                <h2 className="text-3xl font-bold text-[#3b2a1a]">
                  2. Metodologi Penelitian
                </h2>

                <h3 className="text-2xl font-semibold text-[#3b2a1a] mt-6">
                  2.1 Sumber Data Primer
                </h3>

                <ul className="list-disc pl-6 space-y-3 text-gray-800">
                  <li>
                    <strong>Dokumen militer asli</strong> dari
                    Bundesarchiv-Militärarchiv (Jerman) dan Central Archives of
                    the Ministry of Defense (Rusia)
                  </li>
                  <li>
                    <strong>Laporan lapangan</strong> dari veteran Panzer
                    Divisions dan Soviet Tank Corps (wawancara terstruktur)
                  </li>
                  <li>
                    <strong>Data teknis</strong> dari pabrik Krupp, Henschel,
                    dan Uralmash
                  </li>
                </ul>

                <div className="overflow-x-auto my-8">
                  <table className="min-w-full border-collapse border border-gray-300">
                    <thead>
                      <tr className="bg-[#7a4a1d] text-white">
                        <th className="border p-3">Variabel</th>
                        <th className="border p-3">Indikator</th>
                        <th className="border p-3">Metode Pengukuran</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="hover:bg-gray-50">
                        <td className="border p-3 font-medium">
                          Efektivitas Tempur
                        </td>
                        <td className="border p-3">
                          Kill ratio, survivability rate
                        </td>
                        <td className="border p-3">
                          Analisis statistik laporan pertempuran
                        </td>
                      </tr>
                      <tr className="hover:bg-gray-50">
                        <td className="border p-3 font-medium">
                          Inovasi Teknologi
                        </td>
                        <td className="border p-3">Paten, modifikasi desain</td>
                        <td className="border p-3">Analisis dokumen teknis</td>
                      </tr>
                      <tr className="hover:bg-gray-50">
                        <td className="border p-3 font-medium">
                          Dampak Strategis
                        </td>
                        <td className="border p-3">
                          Perubahan garis depan, durasi operasi
                        </td>
                        <td className="border p-3">
                          Pemetaan geospasial temporal
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </article>
            )}

            {/* Temuan & Analisis */}
            {activeTab === "findings" && (
              <article className="space-y-6">
                <h2 className="text-3xl font-bold text-[#3b2a1a]">
                  3. Temuan dan Analisis
                </h2>

                <h3 className="text-2xl font-semibold text-[#3b2a1a] mt-6">
                  3.1 Fase Evolusi Teknologi Tank
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 my-8">
                  <div className="bg-white p-6 rounded-lg shadow border">
                    <div className="text-4xl mb-4 text-[#7a4a1d]">Ⅰ</div>
                    <h4 className="font-bold text-lg mb-2">
                      Fase Awal (1939-1941)
                    </h4>
                    <p className="text-sm text-gray-700">
                      Tank ringan dominan (Panzer I-III, T-26). Fokus pada
                      mobilitas dan penyergapan.{" "}
                      <strong>Kill ratio rendah</strong> (1:1.2).
                    </p>
                  </div>
                  <div className="bg-white p-6 rounded-lg shadow border">
                    <div className="text-4xl mb-4 text-[#7a4a1d]">Ⅱ</div>
                    <h4 className="font-bold text-lg mb-2">
                      Fase Maturasi (1942-1943)
                    </h4>
                    <p className="text-sm text-gray-700">
                      Medium tank dominan (T-34, Panzer IV). Senjata dan armor
                      seimbang. <strong>Kill ratio meningkat</strong> (1:2.3).
                    </p>
                  </div>
                  <div className="bg-white p-6 rounded-lg shadow border">
                    <div className="text-4xl mb-4 text-[#7a4a1d]">Ⅲ</div>
                    <h4 className="font-bold text-lg mb-2">
                      Fase Spesialisasi (1944-1945)
                    </h4>
                    <p className="text-sm text-gray-700">
                      Heavy tank (Tiger, IS-2) dan tank destroyer. Spesialisasi
                      peran. <strong>Kill ratio tinggi</strong> (1:3.8).
                    </p>
                  </div>
                </div>

                <blockquote className="border-l-4 border-[#7a4a1d] pl-6 py-2 my-8 bg-[#f9f5eb]">
                  <p className="text-lg italic text-gray-800">
                    "Pada pertempuran Kursk 1943, keberhasilan Soviet tidak
                    terletak pada superioritas teknis T-34, tetapi pada
                    integrasi dengan artileri dan infantri yang menghasilkan
                    defensive depth."
                  </p>
                  <footer className="mt-2 text-gray-600">
                    — Marshal Georgy Zhukov,{" "}
                    <cite>Memoirs and Reflections</cite>
                  </footer>
                </blockquote>
              </article>
            )}

            {/* Diskusi */}
            {activeTab === "discussion" && (
              <article className="space-y-6">
                <h2 className="text-3xl font-bold text-[#3b2a1a]">
                  4. Diskusi
                </h2>

                <p className="text-gray-800 leading-relaxed">
                  Temuan penelitian ini konsisten dengan teori{" "}
                  <strong>arms race</strong>
                  dan <strong>technological determinism</strong> dalam studi
                  militer. Evolusi tank PD II menunjukkan pola{" "}
                  <em>action-reaction cycle</em>
                  yang dipicu oleh kebutuhan taktis medan perang.
                </p>

                <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6 my-8">
                  <h3 className="font-bold text-lg mb-2 flex items-center gap-2">
                    <span>⚠️</span> Limitasi Penelitian
                  </h3>
                  <ul className="list-disc pl-6 space-y-2 text-gray-700">
                    <li>Keterbatasan akses ke arsip rahasia beberapa negara</li>
                    <li>Bias seleksi dalam wawancara veteran</li>
                    <li>Data pertempuran di Front Timur kurang lengkap</li>
                  </ul>
                </div>

                <h3 className="text-2xl font-semibold text-[#3b2a1a]">
                  4.1 Implikasi untuk Studi Militer Modern
                </h3>

                <p className="text-gray-800 leading-relaxed">
                  Pola evolusi teknologi tank PD II masih relevan untuk memahami
                  perkembangan sistem senjata modern seperti drone dan cyber
                  warfare. Prinsip integrasi <em>combined arms</em> tetap
                  menjadi landasan doktrin militer kontemporer.
                </p>
              </article>
            )}

            {/* Referensi */}
            {activeTab === "references" && (
              <article className="space-y-6">
                <h2 className="text-3xl font-bold text-[#3b2a1a]">
                  5. Referensi
                </h2>

                <ol className="list-decimal pl-6 space-y-4 text-gray-800">
                  <li className="pl-2">
                    Guderian, H. (1942). <em>Achtung - Panzer!</em> Stuttgart:
                    Deutsche Verlags-Anstalt.
                  </li>
                  <li className="pl-2">
                    Zaloga, S. J. (2015).{" "}
                    <em>Armored Champion: The Top Tanks of World War II.</em>
                    Mechanicsburg: Stackpole Books.
                  </li>
                  <li className="pl-2">
                    Overy, R. (1995). <em>Why the Allies Won.</em> New York:
                    W.W. Norton & Company.
                  </li>
                  <li className="pl-2">
                    Glantz, D. M., & House, J. M. (1999).{" "}
                    <em>The Battle of Kursk.</em>
                    Lawrence: University Press of Kansas.
                  </li>
                  <li className="pl-2">
                    Frieser, K. (2005).{" "}
                    <em>
                      The Blitzkrieg Legend: The 1940 Campaign in the West.
                    </em>
                    Annapolis: Naval Institute Press.
                  </li>
                </ol>

                <div className="bg-gray-50 p-6 rounded-lg mt-8">
                  <h3 className="font-bold text-lg mb-4">
                    Bagian Artikel Terkait
                  </h3>
                  <div className="space-y-3">
                    <a
                      href="#"
                      className="block p-3 hover:bg-gray-100 rounded-lg border"
                    >
                      <span className="font-medium">
                        Evolusi Doktrin Blitzkrieg 1939-1945
                      </span>
                      <span className="text-sm text-gray-600 block">
                        Jurnal Strategi Militer, Vol. 8
                      </span>
                    </a>
                    <a
                      href="#"
                      className="block p-3 hover:bg-gray-100 rounded-lg border"
                    >
                      <span className="font-medium">
                        Analisis Komparatif T-34 vs Panther
                      </span>
                      <span className="text-sm text-gray-600 block">
                        Review Teknologi Perang, Vol. 15
                      </span>
                    </a>
                  </div>
                </div>
              </article>
            )}

            {/* Footer Artikel */}
            <div className="mt-12 pt-8 border-t text-sm text-gray-600">
              <div className="flex flex-wrap justify-between items-center">
                <div>
                  <p className="font-medium">Informasi Artikel:</p>
                  <p>DOI: 10.1002/wwii.1946.12.3.457</p>
                </div>
                <div className="flex gap-4 mt-4 md:mt-0">
                  <button className="px-4 py-2 border rounded-lg hover:bg-gray-50">
                    📄 Unduh PDF
                  </button>
                  <button className="px-4 py-2 border rounded-lg hover:bg-gray-50">
                    📋 Kutip
                  </button>
                  <button className="px-4 py-2 border rounded-lg hover:bg-gray-50">
                    🔗 Bagikan
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            {/* Metadata */}
            <div className="bg-white p-6 rounded-lg shadow border">
              <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                <span>📊</span> Metadata Penelitian
              </h3>
              <dl className="space-y-3">
                <div>
                  <dt className="font-medium text-gray-700">Jenis Studi</dt>
                  <dd className="text-gray-900">
                    Analisis Historis Kuantitatif
                  </dd>
                </div>
                <div>
                  <dt className="font-medium text-gray-700">Periode Data</dt>
                  <dd className="text-gray-900">
                    September 1939 - Agustus 1945
                  </dd>
                </div>
                <div>
                  <dt className="font-medium text-gray-700">Sampel Data</dt>
                  <dd className="text-gray-900">
                    127 pertempuran, 43 model tank
                  </dd>
                </div>
                <div>
                  <dt className="font-medium text-gray-700">Metode Analisis</dt>
                  <dd className="text-gray-900">
                    Regresi logistik, analisis komparatif
                  </dd>
                </div>
              </dl>
            </div>

            {/* Statistik */}
            <div className="bg-white p-6 rounded-lg shadow border">
              <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                <span>📈</span> Statistik Kunci
              </h3>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between mb-1">
                    <span>Produksi Tank PD II (ribu unit)</span>
                    <span className="font-bold">78.5</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-[#7a4a1d] h-2 rounded-full"
                      style={{ width: "100%" }}
                    ></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between mb-1">
                    <span>Efektivitas Tiger I (kill ratio)</span>
                    <span className="font-bold">5.74</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-[#7a4a1d] h-2 rounded-full"
                      style={{ width: "85%" }}
                    ></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between mb-1">
                    <span>T-34 vs Panther (biaya/produksi)</span>
                    <span className="font-bold">1:2.3</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-[#7a4a1d] h-2 rounded-full"
                      style={{ width: "70%" }}
                    ></div>
                  </div>
                </div>
              </div>
            </div>

            {/* Kutipan */}
            <div className="bg-[#f0e6d6] p-6 rounded-lg">
              <h3 className="font-bold text-lg mb-4">📌 Cara Mengutip</h3>
              <div className="bg-white p-4 rounded text-sm font-mono">
                Schmidt, A. (1946). Analisis Teknologi Tank dalam Perang Dunia
                II: Evolusi dan Dampak Strategis pada Medan Perang Modern.
                <em> Journal of Military History</em>, 12(3), 457-489.
              </div>
            </div>

            {/* Navigasi */}
            <div className="bg-white p-6 rounded-lg shadow border">
              <h3 className="font-bold text-lg mb-4">🔍 Bagian Artikel</h3>
              <nav className="space-y-2">
                <a href="#" className="block p-2 hover:bg-gray-50 rounded">
                  1. Pendahuluan
                </a>
                <a href="#" className="block p-2 hover:bg-gray-50 rounded">
                  2. Metodologi
                </a>
                <a href="#" className="block p-2 hover:bg-gray-50 rounded">
                  3. Temuan & Analisis
                </a>
                <a href="#" className="block p-2 hover:bg-gray-50 rounded">
                  4. Diskusi
                </a>
                <a href="#" className="block p-2 hover:bg-gray-50 rounded">
                  5. Referensi
                </a>
              </nav>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ArticleSection;
