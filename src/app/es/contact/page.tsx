'use client';

import { useState, useRef, useEffect } from "react";
import Breadcrumbs from "@/components/Breadcrumbs";
import { getErrorMessage } from "@/lib/error";

export default function SpanishContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);
  const [botError, setBotError] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const honeypotRef = useRef<HTMLInputElement>(null);
  const loadTime = useRef(0);
  useEffect(() => { loadTime.current = Date.now(); }, []);
  const [cooldown, setCooldown] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBotError(false);
    setSubmitError("");

    if (honeypotRef.current?.value || Date.now() - loadTime.current < 3000) {
      setBotError(true);
      return;
    }

    const API_URL = process.env.NEXT_PUBLIC_API_URL || "/api";

    if (name.trim() && email.trim() && message.trim()) {
      setCooldown(true);
      try {
        const res = await fetch(`${API_URL}/contact`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ name, email, message }),
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || "No se pudo enviar el mensaje.");

        setSent(true);
        setName("");
        setEmail("");
        setMessage("");
        setTimeout(() => {
          setSent(false);
          setCooldown(false);
        }, 30000);
      } catch (err) {
        setSubmitError(getErrorMessage(err, "No se pudo enviar el mensaje. Inténtalo más tarde."));
        setCooldown(false);
      }
    }
  };

  return (
    <>
      <div className="max-w-[1240px] mx-auto px-6 pt-8">
        <Breadcrumbs paths={[{ title: "Contáctanos", href: "/es/contact" }]} />
      </div>
      <div className="max-w-[800px] mx-auto px-6 py-16 min-h-[60vh]">
        <h1 className="text-4xl font-black text-[#0F0728] dark:text-gray-100 mb-8">Contáctanos</h1>
        <div className="prose prose-purple max-w-none text-gray-700 dark:text-gray-300 space-y-6">
          <section>
            <h2 className="text-2xl font-bold text-[#0F0728] dark:text-gray-100 mb-4">Ponte en contacto</h2>
            <p>
              ¿Tienes alguna pregunta, sugerencia o simplemente quieres saludarnos? ¡Nos encantará leerte!
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-[#0F0728] dark:text-gray-100 mb-4">Envíanos un mensaje</h2>
            {sent ? (
              <div className="p-4 bg-purple-50 dark:bg-purple-950/20 border border-purple-200 dark:border-purple-900/30 text-purple-800 dark:text-purple-300 rounded-2xl font-semibold">
                ¡Tu mensaje ha sido enviado con éxito! Te responderemos pronto.
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <input
                  ref={honeypotRef}
                  type="text"
                  name="website"
                  className="absolute -left-[9999px] h-0 w-0 opacity-0"
                  tabIndex={-1}
                  autoComplete="off"
                />
                {botError && (
                  <div className="p-3 bg-red-50 border border-red-200 text-red-700 text-sm font-semibold rounded-xl">
                    Envío bloqueado. Inténtalo de nuevo en un momento.
                  </div>
                )}
                {submitError && (
                  <div className="p-3 bg-red-50 border border-red-200 text-red-700 text-sm font-semibold rounded-xl">
                    {submitError}
                  </div>
                )}
                <div>
                  <label htmlFor="name" className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-1.5">
                    Tu nombre
                  </label>
                  <input
                    id="name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="María García"
                    className="w-full px-4 py-3 bg-white dark:bg-gray-900 border border-purple-600/20 dark:border-white/10 rounded-xl text-gray-800 dark:text-gray-100 text-sm"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-1.5">
                    Tu correo electrónico
                  </label>
                  <input
                    id="email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="tu@ejemplo.com"
                    className="w-full px-4 py-3 bg-white dark:bg-gray-900 border border-purple-600/20 dark:border-white/10 rounded-xl text-gray-800 dark:text-gray-100 text-sm"
                  />
                  <div className="not-prose !text-[12px] font-normal text-red-600 dark:text-red-400 mt-2 leading-none text-right">
                    Asegúrate de escribir tu correo correctamente para que podamos responderte.
                  </div>
                </div>
                <div>
                  <label htmlFor="message" className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-1.5">
                    Tu mensaje
                  </label>
                  <textarea
                    id="message"
                    required
                    rows={5}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Escribe tu mensaje aquí..."
                    className="w-full px-4 py-3 bg-white dark:bg-gray-900 border border-purple-600/20 dark:border-white/10 rounded-xl text-gray-800 dark:text-gray-100 text-sm resize-y"
                  />
                </div>
                <button
                  type="submit"
                  disabled={cooldown}
                  className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-purple-600 via-pink-500 to-purple-600 text-white px-7 py-3 rounded-full font-bold text-base shadow-sm hover:shadow-lg transition-all cursor-pointer border-none disabled:opacity-50"
                >
                  Enviar mensaje
                </button>
              </form>
            )}
          </section>

          <section>
            <h2 className="text-2xl font-bold text-[#0F0728] dark:text-gray-100 mb-4">Información de contacto</h2>
            <p className="font-bold text-[#0F0728] dark:text-gray-100 mb-1">Correo electrónico</p>
            <a href="mailto:info@kolorpaper.com" className="text-purple-600 dark:text-purple-400 font-semibold no-underline">
              info@kolorpaper.com
            </a>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-[#0F0728] dark:text-gray-100 mb-4">Tiempo de respuesta</h2>
            <p>Solemos responder en un plazo de 24 a 48 horas en días laborables.</p>
          </section>
        </div>
      </div>
    </>
  );
}
