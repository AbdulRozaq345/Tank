const Materi = () => {
  return (
    <div className="max-w-4xl mx-auto py-8 px-4">
      {/* Judul Artikel */}
      <header className="mb-8 border-b pb-6">
        <h1 className="text-4xl font-bold text-gray-900 mb-2">[Pendahuluan]</h1>
        <div className="text-sm text-gray-600">
          Dari Wikipedia bahasa Indonesia, ensiklopedia bebas
        </div>
      </header>

      <div className="flex flex-col lg:flex-row lg:gap-8">
        {/* Artikel - Main content di mobile, kiri di desktop */}
        <article className="flex-1 order-2 lg:order-1">
          {/* Pengenalan */}
          <div className="mb-6">
            <h2 className="text-2xl font-bold text-gray-900 border-b pb-2 mb-4">
              Pengenalan
            </h2>
            <div className="prose max-w-none">
              <p className="mb-4">[Isi pendahuluan di sini...]</p>
            </div>
          </div>

          {/* Karakteristik */}
          <div className="mb-6">
            <h2 className="text-2xl font-bold text-gray-900 border-b pb-2 mb-4">
              Karakteristik
            </h2>
            <div className="prose max-w-none">
              <p className="mb-4">[Isi karakteristik di sini...]</p>
            </div>
          </div>

          {/* Sejarah */}
          <div className="mb-6">
            <h2 className="text-2xl font-bold text-gray-900 border-b pb-2 mb-4">
              Sejarah
            </h2>
            <div className="prose max-w-none">
              <p className="mb-4">[Isi sejarah di sini...]</p>
            </div>
          </div>

          {/* Jenis-jenis */}
          <div className="mb-6">
            <h2 className="text-2xl font-bold text-gray-900 border-b pb-2 mb-4">
              Jenis-jenis [NAMA_JENIS]
            </h2>
            <div className="prose max-w-none">
              <h3 className="text-xl font-semibold text-gray-800 mb-3">
                [Jenis 1]
              </h3>
              <p className="mb-4">[Deskripsi jenis 1...]</p>

              <h3 className="text-xl font-semibold text-gray-800 mb-3">
                [Jenis 2]
              </h3>
              <p className="mb-4">[Deskripsi jenis 2...]</p>
            </div>
          </div>

          {/* Referensi */}
          <div className="mb-6">
            <h2 className="text-2xl font-bold text-gray-900 border-b pb-2 mb-4">
              Referensi
            </h2>
            <div className="prose max-w-none">
              <ol className="list-decimal pl-6 space-y-2">
                <li>[Referensi 1]</li>
                <li>[Referensi 2]</li>
                <li>[Referensi 3]</li>
              </ol>
            </div>
          </div>
        </article>

        {/* Sidebar Info Box - Atas di Mobile, Kanan di Desktop */}
        <aside className="w-80 mx-auto lg:mx-0 mb-8 lg:mb-0 order-2 lg:order-1 lg:shrink-0">
          <div className="bg-gray-50 border border-gray-200 rounded-lg shadow-sm">
            <div className="bg-blue-600 text-white px-4 py-3 rounded-t-lg">
              <div className="font-bold text-lg">[NAMA_JENIS]</div>
            </div>

            <div className="p-4 border-b">
              <div className="bg-gray-200 h-48 rounded flex items-center justify-center">
                <span className="text-gray-500">[Gambar: [NAMA_JENIS]]</span>
              </div>
              <div className="text-center text-sm text-gray-600 mt-2 italic">
                [Keterangan gambar...]
              </div>
            </div>

            <div className="p-4">
              <table className="w-full text-sm">
                <tbody>
                  <tr className="border-b">
                    <td className="py-2 font-semibold text-gray-700">Jenis</td>
                    <td className="py-2 text-gray-900">[Jenis kendaraan]</td>
                  </tr>
                  <tr className="border-b">
                    <td className="py-2 font-semibold text-gray-700">
                      Negara asal
                    </td>
                    <td className="py-2 text-gray-900">[Negara]</td>
                  </tr>
                  <tr className="border-b">
                    <td className="py-2 font-semibold text-gray-700">
                      Masa produksi
                    </td>
                    <td className="py-2 text-gray-900">[Tahun]</td>
                  </tr>
                  <tr className="border-b">
                    <td className="py-2 font-semibold text-gray-700">Berat</td>
                    <td className="py-2 text-gray-900">[Berat]</td>
                  </tr>
                  <tr className="border-b">
                    <td className="py-2 font-semibold text-gray-700">Awak</td>
                    <td className="py-2 text-gray-900">[Jumlah awak]</td>
                  </tr>
                  <tr>
                    <td className="py-2 font-semibold text-gray-700">
                      Persenjataan
                    </td>
                    <td className="py-2 text-gray-900">[Persenjataan utama]</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="px-4 py-3 bg-gray-100 rounded-b-lg">
              <div className="text-xs font-semibold text-gray-600 mb-2">
                KATEGORI:
              </div>
              <div className="flex flex-wrap gap-1">
                <span className="px-2 py-1 bg-gray-200 text-gray-700 rounded text-xs">
                  [Kategori 1]
                </span>
                <span className="px-2 py-1 bg-gray-200 text-gray-700 rounded text-xs">
                  [Kategori 2]
                </span>
                <span className="px-2 py-1 bg-gray-200 text-gray-700 rounded text-xs">
                  [Kategori 3]
                </span>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
};
export default Materi;
