"use client";
import { motion } from "framer-motion";
import { BoltIcon, BeakerIcon, AcademicCapIcon } from "@heroicons/react/24/outline";

const servicios = [
  "Sitios web",
  "Comunidades",
  "Plataformas",
  "Mercados digitales",
  "Reservas",
  "Pagos",
  "Bots",
  "Integraciones",
  "Automatización de procesos",
];

const redConocimiento = [
  { nombre: "Publicaciones", x: 20, y: 12 },
  { nombre: "Proyectos", x: 80, y: 12 },
  { nombre: "Investigadores", x: 84, y: 50 },
  { nombre: "Datos", x: 50, y: 66 },
  { nombre: "Herramientas", x: 16, y: 50 },
];

const ciclo = [
  { titulo: "Investigación" },
  { titulo: "Formación" },
  { titulo: "IA" },
  { titulo: "Soluciones" },
];

export default function AreasDeTrabajo() {
  return (
    <section className="bg-gray-50 px-4 py-24 text-gray-800">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="mx-auto max-w-6xl"
      >
        <div className="mx-auto max-w-3xl text-center">
          <span className="text-xs font-bold tracking-widest text-indigo-600">LÍNEAS DE TRABAJO</span>
          <h2 className="mt-3 text-4xl font-bold tracking-tight sm:text-5xl">
            Tres frentes, un mismo propósito
          </h2>
          <p className="mt-5 text-lg text-gray-600">
            Desarrollamos software, IA, automatización e infraestructura digital para empresas, universidades,
            equipos de investigación y otras organizaciones, tanto en iniciativas del ecosistema como en
            colaboración con terceros, también en otros países.
          </p>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          <motion.article
            whileHover={{ y: -6 }}
            className="flex flex-col rounded-2xl border-2 border-indigo-300 bg-white p-7 shadow-[0_12px_40px_rgba(79,70,229,0.12)] lg:col-span-1"
          >
            <span className="w-fit rounded-full bg-yellow-100 px-3 py-1 text-xs font-semibold text-yellow-800">
              SOFTWARE Y AUTOMATIZACIÓN
            </span>
            <span className="mt-5 grid h-12 w-12 place-items-center rounded-xl bg-gradient-to-br from-indigo-600 to-purple-700 text-white shadow-lg shadow-indigo-600/25">
              <BoltIcon className="h-6 w-6" />
            </span>
            <h3 className="mt-5 text-xl font-semibold">Software y automatización</h3>
            <p className="mt-2 leading-relaxed text-gray-600">
              Sitios web, comunidades, plataformas y mercados digitales con reservas, pagos, bots e
              integraciones, para que equipos y organizaciones operen con menos trabajo manual.
            </p>
            <ul className="mt-5 flex flex-wrap gap-2">
              {servicios.map((s) => (
                <li
                  key={s}
                  className="rounded-full border border-indigo-200 bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700"
                >
                  {s}
                </li>
              ))}
            </ul>
          </motion.article>

          <motion.article
            whileHover={{ y: -6 }}
            className="flex flex-col rounded-2xl border border-indigo-100 bg-gradient-to-b from-indigo-50/80 to-white p-7 shadow-[0_8px_30px_rgba(79,70,229,0.08)]"
          >
            <span className="grid h-12 w-12 place-items-center rounded-xl bg-gradient-to-br from-indigo-600 to-purple-700 text-white shadow-lg shadow-indigo-600/25">
              <BeakerIcon className="h-6 w-6" />
            </span>
            <h3 className="mt-5 text-xl font-semibold">ELABS · Investigación aplicada</h3>
            <p className="mt-2 leading-relaxed text-gray-600">
              Iniciativa de investigación aplicada impulsada por Virtual Flow, dedicada a producir
              conocimiento y explorar nuevas soluciones tecnológicas junto a equipos de investigación.
            </p>

            <div className="relative mt-6 h-40 w-full">
              <svg viewBox="0 0 100 84" role="img" aria-label="Red de conocimiento de ELABS: publicaciones, proyectos, investigadores, datos y herramientas" className="h-full w-full">
                <circle cx="50" cy="40" r="10" fill="#facc15" />
                <text x="50" y="43" textAnchor="middle" fontSize="4.5" fontWeight="700" fill="#24134d">ELABS</text>
                {redConocimiento.map((n, i) => (
                  <g key={n.nombre}>
                    <line x1="50" y1="40" x2={n.x} y2={n.y} stroke="rgba(79,70,229,0.3)" strokeWidth="0.6" strokeDasharray="1.5 2" />
                    <circle r="1.4" fill="#6366f1">
                      <animateMotion
                        dur={`${3 + (i % 3) * 0.6}s`}
                        begin={`${i * 0.35}s`}
                        repeatCount="indefinite"
                        path={`M ${n.x} ${n.y} L 50 40`}
                      />
                    </circle>
                    <circle cx={n.x} cy={n.y} r="6" fill="#ffffff" stroke="#c7d2fe" strokeWidth="0.6" />
                    <text x={n.x} y={n.y + 11} textAnchor="middle" fontSize="3.6" fontWeight="600" fill="#4338ca">
                      {n.nombre}
                    </text>
                  </g>
                ))}
              </svg>
            </div>
          </motion.article>

          <motion.article
            whileHover={{ y: -6 }}
            className="flex flex-col rounded-2xl border border-indigo-100 bg-gradient-to-b from-indigo-50/80 to-white p-7 shadow-[0_8px_30px_rgba(79,70,229,0.08)]"
          >
            <span className="grid h-12 w-12 place-items-center rounded-xl bg-gradient-to-br from-indigo-600 to-purple-700 text-white shadow-lg shadow-indigo-600/25">
              <AcademicCapIcon className="h-6 w-6" />
            </span>
            <h3 className="mt-5 text-xl font-semibold">Inteligencia artificial y formación</h3>
            <p className="mt-2 leading-relaxed text-gray-600">
              Inteligencia artificial, agentes, análisis de datos y herramientas digitales, con
              capacitación para universidades, docentes, investigadores y equipos de organizaciones.
            </p>

            <ol className="mt-6 flex flex-wrap items-center justify-center gap-2 text-xs font-semibold text-indigo-700">
              {ciclo.map((paso, i) => (
                <li key={paso.titulo} className="flex items-center gap-2">
                  <motion.span
                    animate={{ scale: [1, 1.08, 1] }}
                    transition={{ duration: 2.4, repeat: Infinity, delay: i * 0.3 }}
                    className="rounded-full border border-indigo-200 bg-indigo-50 px-3 py-1.5"
                  >
                    {paso.titulo}
                  </motion.span>
                  {i < ciclo.length - 1 && <span aria-hidden="true" className="text-indigo-300">→</span>}
                </li>
              ))}
              <li aria-hidden="true" className="flex items-center gap-2 text-indigo-300">
                <span>↺</span>
              </li>
            </ol>
            <p className="mt-3 text-center text-xs text-gray-500">
              Cada solución genera nuevas preguntas de investigación y vuelve a empezar el ciclo.
            </p>
          </motion.article>
        </div>
      </motion.div>
    </section>
  );
}
