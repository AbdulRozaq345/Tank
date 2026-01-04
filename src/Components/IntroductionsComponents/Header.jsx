const Header = () => {
  return (
    <header className="mb-12 text-center border-b pb-8">
      <h1 className="text-4xl md:text-5xl font-bold text-[#2c1810] mb-4">
        Perbedaan Kendaraan Lapis baja
        <span className="block text-2xl md:text-3xl text-[#7a4a1d] font-normal mt-2">
          Evolusi dan Dampak Strategis pada Medan Perang Modern
        </span>
      </h1>
      <div className="flex flex-wrap justify-center gap-6 text-sm text-gray-600">
        <div className="flex items-center gap-2">
          <span className="font-semibold">Penulis:</span>
          <a
            href="https://www.mleyott.site"
            target="_blank"
            rel="noopener noreferrer"
          >
            mleyott
          </a>
        </div>
        <div className="flex items-center gap-2">
          <span className="font-semibold">Diterbitkan:</span>
          <span>29 Desember 2025 | Tank</span>
        </div>
      </div>
    </header>
  );
};
export default Header;
