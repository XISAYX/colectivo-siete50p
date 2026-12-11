import React from "react";

interface TeamMember {
  id: string;
  name: string;
  role: string;
  image: string;
}

const TEAM_MEMBERS: TeamMember[] = [
  {
    id: "monse",
    name: "MONSE",
    role: "Comunicóloga",
    image: "/mon.jpeg",
  },
  {
    id: "adan",
    name: "ADAN",
    role: "CEO",
    image: "/adan.jpeg",
  },
  {
    id: "brandon",
    name: "BRANDON",
    role: "Integrante del Colectivo",
    image: "/team/brandon.jpg",
  },
  {
    id: "nadia",
    name: "NADIA",
    role: "Integrante del Colectivo",
    image: "/team/nadia.jpg",
  },
  {
    id: "perla",
    name: "PERLA",
    role: "Integrante del Colectivo",
    image: "/team/perla.jpg",
  },
  {
    id: "alan",
    name: "ALAN",
    role: "Integrante del Colectivo",
    image: "/team/alan.jpg",
  },
  {
    id: "isay",
    name: "ISAY",
    role: "Integrante del Colectivo",
    image: "/team/isay.jpg",
  },
];

export default function NosotrosSection(): React.ReactElement {
  return (
    <div
      className="w-full bg-transparent text-white selection:bg-[#ecab0f] selection:text-black"
      style={{ fontFamily: "'Montserrat', sans-serif" }}
    >
      {/* FRANJA SUPERIOR TRANSPARENTE "Nosotros" */}
      <div className="w-full bg-black/40 backdrop-blur-sm border-b border-white/10 pt-20">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 py-6">
          <span className="text-white/90 text-xl sm:text-2xl font-semibold tracking-tight">
            Nosotros
          </span>
        </div>
      </div>

      {/* BLOQUE 1: SOMOS COLECTIVO SIETE50 (2 columnas: texto emotivo + video) */}
      <section className="max-w-7xl mx-auto px-6 sm:px-10 pt-20 pb-16 sm:pt-28 sm:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          <div className="lg:col-span-6 space-y-6">
            <h1 className="font-black uppercase tracking-[-0.04em] leading-[0.98] text-[clamp(2.4rem,5vw,4.25rem)] text-white">
              SOMOS
              <br />
              COLECTIVO <span className="text-[#ecab0f]">SIETE50</span>
            </h1>

            <p className="text-[15px] sm:text-base leading-[1.7] text-white/80 font-normal">
              Nuestro nombre guarda el orgullo de nuestra tierra:{" "}
              <strong className="font-bold text-white">750</strong> son los
              números que llevan en el código de barras los productos hechos en
              México, con manos mexicanas, y{" "}
              <strong className="font-bold text-white">Colectivo</strong> es la
              unión de personas 100% mexicanas creando juntas algo nuestro.
              Acompañamos a quienes ponen el alma en su proyecto para contar
              historias reales que se sientan y se recuerden.
            </p>

            <p className="text-[15px] sm:text-base leading-[1.7] text-white/80 font-normal">
              Detrás de cada idea hay esfuerzo, ilusión y el orgullo de hacer
              las cosas bien en casa.{" "}
              <strong className="font-bold text-white">
                Le damos vida a lo que se sueña con el corazón
              </strong>
              , cuidando cada detalle con amor para que lo hecho en México
              brille con fuerza propia.
            </p>
          </div>

          <div className="lg:col-span-6">
            <div className="relative w-full aspect-video bg-black/60 backdrop-blur-sm overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.5)] border border-white/15">
              <video
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500"
                src="/videoh.webm"
                controls
                playsInline
                autoPlay
                muted
                loop
              />
            </div>
          </div>
        </div>
      </section>

      {/* BLOQUE 2: CONOCE A NUESTRO TEAM */}
      <section className="max-w-5xl mx-auto px-6 sm:px-10 pt-8 pb-14 sm:pt-12 sm:pb-16 text-center">
        <h2 className="font-black uppercase tracking-[-0.04em] leading-none text-[clamp(2.2rem,5.2vw,4.35rem)] text-white">
          CONOCE A NUESTRO <span className="text-[#ecab0f]">TEAM</span>
        </h2>

        <p className="mt-6 text-[15px] sm:text-base leading-[1.75] text-white/80 max-w-4xl mx-auto">
          Somos un grupo de mexicanos que nos escuchamos, nos apoyamos y ponemos
          el corazón entero en cada proyecto.{" "}
          <strong className="font-bold text-white">
            Este colectivo late con el orgullo de lo nuestro
          </strong>
          , sumando sensibilidad y entrega para que cada historia nazca de
          verdad. Somos{" "}
          <strong className="font-bold text-white">Colectivo Siete50</strong>:
          manos mexicanas dando vida a lo que sueñas.
        </p>
      </section>

      {/* BLOQUE 3: GRID DEL EQUIPO (Blanco y negro -> Color original + Nombre y Cargo en hover) */}
      <section className="w-full bg-transparent pb-16">
        <div className="max-w-7xl mx-auto px-6 sm:px-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {TEAM_MEMBERS.map((member) => (
              <article
                key={member.id}
                className="group relative aspect-[3/4] w-full overflow-hidden bg-neutral-900/75 border border-white/10 cursor-pointer"
              >
                <img
                  src={member.image}
                  alt={`${member.name} - ${member.role}`}
                  loading="lazy"
                  className="h-full w-full object-cover object-top filter grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-500 ease-out"
                />

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                />

                <div className="pointer-events-none absolute inset-x-0 bottom-7 px-6 text-center opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 ease-out">
                  <h3 className="text-white font-bold uppercase tracking-wider text-base sm:text-lg drop-shadow">
                    {member.name}
                  </h3>
                  <p className="mt-1 text-[#ecab0f] font-medium text-sm sm:text-[15px] drop-shadow">
                    {member.role}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
