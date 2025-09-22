import Header from "../components/Header";
import Footer from "../components/Footer";
import { EnvelopeFill, PersonFill, ChatTextFill } from "react-bootstrap-icons";

export default function Contacto() {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-900 to-gray-900 text-white pt-24 pb-20 px-6 flex flex-col items-center">
        
        {/* Hero */}
        <section className="text-center mb-16 max-w-3xl mx-auto">
          <h1 className="text-5xl md:text-6xl font-extrabold mb-4">Contáctanos</h1>
          <p className="text-gray-300 text-lg md:text-xl">
            ¿Tienes dudas o quieres trabajar con nosotros? Envíanos un mensaje.
          </p>
        </section>

        {/* Formulario de contacto */}
        <section className="w-full max-w-xl bg-gray-800 rounded-2xl p-8 shadow-md">
          <form
            action="mailto:tuemail@gmail.com"
            method="POST"
            encType="text/plain"
            className="flex flex-col space-y-4"
          >
            <label className="flex flex-col text-gray-300">
              <span className="mb-1 flex items-center gap-2">
                <PersonFill className="text-blue-500" /> Nombre
              </span>
              <input
                type="text"
                name="Nombre"
                placeholder="Tu nombre"
                className="px-4 py-3 rounded-lg bg-gray-700 text-white focus:outline-none focus:ring-2 focus:ring-blue-600"
                required
              />
            </label>

            <label className="flex flex-col text-gray-300">
              <span className="mb-1 flex items-center gap-2">
                <EnvelopeFill className="text-blue-500" /> Correo
              </span>
              <input
                type="email"
                name="Correo"
                placeholder="tuemail@gmail.com"
                className="px-4 py-3 rounded-lg bg-gray-700 text-white focus:outline-none focus:ring-2 focus:ring-blue-600"
                required
              />
            </label>

            <label className="flex flex-col text-gray-300">
              <span className="mb-1 flex items-center gap-2">
                <ChatTextFill className="text-blue-500" /> Mensaje
              </span>
              <textarea
                name="Mensaje"
                rows="5"
                placeholder="Escribe tu mensaje..."
                className="px-4 py-3 rounded-lg bg-gray-700 text-white focus:outline-none focus:ring-2 focus:ring-blue-600 resize-none"
                required
              />
            </label>

            <button
              type="submit"
              className="bg-blue-900 hover:bg-blue-800 py-3 rounded-full font-semibold text-white transition-all shadow-lg"
            >
              Enviar Mensaje
            </button>
          </form>
        </section>

        {/* Nota de envío */}
        <p className="mt-6 text-gray-400 text-sm max-w-xl text-center">
          Al hacer clic en &quot;Enviar Mensaje&quot;, se abrirá tu cliente de correo predeterminado con los datos ingresados.
        </p>
      </main>
      <Footer />
    </>
  );
}
