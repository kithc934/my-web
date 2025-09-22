import Link from "next/link";
import Image from "next/image";

export default function HeaderIA() {
  return (
    <header className="fixed w-full top-0 z-50 bg-gray-900/90  backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-start items-center">
        <Link href="/">
          <Image src="/logo.png" alt="Logo" width={80} height={50} />
        </Link>
      </div>
    </header>
  );
}
