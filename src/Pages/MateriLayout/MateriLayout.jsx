import { useNavigate, useLocation } from "react-router-dom";
import { useEffect } from "react";
import ButtonTank from "../../Components/Button/ButtonTank";

// eslint-disable-next-line no-unused-vars
const MateriLayout = ({ children, title, prevSlug, nextSlug }) => {
  const navigate = useNavigate();
  const location = useLocation();

  const goToPrev = () => {
    if (prevSlug) {
      navigate(`/materi/${prevSlug}#index`);
    } else {
      navigate("/pendahuluan#index");
    }
  };

  const goToNext = () => {
    if (nextSlug) {
      navigate(`/materi/${nextSlug}#index`);
    } else {
      alert("Ini adalah materi terakhir!");
      // scroll to top/index of current material when at last
      const el = document.getElementById("index");
      if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
      else window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  useEffect(() => {
    // when location changes, if a hash present, scroll to that element
    const hash = location.hash || "";
    if (hash) {
      const id = hash.replace("#", "");
      // slight delay to allow routed content to render
      requestAnimationFrame(() => {
        const el = document.getElementById(id);
        if (el) {
          el.scrollIntoView({ behavior: "smooth", block: "start" });
          return;
        }
        // fallback to top
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    } else {
      // default: scroll to top on route change
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, [location.pathname, location.hash]);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <h1 className="text-3xl font-bold text-gray-900">{title}</h1>
        </div>
      </header> */}

      {/* Konten */}
      <main className="max-w-7xl mx-auto px-4 py-8">{children}</main>

      {/* Navigation Footer */}
      <footer className="bg-white border-t mt-8">
        <div className="max-w-7xl mx-auto px-4 py-6 flex justify-between">
          <ButtonTank
            onClick={goToPrev}
            disabled={!prevSlug}
            className="px-6 py-3"
          >
            Sebelumnya
          </ButtonTank>

          <div className="flex gap-4">
            <ButtonTank
              onClick={() => navigate("/")}
              className="px-6 py-3 bg-gray-200 text-gray-800"
            >
              Beranda
            </ButtonTank>
          </div>

          <ButtonTank
            onClick={goToNext}
            disabled={!nextSlug}
            className="px-6 py-3"
          >
            Berikutnya
          </ButtonTank>
        </div>
      </footer>
    </div>
  );
};

export default MateriLayout;
