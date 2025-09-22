import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/router";
import HeaderIA from "../components/HeaderIA";
import BacktabFooter from "../components/BacktabFooter";
import { PlayFill, StopFill, Clipboard } from "react-bootstrap-icons";

export default function IA() {
  const [transcript, setTranscript] = useState("");
  const [listening, setListening] = useState(false);
  const [recognition, setRecognition] = useState(null);
  const [isMounted, setIsMounted] = useState(false);
  const textareaRef = useRef(null);
  const router = useRouter();

  // Marcar montaje en cliente
  useEffect(() => {
    setIsMounted(true);
  }, []);

  // Verificar login solo en cliente
  useEffect(() => {
    if (isMounted) {
      const loggedUser = localStorage.getItem("loggedUser");
      if (!loggedUser) router.push("/login");
    }
  }, [isMounted, router]); // ✅ agregamos router

  // Inicialización de Web Speech API
  useEffect(() => {
    if (!("webkitSpeechRecognition" in window || "SpeechRecognition" in window)) return;

    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    const rec = new SpeechRecognition();
    rec.continuous = true;
    rec.interimResults = true;
    rec.lang = "es-ES";

    rec.onresult = (event) => {
      let finalTranscript = "";
      for (let i = event.resultIndex; i < event.results.length; ++i) {
        finalTranscript += event.results[i][0].transcript;
      }
      setTranscript(finalTranscript);

      if (textareaRef.current) {
        textareaRef.current.scrollTop = textareaRef.current.scrollHeight;
      }
    };

    setRecognition(rec);
  }, []);

  const toggleListening = () => {
    if (!recognition) return;
    if (listening) {
      recognition.stop();
      setListening(false);
    } else {
      recognition.start();
      setListening(true);
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(transcript);
    alert("Texto copiado al portapapeles");
  };

  if (!isMounted) return null;

  return (
    <>
      <HeaderIA />
      <main className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-800 to-gray-900 text-white pt-24 pb-20 px-6 flex flex-col items-center">
        <div className="w-full max-w-3xl bg-gray-900 rounded-3xl p-8">
          <textarea
            ref={textareaRef}
            className="w-full h-64 p-6 rounded-xl bg-gray-900 text-white resize-none focus:outline-none focus:ring-2 focus:ring-blue-600 shadow-inner font-medium"
            value={transcript}
            readOnly
            placeholder="La transcripción aparecerá aquí..."
          />

          <div className="flex justify-between mt-6 items-center">
            <div className="flex space-x-4">
              <button
                onClick={toggleListening}
                className={`flex items-center px-6 py-3 rounded-full font-semibold text-white shadow-lg transition-all ${
                  listening
                    ? "bg-red-600 hover:bg-red-500 animate-pulse"
                    : "bg-blue-900 hover:bg-blue-800"
                }`}
              >
                {listening ? <StopFill className="mr-2" /> : <PlayFill className="mr-2" />}
                {listening ? "Detener" : "Iniciar"}
              </button>

              <button
                onClick={handleCopy}
                className="flex items-center px-5 py-3 bg-gray-700 hover:bg-gray-600 rounded-full transition-all shadow-md"
              >
                <Clipboard className="mr-2" />
                Copiar
              </button>
            </div>
          </div>
        </div>
      </main>
      <BacktabFooter />
    </>
  );
}
