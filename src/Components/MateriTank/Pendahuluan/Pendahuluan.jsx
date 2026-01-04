import { Link } from "react-router-dom";
import { materiRegistry } from "..";

const Pendahuluan = () => {
  return (
    <div className="min-h-screen bg-linear-to-b from-blue-50 to-white">
      {/* Hero Section */}
      <div className="bg-linear-to-r from-blue-900 to-blue-800 text-white">
        <div className="max-w-7xl mx-auto px-4 py-16 sm:py-24">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Materi Kendaraan Lapis Baja
            </h1>
            <p className="text-xl md:text-2xl text-blue-100 mb-8">
              Memahami evolusi dan klasifikasi kendaraan tempur modern
            </p>
            <Link
              to={`/materi/${materiRegistry[0].slug}`}
              className="inline-flex items-center gap-3 px-8 py-4 bg-white text-blue-700 font-bold rounded-lg hover:bg-blue-50 transition-all duration-300 transform hover:scale-105 shadow-lg"
            >
              🚀 Mulai Belajar
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M13 7l5 5m0 0l-5 5m5-5H6"
                />
              </svg>
            </Link>
          </div>
        </div>
      </div>

      {/* Konten Utama */}
      <div className="max-w-4xl mx-auto px-4 py-12">
        {/* Pengenalan */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-6 flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
              <span className="text-blue-600 font-bold">📖</span>
            </div>
            Apa Itu Kendaraan Lapis Baja?
          </h2>

          <div className="bg-white rounded-xl shadow-lg p-8 mb-8">
            <div className="prose max-w-none">
              <p className="text-lg text-gray-700 mb-6 leading-relaxed">
                <strong>Kendaraan Lapis Baja</strong> adalah kendaraan militer
                yang dilindungi oleh pelat baja untuk pertahanan terhadap
                serangan musuh. Perlindungan ini memungkinkan kendaraan untuk
                beroperasi di medan pertempuran dengan risiko kerusakan yang
                lebih rendah.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 my-8">
                <div className="text-center p-4 bg-blue-50 rounded-lg">
                  <div className="text-3xl mb-3">🛡️</div>
                  <h4 className="font-bold text-gray-900 mb-2">Perlindungan</h4>
                  <p className="text-sm text-gray-600">
                    Tahan terhadap peluru dan serpihan
                  </p>
                </div>
                <div className="text-center p-4 bg-blue-50 rounded-lg">
                  <div className="text-3xl mb-3">⚡</div>
                  <h4 className="font-bold text-gray-900 mb-2">Mobilitas</h4>
                  <p className="text-sm text-gray-600">
                    Dapat bergerak di medan sulit
                  </p>
                </div>
                <div className="text-center p-4 bg-blue-50 rounded-lg">
                  <div className="text-3xl mb-3">🎯</div>
                  <h4 className="font-bold text-gray-900 mb-2">Daya Tembak</h4>
                  <p className="text-sm text-gray-600">
                    Membawa persenjataan mematikan
                  </p>
                </div>
              </div>

              <p className="text-lg text-gray-700 leading-relaxed">
                Perkembangan kendaraan lapis baja dimulai sejak Perang Dunia I
                dan terus berevolusi mengikuti teknologi dan kebutuhan taktis
                medan perang modern.
              </p>
            </div>
          </div>

          {/* Foto Tank */}
          <div className="mb-8">
            <div className="bg-gray-200 rounded-xl h-64 overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1598554747436-c9293d6a588f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
                alt="Tank modern"
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src =
                    "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='800' height='400' viewBox='0 0 800 400'%3E%3Crect width='800' height='400' fill='%23e5e7eb'/%3E%3Ctext x='50%25' y='50%25' font-family='Arial' font-size='24' fill='%239ca3af' text-anchor='middle' dominant-baseline='middle'%3ETank Illustration%3C/text%3E%3C/svg%3E";
                }}
              />
            </div>
            <p className="text-center text-sm text-gray-500 mt-2 italic">
              Tank modern - simbol kekuatan darat
            </p>
          </div>
        </section>

        {/* Apa Itu Tank */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-6 flex items-center gap-3">
            <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
              <span className="text-green-600 font-bold">⚔️</span>
            </div>
            Apa Itu Tank?
          </h2>

          <div className="bg-white rounded-xl shadow-lg p-8">
            <div className="prose max-w-none">
              <p className="text-lg text-gray-700 mb-6 leading-relaxed">
                <strong>Tank</strong> adalah jenis khusus dari kendaraan lapis
                baja yang dirancang khusus untuk pertempuran darat langsung.
                Tank memiliki tiga karakteristik utama yang membedakannya dari
                kendaraan lapis baja lainnya:
              </p>

              <div className="space-y-6 my-8">
                <div className="flex items-start gap-4 p-4 bg-gray-50 rounded-lg">
                  <div className="text-2xl">🔥</div>
                  <div>
                    <h4 className="font-bold text-gray-900 mb-2">
                      1. Daya Tembak Superior
                    </h4>
                    <p className="text-gray-700">
                      Dilengkapi dengan meriam utama kaliber besar (biasanya
                      90mm-125mm) dan senjata pendukung untuk menghancurkan
                      target darat.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-4 bg-gray-50 rounded-lg">
                  <div className="text-2xl">🛡️</div>
                  <div>
                    <h4 className="font-bold text-gray-900 mb-2">
                      2. Perlindungan Maksimal
                    </h4>
                    <p className="text-gray-700">
                      Memiliki armor yang sangat tebal (baja, komposit, atau
                      reaktif) untuk bertahan dari serangan musuh baik dari
                      depan maupun samping.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-4 bg-gray-50 rounded-lg">
                  <div className="text-2xl">🏃</div>
                  <div>
                    <h4 className="font-bold text-gray-900 mb-2">
                      3. Mobilitas Tinggi
                    </h4>
                    <p className="text-gray-700">
                      Dapat bergerak di berbagai medan sulit (lumpur, salju,
                      bukit) dengan kecepatan yang memadai untuk manuver taktis.
                    </p>
                  </div>
                </div>
              </div>

              <p className="text-lg text-gray-700 leading-relaxed">
                Konsep tank pertama kali diperkenalkan dalam Perang Dunia I
                untuk memecah kebuntuan perang parit. Sejak itu, tank menjadi
                tulang punggung kekuatan darat di banyak angkatan darat modern.
              </p>
            </div>
          </div>
        </section>

        {/* Ringkasan Materi */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            Apa yang Akan Dipelajari?
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-linear-to-br from-blue-50 to-blue-100 p-6 rounded-xl">
              <h3 className="font-bold text-xl text-blue-900 mb-4 flex items-center gap-2">
                <span>📋</span> Tank (10 Jenis)
              </h3>
              <ul className="space-y-2">
                {materiRegistry
                  .filter((m) => m.category === "Tank")
                  .slice(0, 5)
                  .map((materi) => (
                    <li key={materi.id} className="flex items-center gap-2">
                      <span className="text-blue-600">•</span>
                      <span className="text-gray-800">{materi.title}</span>
                    </li>
                  ))}
                <li className="text-gray-600 text-sm pl-4">
                  ... dan 5 jenis lainnya
                </li>
              </ul>
            </div>

            <div className="bg-linear-to-br from-gray-50 to-gray-100 p-6 rounded-xl">
              <h3 className="font-bold text-xl text-gray-900 mb-4 flex items-center gap-2">
                <span>🚙</span> Bukan Tank (9 Jenis)
              </h3>
              <ul className="space-y-2">
                {materiRegistry
                  .filter((m) => m.category === "Bukan Tank")
                  .slice(0, 5)
                  .map((materi) => (
                    <li key={materi.id} className="flex items-center gap-2">
                      <span className="text-gray-600">•</span>
                      <span className="text-gray-800">{materi.title}</span>
                    </li>
                  ))}
                <li className="text-gray-600 text-sm pl-4">
                  ... dan 4 jenis lainnya
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* CTA */}
        <div className="text-center py-8">
          <Link
            to={`/materi/${materiRegistry[0].slug}`}
            className="inline-flex items-center gap-4 px-10 py-5 bg-linear-to-r from-green-600 to-green-700 text-white font-bold text-lg rounded-xl hover:from-green-700 hover:to-green-800 transition-all duration-300 transform hover:scale-105 shadow-2xl"
          >
            <span className="text-2xl">🚀</span>
            <span>Mulai Pelajaran Pertama: {materiRegistry[0].title}</span>
            <svg
              className="w-6 h-6 animate-pulse"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M14 5l7 7m0 0l-7 7m7-7H3"
              />
            </svg>
          </Link>

          <p className="mt-4 text-gray-600">
            Total {materiRegistry.length} materi siap dipelajari
          </p>
        </div>
      </div>
    </div>
  );
};

export default Pendahuluan;
