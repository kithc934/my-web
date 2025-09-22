import Header from "../components/Header";
import Footer from "../components/Footer";

export default function Terminos() {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-900 to-gray-900 text-white pt-24 pb-20 px-6 flex flex-col items-center">

        {/* Hero */}
        <section className="text-center mb-12 max-w-3xl mx-auto">
          <h1 className="text-5xl md:text-6xl font-extrabold mb-4">Términos y Condiciones</h1>
          <p className="text-gray-300 text-lg md:text-xl">
            Lee cuidadosamente nuestros términos antes de usar nuestra plataforma.
          </p>
        </section>

        {/* Contenido */}
        <section className="w-full max-w-4xl bg-gray-800 rounded-2xl p-8 shadow-md text-gray-300 overflow-y-auto max-h-[70vh]">
          <h2 className="text-2xl font-semibold mb-4">1. Introducción</h2>
          <p className="mb-4">
            Bienvenido a nuestra plataforma. Al acceder o utilizar nuestros servicios, aceptas cumplir con estos términos y condiciones.
          </p>

          <h2 className="text-2xl font-semibold mb-4">2. Uso del Servicio</h2>
          <p className="mb-4">
            Nuestro servicio está destinado únicamente a usuarios que cumplen con las leyes locales. No se permite el uso indebido de la plataforma.
          </p>

          <h2 className="text-2xl font-semibold mb-4">3. Privacidad</h2>
          <p className="mb-4">
            Respetamos tu privacidad y todos los datos se manejan conforme a nuestra política de privacidad.
          </p>

          <h2 className="text-2xl font-semibold mb-4">4. Limitación de Responsabilidad</h2>
          <p className="mb-4">
            La plataforma se proporciona &quot;tal cual&quot; y no garantizamos resultados específicos. No nos hacemos responsables de daños derivados del uso.
          </p>

          <h2 className="text-2xl font-semibold mb-4">5. Modificaciones</h2>
          <p className="mb-4">
            Nos reservamos el derecho de modificar estos términos en cualquier momento. Es tu responsabilidad revisarlos periódicamente.
          </p>

          <h2 className="text-2xl font-semibold mb-4">6. Contacto</h2>
          <p className="mb-4">
            Si tienes preguntas sobre estos términos, por favor contáctanos mediante la página de contacto.
          </p>

          {/* Fecha de actualización */}
          <p className="text-gray-500 text-sm mt-6 text-right">
            Última actualización: 22 de Septiembre, 2025
          </p>
        </section>
      </main>
      <Footer />
    </>
  );
}
