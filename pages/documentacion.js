import Header from "../components/Header";
import Footer from "../components/Footer";

export default function Documentacion() {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-900 to-gray-900 text-white pt-24 pb-20 px-6 flex flex-col items-center">

        {/* Hero */}
        <section className="text-center mb-16 max-w-3xl mx-auto">
          <h1 className="text-5xl md:text-6xl font-extrabold mb-4">Documentación</h1>
          <p className="text-gray-300 text-lg md:text-xl">
            Encuentra todo lo que necesitas para integrar y utilizar nuestra plataforma de manera sencilla.
          </p>
        </section>

        {/* Sección de ejemplos */}
        <section className="w-full max-w-4xl space-y-8">
          <div className="bg-gray-800 rounded-2xl p-6 shadow-md">
            <h2 className="text-2xl font-semibold mb-4">Ejemplo de uso de la API de Speech-to-Text</h2>
            <pre className="bg-gray-900 rounded-lg p-4 overflow-x-auto text-sm md:text-base">
{`// Inicializar reconocimiento de voz
const recognition = new (window.SpeechRecognition || window.webkitSpeechRecognition)();
recognition.continuous = true;
recognition.lang = "es-ES";

recognition.onresult = (event) => {
  let transcript = "";
  for (let i = event.resultIndex; i < event.results.length; ++i) {
    transcript += event.results[i][0].transcript;
  }
  console.log("Transcripción:", transcript);
};

recognition.start();`}
            </pre>
          </div>

          <div className="bg-gray-800 rounded-2xl p-6 shadow-md">
            <h2 className="text-2xl font-semibold mb-4">Enviar un mensaje desde el formulario</h2>
            <pre className="bg-gray-900 rounded-lg p-4 overflow-x-auto text-sm md:text-base">
{`<form action="mailto:tuemail@gmail.com" method="POST" encType="text/plain">
  <input type="text" name="Nombre" placeholder="Tu nombre" required />
  <input type="email" name="Correo" placeholder="Tu email" required />
  <textarea name="Mensaje" placeholder="Escribe tu mensaje..." required></textarea>
  <button type="submit">Enviar Mensaje</button>
</form>`}
            </pre>
          </div>

          <div className="bg-gray-800 rounded-2xl p-6 shadow-md">
            <h2 className="text-2xl font-semibold mb-4">Ejemplo de almacenamiento local (IndexDB)</h2>
            <pre className="bg-gray-900 rounded-lg p-4 overflow-x-auto text-sm md:text-base">
{`// Guardar usuario
const saveUser = (user) => {
  localStorage.setItem(user.username, JSON.stringify(user));
};

// Obtener usuario
const getUser = (username) => {
  const user = localStorage.getItem(username);
  return user ? JSON.parse(user) : null;
};`}
            </pre>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
