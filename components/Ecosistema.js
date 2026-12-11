"use client";
import { motion } from "framer-motion";

const CX = 300;
const CY = 270;
const RX = 225;
const RY = 205;

const nodos = [
  { nombre: "VATIO", detalle: "Negocios y estrategia" },
  { nombre: "ELABS", detalle: "Investigación aplicada" },
  { nombre: "iWatt.club", detalle: "Inteligencia energética" },
  { nombre: "Colaboración", detalle: "Internacional" },
  { nombre: "Universidades", detalle: "Investigación y docencia" },
  { nombre: "Empresas", detalle: "Organizaciones externas" },
].map((nodo, i, lista) => {
  const angulo = (-90 + (360 / lista.length) * i) * (Math.PI / 180);
  return {
    ...nodo,
    x: Math.round(CX + RX * Math.cos(angulo)),
    y: Math.round(CY + RY * Math.sin(angulo)),
  };
});

// Desplaza cada trayectoria a un lado del enlace para que ida y retorno no se superpongan.
const OFFSET = 7;
function trayectoria(n, sentido) {
  const dx = n.x - CX;
  const dy = n.y - CY;
  const largo = Math.hypot(dx, dy);
  const ox = (-dy / largo) * OFFSET * sentido;
  const oy = (dx / largo) * OFFSET * sentido;
  return { ox, oy };
}

export default function Ecosistema() {
  return (
    <section className="relative isolate overflow-hidden bg-gradient-to-br from-indigo-700 via-indigo-900 to-purple-900 px-4 py-24 text-white">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -left-32 top-10 h-96 w-96 rounded-full bg-indigo-400/25 blur-[110px]" />
        <div className="absolute -right-32 bottom-0 h-96 w-96 rounded-full bg-purple-500/30 blur-[120px]" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[0.9fr_1.1fr]"
      >
        <div>
          <span className="text-xs font-bold tracking-widest text-yellow-300">ECOSISTEMA</span>
          <h2 className="mt-3 text-4xl font-bold tracking-tight sm:text-5xl">
            Un núcleo tecnológico, <span className="text-yellow-300">un ecosistema que aprende</span>
          </h2>
          <p className="mt-5 max-w-lg text-lg leading-relaxed text-white/85">
            Virtual Flow desarrolla software, inteligencia artificial, automatización e infraestructura
            digital para empresas, universidades, equipos de investigación y otras organizaciones a
            nivel global.
          </p>
          <p className="mt-4 max-w-lg leading-relaxed text-white/80">
            Las soluciones que desarrollamos llegan a los proyectos de las organizaciones con las que
            trabajamos, y lo que aprendemos en esos proyectos regresa a Virtual Flow. Ese aprendizaje
            compartido mejora las siguientes soluciones.
          </p>
          <ul className="mt-8 space-y-3 text-white/90">
            <li className="flex gap-3"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-yellow-300" /><span><strong>VATIO</strong> — negocios, estrategia y activos energéticos.</span></li>
            <li className="flex gap-3"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-yellow-300" /><span><strong>ELABS</strong> — investigación aplicada y producción de conocimiento.</span></li>
            <li className="flex gap-3"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-yellow-300" /><span><strong>iWatt.club</strong> — inteligencia energética.</span></li>
            <li className="flex gap-3"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-yellow-300" /><span><strong>Empresas, universidades y colaboración internacional</strong> — organizaciones con las que desarrollamos soluciones a medida.</span></li>
          </ul>
        </div>

        <div className="rounded-3xl border border-white/20 bg-white/10 p-3 shadow-[0_30px_80px_rgba(30,16,86,0.4)] backdrop-blur-xl sm:p-6">
          <svg
            viewBox="0 0 600 540"
            role="img"
            aria-label="Virtual Flow como núcleo que se conecta con VATIO, ELABS, iWatt.club, empresas, universidades y colaboración internacional; las soluciones fluyen hacia cada nodo y el aprendizaje regresa a Virtual Flow"
            className="h-auto w-full"
          >
            {nodos.map((n, i) => {
              const ida = trayectoria(n, 1);
              const vuelta = trayectoria(n, -1);
              const dur = `${3.2 + (i % 3) * 0.5}s`;
              return (
                <g key={`enlace-${n.nombre}`}>
                  <line x1={CX} y1={CY} x2={n.x} y2={n.y} stroke="rgba(255,255,255,0.28)" strokeWidth="1.5" strokeDasharray="4 6" />
                  <circle r="4.5" fill="#fde047">
                    <animateMotion
                      dur={dur}
                      begin={`${i * 0.4}s`}
                      repeatCount="indefinite"
                      path={`M ${CX + ida.ox} ${CY + ida.oy} L ${n.x + ida.ox} ${n.y + ida.oy}`}
                    />
                  </circle>
                  <circle r="4.5" fill="#c4b5fd" stroke="#ffffff" strokeWidth="1">
                    <animateMotion
                      dur={dur}
                      begin={`${i * 0.4 + 1.6}s`}
                      repeatCount="indefinite"
                      path={`M ${n.x + vuelta.ox} ${n.y + vuelta.oy} L ${CX + vuelta.ox} ${CY + vuelta.oy}`}
                    />
                  </circle>
                </g>
              );
            })}

            <circle cx={CX} cy={CY} r="74" fill="rgba(250,204,21,0.12)">
              <animate attributeName="r" values="70;80;70" dur="3.2s" repeatCount="indefinite" />
            </circle>
            <circle cx={CX} cy={CY} r="58" fill="#facc15" />
            <text x={CX} y={CY - 4} textAnchor="middle" fontSize="16" fontWeight="700" fill="#24134d">Virtual</text>
            <text x={CX} y={CY + 18} textAnchor="middle" fontSize="16" fontWeight="700" fill="#24134d">Flow</text>

            {nodos.map((n) => (
              <g key={n.nombre}>
                <rect x={n.x - 72} y={n.y - 27} width="144" height="54" rx="14" fill="rgba(255,255,255,0.16)" stroke="rgba(255,255,255,0.45)" />
                <text x={n.x} y={n.y - 3} textAnchor="middle" fontSize="16" fontWeight="700" fill="#ffffff">{n.nombre}</text>
                <text x={n.x} y={n.y + 16} textAnchor="middle" fontSize="11" fill="rgba(255,255,255,0.78)">{n.detalle}</text>
              </g>
            ))}
          </svg>

          <ul className="mt-4 flex flex-wrap justify-center gap-x-6 gap-y-2 text-xs font-semibold text-white/85">
            <li className="flex items-center gap-2"><span aria-hidden="true" className="h-2.5 w-2.5 rounded-full bg-yellow-300" />Soluciones, software e infraestructura</li>
            <li className="flex items-center gap-2"><span aria-hidden="true" className="h-2.5 w-2.5 rounded-full border border-white bg-violet-300" />Aprendizaje y retroalimentación</li>
          </ul>
        </div>
      </motion.div>
    </section>
  );
}
