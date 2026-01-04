// Import hanya komponen
import Introduction from "../../Pages/Introduction/Introduction";

import Tankette from "./JenisJenis/Tank/Tankette";
import LightTank from "./JenisJenis/Tank/LightTank";
import MediumTank from "./JenisJenis/Tank/MediumTank";
import CruiserTank from "./JenisJenis/Tank/CruiserTank";
import InfantryTank from "./JenisJenis/Tank/InfantryTank";
import HeavyTank from "./JenisJenis/Tank/HeavyTank";
import MainBattleTank from "./JenisJenis/Tank/MainBattleTank";
import SuperHeavyTank from "./JenisJenis/Tank/SuperHeavyTank";
import AmphibiousTank from "./JenisJenis/Tank/AmphibiousTank";
import AirborneTank from "./JenisJenis/Tank/AirborneTank";

import AssaultGun from "./JenisJenis/BukanTank/AssaultGun";
import TankDestroyer from "./JenisJenis/BukanTank/TankDestroyer";
import SPA from "./JenisJenis/BukanTank/SPA";
import SPAA from "./JenisJenis/BukanTank/SPAA";
import IFV from "./JenisJenis/BukanTank/IFV";
import APC from "./JenisJenis/BukanTank/APC";
import MRAP from "./JenisJenis/BukanTank/MRAP";
import AAV from "./JenisJenis/BukanTank/AAV";
import AC from "./JenisJenis/BukanTank/AC";

// Import metadata dari file terpisah (opsional)

// Gabungkan manual di sini
export const materiRegistry = [
  {
    id: 0,
    slug: "introduction",
    title: "Introduction",
    order: 0,
    category: "Pendahuluan",
    description: "Isi sendiri",
    prevSlug: null,
    nextSlug: "tankette",
  },
  {
    id: 1,
    slug: "tankette",
    title: "Tankette",
    order: 1,
    category: "Tank",
    description: "Tank ultra-ringan untuk pengintaian",
    prevSlug: "introduction",
    nextSlug: "light-tank",
  },
  {
    id: 2,
    slug: "light-tank",
    title: "Light Tank",
    order: 2,
    category: "Tank",
    description: "Tank ringan untuk mobilitas tinggi",
    prevSlug: "tankette",
    nextSlug: "medium-tank",
  },
  {
    id: 3,
    slug: "medium-tank",
    title: "Medium Tank",
    order: 3,
    category: "Tank",
    description: "Tank serba guna dengan keseimbangan optimal",
    prevSlug: "light-tank",
    nextSlug: "cruiser-tank",
  },
  {
    id: 4,
    slug: "cruiser-tank",
    title: "Cruiser Tank",
    order: 4,
    category: "Tank",
    description: "Tank cepat untuk operasi manuver",
    prevSlug: "medium-tank",
    nextSlug: "infantry-tank",
  },
  {
    id: 5,
    slug: "infantry-tank",
    title: "Infantry Tank",
    order: 5,
    category: "Tank",
    description: "Tank yang dirancang untuk mendukung infanteri",
    prevSlug: "cruiser-tank",
    nextSlug: "heavy-tank",
  },
  {
    id: 6,
    slug: "heavy-tank",
    title: "Heavy Tank",
    order: 6,
    category: "Tank",
    description: "Tank lapis baja berat dengan daya tembak besar",
    prevSlug: "infantry-tank",
    nextSlug: "super-heavy-tank",
  },
  {
    id: 7,
    slug: "super-heavy-tank",
    title: "Super Heavy Tank",
    order: 7,
    category: "Tank",
    description:
      "Tank sangat berat, biasanya prototipe dengan perlindungan ekstra",
    prevSlug: "heavy-tank",
    nextSlug: "main-battle-tank",
  },
  {
    id: 8,
    slug: "main-battle-tank",
    title: "Main Battle Tank",
    order: 8,
    category: "Tank",
    description:
      "Tank utama modern yang menggabungkan mobilitas, perlindungan, dan daya tembak",
    prevSlug: "super-heavy-tank",
    nextSlug: "amphibious-tank",
  },
  {
    id: 9,
    slug: "amphibious-tank",
    title: "Amphibious Tank",
    order: 9,
    category: "Tank",
    description: "Tank yang dirancang untuk operasi lintas air dan darat",
    prevSlug: "main-battle-tank",
    nextSlug: "airborne-tank",
  },
  {
    id: 10,
    slug: "airborne-tank",
    title: "Airborne Tank",
    order: 10,
    category: "Tank",
    description:
      "Tank ringan yang dapat diangkut atau dijatuhkan oleh pasukan terjun payung",
    prevSlug: "amphibious-tank",
    nextSlug: "assault-gun",
  },
  {
    id: 11,
    slug: "assault-gun",
    title: "Assault Gun",
    order: 11,
    category: "Bukan Tank",
    description:
      "Kendaraan tempur berlapis baja dengan senjata besar untuk dukungan langsung",
    prevSlug: "airborne-tank",
    nextSlug: "tank-destroyer",
  },
  {
    id: 12,
    slug: "tank-destroyer",
    title: "Tank Destroyer",
    order: 12,
    category: "Bukan Tank",
    description: "Kendaraan dirancang khusus untuk melawan tank musuh",
    prevSlug: "assault-gun",
    nextSlug: "spa",
  },
  {
    id: 13,
    slug: "spa",
    title: "SPA (Self-Propelled Artillery)",
    order: 13,
    category: "Bukan Tank",
    description:
      "Artileri swa-gerak — menembakkan peluru berat dari platform bergerak",
    prevSlug: "tank-destroyer",
    nextSlug: "spaa",
  },
  {
    id: 14,
    slug: "spaa",
    title: "SPAA (Self-Propelled Anti-Air)",
    order: 14,
    category: "Bukan Tank",
    description:
      "Kendaraan anti-udara bergerak untuk pertahanan terhadap pesawat",
    prevSlug: "spa",
    nextSlug: "ifv",
  },
  {
    id: 15,
    slug: "ifv",
    title: "IFV (Infantry Fighting Vehicle)",
    order: 15,
    category: "Bukan Tank",
    description:
      "Kendaraan tempur membawa infanteri yang dilengkapi persenjataan",
    prevSlug: "spaa",
    nextSlug: "apc",
  },
  {
    id: 16,
    slug: "apc",
    title: "APC (Armored Personnel Carrier)",
    order: 16,
    category: "Bukan Tank",
    description:
      "Kendaraan pengangkut personel bertahan terhadap tembakan ringan",
    prevSlug: "ifv",
    nextSlug: "mrap",
  },
  {
    id: 17,
    slug: "mrap",
    title: "MRAP",
    order: 17,
    category: "Bukan Tank",
    description:
      "Kendaraan berlapis baja untuk perlindungan terhadap ranjau dan IED",
    prevSlug: "apc",
    nextSlug: "aav",
  },
  {
    id: 18,
    slug: "aav",
    title: "AAV (Amphibious Assault Vehicle)",
    order: 18,
    category: "Bukan Tank",
    description:
      "Kendaraan amfibi untuk serangan dan pengangkutan di laut dan darat",
    prevSlug: "mrap",
    nextSlug: "ac",
  },
  {
    id: 19,
    slug: "ac",
    title: "AC (Armored Car)",
    order: 19,
    category: "Bukan Tank",
    description: "Kendaraan lapis baja beroda untuk pengintaian dan patroli",
    prevSlug: "aav",
    nextSlug: null,
  },
];

// Helper function untuk navigasi
export const getMateriBySlug = (slug) =>
  materiRegistry.find((m) => m.slug === slug);

export const getNextMateri = (currentSlug) => {
  const current = getMateriBySlug(currentSlug);
  return current ? getMateriBySlug(current.nextSlug) : null;
};

export const getPrevMateri = (currentSlug) => {
  const current = getMateriBySlug(currentSlug);
  return current ? getMateriBySlug(current.prevSlug) : null;
};
