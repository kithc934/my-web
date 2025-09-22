import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image"; // Importamos Image de Next.js
import LogoImg from "../public/logo.png"; // Coloca tu logo en public/logo.png

export default function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed w-full top-0 z-50 transition-all ${
        scrolled ? "bg-gray-900/90 shadow-lg backdrop-blur-md" : "bg-gray-900/50 backdrop-blur-md"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        {/* Logo como imagen */}
        <div className="flex items-center">
          <Image src={LogoImg} alt="Logo" width={80} height={50} />
        </div>

        <div className="flex space-x-4">
          <Link href="/login">
            <button className="bg-gray-900 text-white px-4 py-2 rounded-full hover:bg-gray-800 transition-all">
              Login
            </button>
          </Link>
          <Link href="/registro">
            <button className="bg-red-600 text-white px-4 py-2 rounded-full hover:bg-red-500 transition-all">
              Registro
            </button>
          </Link>
        </div>
      </div>
    </header>
  );
}
