// tytd panjang
import { useState, useEffect, Suspense, lazy } from "react";
// memek
// patan ganteng banget ambatukammmm
import {
  BrowserRouter as Router,
  Routes,
  Route,
  useLocation,
} from "react-router-dom";
import "./App.css";

// Import Loading Components
import LoadingScreen from "./Components/LoadingScreen/LoadingScreen";

// Lazy load untuk performa lebih baik
const Home = lazy(() => import("./pages/Home/Home"));
const Introduction = lazy(() => import("./Pages/Introduction/Introduction"));
const Materi = lazy(() => import("./Pages/MateriPages/MateriPages"));
const Pendahuluan = lazy(() =>
  import("./Components/MateriTank/Pendahuluan/Pendahuluan")
);
const MateriLayout = lazy(() => import("./Pages/MateriLayout/MateriLayout"));
const SimpleNotFoundPage = lazy(() =>
  import("./Pages/PagesNotFound/PagesNotFound")
);

// Lazy load tank components
const Tankette = lazy(() =>
  import("./Components/MateriTank/JenisJenis/Tank/Tankette")
);
const LightTank = lazy(() =>
  import("./Components/MateriTank/JenisJenis/Tank/LightTank")
);
const MediumTank = lazy(() =>
  import("./Components/MateriTank/JenisJenis/Tank/MediumTank")
);
const CruiserTank = lazy(() =>
  import("./Components/MateriTank/JenisJenis/Tank/CruiserTank")
);
const InfantryTank = lazy(() =>
  import("./Components/MateriTank/JenisJenis/Tank/InfantryTank")
);
const HeavyTank = lazy(() =>
  import("./Components/MateriTank/JenisJenis/Tank/HeavyTank")
);
const MainBattleTank = lazy(() =>
  import("./Components/MateriTank/JenisJenis/Tank/MainBattleTank")
);
const SuperHeavyTank = lazy(() =>
  import("./Components/MateriTank/JenisJenis/Tank/SuperHeavyTank")
);
const AmphibiousTank = lazy(() =>
  import("./Components/MateriTank/JenisJenis/Tank/AmphibiousTank")
);
const AirborneTank = lazy(() =>
  import("./Components/MateriTank/JenisJenis/Tank/AirborneTank")
);

// Lazy load bukan tank components
const AssaultGun = lazy(() =>
  import("./Components/MateriTank/JenisJenis/BukanTank/AssaultGun")
);
const TankDestroyer = lazy(() =>
  import("./Components/MateriTank/JenisJenis/BukanTank/TankDestroyer")
);
const SPA = lazy(() =>
  import("./Components/MateriTank/JenisJenis/BukanTank/SPA")
);
const SPAA = lazy(() =>
  import("./Components/MateriTank/JenisJenis/BukanTank/SPAA")
);
const IFV = lazy(() =>
  import("./Components/MateriTank/JenisJenis/BukanTank/IFV")
);
const APC = lazy(() =>
  import("./Components/MateriTank/JenisJenis/BukanTank/APC")
);
const MRAP = lazy(() =>
  import("./Components/MateriTank/JenisJenis/BukanTank/MRAP")
);
const AAV = lazy(() =>
  import("./Components/MateriTank/JenisJenis/BukanTank/AAV")
);
const AC = lazy(() =>
  import("./Components/MateriTank/JenisJenis/BukanTank/AC")
);

// Registry
import { materiRegistry } from "./Components/MateriTank";

// Component untuk handle route changes dengan loading
const RouteChangeLoader = ({ children }) => {
  const [loading, setLoading] = useState(false);
  const location = useLocation();

  useEffect(() => {
    // defer setLoading to avoid synchronous setState in effect
    const startTimer = setTimeout(() => setLoading(true), 0);
    const stopTimer = setTimeout(() => setLoading(false), 500);

    return () => {
      clearTimeout(startTimer);
      clearTimeout(stopTimer);
    };
  }, [location.pathname]);

  if (loading) {
    return <LoadingScreen />;
  }

  return children;
};

function App() {
  const [initialLoading, setInitialLoading] = useState(true);

  useEffect(() => {
    // Initial app loading
    const timer = setTimeout(() => {
      setInitialLoading(false);
    }, 2000);

    // Preload critical assets
    const preloadAssets = async () => {
      try {
        // Preload fonts, images, etc.
        const font = new FontFace(
          "Inter",
          "url(https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap)"
        );
        await font.load();
        document.fonts.add(font);
      } catch (error) {
        console.log("Preload error:", error);
      }
    };

    preloadAssets();
    return () => clearTimeout(timer);
  }, []);

  if (initialLoading) {
    return <LoadingScreen />;
  }

  return (
    <Router>
      <Suspense
        fallback={
          <div className="flex items-center justify-center min-h-screen bg-gray-50">
            <div className="text-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900 mx-auto"></div>
              <p className="mt-4 text-gray-600">Memuat aplikasi...</p>
            </div>
          </div>
        }
      >
        <Routes>
          <Route path="/" element={<Home />} />
          {/* <Route path="/materi" element={<Materi />} /> */}
          <Route path="/pendahuluan" element={<Pendahuluan />} />
          <Route path="/materiLayout" element={<MateriLayout />} />

          {materiRegistry.map((materi) => (
            <Route
              key={materi.id}
              path={`/materi/${materi.slug}`}
              element={
                <MateriLayout
                  title={materi.title}
                  prevSlug={materi.prevSlug}
                  nextSlug={materi.nextSlug}
                >
                  {materi.slug === "introduction" && (
                    <Introduction title={materi.title} />
                  )}
                  {materi.slug === "tankette" && (
                    <Tankette title={materi.title} />
                  )}
                  {materi.slug === "light-tank" && (
                    <LightTank title={materi.title} />
                  )}
                  {materi.slug === "medium-tank" && (
                    <MediumTank title={materi.title} />
                  )}
                  {materi.slug === "cruiser-tank" && (
                    <CruiserTank title={materi.title} />
                  )}
                  {materi.slug === "infantry-tank" && (
                    <InfantryTank title={materi.title} />
                  )}
                  {materi.slug === "heavy-tank" && (
                    <HeavyTank title={materi.title} />
                  )}
                  {materi.slug === "main-battle-tank" && (
                    <MainBattleTank title={materi.title} />
                  )}
                  {materi.slug === "super-heavy-tank" && (
                    <SuperHeavyTank title={materi.title} />
                  )}
                  {materi.slug === "amphibious-tank" && (
                    <AmphibiousTank title={materi.title} />
                  )}
                  {materi.slug === "airborne-tank" && (
                    <AirborneTank title={materi.title} />
                  )}
                  {materi.slug === "assault-gun" && (
                    <AssaultGun title={materi.title} />
                  )}
                  {materi.slug === "tank-destroyer" && (
                    <TankDestroyer title={materi.title} />
                  )}
                  {materi.slug === "spa" && <SPA title={materi.title} />}
                  {materi.slug === "spaa" && <SPAA title={materi.title} />}
                  {materi.slug === "ifv" && <IFV title={materi.title} />}
                  {materi.slug === "apc" && <APC title={materi.title} />}
                  {materi.slug === "mrap" && <MRAP title={materi.title} />}
                  {materi.slug === "aav" && <AAV title={materi.title} />}
                  {materi.slug === "ac" && <AC title={materi.title} />}
                </MateriLayout>
              }
            />
          ))}

          <Route path="*" element={<SimpleNotFoundPage />} />
        </Routes>
      </Suspense>
    </Router>
  );
}

export default App;
