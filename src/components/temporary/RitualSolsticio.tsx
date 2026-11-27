import solsticio1 from "../../assets/solsticio-1.jpeg";
import solsticio2 from "../../assets/solsticio-2.jpeg";
import solsticio5 from "../../assets/solsticio-5.jpeg";
import Button from "../ui/Button";

const FORM_LINK = "https://forms.gle/3RRCrn6oCXVE1eLe6";
const EXPIRES_AT = new Date("2026-12-13T23:59:00-03:00");

const RitualSolsticio = () => {
  if (new Date() > EXPIRES_AT) return null;

  return (
    <section
      id="solsticio"
      className="
        w-full
        py-16 sm:py-20
        px-4 sm:px-6
        bg-[var(--color-primary-07)]
      "
    >
      <div className="max-w-5xl mx-auto">
        <div
          className="
            flex flex-col md:flex-row
            items-center md:items-center
            gap-12 md:gap-16
          "
        >
          {/* Image grid */}
          <div className="w-full md:w-1/2">
            <div className="grid grid-cols-2 grid-rows-2 gap-3 aspect-[4/5] sm:aspect-[5/6]">
              <div className="row-span-2 overflow-hidden rounded-2xl">
                <img
                  src={solsticio1}
                  alt="Sala da Maha Yoga preparada para o ritual"
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="overflow-hidden rounded-2xl">
                <img
                  src={solsticio2}
                  alt="Condução do ritual com harmônio"
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="overflow-hidden rounded-2xl">
                <img
                  src={solsticio5}
                  alt="Prática de yoga em círculo"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="w-full md:w-1/2 text-center md:text-left">
            <p
              className="
                text-[0.8rem]
                tracking-[0.3em]
                uppercase
                font-medium
                mb-6
                text-[var(--color-accent)]
              "
            >
              Domingo · 13/12 · 16h
            </p>

            <h2
              className="
                font-[var(--font-display)]
                text-3xl md:text-5xl
                font-light
                text-[var(--color-primary)]
                mb-2
              "
            >
              Ritual de Solstício de Verão
            </h2>

            <div
              className="
                w-10 h-px
                bg-[var(--color-accent)]
                opacity-40
                mx-auto md:mx-0
                mb-6
              "
            />

            <p className="text-sm leading-relaxed opacity-70 mb-4">
              Uma tarde para olhar para trás com gratidão, acolher o presente e
              abrir o coração para um novo ciclo.
            </p>

            <p className="text-xs tracking-wide opacity-60 mb-4">
              Yoga em círculo · Reiki · Cacau · Soundhealing · Mantras
            </p>

            <p className="text-sm opacity-70 mb-2">
              Com Ana Cláudia e Roberta Martinelli
            </p>

            <p className="text-sm opacity-60 mb-8">
              Maha Yoga · Rua do Uruguai, 334, Sion · R$ 167
            </p>

            <Button href={FORM_LINK}>Garantir minha vaga</Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default RitualSolsticio;
