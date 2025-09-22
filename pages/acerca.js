import Header from "../components/Header";
import Footer from "../components/Footer";
import {
  PeopleFill,
  GearFill,
  ChatDotsFill,
  BriefcaseFill,
  StarFill,
} from "react-bootstrap-icons";

export default function Acerca() {
  return (
    <>
      <Header />

      <main className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-900 to-gray-900 text-white pt-24 pb-20 px-6">
        {/* Hero Acerca */}
        <section className="max-w-5xl mx-auto text-center mb-16">
          <h1 className="text-5xl md:text-6xl font-extrabold mb-4">
            Conoce DAXD
          </h1>
        
            
        </section>

        {/* Secciones de cards */}
        <section className="max-w-6xl mx-auto grid md:grid-cols-3 gap-10">
          <div className="bg-gray-800 rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all transform hover:-translate-y-2">
            <PeopleFill className="text-blue-500 text-6xl mb-4 mx-auto" />
            <h3 className="text-2xl font-bold mb-2 text-center">Nuestro Equipo</h3>
            <p className="text-gray-300 text-center">
              Profesionales altamente capacitados, creativos y comprometidos con la excelencia.
            </p>
          </div>

          <div className="bg-gray-800 rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all transform hover:-translate-y-2">
            <GearFill className="text-green-500 text-6xl mb-4 mx-auto" />
            <h3 className="text-2xl font-bold mb-2 text-center">Tecnología</h3>
            <p className="text-gray-300 text-center">
              Usamos herramientas y frameworks modernos para entregar soluciones eficientes y seguras.
            </p>
          </div>

          <div className="bg-gray-800 rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all transform hover:-translate-y-2">
            <ChatDotsFill className="text-red-500 text-6xl mb-4 mx-auto" />
            <h3 className="text-2xl font-bold mb-2 text-center">Soporte</h3>
            <p className="text-gray-300 text-center">
              Atención cercana, rápida y confiable para garantizar tu satisfacción.
            </p>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
