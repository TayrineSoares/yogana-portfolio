import retiroImg from "../assets/retiro.jpeg";

const RetiroPrimavera = () => {
  return (
    <section
      id="retiro-primavera"
      className="
        w-full
        py-16 sm:py-20
        px-4 sm:px-6
        bg-[var(--color-primary-07)]
      "
    >
      <div className="max-w-5xl mx-auto">
        <div className="relative overflow-hidden rounded-[2rem]">
          <img
            src={retiroImg}
            alt="Retiro de Primavera — natureza na serra mineira"
            className="
              w-full
              aspect-[4/3] sm:aspect-[16/10] md:aspect-[2/1]
              object-cover
              brightness-100 contrast-100
            "
          />

          {/* Desktop: text over image — soft veil only behind text */}
          <div
            className="
              hidden md:flex
              absolute inset-0
              bg-gradient-to-r from-black/45 via-black/15 to-transparent
              items-end
            "
          >
            <div className="p-10 lg:p-14 max-w-lg">
              <div className="inline-flex flex-col items-end mb-6">
                <h2
                  className="
                    font-[var(--font-display)]
                    font-light
                    text-3xl md:text-5xl
                    text-[var(--color-bg)]
                    [text-shadow:0_1px_10px_rgba(0,0,0,0.4)]
                  "
                >
                  Retiro de Primavera
                </h2>

                <p
                  className="
                    text-[0.8rem]
                    tracking-[0.3em]
                    uppercase
                    font-medium
                    mt-2
                    text-white/90
                    [text-shadow:0_1px_10px_rgba(0,0,0,0.4)]
                  "
                >
                  Abril · 2027
                </p>
              </div>

              <p
                className="
                  text-sm
                  leading-relaxed
                  text-[var(--color-bg)]
                  opacity-80
                  mb-6
                  [text-shadow:0_1px_10px_rgba(0,0,0,0.4)]
                "
              >
                Em meio à natureza da serra mineira, nossos retiros são um
                convite a cultivar presença através do yoga, do silêncio e da
                espiritualidade.
              </p>

              <p
                className="
                  text-sm
                  text-white/85
                  italic
                  tracking-wide
                  [text-shadow:0_1px_10px_rgba(0,0,0,0.4)]
                "
              >
                Mais informações em breve
              </p>
            </div>
          </div>

          <div
            aria-hidden
            className="
              pointer-events-none
              absolute inset-0
              rounded-[inherit]
              shadow-[inset_0_0_14px_4px_var(--color-primary-07)]
            "
          />
        </div>

        {/* Mobile: text below the photo */}
        <div className="md:hidden mt-8 text-center">
          <h2
            className="
              font-[var(--font-display)]
              font-light
              text-3xl
              text-[var(--color-primary)]
              mb-2
            "
          >
            Retiro de Primavera
          </h2>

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
            Abril · 2027
          </p>

          <p className="text-sm leading-relaxed opacity-70 mb-6">
            Em meio à natureza da serra mineira, nossos retiros são um convite a
            cultivar presença através do yoga, do silêncio e da espiritualidade.
          </p>

          <p className="text-sm opacity-60 italic tracking-wide">
            Mais informações em breve
          </p>
        </div>
      </div>
    </section>
  );
};

export default RetiroPrimavera;
