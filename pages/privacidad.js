import Header from "../components/Header";
import Footer from "../components/Footer";

export default function Privacidad() {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-900 to-gray-900 text-white pt-24 pb-20 px-6 flex flex-col items-center">

        {/* Hero */}
        <section className="text-center mb-12 max-w-3xl mx-auto">
          <h1 className="text-5xl md:text-6xl font-extrabold mb-4">Privacidad y Cookies</h1>
          <p className="text-gray-300 text-lg md:text-xl">
            Nos tomamos tu privacidad en serio. Aquí explicamos cómo usamos tus datos y cookies.
          </p>
        </section>

        {/* Contenido */}
        <section className="w-full max-w-4xl bg-gray-800 rounded-2xl p-8 shadow-md text-gray-300 overflow-y-auto max-h-[75vh] space-y-6">
          
          <h2 className="text-2xl font-semibold mb-2">1. Información que recopilamos</h2>
          <p>
            Recopilamos información que nos proporcionas directamente, como tu correo electrónico y datos de registro, así como información técnica de tu dispositivo y navegador.
          </p>

          <h2 className="text-2xl font-semibold mb-2">2. Uso de la información</h2>
          <p>
            La información que recopilamos se utiliza para mejorar nuestros servicios, personalizar la experiencia del usuario y responder a consultas.
          </p>

          <h2 className="text-2xl font-semibold mb-2">3. Cookies</h2>
          <p>
            Utilizamos cookies para optimizar la navegación y almacenar preferencias del usuario. Puedes configurar tu navegador para bloquear o eliminar cookies, aunque algunas funcionalidades pueden verse afectadas.
          </p>

          <h2 className="text-2xl font-semibold mb-2">4. Compartir información</h2>
          <p>
            No vendemos ni compartimos tu información personal con terceros sin tu consentimiento, salvo requerimiento legal.
          </p>

          <h2 className="text-2xl font-semibold mb-2">5. Seguridad</h2>
          <p>
            Implementamos medidas de seguridad técnicas y administrativas para proteger tu información frente a accesos no autorizados.
          </p>

          <h2 className="text-2xl font-semibold mb-2">6. Contacto</h2>
          <p>
            Si tienes preguntas sobre nuestra política de privacidad o cookies, contáctanos a través de la página de contacto.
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
