import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-12">
      {/* Contenedor principal */}
      <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 gap-8 md:flex md:justify-center md:space-x-20">
        {/* Empresa */}
        <div>
          <h4 className="font-bold mb-4">Empresa</h4>
          <ul className="space-y-2 text-left md:text-center">
            <li>
              <Link href="/acerca" className="hover:text-blue-500 transition-colors">
                Acerca de
              </Link>
            </li>
            <li>
              <Link href="/blog" className="hover:text-blue-500 transition-colors">
                Blog
              </Link>
            </li>
            <li>
              <Link href="/carreras" className="hover:text-blue-500 transition-colors">
                Carreras
              </Link>
            </li>
          </ul>
        </div>

        {/* Soporte */}
        <div>
          <h4 className="font-bold mb-4">Soporte</h4>
          <ul className="space-y-2 text-left md:text-center">
            <li>
              <Link href="/contacto" className="hover:text-blue-500 transition-colors">
                Contacto
              </Link>
            </li>
            <li>
              <Link href="/faq" className="hover:text-blue-500 transition-colors">
                FAQ
              </Link>
            </li>
            <li>
              <Link href="/documentacion" className="hover:text-blue-500 transition-colors">
                Documentación
              </Link>
            </li>
          </ul>
        </div>

        {/* Legal */}
        <div>
          <h4 className="font-bold mb-4">Legal</h4>
          <ul className="space-y-2 text-left md:text-center">
            <li>
              <Link href="/terminos" className="hover:text-blue-500 transition-colors">
                Términos
              </Link>
            </li>
            <li>
              <Link href="/privacidad" className="hover:text-blue-500 transition-colors">
                Privacidad
              </Link>
            </li>
            <li>
              <Link href="/cookies" className="hover:text-blue-500 transition-colors">
                Cookies
              </Link>
            </li>
          </ul>
        </div>
      </div>

      {/* Copyright con padding horizontal */}
      <p className="mx-6 md:mx-0 text-left md:text-center mt-8 text-gray-400">
        &copy; 2025 Daxd - Sunny LLC. Todos los derechos reservados.
      </p>
    </footer>
  );
}
