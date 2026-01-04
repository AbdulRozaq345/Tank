import { useNavigate } from "react-router-dom";
import { useEffect, useState, useRef } from "react";

const texts = ["Armored Behemoths", "Steel Titans", "War Machines"];

const Home = () => {
  const typingSpeed = 100;
  const deletingSpeed = 60;
  const delayBetween = 1500;

  const [displayText, setDisplayText] = useState("");
  const [textIndex, setTextIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  const navigate = useNavigate();

  // Gunakan ref untuk timeouts
  const timeoutRef = useRef(null);

  useEffect(() => {
    const currentText = texts[textIndex];

    const typeEffect = () => {
      if (!isDeleting) {
        // Typing mode
        if (charIndex < currentText.length) {
          setDisplayText(currentText.substring(0, charIndex + 1));
          setCharIndex((prev) => prev + 1);
          timeoutRef.current = setTimeout(typeEffect, typingSpeed);
        } else {
          // Selesai mengetik, tunggu sebentar lalu mulai menghapus
          timeoutRef.current = setTimeout(() => {
            setIsDeleting(true);
            typeEffect();
          }, delayBetween);
        }
      } else {
        // Deleting mode
        if (charIndex > 0) {
          setDisplayText(currentText.substring(0, charIndex - 1));
          setCharIndex((prev) => prev - 1);
          timeoutRef.current = setTimeout(typeEffect, deletingSpeed);
        } else {
          // Selesai menghapus, lanjut ke text berikutnya
          setIsDeleting(false);
          setTextIndex((prev) => (prev + 1) % texts.length);
          timeoutRef.current = setTimeout(typeEffect, typingSpeed);
        }
      }
    };

    // Mulai efek typing
    timeoutRef.current = setTimeout(typeEffect, typingSpeed);

    // Cleanup function
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, [textIndex, charIndex, isDeleting]);

  return (
    <div id="home-page" className="page active">
      <section className="relative w-full min-h-screen flex items-center justify-center bg-[#e2a65c]/90 backdrop-blur-sm">
        {/* Content */}
        <div className="relative text-center px-4 max-w-3xl">
          <h1 className="text-5xl sm:text-6xl md:text-7xl font-extrabold text-[#3b2a1a] mb-6 fade-in">
            Tanks of World War II
          </h1>
          <p className="text-2xl sm:text-3xl md:text-4xl text-[#4a331f] mb-8 min-h-[15]">
            <span id="typing-text">{displayText}</span>
            {/* Kursor berkedip */}
            <span className="animate-pulse">|</span>
          </p>
          <button
            onClick={() => navigate("/materi/introduction")}
            className="inline-block px-6 py-3 bg-[#7a4a1d] text-[#f4ecd8] font-semibold rounded hover:bg-[#a16207] transition transform hover:scale-105"
          >
            Explore the Tanks
          </button>
        </div>
      </section>
    </div>
  );
};

export default Home;
