import React, { useState, useEffect } from "react";
import { motion, useInView } from "framer-motion";

function wrapIndex(i: number, count: number) {
  if (count <= 0) return 0;
  return ((i % count) + count) % count;
}

interface CasesProps {
  items?: unknown[];
}

export default function Cases(_props: CasesProps = {}) {
  const [active, setActive] = useState(0);
  const [compact, setCompact] = useState(false);

  useEffect(() => {
    const update = () => setCompact(window.innerWidth < 768);
    update();
    window.addEventListener("resize", update, { passive: true });
    return () => window.removeEventListener("resize", update);
  }, []);

  const containerRef = React.useRef<HTMLElement | null>(null);
  // Detecta con precisión cuándo la sección de casos está visible en la pantalla
  const inView = useInView(containerRef, { amount: 0.2 });

  // Referencias para controlar cada etiqueta <video> de forma individual
  const videoRefs = React.useRef<(HTMLVideoElement | null)[]>([]);

  const carouselItems = [
    { title: "CASO 01", fallbackVideo: "/c1.webm" },
    { title: "CASO 02", fallbackVideo: "/c2.webm" },
    { title: "CASO 03", fallbackVideo: "/c3.webm" },
    { title: "CASO 04", fallbackVideo: "/c4.webm" },
  ];

  const partners = [
    {
      name: "Ayuntamiento Actopan",
      logo: "/actopan.webp",
      years: "10 Años",
      scale: "scale-150",
    },
    {
      name: "Cinemanías",
      logo: "/cinemanias.webp",
      years: "8 Años",
      scale: "scale-150",
    },
    {
      name: "Casa Fotia",
      logo: "/fotiaL.webp",
      years: "6 Años",
      scale: "scale-[1.8]",
    },
    {
      name: "Itacate",
      logo: "/itacateL.webp",
      years: "6 Años",
      scale: "scale-[1.8]",
    },
    {
      name: "La Perla",
      logo: "/PerlaL.webp",
      years: "8 Años",
      scale: "scale-150",
    },
    {
      name: "Vicke",
      logo: "/vicke.webp",
      years: "10 Años",
      scale: "scale-100",
    },
  ];

  const count = carouselItems.length;

  const goTo = React.useCallback(
    (nextRaw: number) => {
      const next = wrapIndex(nextRaw, count);
      React.startTransition(() => setActive(next));
    },
    [count],
  );

  // Control estricto de reproducción y sonido:
  // Solo suena y se reproduce el video central (active) si la sección está en vista (inView).
  // Si bajas al footer o sales de la sección, se pausan y silencian de inmediato.
  useEffect(() => {
    const isMobile = window.innerWidth < 768;

    videoRefs.current.forEach((v, i) => {
      if (!v) return;

      if (!inView) {
        v.pause();
        v.muted = true;
        return;
      }

      const isActive = i === active;

      if (isActive) {
        v.playsInline = true;
        v.loop = true;
        // Sonido activado en PC si está a la vista; en móvil silenciado por políticas del navegador
        v.muted = isMobile;
        v.play().catch(() => {
          v.muted = true;
          v.play().catch(() => {});
        });
      } else {
        v.pause();
        v.muted = true;
      }
    });
  }, [active, inView]);

  return (
    <section
      id="cases"
      ref={containerRef}
      className="relative z-10 w-full overflow-x-clip bg-transparent px-6 pb-28 pt-10 text-white md:px-12"
      style={{
        fontFamily: "'Montserrat', sans-serif",
        transform: "translate3d(0,0,0)",
        backfaceVisibility: "hidden",
      }}
    >
      <div className="relative z-30 max-w-4xl mx-auto flex flex-col items-center text-center">
        {/* HECHOS A TU MEDIDA */}
        <span className="text-xs uppercase tracking-[0.3em] text-[#e8b800] mb-4 font-bold">
          — Hechos A Tu Medida —
        </span>

        {/* PARA TI */}
        <div className="text-4xl md:text-6xl font-black tracking-tight mb-4 text-white">
          Para Ti
        </div>

        <p className="max-w-3xl text-gray-400 text-sm md:text-base font-light leading-relaxed mb-16">
          Nos especializamos en creación de contenido para TikTok, Instagram y
          Facebook.
        </p>

        {/* CARRUSEL 3D */}
        <div className="relative flex h-[420px] w-full max-w-[850px] items-center justify-center sm:h-[480px]">
          <div className="relative w-full h-full flex items-center justify-center perspective-[1400px]">
            {carouselItems.map((item, i) => {
              const diff = (i - active + count) % count;

              let xOffset = 0;
              let scale = 0.7;
              let opacity = 0.3;
              let zIndex = 10;
              let filter = "blur(6px)";
              let rotateY = 0;

              if (diff === 0) {
                xOffset = 0;
                scale = 1;
                opacity = 1;
                zIndex = 30;
                filter = "blur(0px)";
                rotateY = 0;
              } else if (diff === 1 || diff === -3) {
                xOffset = compact ? 108 : 240;
                scale = compact ? 0.72 : 0.82;
                opacity = 0.5;
                zIndex = 20;
                filter = "blur(4px)";
                rotateY = -12;
              } else if (diff === count - 1 || diff === -1) {
                xOffset = compact ? -108 : -240;
                scale = compact ? 0.72 : 0.82;
                opacity = 0.5;
                zIndex = 20;
                filter = "blur(4px)";
                rotateY = 12;
              } else {
                xOffset = compact ? 0 : diff > 1 ? 400 : -400;
                scale = 0.65;
                opacity = compact ? 0 : 0.2;
                zIndex = 5;
                filter = "blur(8px)";
                rotateY = diff > 1 ? -18 : 18;
              }

              const isActive = diff === 0;

              return (
                <motion.div
                  key={i}
                  onClick={() => goTo(i)}
                  className="absolute flex h-[340px] w-[220px] cursor-pointer flex-col items-center justify-center overflow-hidden rounded-[22px] border border-white/10 bg-black/80 shadow-[0_20px_50px_rgba(0,0,0,0.6)] sm:h-[400px] sm:w-[260px]"
                  animate={{
                    x: xOffset,
                    scale,
                    opacity,
                    filter,
                    rotateY,
                    zIndex,
                  }}
                  transition={{
                    type: "spring",
                    stiffness: 350,
                    damping: 32,
                  }}
                  style={{
                    transformStyle: "preserve-3d",
                  }}
                >
                  <div className="relative w-full h-full rounded-[22px] overflow-hidden bg-neutral-950 flex items-center justify-center">
                    <video
                      ref={(el) => {
                        videoRefs.current[i] = el;
                      }}
                      src={item.fallbackVideo}
                      muted={!isActive}
                      playsInline
                      webkit-playsinline="true"
                      loop
                      preload="auto"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* INDICADORES DE PUNTOS */}
        <div className="flex items-center justify-center gap-2.5 mt-10 mb-28">
          {carouselItems.map((_, dotIdx) => (
            <button
              key={dotIdx}
              onClick={() => goTo(dotIdx)}
              className={`h-2.5 rounded-full transition-all duration-300 ${
                active === dotIdx
                  ? "w-8 bg-[#e8b800]"
                  : "w-2.5 bg-gray-600 hover:bg-gray-400"
              }`}
              aria-label={`Ir a diapositiva ${dotIdx + 1}`}
            />
          ))}
        </div>

        {/* SECCIÓN DE TRAYECTORIA / MARCAS */}
        <div className="w-full pt-16 border-t border-white/10 flex flex-col items-center">
          {/* TRAYECTORIA */}
          <span className="text-xs uppercase tracking-[0.3em] text-[#e8b800] mb-4 font-semibold">
            — Trayectoria —
          </span>

          {/* MARCAS QUE HAN CRECIDO CON SIETE50 (TODO BLANCO) */}
          <div className="text-3xl md:text-5xl font-black tracking-tight mb-4 select-none py-2 text-white">
            Marcas Que Han Crecido Con Siete50
          </div>

          <p className="max-w-2xl text-gray-400 text-sm md:text-base font-light leading-relaxed mb-20 text-center">
            Somos un socio estratégico, construimos relaciones a largo plazo con
            nuestros clientes a través del desarrollo de sistemas integrales de
            comunicación.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-y-20 gap-x-12 w-full max-w-4xl items-center">
            {partners.map((partner, index) => (
              <div
                key={index}
                className="flex flex-col items-center justify-center gap-4 group"
              >
                <div className="h-16 flex items-center justify-center">
                  <img
                    src={partner.logo}
                    alt={partner.name}
                    className={`max-h-16 w-auto object-contain opacity-60 group-hover:opacity-100 transition-all duration-300 ${partner.scale}`}
                  />
                </div>
                <span className="text-sm font-bold tracking-wider text-[#e8b800] uppercase">
                  {partner.years}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
