import { Link } from "react-router-dom";
// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";

const NotFoundPage = () => {
  return (
    <div className="min-h-screen bg-linear-to-br from-blue-50 via-white to-purple-50 flex flex-col items-center justify-center px-4 py-12">
      {/* Foto Kucing Lucu */}
      <div className="relative mb-8">
        {/* Frame Foto */}
        <motion.div
          initial={{ scale: 0.8, rotate: -5 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: "spring", stiffness: 100 }}
          className="relative"
        >
          {/* Foto Kucing */}
          <div className="w-72 h-72 md:w-96 md:h-96 rounded-2xl overflow-hidden shadow-2xl border-8 border-white">
            <img
              src="https://images.unsplash.com/photo-1514888286974-6d03bde4ba48?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
              alt="Kucing lucu bingung"
              className="w-full h-full object-cover"
              onError={(e) => {
                e.target.onerror = null;
                e.target.src =
                  "https://images.unsplash.com/photo-1561948955-570b270e7c36?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80";
              }}
            />

            {/* Overlay efek */}
            <div className="absolute inset-0 bg-linear-to-t from-black/20 to-transparent"></div>

            {/* Mata animasi */}
            <div className="absolute top-1/3 left-1/4">
              <motion.div
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="w-3 h-3 bg-white rounded-full"
              ></motion.div>
            </div>
            <div className="absolute top-1/3 right-1/4">
              <motion.div
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
                className="w-3 h-3 bg-white rounded-full"
              ></motion.div>
            </div>
          </div>

          {/* Dekorasi */}
          <div className="absolute -top-6 -left-6 bg-yellow-400 text-black font-bold px-4 py-2 rounded-lg shadow-lg transform -rotate-12">
            ❓ Bingung
          </div>

          {/* Speech Bubble */}
          <motion.div
            initial={{ scale: 0, x: -50 }}
            animate={{ scale: 1, x: 0 }}
            transition={{ delay: 0.5, type: "spring" }}
            className="absolute -top-20 -right-8 bg-white p-4 rounded-2xl shadow-xl border-2 border-blue-200 max-w-xs"
          >
            <div className="text-4xl font-bold text-blue-600 mb-1">404</div>
            <p className="text-gray-700 text-sm">Miaw! Halaman ini hilang...</p>
            <div className="absolute -bottom-2 right-6 w-4 h-4 bg-white transform rotate-45 border-r-2 border-b-2 border-blue-200"></div>
          </motion.div>
        </motion.div>

        {/* Paw Prints */}
        <div className="flex justify-center mt-8 space-x-8">
          {[1, 2, 3, 4].map((i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="text-4xl"
            >
              🐾
            </motion.div>
          ))}
        </div>
      </div>

      {/* Konten Utama */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
        className="text-center max-w-3xl"
      >
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
          Halaman Tidak Ditemukan
        </h1>

        <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
          Sepertinya <span className="font-semibold text-blue-600">kucing</span>{" "}
          kami menemukan bug! Halaman yang Anda cari mungkin sedang tidur siang
          atau sudah pindah tempat.
        </p>

        {/* Tombol Aksi */}
        <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-12">
          <Link
            to="/"
            className="group relative px-8 py-4 bg-linear-to-r from-blue-600 to-blue-700 text-white font-semibold rounded-xl hover:from-blue-700 hover:to-blue-800 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl flex items-center gap-3"
          >
            <svg
              className="w-5 h-5 group-hover:animate-bounce"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
              />
            </svg>
            Kembali ke Beranda
          </Link>

          <Link
            to="/pendahuluan"
            className="group relative px-8 py-4 bg-linear-to-r from-green-600 to-green-700 text-white font-semibold rounded-xl hover:from-green-700 hover:to-green-800 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl flex items-center gap-3"
          >
            <svg
              className="w-5 h-5 group-hover:animate-pulse"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
              />
            </svg>
            Jelajahi Materi
          </Link>
        </div>

        {/* Grid Materi Populer */}
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 shadow-lg border border-gray-200">
          <h3 className="font-bold text-xl text-gray-800 mb-6 flex items-center justify-center gap-3">
            <span className="text-2xl">🐱</span>
            Kucing merekomendasikan:
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                to: "/materi/tankette",
                title: "Tankette",
                desc: "Kendaraan kecil pertama",
                emoji: "🐭",
              },
              {
                to: "/materi/main-battle-tank",
                title: "Main Battle Tank",
                desc: "Raja kendaraan lapis baja",
                emoji: "👑",
              },
              {
                to: "/materi/ifv",
                title: "Infantry Vehicle",
                desc: "Teman prajurit",
                emoji: "👮",
              },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1 + index * 0.1 }}
              >
                <Link
                  to={item.to}
                  className="group block p-6 bg-linear-to-br from-gray-50 to-white rounded-xl border-2 border-transparent hover:border-blue-300 hover:shadow-xl transition-all duration-300"
                >
                  <div className="flex items-start gap-4">
                    <div className="text-3xl group-hover:scale-110 transition-transform duration-300">
                      {item.emoji}
                    </div>
                    <div className="text-left">
                      <div className="font-bold text-gray-900 group-hover:text-blue-600 transition-colors">
                        {item.title}
                      </div>
                      <div className="text-sm text-gray-600 mt-1">
                        {item.desc}
                      </div>
                    </div>
                  </div>
                  <div className="mt-4 text-right">
                    <span className="text-blue-500 text-sm font-medium group-hover:underline">
                      Baca sekarang →
                    </span>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Quote */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="mt-12 p-6 bg-linear-to-r from-blue-100 to-purple-100 rounded-2xl border border-blue-200"
        >
          <p className="text-gray-800 italic text-lg">
            "Kucing mungkin tersesat, tapi pengetahuan Anda tidak harus ikut
            tersesat. Mari lanjutkan petualangan belajar!"
          </p>
          <div className="flex items-center justify-center gap-2 mt-4">
            <div className="w-8 h-8 bg-linear-to-r from-yellow-400 to-orange-400 rounded-full"></div>
            <span className="text-gray-700 font-medium">
              - Kucing Pencari Ilmu
            </span>
          </div>
        </motion.div>
      </motion.div>

      {/* Footer */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="mt-12 text-center text-gray-500 text-sm"
      >
        <p>© 2024 EduTank • Halaman ini dibuat dengan 💙 dan 😺</p>
        <p className="mt-2">
          <span
            className="inline-block animate-bounce"
            style={{ animationDuration: "2s" }}
          >
            🐱
          </span>
          Kucing penjaga halaman 404
          <span
            className="inline-block animate-bounce ml-2"
            style={{ animationDuration: "2s", animationDelay: "0.5s" }}
          >
            🐱
          </span>
        </p>
      </motion.div>
    </div>
  );
};

export default NotFoundPage;
