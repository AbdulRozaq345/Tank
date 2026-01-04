import Abstrak from "../../Components/IntroductionsComponents/Abstrak";
import StrukturMateri from "../../Components/IntroductionsComponents/StrukturMateri";
import Header from "../../Components/IntroductionsComponents/Header";
import ButtonTank from "../../Components/Button/ButtonTank";
import Pengenalan from "../../Components/IntroductionsComponents/Pengenalan";
import ApaItuTank from "../../Components/IntroductionsComponents/ApaItuTank";

const Introduction = () => {
  return (
    <section className="py-16 px-4 rounded-2xl bg-linear-to-b from-[#f9f5ea] to-white">
      <div className="max-w-6xl mx-auto">
        <Header />
        <main className="">
          {/* Abstract */}
          <Abstrak />
          <StrukturMateri />
          <Pengenalan />
          <ApaItuTank />
        </main>
      </div>
    </section>
  );
};
export default Introduction;
