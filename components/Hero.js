import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative bg-gray-900 text-white min-h-screen flex flex-col justify-center px-6">
      <div className="max-w-6xl mx-auto text-center z-10">
        {/* Etiqueta despegada arriba a la izquierda */}
        <div className="flex justify-start mb-6 mt-4">
          <span className="bg-red-600 text-white px-3 py-1 rounded-full shadow-md">
            IA SPEECH
          </span>
        </div>

        <h1 className="text-5xl md:text-6xl font-bold mb-6 text-center">
          DAXD IA SPEECH TO TEXT
        </h1>

        <p className="text-gray-300 text-lg md:text-xl mb-6 text-center">
          Convierte voz a texto de forma rápida y confiable con IA avanzada.
        </p>

        <Link href="/login">
          <button className="bg-red-600 text-white px-6 py-3 w-full md:w-[90%] rounded-full hover:bg-red-500 transition-all">
            Comenzar
          </button>
        </Link>
      </div>

      {/* Curva inferior */}
      <div className="absolute bottom-0 left-0 w-full h-32 bg-gray-900 rounded-t-full"></div>
    </section>
  );
}
