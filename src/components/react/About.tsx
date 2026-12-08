import React, { useEffect, useRef, useState } from "react";

const HERO_SLIDES: string[] = [
  "Construimos marcas privadas y gobiernos que trascienden.",
  "Más que una agencia.",
  "En Colectivo Siete50 somos apasionados por revolucionar",
  "La forma en que las marcas y las personas se comunican.",
  "En historias con propósito que conectan, inspiran y generan resultados reales.",
  "Somos tu aliado estratégico que le da voz, forma y movimiento a tu visión.",
];

interface PhraseTiming {
  inStart: number | null;
  inEnd: number | null;
  outStart: number | null;
  outEnd: number | null;
  dotAt: number;
}

const PHRASE_TIMINGS: PhraseTiming[] = [
  { inStart: null, inEnd: null, outStart: 0.08, outEnd: 0.17, dotAt: 0.04 },
  { inStart: 0.14, inEnd: 0.24, outStart: 0.29, outEnd: 0.37, dotAt: 0.26 },
  { inStart: 0.34, inEnd: 0.44, outStart: 0.49, outEnd: 0.57, dotAt: 0.46 },
  { inStart: 0.54, inEnd: 0.64, outStart: 0.69, outEnd: 0.77, dotAt: 0.66 },
  { inStart: 0.74, inEnd: 0.83, outStart: 0.87, outEnd: 0.93, dotAt: 0.85 },
  { inStart: 0.89, inEnd: 0.96, outStart: null, outEnd: null, dotAt: 0.98 },
];

const MAX_BLUR_PX = 8.5;

const clamp01 = (val: number): number => (val < 0 ? 0 : val > 1 ? 1 : val);
const easeOutCubic = (t: number): number => 1 - Math.pow(1 - t, 3);
const easeInCubic = (t: number): number => t * t * t;
const easeInOutCubic = (t: number): number =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

const getCurrentDotIndex = (p: number): number => {
  if (p < 0.14) return 0;
  if (p < 0.34) return 1;
  if (p < 0.54) return 2;
  if (p < 0.74) return 3;
  if (p < 0.89) return 4;
  return 5;
};

// Computes true absolute Y offset in the document regardless of parent positioning
const getElementDocumentTop = (el: HTMLElement): number => {
  const rect = el.getBoundingClientRect();
  const scrollY = window.scrollY || window.pageYOffset || 0;
  return rect.top + scrollY;
};

interface FocusRect {
  x: number;
  y: number;
  width: number;
  height: number;
}

const FRAME_GAP = 14;
const CORNER_SIZE = 22;
const BORDER_WIDTH = 3.5;

interface TrueFocusWordmarkProps {
  wordmarkInnerRef: React.MutableRefObject<HTMLDivElement | null>;
  wordmarkSieRef: React.MutableRefObject<HTMLSpanElement | null>;
}

const TrueFocusWordmark: React.FC<TrueFocusWordmarkProps> = ({
  wordmarkInnerRef,
  wordmarkSieRef,
}) => {
  const word0Ref = useRef<HTMLSpanElement | null>(null);
  const word1Ref = useRef<HTMLSpanElement | null>(null);
  const cachedRectsRef = useRef<[FocusRect | null, FocusRect | null]>([
    null,
    null,
  ]);
  const timerRef = useRef<number | null>(null);
  const isHoveredRef = useRef<boolean>(false);

  const [focusIndex, setFocusIndex] = useState<number>(0);
  const [activeRect, setActiveRect] = useState<FocusRect | null>(null);

  useEffect(() => {
    const measureBothWords = () => {
      const w0 = word0Ref.current;
      const w1 = word1Ref.current;
      if (!w0 || !w1) return;

      const r0: FocusRect = {
        x: w0.offsetLeft,
        y: w0.offsetTop,
        width: w0.offsetWidth,
        height: w0.offsetHeight,
      };
      const r1: FocusRect = {
        x: w1.offsetLeft,
        y: w1.offsetTop,
        width: w1.offsetWidth,
        height: w1.offsetHeight,
      };

      cachedRectsRef.current = [r0, r1];
      setFocusIndex((curr) => {
        setActiveRect(curr === 0 ? r0 : r1);
        return curr;
      });
    };

    measureBothWords();

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(measureBothWords);
    }

    window.addEventListener("resize", measureBothWords, { passive: true });
    return () => {
      window.removeEventListener("resize", measureBothWords);
    };
  }, []);

  useEffect(() => {
    const startCycle = () => {
      if (timerRef.current !== null) {
        window.clearInterval(timerRef.current);
      }
      timerRef.current = window.setInterval(() => {
        if (isHoveredRef.current) return;
        setFocusIndex((prev) => {
          const next = prev === 0 ? 1 : 0;
          const cached = cachedRectsRef.current[next];
          if (cached) {
            setActiveRect(cached);
          }
          return next;
        });
      }, 2100);
    };

    startCycle();
    return () => {
      if (timerRef.current !== null) {
        window.clearInterval(timerRef.current);
      }
    };
  }, []);

  const handleSelectWord = (idx: number) => {
    isHoveredRef.current = true;
    setFocusIndex(idx);
    const cached = cachedRectsRef.current[idx];
    if (cached) {
      setActiveRect(cached);
    }
  };

  const handleLeaveWordmark = () => {
    isHoveredRef.current = false;
  };

  return (
    <div
      ref={wordmarkInnerRef}
      onMouseLeave={handleLeaveWordmark}
      className="relative siete-wordmark text-[clamp(3.8rem,15.5vw,13.5rem)] inline-flex items-center justify-center whitespace-nowrap gap-[0.04em]"
    >
      {/* Segment 0: "Siete" (#ecab0f) */}
      <span
        ref={word0Ref}
        onMouseEnter={() => handleSelectWord(0)}
        className="inline-flex items-center text-[#ecab0f] cursor-pointer"
        style={{
          filter: focusIndex === 0 ? "blur(0px)" : "blur(4.5px)",
          opacity: focusIndex === 0 ? 1 : 0.68,
          transition:
            "filter 0.55s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.55s cubic-bezier(0.22, 1, 0.36, 1)",
          willChange: "filter, opacity",
        }}
      >
        <span ref={wordmarkSieRef} className="inline-block">
          Sie
        </span>
        <span className="inline-block">te</span>
      </span>

      {/* Segment 1: "50" (#ffffff) */}
      <span
        ref={word1Ref}
        onMouseEnter={() => handleSelectWord(1)}
        className="inline-flex items-center text-white cursor-pointer"
        style={{
          filter: focusIndex === 1 ? "blur(0px)" : "blur(4.5px)",
          opacity: focusIndex === 1 ? 1 : 0.68,
          transition:
            "filter 0.55s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.55s cubic-bezier(0.22, 1, 0.36, 1)",
          willChange: "filter, opacity",
        }}
      >
        50
      </span>

      {/* Unified GPU-Composited 4-Corner Bracket Frame */}
      {activeRect && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-0"
          style={{
            width: `${activeRect.width + FRAME_GAP * 2}px`,
            height: `${activeRect.height + FRAME_GAP * 2}px`,
            transform: `translate3d(${activeRect.x - FRAME_GAP}px, ${
              activeRect.y - FRAME_GAP
            }px, 0)`,
            transition:
              "transform 0.55s cubic-bezier(0.22, 1, 0.36, 1), width 0.55s cubic-bezier(0.22, 1, 0.36, 1), height 0.55s cubic-bezier(0.22, 1, 0.36, 1)",
            willChange: "transform, width, height",
          }}
        >
          {/* Top-Left */}
          <span
            className="true-focus-corner top-0 left-0"
            style={{
              borderWidth: `${BORDER_WIDTH}px 0 0 ${BORDER_WIDTH}px`,
              borderTopLeftRadius: "4px",
            }}
          />
          {/* Top-Right */}
          <span
            className="true-focus-corner top-0 right-0"
            style={{
              borderWidth: `${BORDER_WIDTH}px ${BORDER_WIDTH}px 0 0`,
              borderTopRightRadius: "4px",
            }}
          />
          {/* Bottom-Left */}
          <span
            className="true-focus-corner bottom-0 left-0"
            style={{
              borderWidth: `0 0 ${BORDER_WIDTH}px ${BORDER_WIDTH}px`,
              borderBottomLeftRadius: "4px",
            }}
          />
          {/* Bottom-Right */}
          <span
            className="true-focus-corner bottom-0 right-0"
            style={{
              borderWidth: `0 ${BORDER_WIDTH}px ${BORDER_WIDTH}px 0`,
              borderBottomRightRadius: "4px",
            }}
          />
        </div>
      )}
    </div>
  );
};

export default function App(): React.ReactElement {
  const [hasGlobalTubes, setHasGlobalTubes] = useState<boolean>(true);
  const heroSectionRef = useRef<HTMLElement | null>(null);
  const phraseLayerRefs = useRef<(HTMLDivElement | null)[]>([]);
  const wordSpanRefs = useRef<(HTMLSpanElement | null)[][]>(
    HERO_SLIDES.map(() => []),
  );
  const dotButtonRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const brandSectionRef = useRef<HTMLElement | null>(null);
  const wordmarkCameraRef = useRef<HTMLDivElement | null>(null);
  const wordmarkInnerRef = useRef<HTMLDivElement | null>(null);
  const wordmarkSieRef = useRef<HTMLSpanElement | null>(null);
  const brandMetaRef = useRef<HTMLDivElement | null>(null);
  const brandDefinitionRef = useRef<HTMLHeadingElement | null>(null);

  const metricsRef = useRef({
    heroTop: 0,
    heroScrollable: 1,
    brandTop: 0,
    brandScrollable: 1,
  });

  useEffect(() => {
    // Si Layout.astro ya tiene el TubesCursor global, mantiene fondo transparente; en el Preview usa #030303
    const existingCanvas = document.querySelector("canvas");
    setHasGlobalTubes(Boolean(existingCanvas));
  }, []);

  const handleDotClick = (idx: number) => {
    const heroEl = heroSectionRef.current;
    if (heroEl) {
      metricsRef.current.heroTop = getElementDocumentTop(heroEl);
      metricsRef.current.heroScrollable = Math.max(
        1,
        heroEl.offsetHeight - window.innerHeight,
      );
    }
    const targetP = PHRASE_TIMINGS[idx].dotAt;
    const { heroTop, heroScrollable } = metricsRef.current;
    const targetScrollY = heroTop + targetP * heroScrollable;

    window.scrollTo({
      top: targetScrollY,
      behavior: "smooth",
    });
  };

  useEffect(() => {
    let rafId: number | null = null;
    let lastActiveDot = -1;
    let targetProgress = 0;
    let smoothProgress = 0;
    let targetBrandProgress = 0;
    let smoothBrandProgress = 0;

    let sieInitialScale = 4.2;
    let sieOffsetX = 0;
    let sieOffsetY = 0;
    const activeFlags = new Array<boolean>(HERO_SLIDES.length).fill(false);

    const updateLayoutMetrics = () => {
      const heroEl = heroSectionRef.current;
      const brandEl = brandSectionRef.current;
      if (!heroEl || !brandEl) return;

      const vh = window.innerHeight || 1;
      // Exact document Y coordinates (fixes offsetParent=relative bug when placed below Hero.tsx)
      metricsRef.current.heroTop = getElementDocumentTop(heroEl);
      metricsRef.current.heroScrollable = Math.max(1, heroEl.offsetHeight - vh);
      metricsRef.current.brandTop = getElementDocumentTop(brandEl);
      metricsRef.current.brandScrollable = Math.max(
        1,
        brandEl.offsetHeight - vh,
      );

      const cameraEl = wordmarkCameraRef.current;
      const innerEl = wordmarkInnerRef.current;
      const sieEl = wordmarkSieRef.current;
      if (!cameraEl || !innerEl || !sieEl) return;

      const prevTransform = cameraEl.style.transform;
      cameraEl.style.transform = "translate3d(0px, 0px, 0px) scale(1)";

      const fullRect = innerEl.getBoundingClientRect();
      const sieRect = sieEl.getBoundingClientRect();

      if (fullRect.width > 0 && sieRect.width > 0) {
        const fullCenterX = fullRect.left + fullRect.width * 0.5;
        const fullCenterY = fullRect.top + fullRect.height * 0.5;
        const sieCenterX = sieRect.left + sieRect.width * 0.5;
        const sieCenterY = sieRect.top + sieRect.height * 0.5;

        sieOffsetX = fullCenterX - sieCenterX;
        sieOffsetY = fullCenterY - sieCenterY;

        const desiredSieWidth = Math.min(window.innerWidth * 0.48, 560);
        const computedScale = desiredSieWidth / sieRect.width;
        sieInitialScale = Math.max(3.4, Math.min(4.8, computedScale));
      }

      cameraEl.style.transform = prevTransform;
    };

    const updateDots = (index: number) => {
      if (index === lastActiveDot) return;
      lastActiveDot = index;

      dotButtonRefs.current.forEach((dot, idx) => {
        if (!dot) return;
        if (idx === index) {
          dot.classList.remove("bg-white/30", "w-[5px]", "h-[5px]");
          dot.classList.add(
            "bg-white",
            "w-[6px]",
            "h-[6px]",
            "shadow-[0_0_8px_#ffffff]",
          );
        } else {
          dot.classList.remove(
            "bg-white",
            "w-[6px]",
            "h-[6px]",
            "shadow-[0_0_8px_#ffffff]",
          );
          dot.classList.add("bg-white/30", "w-[5px]", "h-[5px]");
        }
      });
    };

    const renderScrubbedFrames = () => {
      rafId = null;

      const diff = targetProgress - smoothProgress;
      const brandDiff = targetBrandProgress - smoothBrandProgress;
      const isSettled =
        Math.abs(diff) <= 0.0001 && Math.abs(brandDiff) <= 0.0001;

      smoothProgress =
        Math.abs(diff) > 0.0001 ? smoothProgress + diff * 0.45 : targetProgress;
      smoothBrandProgress =
        Math.abs(brandDiff) > 0.0001
          ? smoothBrandProgress + brandDiff * 0.4
          : targetBrandProgress;

      const p = smoothProgress;
      const currentDotIndex = getCurrentDotIndex(p);

      // Section 1: Word-by-word blur-to-sharp reveal for ALL 6 slides
      for (let i = 0; i < HERO_SLIDES.length; i++) {
        const layer = phraseLayerRefs.current[i];
        const words = wordSpanRefs.current[i];
        const { inStart, inEnd, outStart, outEnd } = PHRASE_TIMINGS[i];
        if (!layer || !words) continue;

        const beforeEntrance = inStart !== null && p <= inStart;
        const afterExit = outEnd !== null && p >= outEnd;

        if (beforeEntrance || afterExit) {
          if (activeFlags[i]) {
            activeFlags[i] = false;
            layer.style.opacity = "0";
            layer.setAttribute("aria-hidden", "true");
          }
          continue;
        }

        if (!activeFlags[i]) {
          activeFlags[i] = true;
          layer.style.opacity = "1";
          layer.setAttribute("aria-hidden", "false");
        }

        const wordCount = words.length;
        for (let wIdx = 0; wIdx < wordCount; wIdx++) {
          const wordEl = words[wIdx];
          if (!wordEl) continue;

          const wordNorm = wordCount > 1 ? wIdx / (wordCount - 1) : 0;
          let opacity = 1;
          let blurPx = 0;
          let translateY = 0;
          let scale = 1;

          if (inStart !== null && inEnd !== null && p < inEnd) {
            const span = inEnd - inStart;
            const staggerSpan = span * 0.48;
            const wordDuration = span - staggerSpan;
            const wBegin = inStart + wordNorm * staggerSpan;
            const easedIn = easeOutCubic(clamp01((p - wBegin) / wordDuration));

            opacity = easedIn;
            blurPx = (1 - easedIn) * MAX_BLUR_PX;
            translateY = (1 - easedIn) * 16;
            scale = 0.97 + easedIn * 0.03;
          } else if (outStart !== null && outEnd !== null && p > outStart) {
            const span = outEnd - outStart;
            const staggerSpan = span * 0.42;
            const wordDuration = span - staggerSpan;
            const wExitBegin = outStart + wordNorm * staggerSpan;
            const easedOut = easeInCubic(
              clamp01((p - wExitBegin) / wordDuration),
            );

            opacity = 1 - easedOut;
            blurPx = easedOut * MAX_BLUR_PX;
            translateY = -easedOut * 20;
            scale = 1 + easedOut * 0.02;
          }

          wordEl.style.opacity = opacity.toFixed(3);
          wordEl.style.filter =
            blurPx > 0.05 ? `blur(${blurPx.toFixed(1)}px)` : "none";
          wordEl.style.transform = `translate3d(0, ${translateY.toFixed(
            1,
          )}px, 0) scale(${scale.toFixed(3)})`;
        }
      }

      updateDots(currentDotIndex);

      // Section 2: Sharp Camera Zoom-Out ("Sie" zoomed in -> Full "Siete-50")
      const bp = smoothBrandProgress;
      const zoomT = easeInOutCubic(clamp01(bp / 0.72));
      const currentScale = sieInitialScale + (1 - sieInitialScale) * zoomT;
      const currentX = sieOffsetX * (1 - zoomT) * currentScale;
      const currentY = sieOffsetY * (1 - zoomT) * currentScale;

      if (wordmarkCameraRef.current) {
        wordmarkCameraRef.current.style.transform = `translate3d(${currentX.toFixed(
          1,
        )}px, ${currentY.toFixed(1)}px, 0) scale(${currentScale.toFixed(4)})`;
      }

      if (brandMetaRef.current) {
        const metaT = easeOutCubic(clamp01((bp - 0.58) / 0.22));
        const metaBlur = (1 - metaT) * 6;
        brandMetaRef.current.style.opacity = metaT.toFixed(3);
        brandMetaRef.current.style.filter =
          metaBlur > 0.05 ? `blur(${metaBlur.toFixed(1)}px)` : "none";
        brandMetaRef.current.style.transform = `translate3d(0, ${(
          (1 - metaT) *
          16
        ).toFixed(1)}px, 0)`;
      }

      if (brandDefinitionRef.current) {
        const defT = easeOutCubic(clamp01((bp - 0.66) / 0.24));
        const defBlur = (1 - defT) * 7;
        brandDefinitionRef.current.style.opacity = defT.toFixed(3);
        brandDefinitionRef.current.style.filter =
          defBlur > 0.05 ? `blur(${defBlur.toFixed(1)}px)` : "none";
        brandDefinitionRef.current.style.transform = `translate3d(0, ${(
          (1 - defT) *
          20
        ).toFixed(1)}px, 0)`;
      }

      if (!isSettled) {
        rafId = requestAnimationFrame(renderScrubbedFrames);
      }
    };

    const scheduleRender = () => {
      if (rafId === null) {
        rafId = requestAnimationFrame(renderScrubbedFrames);
      }
    };

    const handleScroll = () => {
      const scrollY = window.scrollY || window.pageYOffset || 0;
      const { heroTop, heroScrollable, brandTop, brandScrollable } =
        metricsRef.current;

      targetProgress = clamp01((scrollY - heroTop) / heroScrollable);
      targetBrandProgress = clamp01((scrollY - brandTop) / brandScrollable);
      scheduleRender();
    };

    const handleResize = () => {
      updateLayoutMetrics();
      handleScroll();
    };

    updateLayoutMetrics();
    handleScroll();
    smoothProgress = targetProgress;
    smoothBrandProgress = targetBrandProgress;
    updateDots(0);
    renderScrubbedFrames();

    // Re-measure if Hero above shifts height or web fonts finish loading
    const resizeObserver = new ResizeObserver(() => {
      updateLayoutMetrics();
      handleScroll();
    });
    resizeObserver.observe(document.body);

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        updateLayoutMetrics();
        handleScroll();
        smoothProgress = targetProgress;
        smoothBrandProgress = targetBrandProgress;
        renderScrubbedFrames();
      });
    }

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleResize, { passive: true });

    return () => {
      resizeObserver.disconnect();
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleResize);
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      id="about"
      className="relative z-10 w-full text-white antialiased selection:bg-[#ecab0f] selection:text-[#030303]"
      style={{
        fontFamily: "'Montserrat', sans-serif",
        backgroundColor: hasGlobalTubes ? "transparent" : "#030303",
        overflowX: "clip",
      }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Montserrat:ital,wght@0,400;0,500;0,600;0,700;0,800;0,900;1,400&display=swap');

        .siete-wordmark {
          font-family: 'Montserrat', sans-serif;
          font-weight: 800;
          letter-spacing: -0.055em;
          line-height: 1;
          user-select: none;
          transform: translateZ(0);
        }

        .true-focus-corner {
          position: absolute;
          width: ${CORNER_SIZE}px;
          height: ${CORNER_SIZE}px;
          border-color: #ecab0f;
          border-style: solid;
          filter: drop-shadow(0 0 8px rgba(236, 171, 15, 0.65));
          pointer-events: none;
        }
      `}</style>

      {/* SECTION 1: SCROLL-SCRUBBED 600VH HERO WITH TEXT REVEAL */}
      <section
        ref={heroSectionRef}
        id="hero"
        className="relative z-10 w-full m-0 bg-transparent select-none pointer-events-none"
        style={{ height: "600vh" }}
      >
        <div
          className="sticky top-0 w-full bg-transparent flex flex-col items-center justify-center px-6 overflow-hidden pointer-events-none"
          style={{
            height: "100vh",
            minHeight: "560px",
          }}
        >
          {/* Centerpiece Scroll-Scrubbed Phrase Container */}
          <div className="relative z-10 w-full max-w-5xl mx-auto text-center px-2 sm:px-6 flex items-center justify-center min-h-[160px] sm:min-h-[210px] pointer-events-none">
            <div className="relative w-full h-full flex items-center justify-center">
              {HERO_SLIDES.map((sentence, idx) => {
                const words = sentence.split(" ");
                const isLongParagraph = words.length > 22;
                return (
                  <div
                    key={`slide-${idx}`}
                    ref={(el) => {
                      phraseLayerRefs.current[idx] = el;
                    }}
                    aria-hidden={idx === 0 ? "false" : "true"}
                    className="absolute inset-0 flex items-center justify-center pointer-events-none"
                    style={{ opacity: idx === 0 ? 1 : 0 }}
                  >
                    <h1
                      className={
                        isLongParagraph
                          ? "font-semibold text-white tracking-[-0.025em] leading-[1.32] text-[clamp(1.15rem,2.3vw,2rem)] max-w-4xl mx-auto"
                          : "font-bold text-white tracking-[-0.035em] leading-[1.14] text-[clamp(2rem,5vw,4.45rem)] w-full"
                      }
                    >
                      {words.map((wordText, wIdx) => (
                        <React.Fragment key={`slide-${idx}-word-${wIdx}`}>
                          <span
                            ref={(el) => {
                              if (!wordSpanRefs.current[idx]) {
                                wordSpanRefs.current[idx] = [];
                              }
                              wordSpanRefs.current[idx][wIdx] = el;
                            }}
                            className="inline-block will-change-[opacity,filter,transform]"
                            style={{
                              opacity: idx === 0 ? 1 : 0,
                              filter: idx === 0 ? "none" : "blur(8.5px)",
                              transform:
                                idx === 0
                                  ? "translate3d(0, 0px, 0) scale(1)"
                                  : "translate3d(0, 14px, 0) scale(0.975)",
                            }}
                          >
                            {wordText}
                          </span>
                          {wIdx < words.length - 1 ? " " : null}
                        </React.Fragment>
                      ))}
                    </h1>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Bottom Centered 6-Dot Pagination Indicator */}
          <div
            className="absolute bottom-8 sm:bottom-9 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2.5 px-3 py-2 pointer-events-auto"
            role="tablist"
            aria-label="Frases del manifiesto"
          >
            {HERO_SLIDES.map((_, idx) => (
              <button
                key={`dot-${idx}`}
                re
                f={(el) => {
                  dotButtonRefs.current[idx] = el;
                }}
                type="button"
                onClick={() => handleDotClick(idx)}
                aria-label={`Frase ${idx + 1}`}
                className={`rounded-full transition-all duration-300 cursor-pointer ${
                  idx === 0
                    ? "bg-white w-[6px] h-[6px] shadow-[0_0_8px_#ffffff]"
                    : "bg-white/30 hover:bg-white/60 w-[5px] h-[5px]"
                }`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 2: SCROLL-DRIVEN ZOOM-OUT FROM "Sie" TO FULL "Siete-50" WITH TRUEFOCUS */}
      <section
        ref={brandSectionRef}
        id="definition"
        className="relative z-10 w-full m-0 bg-transparent select-none pointer-events-none"
        style={{ height: "240vh", marginTop: "-12vh" }}
      >
        <div
          className="sticky top-0 w-full bg-transparent flex flex-col items-center justify-center px-6 overflow-visible pointer-events-none"
          style={{
            height: "100vh",
            minHeight: "560px",
          }}
        >
          <div className="relative z-10 w-full max-w-6xl flex flex-col items-center text-center pointer-events-none">
            {/* Giant Wordmark Camera Wrapper with Isolated Smooth TrueFocus */}
            <div className="w-full flex items-center justify-center pointer-events-auto">
              <div
                ref={wordmarkCameraRef}
                className="inline-flex items-center justify-center will-change-transform"
                style={{
                  transformOrigin: "50% 50%",
                  backfaceVisibility: "hidden",
                }}
              >
                <TrueFocusWordmark
                  wordmarkInnerRef={wordmarkInnerRef}
                  wordmarkSieRef={wordmarkSieRef}
                />
              </div>
            </div>

            {/* Phonetic Transcription & Part of Speech */}
            <div
              ref={brandMetaRef}
              className="mt-8 sm:mt-10 flex items-center justify-center gap-6 text-[13px] sm:text-[15px] tracking-wide font-normal will-change-[opacity,filter,transform]"
              style={{
                opacity: 0,
                filter: "blur(6px)",
                transform: "translate3d(0, 16px, 0)",
              }}
            >
              <span className="text-[#a3a3a3]">
                /No solo creamos contenido visual de alta calidad;/
              </span>
              <span className="italic text-[#737373]">
                {" "}
                transformamos ideas, marcas y proyectos
              </span>
            </div>

            {/* Golden #ecab0f Definition Statement */}
            <h2
              ref={brandDefinitionRef}
              className="mt-3 sm:mt-4 text-[#ecab0f] font-bold tracking-[-0.04em] leading-[1.15] text-[clamp(1.65rem,4vw,3.35rem)] max-w-4xl will-change-[opacity,filter,transform]"
              style={{
                opacity: 0,
                filter: "blur(7px)",
                transform: "translate3d(0, 20px, 0)",
              }}
            >
              Combinamos la potencia de la narrativa audiovisual con la
              precisión de la estrategia digital. .
            </h2>
          </div>
        </div>
      </section>
    </div>
  );
}
