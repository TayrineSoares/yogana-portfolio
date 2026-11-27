import Hero from "../components/Hero";
import RitualSolsticio from "../components/temporary/RitualSolsticio";
import RetiroPrimavera from "../components/RetiroPrimavera";
import Programas from "../components/Programas";
import Services from "../components/Services";
import About from "../components/About";
import Comunidade from "../components/Comunidade";

const Home = () => {
  return (
    <>
      <Hero />
      {/* TEMPORÁRIO: Ritual de Solstício — remover após 13/12/2026 */}
      <RitualSolsticio />
      <RetiroPrimavera />
      <Programas />
      <Services />
      <About />
      <Comunidade />
    </>
  );
};

export default Home;
