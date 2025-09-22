import Header from "../components/Header";
import Footer from "../components/Footer";

export default function Cookies() {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-900 to-gray-900 text-white pt-24 pb-20 px-6 flex flex-col items-center">

        {/* Hero */}
        <section className="text-center mb-12 max-w-3xl mx-auto">
          <h1 className="text-5xl md:text-6xl font-extrabold mb-4">Política de Cookies</h1>
          <p className="text-gray-300 text-lg md:text-xl">
            Esta página explica cómo utilizamos cookies para mejorar tu experiencia en nuestra plataforma.
          </p>
        </section>

        {/* Contenido */}
        <section className="w-full max-w-4xl bg-gray-800 rounded-2xl p-8 shadow-md text-gray-300 overflow-y-auto max-h-[75vh] space-y-6">

          <h2 className="text-2xl font-semibold mb-2">1. ¿Qué son las cookies?</h2>
          <p>
            Las cookies son pequeños archivos que se almacenan en tu dispositivo para recordar información sobre tu visita a nuestro sitio web.
          </p>

          <h2 className="text-2xl font-semibold mb-2">2. Tipos de cookies que usamos</h2>
          <ul className="list-disc list-inside space-y-1">
            <li><strong>Cookies necesarias:</strong> esenciales para que la web funcione correctamente.</li>
            <li><strong>Cookies de rendimiento:</strong> nos ayudan a entender cómo se usa la web y mejorar la experiencia.</li>
            <li><strong>Cookies funcionales:</strong> recuerdan tus preferencias y configuraciones.</li>
            <li><strong>Cookies de marketing:</strong> se usan para mostrar contenido relevante y publicidad.</li>
          </ul>

          <h2 className="text-2xl font-semibold mb-2">3. Cómo gestionar las cookies</h2>
          <p>
            Puedes configurar tu navegador para bloquear o eliminar cookies. Ten en cuenta que algunas funcionalidades de la web pueden no funcionar correctamente si lo haces.
          </p>

          <h2 className="text-2xl font-semibold mb-2">4. Consentimiento</h2>
          <p>
            Al usar nuestra plataforma aceptas el uso de cookies según esta política, salvo que las desactives siguiendo las instrucciones anteriores.
          </p>

          <h2 className="text-2xl font-semibold mb-2">5. Contacto</h2>
          <p>
            Para cualquier duda sobre nuestra política de cookies, puedes contactarnos mediante la página de contacto.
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
