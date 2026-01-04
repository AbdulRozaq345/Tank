import { useState, useEffect } from "react";

const ButtonTanks = ({
  DESKRIPSI_JENIS,
  JUDUL_JENIS,
  GAMBAR_JENIS,
  GAMBAR_JENIS1,
  SPESIFIKASI_JENIS,
  CREDITS_JENIS,
  // eslint-disable-next-line no-unused-vars
  CREDITS_JENIS1,
  NEGARA_JENIS,
  PROTOTYPE_JENIS = false,
}) => {
  const [fullscreenImage, setFullscreenImage] = useState(null);
  const [imageAlt, setImageAlt] = useState("");

  // Fungsi untuk membuka gambar fullscreen
  const openFullscreen = (src, alt) => {
    setFullscreenImage(src);
    setImageAlt(alt);
    // Prevent body scroll
    document.body.style.overflow = "hidden";
  };

  // Fungsi untuk menutup gambar fullscreen
  const closeFullscreen = () => {
    setFullscreenImage(null);
    setImageAlt("");
    // Restore body scroll
    document.body.style.overflow = "auto";
  };

  // Handle ESC key press
  useEffect(() => {
    const handleEscKey = (e) => {
      if (e.key === "Escape" && fullscreenImage) {
        closeFullscreen();
      }
    };

    document.addEventListener("keydown", handleEscKey);
    return () => {
      document.removeEventListener("keydown", handleEscKey);
    };
  }, [fullscreenImage]);

  if (!JUDUL_JENIS) {
    return null;
  }

  return (
    <>
      <div className="mb-8 border border-gray-200 rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300">
        <button
          className="w-full flex justify-between items-center p-4 bg-[#F5F7F8] hover:bg-[#E8B86D] transition-colors duration-200"
          onClick={(e) => {
            e.currentTarget.nextElementSibling?.classList.toggle("hidden");
            const arrow = e.currentTarget.querySelector(".arrow");
            arrow.classList.toggle("rotate-180");
          }}
        >
          <div className="flex flex-col items-start">
            <div className="flex items-center gap-2">
              <h3 className="text-xl font-semibold text-gray-800">
                {JUDUL_JENIS}
              </h3>
              {PROTOTYPE_JENIS && (
                <p className="text-sm text-bold text-gray-600 italic">
                  prototype
                </p>
              )}
            </div>
            <p className="text-sm text-gray-600">{NEGARA_JENIS}</p>
          </div>

          <div className="flex items-center space-x-2">
            <span className="text-sm text-gray-600">Lihat selengkapnya</span>
            <svg
              className="arrow w-5 h-5 text-gray-500 transition-transform duration-300"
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
          </div>
        </button>

        <div className="hidden">
          <div className="p-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div>
                <p className="mb-4">{DESKRIPSI_JENIS}</p>
                {SPESIFIKASI_JENIS && (
                  <>
                    <h2 className="text-lg font-semibold text-gray-800 mt-4 mb-2">
                      Spesifikasi
                    </h2>
                    <div className="mb-4 p-3 bg-gray-50 rounded-md border border-gray-200">
                      {SPESIFIKASI_JENIS}
                    </div>
                  </>
                )}
              </div>

              <div className="p-4">
                <div className="bg-gray-100 p-4 rounded-lg space-y-6">
                  {/* Gambar Pertama */}
                  <div>
                    <div className="text-center mb-2">
                      {GAMBAR_JENIS ? (
                        <div
                          className="cursor-pointer"
                          onClick={() =>
                            openFullscreen(
                              `/Media/${GAMBAR_JENIS}`,
                              `Gambar ${JUDUL_JENIS} 1`
                            )
                          }
                        >
                          <img
                            src={`/Media/${GAMBAR_JENIS}`}
                            alt={`Gambar ${JUDUL_JENIS} 1`}
                            className="w-full h-auto max-h-80 object-contain rounded-md hover:opacity-90 transition-opacity duration-200"
                            loading="lazy"
                            onError={(e) => {
                              e.target.onerror = null;
                              e.target.style.display = "none";
                              e.target.parentElement.innerHTML = `
                                <div class="text-gray-500 py-8">
                                  <div class="mb-2 text-3xl">📸</div>
                                  <p class="text-sm text-gray-600">
                                    Gambar tidak tersedia
                                  </p>
                                </div>
                              `;
                            }}
                          />
                        </div>
                      ) : (
                        <div className="text-gray-500 py-8">
                          <div className="mb-2 text-3xl">📸</div>
                          <p className="text-sm text-gray-600">
                            Gambar utama {JUDUL_JENIS}
                          </p>
                        </div>
                      )}
                    </div>
                    <p className="text-xs text-gray-500 text-center italic">
                      Keterangan Gambar{" "}
                      <a
                        href={CREDITS_JENIS}
                        className="text-blue-500 underline"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {JUDUL_JENIS}
                      </a>
                    </p>
                  </div>

                  {/* Gambar Kedua */}
                  {GAMBAR_JENIS1 && (
                    <div>
                      <div className="text-center mb-2">
                        <div
                          className="cursor-pointer"
                          onClick={() =>
                            openFullscreen(
                              `/Media/${GAMBAR_JENIS1}`,
                              `Gambar ${JUDUL_JENIS} 2`
                            )
                          }
                        >
                          <img
                            src={`/Media/${GAMBAR_JENIS1}`}
                            alt={`Gambar ${JUDUL_JENIS} 2`}
                            className="w-full h-auto max-h-80 object-contain rounded-md hover:opacity-90 transition-opacity duration-200"
                            loading="lazy"
                            onError={(e) => {
                              e.target.onerror = null;
                              e.target.style.display = "none";
                              e.target.parentElement.innerHTML = `
                                <div class="text-gray-500 py-8">
                                  <div class="mb-2 text-3xl">📸</div>
                                  <p class="text-sm text-gray-600">
                                    Gambar tidak tersedia
                                  </p>
                                </div>
                              `;
                            }}
                          />
                        </div>
                      </div>
                      <p className="text-xs text-gray-500 text-center italic">
                        Keterangan Gambar{" "}
                        <a
                          href={CREDITS_JENIS}
                          className="text-blue-500 underline"
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          {JUDUL_JENIS}
                        </a>
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Fullscreen Overlay - SIMPLE VERSION */}
      {fullscreenImage && (
        <div
          className="fixed inset-0 z-50 bg-black bg-opacity-90 flex items-center justify-center p-4"
          onClick={closeFullscreen}
        >
          {/* Tombol Close */}
          <button
            className="absolute top-6 right-6 text-white hover:text-gray-300 transition-colors z-10"
            onClick={closeFullscreen}
            style={{ fontSize: "2rem" }}
          >
            ✕
          </button>

          {/* Container Gambar */}
          <div className="relative max-w-full max-h-full">
            <img
              src={fullscreenImage}
              alt={imageAlt}
              className="max-w-full max-h-[90vh] object-contain"
              onClick={(e) => e.stopPropagation()} // Prevent close when clicking image
            />
          </div>

          {/* Hint Text */}
          {/* <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 text-white text-sm bg-black bg-opacity-50 px-4 py-2 rounded-full">
            Klik di luar gambar atau tekan ESC untuk keluar
          </div> */}
        </div>
      )}
    </>
  );
};

export default ButtonTanks;
