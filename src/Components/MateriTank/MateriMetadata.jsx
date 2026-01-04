import { useState } from "react";
import ButtonTanks from "../Button/ButtonTanks";
import Menurut from "../Button/Menurut";
import CardTank from "../Button/CardTank";

const MateriMetadata = ({ TankData }) => {
  const [showAllTanks, setShowAllTanks] = useState(false);

  // Validasi data
  if (!TankData) {
    return (
      <div className="py-8 px-8 rounded-2xl bg-linear-to-b from-[#fcf8ee] to-white">
        <div className="max-w-6xl mx-auto py-8 px-2">
          <div className="text-center py-12">
            <h1 className="text-2xl font-bold text-red-600 mb-4">
              Data tidak tersedia
            </h1>
            <p className="text-gray-600">
              Silakan periksa kembali data yang dikirimkan
            </p>
          </div>
        </div>
      </div>
    );
  }

  // Pastikan semua properti ada dengan nilai default
  const safeTankData = {
    title: TankData.title || "Judul Tidak Tersedia",
    pengenalan: TankData.pengenalan || "",
    karakteristik: TankData.karakteristik || "",
    sejarah: TankData.sejarah || "",
    jenis_tanks: Array.isArray(TankData.jenis_tanks)
      ? TankData.jenis_tanks
      : [],
    referensi: Array.isArray(TankData.referensi) ? TankData.referensi : [],
    card_tank: TankData.card_tank || {
      judul: "",
      gambar: "",
      keterangan_gambar: "",
      kelas: "",
      peran: "",
      senjata_utama: "",
      perlindungan: "",
    },
  };
  const renderText = (text) => {
    return text.split("\n\n").map((paragraph, index) => (
      <p key={index} className="mb-3">
        {paragraph
          .split(/(\*\*.*?\*\*)/g)
          .map((part, i) =>
            part.startsWith("**") && part.endsWith("**") ? (
              <strong key={i}>{part.replace(/\*\*/g, "")}</strong>
            ) : (
              part
            )
          )}
      </p>
    ));
  };

  // Hitung jumlah tank dan tentukan yang akan ditampilkan
  const totalTanks = safeTankData.jenis_tanks.length;
  const displayLimit = 3;
  const hasMoreTanks = totalTanks > displayLimit;

  // Tentukan tank yang akan ditampilkan
  const visibleTanks = showAllTanks
    ? safeTankData.jenis_tanks
    : safeTankData.jenis_tanks.slice(0, displayLimit);

  const hiddenTanksCount = totalTanks - displayLimit;

  return (
    <div className="py-8 px-8 rounded-2xl bg-linear-to-b from-[#fcf8ee] to-white">
      <div className="max-w-6xl mx-auto py-8 px-2">
        {/* Judul Artikel */}
        <header
          id="#"
          className="mb-8 border-b border-gray-400 border-opacity-10 pb-6"
        >
          <h1 className="text-4xl text-justify font-bold text-gray-900 mb-2">
            {safeTankData.title}
          </h1>
          <Menurut />
        </header>

        <div className="flex flex-col lg:flex-row lg:gap-8">
          {/* Artikel - Main content di mobile, kiri di desktop */}
          <article className="flex-1 order-2 lg:order-1">
            {/* Pengenalan */}
            {safeTankData.pengenalan && (
              <div className="mb-14">
                <h2 className="text-2xl border-b border-gray-400 border-opacity-10 font-bold text-gray-900 pb-2 mb-4">
                  Pengenalan
                </h2>
                <div className="prose max-w-none ">
                  <p className="mb-4">{renderText(safeTankData.pengenalan)}</p>
                </div>
              </div>
            )}

            {/* Karakteristik */}
            {safeTankData.karakteristik && (
              <div className="mb-14">
                <h2 className="text-2xl border-b border-gray-400 border-opacity-10 font-bold text-gray-900 pb-2 mb-4">
                  Karakteristik
                </h2>
                <div className="prose max-w-none">
                  <p className="mb-4">
                    {renderText(safeTankData.karakteristik)}
                  </p>
                </div>
              </div>
            )}

            {/* Sejarah */}
            {safeTankData.sejarah && (
              <div className="mb-14">
                <h2 className="text-2xl border-b border-gray-400 border-opacity-10 font-bold text-gray-900 pb-2 mb-4">
                  Sejarah
                </h2>
                <div className="prose max-w-none">
                  <p className="mb-4">{renderText(safeTankData.sejarah)}</p>
                </div>
              </div>
            )}

            {/* Jenis-jenis */}
            {safeTankData.jenis_tanks.length > 0 && (
              <div className="mb-14">
                <h2 className="text-2xl font-bold text-gray-900 border-b mb-6">
                  Jenis-jenis
                </h2>

                {/* Looping untuk tank yang visible */}
                {visibleTanks.map((tank) => (
                  <ButtonTanks
                    key={tank.id || tank.judul}
                    JUDUL_JENIS={tank.judul || ""}
                    NEGARA_JENIS={tank.negara || ""}
                    GAMBAR_JENIS={tank.gambar?.[0] || ""}
                    GAMBAR_JENIS1={tank.gambar?.[1] || null}
                    CREDITS_JENIS={tank.credits?.[0] || "#"}
                    CREDITS_JENIS1={tank.credits?.[1] || null}
                    DESKRIPSI_JENIS={renderText(tank.deskripsi) || ""}
                    SPESIFIKASI_JENIS={renderText(tank.spesifikasi) || ""}
                    PROTOTYPE_JENIS={tank.prototype || false}
                  />
                ))}

                {/* Tombol "Lihat Semuanya" */}
                {hasMoreTanks && (
                  <div className="text-center mt-8 pt-6 border-t border-gray-100">
                    <button
                      onClick={() => setShowAllTanks(!showAllTanks)}
                      className="inline-flex items-center px-6 py-3 bg-gray-50 hover:bg-gray-100 text-gray-700 rounded-lg font-medium transition-all duration-200 border border-gray-200 hover:border-gray-300"
                    >
                      <span>
                        {showAllTanks
                          ? `Tutup (${totalTanks})`
                          : `Lihat Semua ${totalTanks} Tank`}
                      </span>
                      <svg
                        className={`ml-2 w-5 h-5 transition-transform duration-300 ${
                          showAllTanks ? "rotate-180" : ""
                        }`}
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d="M19 9l-7 7-7-7"
                        />
                      </svg>
                    </button>

                    {!showAllTanks && hiddenTanksCount > 0 && (
                      <p className="text-sm text-gray-500 mt-3">
                        Menampilkan {displayLimit} dari {totalTanks} tank.{" "}
                      </p>
                    )}
                  </div>
                )}
              </div>
            )}

            {/* Referensi */}
            {safeTankData.referensi.length > 0 && (
              <div className="mb-14">
                <h2 className="text-2xl font-bold text-gray-900 border-b mb-4">
                  Referensi
                </h2>
                <div className="prose max-w-none">
                  <ol className="list-decimal pl-6 space-y-2">
                    {safeTankData.referensi.map((ref, index) => (
                      <li key={index} className="text-gray-700">
                        {ref}
                      </li>
                    ))}
                  </ol>
                </div>
              </div>
            )}
          </article>

          {/* Sidebar Info Box */}
          {safeTankData.card_tank.judul && (
            <CardTank
              JUDUL_CARD={safeTankData.card_tank.judul}
              GAMBAR_CARD={safeTankData.card_tank.gambar}
              KETERANGAN_GAMBAR_CARD={safeTankData.card_tank.keterangan_gambar}
              CREDITS_CARD={safeTankData.card_tank.credits}
              KELAS_TANK_CARD={safeTankData.card_tank.kelas}
              PERAN_TANK_CARD={safeTankData.card_tank.peran}
              SENJATA_UTAMA_CARD={safeTankData.card_tank.senjata_utama}
              PERLINDUNGAN_TANK_CARD={safeTankData.card_tank.perlindungan}
            />
          )}
        </div>
      </div>
    </div>
  );
};

export default MateriMetadata;
