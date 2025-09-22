import { useState } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { ChevronDown, ChevronUp } from "react-bootstrap-icons";

const faqs = [
  {
    id: 1,
    question: "¿Cómo puedo registrarme?",
    answer: "Para registrarte, haz clic en el botón 'Registro' en el header, completa tus datos y listo."
  },
  {
    id: 2,
    question: "¿Es gratis el servicio de IA?",
    answer: "Sí, nuestra IA de Speech to Text es completamente gratuita."
  },
  {
    id: 3,
    question: "¿Dónde puedo ver mi cuenta?",
    answer: "puedes ver tu cuenta en mi account."
  },
  {
    id: 4,
    question: "¿Puedo compartir los resultados?",
    answer: "Sí, puedes copiar tu contenido y compartirlo."
  }
];

export default function FAQ() {
  const [openId, setOpenId] = useState(null);

  const toggle = (id) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <>
      <Header />
      <main className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-900 to-gray-900 text-white pt-24 pb-20 px-6 flex flex-col items-center">
        
        {/* Hero */}
        <section className="text-center mb-16 max-w-3xl mx-auto">
          <h1 className="text-5xl md:text-6xl font-extrabold mb-4">Preguntas Frecuentes</h1>
          <p className="text-gray-300 text-lg md:text-xl">
            Aquí respondemos las dudas más comunes sobre nuestro servicio.
          </p>
        </section>

        {/* FAQ Acordeón */}
        <section className="w-full max-w-3xl space-y-4">
          {faqs.map((faq) => (
            <div
              key={faq.id}
              className="bg-gray-800 rounded-2xl shadow-md overflow-hidden"
            >
              <button
                onClick={() => toggle(faq.id)}
                className="w-full flex justify-between items-center px-6 py-4 text-left focus:outline-none"
              >
                <span className="font-semibold text-lg">{faq.question}</span>
                {openId === faq.id ? (
                  <ChevronUp className="text-blue-500 w-6 h-6" />
                ) : (
                  <ChevronDown className="text-blue-500 w-6 h-6" />
                )}
              </button>
              <div
                className={`px-6 pb-4 text-gray-300 transition-all duration-300 ${
                  openId === faq.id ? "block" : "hidden"
                }`}
              >
                {faq.answer}
              </div>
            </div>
          ))}
        </section>
      </main>
      <Footer />
    </>
  );
}
