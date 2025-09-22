import Link from "next/link";
import { useRouter } from "next/router";

export default function BacktabFooter() {
  const router = useRouter();
  const active = router.pathname;

  return (
    <footer className="fixed bottom-0 w-full bg-gray-900 shadow-t border-t border-gray-700 flex justify-around py-4 text-white z-50">
      <Link href="/IA" className="flex flex-col items-center relative transition-all hover:text-blue-400">
        <i className="bi bi-house-door-fill text-3xl"></i>
        <span className="text-xs mt-1">Home</span>
        {active === "/IA" && (
          <span className="absolute -bottom-2 w-3 h-3 bg-blue-500 rounded-full animate-bounce"></span>
        )}
      </Link>

      <Link href="/cuenta" className="flex flex-col items-center relative transition-all hover:text-blue-400">
        <i className="bi bi-person-fill text-3xl"></i>
        <span className="text-xs mt-1">Cuenta</span>
        {active === "/cuenta" && (
          <span className="absolute -bottom-2 w-3 h-3 bg-blue-500 rounded-full animate-bounce"></span>
        )}
      </Link>
    </footer>
  );
}
