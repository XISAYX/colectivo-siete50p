import { useEffect, useRef } from "react";

type TubesApp = { dispose?: () => void };
type TubesModule = {
  default: (canvas: HTMLCanvasElement, options: object) => TubesApp;
};

const TUBES_SRC =
  "https://cdn.jsdelivr.net/npm/threejs-components@0.0.19/build/cursors/tubes1.min.js";

const TUBE_COLORS = ["#ecab0f", "#f39c12", "#e67e22"];
const LIGHT_COLORS = ["#f1c40f", "#f4d03f", "#ffaa00", "#ffd700"];

function fitCanvas(canvas: HTMLCanvasElement) {
  const parent = canvas.parentElement;
  const width = Math.max(
    1,
    Math.round(parent?.clientWidth || window.innerWidth),
  );
  const height = Math.max(
    1,
    Math.round(parent?.clientHeight || window.innerHeight),
  );

  canvas.style.width = `${width}px`;
  canvas.style.height = `${height}px`;
  canvas.width = width;
  canvas.height = height;
}

export default function TubesCursor() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const appRef = useRef<TubesApp | null>(null);

  useEffect(() => {
    let isMounted = true;
    const canvas = canvasRef.current;
    if (!canvas) return;

    fitCanvas(canvas);

    const handleResize = () => {
      if (canvasRef.current) fitCanvas(canvasRef.current);
    };

    window.addEventListener("resize", handleResize, {
      capture: true,
      passive: true,
    });

    const initTimer = window.setTimeout(() => {
      if (!isMounted || !canvasRef.current) return;
      fitCanvas(canvasRef.current);

      import(/* @vite-ignore */ TUBES_SRC)
        .then((module) => {
          if (!isMounted || !canvasRef.current) return;
          fitCanvas(canvasRef.current);

          const TubesCursorFn = (module as TubesModule).default;
          const app = TubesCursorFn(canvasRef.current, {
            tubes: {
              colors: TUBE_COLORS,
              lights: {
                intensity: 200,
                colors: LIGHT_COLORS,
              },
            },
          });
          appRef.current = app;
          window.dispatchEvent(new Event("resize"));
        })
        .catch((err) =>
          console.error("Failed to load TubesCursor module:", err),
        );
    }, 100);

    return () => {
      isMounted = false;
      window.clearTimeout(initTimer);
      window.removeEventListener("resize", handleResize, true);
      if (appRef.current && typeof appRef.current.dispose === "function") {
        appRef.current.dispose();
      }
      appRef.current = null;
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        zIndex: 0,
        backgroundColor: "transparent",
        pointerEvents: "none",
      }}
    >
      <canvas
        ref={canvasRef}
        className="pointer-events-none block"
        style={{
          display: "block",
          pointerEvents: "none",
        }}
      />
    </div>
  );
}
