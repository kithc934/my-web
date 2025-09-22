import Header from "../components/Header";
import Footer from "../components/Footer";
import Link from "next/link";

export default function Custom404() {
  return (
    <>
      <Header />
      <main className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 px-6 text-white">
        <h1 className="text-9xl font-extrabold mb-6">404</h1>
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">
          Página no encontrada
        </h2>
        <p className="text-gray-400 mb-8 text-center">
          Lo sentimos, la página que buscas no existe o ha sido movida.
        </p>
        <Link
          href="/"
          className="bg-blue-900 hover:bg-blue-800 px-8 py-3 rounded-full font-semibold text-white transition-all shadow-lg"
        >
          Volver al inicio
        </Link>
      </main>
      <Footer />
    </>
  );
}
