"use client";
import { motion } from "framer-motion";
import {
  ClockIcon,
  ArrowTrendingUpIcon,
  ChartBarIcon,
  CalendarDaysIcon,
  CreditCardIcon,
  DocumentTextIcon,
  BellAlertIcon,
  UserGroupIcon,
  PresentationChartLineIcon,
  ArrowsRightLeftIcon,
  ClipboardDocumentCheckIcon,
  CpuChipIcon,
  BoltIcon,
  ExclamationTriangleIcon,
} from "@heroicons/react/24/outline";

const beneficios = [
  {
    titulo: "Recupera horas cada semana",
    descripcion: "Las tareas repetitivas se ejecutan de forma automática y tu equipo se enfoca en el trabajo de mayor valor: investigar, enseñar, decidir y crecer.",
    Icono: ClockIcon,
  },
  {
    titulo: "Atención y gestión en cualquier horario",
    descripcion: "Los equipos coordinan solicitudes, inscripciones y pagos con confirmaciones y seguimiento automatizados.",
    Icono: ArrowTrendingUpIcon,
  },
  {
    titulo: "Control total en un panel",
    descripcion: "Procesos, datos e indicadores centralizados para que las áreas responsables consulten su avance desde cualquier dispositivo.",
    Icono: ChartBarIcon,
  },
];

const automatizaciones = [
  { titulo: "Reservas y agenda", Icono: CalendarDaysIcon },
  { titulo: "Cobros y pagos en línea", Icono: CreditCardIcon },
  { titulo: "Facturación electrónica", Icono: DocumentTextIcon },
  { titulo: "Recordatorios y avisos", Icono: BellAlertIcon },
  { titulo: "Seguimiento de usuarios y contactos", Icono: UserGroupIcon },
  { titulo: "Reportes automáticos", Icono: ChartBarIcon },
  { titulo: "Tableros e indicadores en tiempo real", Icono: PresentationChartLineIcon },
  { titulo: "Integración de datos entre sistemas", Icono: ArrowsRightLeftIcon },
  { titulo: "Trazabilidad de datos y procesos", Icono: ClipboardDocumentCheckIcon },
  { titulo: "Sensores y medidores IoT vía MQTT", Icono: CpuChipIcon },
  { titulo: "Monitoreo energético y de procesos", Icono: BoltIcon },
  { titulo: "Alertas operativas automáticas", Icono: ExclamationTriangleIcon },
];

export default function Beneficios() {
  return (
    <section className="bg-white px-4 py-24 text-gray-800">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="mx-auto max-w-6xl"
      >
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-bold tracking-widest text-indigo-600">BENEFICIOS</span>
          <h2 className="mt-3 text-4xl font-bold tracking-tight sm:text-5xl">
            ¿Por qué automatizar los procesos de tu organización?
          </h2>
          <p className="mt-5 text-lg text-gray-600">
            Menos trabajo manual, más personas atendidas y procesos más claros de medir en empresas, universidades y equipos de investigación.
          </p>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {beneficios.map(({ titulo, descripcion, Icono }) => (
            <motion.div
              key={titulo}
              whileHover={{ y: -6 }}
              className="rounded-2xl border border-indigo-100 bg-gradient-to-b from-indigo-50/80 to-white p-7 shadow-[0_8px_30px_rgba(79,70,229,0.08)]"
            >
              <span className="grid h-12 w-12 place-items-center rounded-xl bg-gradient-to-br from-indigo-600 to-purple-700 text-white shadow-lg shadow-indigo-600/25">
                <Icono className="h-6 w-6" />
              </span>
              <h3 className="mt-5 text-xl font-semibold">{titulo}</h3>
              <p className="mt-2 leading-relaxed text-gray-600">{descripcion}</p>
            </motion.div>
          ))}
        </div>

        <div className="mt-20 rounded-3xl bg-gradient-to-br from-indigo-600 to-purple-800 p-8 text-white sm:p-12">
          <div className="max-w-xl">
            <span className="text-xs font-bold tracking-widest text-yellow-300">QUÉ AUTOMATIZAMOS</span>
            <h3 className="mt-3 text-3xl font-bold">Si se repite, se puede automatizar</h3>
          </div>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {automatizaciones.map(({ titulo, Icono }) => (
              <li
                key={titulo}
                className="flex items-center gap-3 rounded-xl border border-white/20 bg-white/10 px-4 py-3 backdrop-blur-md"
              >
                <Icono className="h-5 w-5 shrink-0 text-yellow-300" />
                <span className="font-medium">{titulo}</span>
              </li>
            ))}
          </ul>
        </div>
      </motion.div>
    </section>
  );
}
