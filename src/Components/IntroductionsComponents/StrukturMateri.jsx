const StrukturMateri = () => {
  return (
    <div className="bg-[#f0e6d6] p-8 rounded-lg mb-12  border-[#7a4a1d]">
      <h2 className="text-2xl font-bold text-[#3b2a1a] mb-4 flex items-center gap-2">
        Struktur Materi
      </h2>
      <div className="mt-6 prose prose-lg max-w-none text-gray-800">
        <ul className="space-y-2">
          <li className="flex items-center font-bold">
            <span>1. Apa Itu Kendaraan Lapis Baja?</span>
            <span className="mx-1 flex-1 border-b border-dotted"></span>
            <span>12</span>
          </li>
          <li className="font-bold">2. Apa Itu Tank?</li>
          <li className="font-bold">
            3. Jenis-Jenis Kendaraan Tempur:
            <ul>
              <li className="pl-4">
                A. Tank
                <ul className="font-normal pl-8">
                  <li>1. Tankette</li>
                  <li>2. Light Tank</li>
                  <li>3. Medium Tank</li>
                  <li>4. Cruiser Tank</li>
                  <li>5. Infantry Tank</li>
                  <li>6. Heavy Tank</li>
                  <li>7. Super Heavy Tank</li>
                  <li>8. Main Battle Tank</li>
                  <li>9. Amphibious Tank</li>
                  <li>10. Airborne Tank</li>
                </ul>
              </li>
              <li className="pl-4">
                B. Bukan Tank
                <ul className="font-normal pl-8">
                  <li>1. Assault Gun</li>
                  <li>2. Tank Destroyer</li>
                  <li>3. Self-Propelled Artillery (SPA)</li>
                  <li>4. Self-Propelled Anti-Aircraft (SPAA)</li>
                  <li>5. Infantry Fighting Vehicle (IFV)</li>
                  <li>6. Armored Personnel Carrier (APC)</li>
                  <li>7. MRAP</li>
                  <li>8. Amphibious Assault Vehicle (AAV)</li>
                  <li>9. Armored Car</li>
                </ul>
              </li>
            </ul>
          </li>
        </ul>
      </div>
    </div>
  );
};
export default StrukturMateri;
