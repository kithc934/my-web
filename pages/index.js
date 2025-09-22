import Header from "../components/Header";
import Hero from "../components/Hero";
import Footer from "../components/Footer";


export default function Home() {
  return (
    <div className="relative">
      <Header />
      <main className="">
        <Hero /> 
      </main>
      <Footer />
    </div>
  );
}
