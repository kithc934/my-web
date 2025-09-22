import { useState } from "react";
import { useRouter } from "next/router";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { getUser } from "../utils/IndexedDB";
import Link from "next/link";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const router = useRouter();

  const handleLogin = async (e) => {
    e.preventDefault();
    const user = await getUser(username);
    if (!user) {
      setError("Usuario no encontrado");
      return;
    }
    if (user.password !== password) {
      setError("Contraseña incorrecta");
      return;
    }

    // Guardar sesión en localStorage
    localStorage.setItem("loggedUser", username);

    setError("");
    router.push("/IA");
  };

  return (
    <>
      <Header />
      <main className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-gray-900 to-gray-900 px-6">
        <div className="max-w-md w-full bg-gradient-to-br from-gray-900 to-gray-900 p-10 rounded-3xl shadow-2xl border border-gray-700">
          <h2 className="text-3xl font-bold mb-6 text-center text-white">Login</h2>

          {error && (
            <p className="text-red-500 mb-4 text-center font-medium">{error}</p>
          )}

          <form onSubmit={handleLogin} className="space-y-5">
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
              className="w-full bg-red-600 py-3 rounded-full font-semibold hover:bg-blue-800 transition-all shadow-lg text-white text-lg"
            >
              Entrar
            </button>
          </form>

          <p className="mt-6 text-center text-gray-400">
            ¿No tienes cuenta?{" "}
            <Link
              href="/registro"
              className="text-red-600 font-medium hover:underline transition-all"
            >
              Regístrate
            </Link>
          </p>
        </div>
      </main>
      <Footer />
    </>
  );
}
