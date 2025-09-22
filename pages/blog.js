import Header from "../components/Header";
import Footer from "../components/Footer";
import Link from "next/link";
import Image from "next/image";
import { posts } from "../utils/posts";

export default function Blog() {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-900 to-gray-900 text-white pt-24 pb-20 px-6">
        {/* Encabezado */}
        <section className="max-w-4xl mx-auto mb-16 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Nuestro Blog</h1>
          <p className="text-gray-300 text-md md:text-lg">
            Noticias y artículos sobre innovación y desarrollo tecnológico.
          </p>
        </section>

        {/* Cards de posts */}
        <section className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 place-items-center">
          {posts.map((post) => (
            <div
              key={post.id}
              className="bg-gray-800 rounded-2xl shadow-md overflow-hidden hover:shadow-lg transition-all flex flex-col w-80"
            >
              {/* Imagen optimizada */}
              <div className="relative w-full h-40">
                <Image
                  src={post.image}
                  alt={post.title}
                  fill
                  className="object-cover"
                />
              </div>

              {/* Contenido */}
              <div className="p-4 flex flex-col flex-1">
                <h2 className="text-lg md:text-xl font-semibold mb-1">
                  {post.title}
                </h2>
                <p className="text-gray-300 text-sm mb-2 line-clamp-3">
                  {post.description}
                </p>
                <p className="text-gray-400 text-xs mb-3">
                  {post.author} | {post.date}
                </p>
                <Link
                  href="/post"
                  className="mt-auto text-blue-500 font-medium hover:underline text-sm"
                >
                  Ver más →
                </Link>
              </div>
            </div>
          ))}
        </section>
      </main>
      <Footer />
    </>
  );
}
