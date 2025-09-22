import Header from "../components/Header";
import Footer from "../components/Footer";
import Image from "next/image";
import { posts } from "../utils/posts";
import { PersonFill, CalendarFill } from "react-bootstrap-icons";

export default function Post() {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-900 to-gray-900 text-white pt-24 pb-20 px-6 flex flex-col items-center">
        <section className="max-w-4xl mx-auto mb-12 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Artículos</h1>
          <p className="text-gray-300 text-md md:text-lg">
            Explora nuestras publicaciones más recientes.
          </p>
        </section>

        <div className="space-y-20 max-w-3xl w-full">
          {posts.map((post) => (
            <article key={post.id} className="bg-gray-800 rounded-2xl p-8 shadow-lg">
              {/* Imagen */}
              <div className="w-full mb-6 rounded-xl overflow-hidden">
                <Image
                  src={post.image}
                  alt={post.title}
                  width={800}
                  height={500}
                  className="object-cover"
                />
              </div>

              {/* Título */}
              <h2 className="text-3xl md:text-4xl font-extrabold mb-4">
                {post.title}
              </h2>

              {/* Autor y fecha */}
              <div className="flex items-center text-gray-400 text-sm mb-6 space-x-6">
                <div className="flex items-center space-x-1">
                  <PersonFill className="text-blue-500" />
                  <span>{post.author}</span>
                </div>
                <div className="flex items-center space-x-1">
                  <CalendarFill className="text-blue-500" />
                  <span>{post.date}</span>
                </div>
              </div>

              {/* Contenido */}
              <div
                className="text-gray-300 leading-relaxed"
                dangerouslySetInnerHTML={{ __html: post.content }}
              />
            </article>
          ))}
        </div>
      </main>
      <Footer />
    </>
  );
}
