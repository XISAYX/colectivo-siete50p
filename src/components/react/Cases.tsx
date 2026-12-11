import React, { useState, useEffect } from "react";
import {
  motion,
  useInView,
  useScroll,
  useVelocity,
  useSpring,
  useAnimationFrame,
} from "framer-motion";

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
  const inView = useInView(containerRef, { amount: 0.2 });
  const videoRefs = React.useRef<(HTMLVideoElement | null)[]>([]);

  const row1Ref = React.useRef<HTMLDivElement | null>(null);
  const row2Ref = React.useRef<HTMLDivElement | null>(null);
  const offset1Ref = React.useRef(0);
  const offset2Ref = React.useRef(0);

  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, {
    damping: 40,
    stiffness: 250,
  });

  useAnimationFrame((_t, delta) => {
    const dtSeconds = delta / 1000;
    const baseSpeed = 42;
    const scrollBoost = Math.min(Math.abs(smoothVelocity.get()) * 0.45, 720);
    const speed = baseSpeed + scrollBoost;

    if (row1Ref.current) {
      const half1 = row1Ref.current.scrollWidth / 2;
      if (half1 > 0) {
        offset1Ref.current = (offset1Ref.current + speed * dtSeconds) % half1;
        row1Ref.current.style.transform = `translate3d(-${offset1Ref.current}px, 0, 0)`;
      }
    }

    if (row2Ref.current) {
      const half2 = row2Ref.current.scrollWidth / 2;
      if (half2 > 0) {
        offset2Ref.current =
          (offset2Ref.current + speed * 0.9 * dtSeconds) % half2;
        row2Ref.current.style.transform = `translate3d(-${half2 - offset2Ref.current}px, 0, 0)`;
      }
    }
  });

  const carouselItems = [
    { title: "CASO 01", fallbackVideo: "/c1.webm" },
    { title: "CASO 02", fallbackVideo: "/c2.webm" },
    { title: "CASO 03", fallbackVideo: "/c3.webm" },
    { title: "CASO 04", fallbackVideo: "/c4.webm" },
  ];

  const partners = [
    { name: "Ayuntamiento Actopan", logo: "/actopan.webp", scale: "scale-125" },
    { name: "Cinemanías", logo: "/cinemanias.webp", scale: "scale-125" },
    { name: "Casa Fotia", logo: "/fotiaL.webp", scale: "scale-150" },
    { name: "Itacate", logo: "/itacateL.webp", scale: "scale-150" },
    { name: "La Perla", logo: "/PerlaL.webp", scale: "scale-125" },
    { name: "Vicke", logo: "/vicke.webp", scale: "scale-95" },
  ];

  const row1Partners = [...partners, ...partners, ...partners, ...partners];
  const row2Partners = [
    ...[...partners].reverse(),
    ...[...partners].reverse(),
    ...[...partners].reverse(),
    ...[...partners].reverse(),
  ];

  const count = carouselItems.length;

  const goTo = React.useCallback(
    (nextRaw: number) => {
      const next = wrapIndex(nextRaw, count);
      React.startTransition(() => setActive(next));
    },
    [count],
  );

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
      className="relative z-10 w-full overflow-x-clip bg-transparent px-6 pb-20 pt-10 text-white md:px-12"
      style={{
        fontFamily: "'Montserrat', sans-serif",
        transform: "translate3d(0,0,0)",
        backfaceVisibility: "hidden",
      }}
    >
      <div className="relative z-30 max-w-4xl mx-auto flex flex-col items-center text-center">
        <span className="text-xs uppercase tracking-[0.3em] text-[#e8b800] mb-4 font-bold">
          — Hechos A Tu Medida —
        </span>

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
      </div>

      {/* SECCIÓN GRACIAS A SU CONFIANZA + MARQUESINA DOBLE */}
      <div className="relative z-30 w-full pt-16 border-t border-white/10 flex flex-col">
        <div className="w-full max-w-6xl mx-auto text-left mb-14">
          <h2 className="text-4xl sm:text-6xl md:text-7xl font-black tracking-tight text-white leading-[0.98] select-none">
            Gracias Por Su
            <br />
            confianza.
          </h2>
        </div>

        {/* FILAS DE LOGOS GIRANDO */}
        <div className="relative left-1/2 -translate-x-1/2 w-screen max-w-[100vw] overflow-hidden space-y-10 py-4 [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
          {/* Fila 1 */}
          <div
            ref={row1Ref}
            className="flex w-max items-center will-change-transform"
          >
            {row1Partners.map((partner, index) => (
              <div
                key={`r1-${partner.name}-${index}`}
                className="mx-10 sm:mx-14 flex h-12 shrink-0 items-center justify-center"
              >
                <img
                  src={partner.logo}
                  alt={partner.name}
                  className={`max-h-11 w-auto object-contain opacity-55 hover:opacity-100 transition-opacity duration-300 ${partner.scale}`}
                />
              </div>
            ))}
          </div>

          {/* Fila 2 (sentido contrario) */}
          <div
            ref={row2Ref}
            className="flex w-max items-center will-change-transform"
          >
            {row2Partners.map((partner, index) => (
              <div
                key={`r2-${partner.name}-${index}`}
                className="mx-10 sm:mx-14 flex h-12 shrink-0 items-center justify-center"
              >
                <img
                  src={partner.logo}
                  alt={partner.name}
                  className={`max-h-11 w-auto object-contain opacity-55 hover:opacity-100 transition-opacity duration-300 ${partner.scale}`}
                />
              </div>
            ))}
          </div>
        </div>

        {/* MENSAJE DE CIERRE Y LLAMADO A LA ACCIÓN */}
        <div className="mt-28 flex flex-col items-center text-center">
          <h3 className="text-3xl sm:text-5xl md:text-6xl font-black tracking-tight text-white leading-[1.05]">
            Tu equipo de ensueño
          </h3>
          <p className="mt-3 text-3xl sm:text-5xl md:text-6xl font-black tracking-tight text-[#e8b800] leading-[1.05]">
            Con 10 años de experiencia
          </p>
          <a
            href="/contacto"
            className="mt-8 inline-flex items-center justify-center rounded-full bg-white px-7 py-3.5 text-sm font-bold text-black transition-all duration-300 hover:scale-105 hover:bg-[#e8b800]"
          >
            Listo?
          </a>
        </div>
      </div>
    </section>
  );
}
