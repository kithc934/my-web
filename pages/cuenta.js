import { useState, useEffect } from "react";
import Header from "../components/HeaderIA";
import BacktabFooter from "../components/BacktabFooter";
import { getUser } from "../utils/IndexedDB";
import { useRouter } from "next/router";
import { PersonCircle } from "react-bootstrap-icons";

export default function Cuenta() {
  const [user, setUser] = useState(null);
  const router = useRouter();

  useEffect(() => {
    const loggedUser = localStorage.getItem("loggedUser");
    if (!loggedUser) {
      router.push("/login");
      return;
    }

    getUser(loggedUser)
      .then((u) => {
        if (u) setUser(u);
        else router.push("/login");
      })
      .catch(() => router.push("/login"));
  }, [router]); // ✅ agregamos router

  const handleLogout = () => {
    localStorage.removeItem("loggedUser");
    router.push("/login");
  };

  if (!user) return null;

  return (
    <>
      <Header />
      <main className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-800 to-gray-900 text-white pt-24 pb-20 px-6 flex flex-col items-center">
        <div className="bg-gradient-to-br from-gray-800 to-gray-700 w-full max-w-md rounded-3xl shadow-2xl p-8 flex flex-col items-center">
          <PersonCircle className="text-white text-7xl mb-4" />
          <h2 className="text-2xl font-bold mb-2">{user.username}</h2>
          <p className="text-gray-300 mb-1">Contraseña: {user.password}</p>
          <p className="text-gray-300 mb-6">Host: {typeof window !== "undefined" ? window.location.hostname : ""}</p>

          <button
            onClick={handleLogout}
            className="bg-red-600 hover:bg-red-500 px-8 py-3 rounded-full font-semibold transition-all shadow-lg text-lg"
          >
            Salir
          </button>
        </div>
      </main>
      <BacktabFooter />
    </>
  );
}
