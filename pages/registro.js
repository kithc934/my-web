import { useState } from "react";
import { useRouter } from "next/router";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { addUser } from "../utils/IndexedDB";
import Link from "next/link";

export default function Registro() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const router = useRouter();

  const handleRegistro = async (e) => {
    e.preventDefault();
    try {
      await addUser({ username, password });
      setError("");
      router.push("/login");
    } catch (err) {
      setError(err);
    }
  };

  return (
    <>
      <Header />
      <main className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-gray-900 to-gray-900 px-6">
        <div className="max-w-md w-full bg-gradient-to-br from-gray-900 to-gray-900 p-10 rounded-3xl shadow-2xl border border-gray-700">
          <h2 className="text-3xl font-bold mb-6 text-center text-white">Registro</h2>

          {error && (
            <p className="text-red-500 mb-4 text-center font-medium">{error}</p>
          )}

          <form onSubmit={handleRegistro} className="space-y-5">
            <input
              type="text"
              placeholder="Usuario"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full px-4 py-3 rounded-xl bg-gray-700 text-white focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-inner transition-all"
              required
            />
            <input
              type="password"
              placeholder="Contraseña"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-3 rounded-xl bg-gray-700 text-white focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-inner transition-all"
              required
            />
            <button
              type="submit"
              className="w-full bg-red-600 py-3 rounded-full font-semibold hover:bg-red-500 transition-all shadow-lg text-white text-lg"
            >
              Registrarse
            </button>
          </form>

          <p className="mt-6 text-center text-gray-400">
            ¿Ya tienes cuenta?{" "}
            <Link
              href="/login"
              className="text-blue-400 font-medium hover:underline transition-all"
            >
              Login
            </Link>
          </p>
        </div>
      </main>
      <Footer />
    </>
  );
}
