const CardTank = ({
  JUDUL_CARD,
  KELAS_TANK_CARD,
  SENJATA_UTAMA_CARD,
  PERLINDUNGAN_TANK_CARD,
  PERAN_TANK_CARD,
  GAMBAR_CARD,
  KETERANGAN_GAMBAR_CARD,
  CREDITS_CARD,
}) => {
  return (
    <aside className="w-80 mx-auto lg:mx-0 mb-8 lg:mb-0 order-2 lg:order-1 lg:shrink-0">
      <div className="bg-gray-50 border border-gray-200 rounded-lg shadow-sm">
        <div className="bg-[#D1A980] text-center text-white px-4 py-3 rounded-t-lg">
          <div className="font-bold text-lg">{JUDUL_CARD}</div>
        </div>

        {/* Bagian Gambar */}
        <div className="p-4">
          <div className="bg-gray-100 rounded-lg overflow-hidden">
            {GAMBAR_CARD ? (
              <div className="relative">
                <img
                  src={`/Media/${GAMBAR_CARD}`}
                  alt={`Gambar ${JUDUL_CARD}`}
                  className="w-full h-48 object-cover hover:scale-105 transition-transform duration-300"
                  loading="lazy"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.style.display = "none";
                    e.target.parentElement.innerHTML = `
                      <div class="h-48 flex flex-col items-center justify-center text-gray-500">
                        <div class="mb-2 text-3xl">📸</div>
                        <p class="text-sm">
                          Gambar tidak tersedia
                        </p>
                        <p class="text-xs mt-1">
                          ${JUDUL_CARD}
                        </p>
                      </div>
                    `;
                  }}
                />
              </div>
            ) : (
              // Fallback jika tidak ada gambar
              <div className="h-48 flex flex-col items-center justify-center text-gray-500">
                <div className="mb-2 text-3xl">📸</div>
                <p className="text-sm">Gambar: {JUDUL_CARD}</p>
                <p className="text-xs mt-1">Ukuran disarankan: 800×600px</p>
              </div>
            )}
          </div>
          <p className="text-center">
            <a
              href={CREDITS_CARD}
              target="_blank"
              rel="noopener noreferrer"
              className="text-center text-sm text-gray-600 mt-2 italic"
            >
              {KETERANGAN_GAMBAR_CARD}
            </a>
          </p>
        </div>

        <div className="p-4">
          <table className="w-full text-sm table-fixed">
            <tbody>
              <tr className="">
                <td className="py-2 font-semibold text-gray-700">Kelas</td>
                <td className="py-2 text-gray-900 wrap-break-words">
                  {KELAS_TANK_CARD}
                </td>
              </tr>
              <tr className="">
                <td className="py-2 font-semibold text-gray-700">
                  Senjata Utama
                </td>
                <td className="py-2 text-gray-900 wrap-break-words">
                  {SENJATA_UTAMA_CARD}
                </td>
              </tr>
              <tr className="">
                <td className="py-2 font-semibold text-gray-700">
                  Perlindungan
                </td>
                <td className="py-2 text-gray-900 wrap-break-words">
                  {PERLINDUNGAN_TANK_CARD}
                </td>
              </tr>
              <tr className="">
                <td className="py-2 font-semibold text-gray-700">Peran</td>
                <td className="py-2 text-gray-900 wrap-break-words">
                  {PERAN_TANK_CARD}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </aside>
  );
};

export default CardTank;
