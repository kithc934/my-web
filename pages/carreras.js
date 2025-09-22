import Header from "../components/Header";
import Footer from "../components/Footer";
import { GearFill, CodeSlash, BarChartFill, ChatDotsFill } from "react-bootstrap-icons";

const servicios = [
  {
    id: 1,
    icon: <CodeSlash className="text-blue-500 w-12 h-12" />,
    title: "Desarrollo Web",
    description: "Creamos aplicaciones web modernas, rápidas y seguras usando las últimas tecnologías."
  },
  {
    id: 2,
    icon: <GearFill className="text-blue-500 w-12 h-12" />,
    title: "Automatización de Procesos",
    description: "Optimizamos procesos empresariales mediante soluciones de automatización inteligentes."
  },
  {
    id: 3,
    icon: <BarChartFill className="text-blue-500 w-12 h-12" />,
    title: "Análisis de Datos",
    description: "Transformamos datos en insights estratégicos para mejorar la toma de decisiones."
  },
  {
    id: 4,
    icon: <ChatDotsFill className="text-blue-500 w-12 h-12" />,
    title: "Consultoría IT",
    description: "Ofrecemos asesoría profesional para implementar tecnología de manera eficiente."
  }
];

export default function Carreras() {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-900 to-gray-900 text-white pt-24 pb-20 px-6">
        
        {/* Hero */}
        <section className="text-center mb-16 max-w-3xl mx-auto">

        </section>

        {/* Servicios */}
        <section className="max-w-6xl mx-auto grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {servicios.map((s) => (
            <div
              key={s.id}
              className="bg-gray-800 rounded-2xl shadow-md p-6 flex flex-col items-center text-center hover:shadow-xl transition-all"
            >
              <div className="mb-4">{s.icon}</div>
              <h2 className="text-xl font-semibold mb-2">{s.title}</h2>
              <p className="text-gray-300 text-sm">{s.description}</p>
            </div>
          ))}
        </section>
      </main>
      <Footer />
    </>
  );
}
