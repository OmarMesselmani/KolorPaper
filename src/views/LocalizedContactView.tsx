'use client';

import { useState, useRef, useEffect } from "react";
import Breadcrumbs from "@/components/Breadcrumbs";
import { getErrorMessage } from "@/lib/error";
import type { Locale } from "@/i18n/config";

const contactCopy: Record<
  Exclude<Locale, 'en'>,
  {
    pageTitle: string;
    getInTouch: string;
    intro: string;
    sendUs: string;
    sentSuccess: string;
    botBlocked: string;
    fallbackError: string;
    yourName: string;
    namePlaceholder: string;
    yourEmail: string;
    emailPlaceholder: string;
    emailHint: string;
    yourMessage: string;
    messagePlaceholder: string;
    sendBtn: string;
    contactInfo: string;
    emailLabel: string;
    followUs: string;
    responseTime: string;
    responseBody: string;
  }
> = {
  es: {
    pageTitle: "Contáctanos",
    getInTouch: "Ponte en contacto",
    intro: "¿Tienes alguna pregunta, sugerencia o simplemente quieres saludarnos? ¡Nos encantará saber de ti! No dudes en comunicarte con nosotros a través de cualquiera de los canales siguientes.",
    sendUs: "Envíanos un mensaje",
    sentSuccess: "¡Tu mensaje ha sido enviado con éxito! Te responderemos pronto.",
    botBlocked: "Envío bloqueado. Por favor, inténtalo de nuevo en un momento.",
    fallbackError: "No se pudo enviar el mensaje. Por favor, inténtalo de nuevo más tarde.",
    yourName: "Tu nombre",
    namePlaceholder: "María García",
    yourEmail: "Tu correo electrónico",
    emailPlaceholder: "tu@ejemplo.com",
    emailHint: "Asegúrate de introducir tu correo electrónico correctamente para que podamos responderte.",
    yourMessage: "Tu mensaje",
    messagePlaceholder: "Escribe tu mensaje aquí...",
    sendBtn: "Enviar mensaje",
    contactInfo: "Información de contacto",
    emailLabel: "Correo electrónico",
    followUs: "Síguenos",
    responseTime: "Tiempo de respuesta",
    responseBody: "Solemos responder en un plazo de 24 a 48 horas en días laborables. Tus comentarios nos ayudan a mejorar y crecer, ¡así que no dudes en escribirnos!",
  },
  pt: {
    pageTitle: "Fale conosco",
    getInTouch: "Entre em contato",
    intro: "Tem alguma dúvida, sugestão ou apenas quer dizer olá? Adoraríamos ouvir você! Fique à vontade para entrar em contato conosco por qualquer um dos canais abaixo.",
    sendUs: "Envie-nos uma mensagem",
    sentSuccess: "Sua mensagem foi enviada com sucesso! Responderemos em breve.",
    botBlocked: "Envio bloqueado. Tente novamente em instantes.",
    fallbackError: "Falha ao enviar a mensagem. Por favor, tente novamente mais tarde.",
    yourName: "Seu nome",
    namePlaceholder: "João Silva",
    yourEmail: "Seu e-mail",
    emailPlaceholder: "voce@exemplo.com",
    emailHint: "Certifique-se de informar seu e-mail corretamente para que possamos responder.",
    yourMessage: "Sua mensagem",
    messagePlaceholder: "Escreva sua mensagem aqui...",
    sendBtn: "Enviar mensagem",
    contactInfo: "Informações de contato",
    emailLabel: "E-mail",
    followUs: "Siga-nos",
    responseTime: "Tempo de resposta",
    responseBody: "Costumamos responder dentro de 24 a 48 horas em dias úteis. Seu feedback nos ajuda a melhorar e crescer, então não hesite em entrar em contato!",
  },
  de: {
    pageTitle: "Kontakt",
    getInTouch: "Schreib uns",
    intro: "Hast du eine Frage, einen Vorschlag oder möchtest einfach Hallo sagen? Wir freuen uns über deine Nachricht! Kontaktiere uns gerne über einen der untenstehenden Wege.",
    sendUs: "Sende uns eine Nachricht",
    sentSuccess: "Deine Nachricht wurde erfolgreich gesendet! Wir melden uns bald bei dir.",
    botBlocked: "Übermittlung blockiert. Bitte versuche es gleich noch einmal.",
    fallbackError: "Nachricht konnte nicht gesendet werden. Bitte versuche es später erneut.",
    yourName: "Dein Name",
    namePlaceholder: "Max Mustermann",
    yourEmail: "Deine E-Mail-Adresse",
    emailPlaceholder: "du@beispiel.de",
    emailHint: "Bitte achte darauf, deine E-Mail-Adresse korrekt einzugeben, damit wir dir antworten können.",
    yourMessage: "Deine Nachricht",
    messagePlaceholder: "Schreibe deine Nachricht hier...",
    sendBtn: "Nachricht senden",
    contactInfo: "Kontaktinformationen",
    emailLabel: "E-Mail",
    followUs: "Folge uns",
    responseTime: "Antwortzeit",
    responseBody: "Wir antworten in der Regel innerhalb von 24 bis 48 Stunden an Werktagen. Dein Feedback hilft uns, noch besser zu werden – zögere also nicht, uns zu schreiben!",
  },
  fr: {
    pageTitle: "Contact",
    getInTouch: "Nous contacter",
    intro: "Vous avez une question, une suggestion ou souhaitez simplement nous dire bonjour ? Nous serions ravis d'avoir de vos nouvelles ! N'hésitez pas à nous contacter via l'un des moyens ci-dessous.",
    sendUs: "Envoyez-nous un message",
    sentSuccess: "Votre message a été envoyé avec succès ! Nous vous répondrons rapidement.",
    botBlocked: "Envoi bloqué. Veuillez réessayer dans un instant.",
    fallbackError: "Échec de l'envoi du message. Veuillez réessayer plus tard.",
    yourName: "Votre nom",
    namePlaceholder: "Jean Dupont",
    yourEmail: "Votre adresse e-mail",
    emailPlaceholder: "vous@exemple.fr",
    emailHint: "Veuillez vérifier que votre adresse e-mail est correcte afin que nous puissions vous répondre.",
    yourMessage: "Votre message",
    messagePlaceholder: "Écrivez votre message ici...",
    sendBtn: "Envoyer le message",
    contactInfo: "Informations de contact",
    emailLabel: "E-mail",
    followUs: "Suivez-nous",
    responseTime: "Délai de réponse",
    responseBody: "Nous répondons généralement sous 24 à 48 heures les jours ouvrables. Vos retours nous aident à nous améliorer, alors n'hésitez pas à nous écrire !",
  },
};

export default function LocalizedContactView({ locale }: { locale: Exclude<Locale, 'en'> }) {
  const c = contactCopy[locale];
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
        if (!res.ok) throw new Error(data.error || c.fallbackError);

        setSent(true);
        setName("");
        setEmail("");
        setMessage("");
        setTimeout(() => {
          setSent(false);
          setCooldown(false);
        }, 30000);
      } catch (err) {
        console.error(err);
        setSubmitError(getErrorMessage(err, c.fallbackError));
        setCooldown(false);
      }
    }
  };

  return (
    <>
      <div className="max-w-[1240px] mx-auto px-6 pt-8">
        <Breadcrumbs paths={[{ title: c.pageTitle, href: `/${locale}/contact` }]} locale={locale} />
      </div>
      <div className="max-w-[800px] mx-auto px-6 py-16 min-h-[60vh]">
        <h1 className="text-4xl font-black text-[#0F0728] dark:text-gray-100 mb-8">{c.pageTitle}</h1>
        <div className="prose prose-purple max-w-none text-gray-700 dark:text-gray-300 space-y-6">
          <section>
            <h2 className="text-2xl font-bold text-[#0F0728] dark:text-gray-100 mb-4">{c.getInTouch}</h2>
            <p>{c.intro}</p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-[#0F0728] dark:text-gray-100 mb-4">{c.sendUs}</h2>
            {sent ? (
              <div className="p-4 bg-purple-50 dark:bg-purple-950/20 border border-purple-200 dark:border-purple-900/30 text-purple-800 dark:text-purple-300 rounded-2xl font-semibold">
                {c.sentSuccess}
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
                  <div className="p-3 bg-red-50 dark:bg-red-950/20 border border-red-200 dark:border-red-900/30 text-red-700 dark:text-red-400 text-sm font-semibold rounded-xl">
                    {c.botBlocked}
                  </div>
                )}
                {submitError && (
                  <div className="p-3 bg-red-50 dark:bg-red-950/20 border border-red-200 dark:border-red-900/30 text-red-700 dark:text-red-400 text-sm font-semibold rounded-xl">
                    {submitError}
                  </div>
                )}
                <div>
                  <label htmlFor="name" className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-1.5">
                    {c.yourName}
                  </label>
                  <input
                    id="name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={c.namePlaceholder}
                    className="w-full px-4 py-3 bg-white dark:bg-gray-900 border border-purple-600/20 dark:border-white/10 rounded-xl text-gray-800 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:border-transparent text-sm transition-all duration-300"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-1.5">
                    {c.yourEmail}
                  </label>
                  <input
                    id="email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={c.emailPlaceholder}
                    className="w-full px-4 py-3 bg-white dark:bg-gray-900 border border-purple-600/20 dark:border-white/10 rounded-xl text-gray-800 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:border-transparent text-sm transition-all duration-300"
                  />
                  <div className="not-prose !text-[12px] font-normal text-red-600 dark:text-red-400 mt-2 leading-none text-right">
                    {c.emailHint}
                  </div>
                </div>
                <div>
                  <label htmlFor="message" className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-1.5">
                    {c.yourMessage}
                  </label>
                  <textarea
                    id="message"
                    required
                    rows={5}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder={c.messagePlaceholder}
                    className="w-full px-4 py-3 bg-white dark:bg-gray-900 border border-purple-600/20 dark:border-white/10 rounded-xl text-gray-800 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:border-transparent text-sm transition-all duration-300 resize-y"
                  />
                </div>
                <button
                  type="submit"
                  disabled={cooldown}
                  className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-purple-600 via-pink-500 to-purple-600 bg-[length:200%_auto] text-white px-7 py-3 rounded-full font-bold text-base shadow-sm hover:shadow-lg hover:shadow-purple-500/20 hover:-translate-y-1 hover:bg-[position:right_center] transition-all duration-500 cursor-pointer border-none disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:translate-y-0 disabled:hover:bg-[position:left_center]"
                >
                  {c.sendBtn}
                </button>
              </form>
            )}
          </section>

          <section>
            <h2 className="text-2xl font-bold text-[#0F0728] dark:text-gray-100 mb-4">{c.contactInfo}</h2>
            <div className="space-y-4">
              <div>
                <p className="font-bold text-[#0F0728] dark:text-gray-100 mb-1">{c.emailLabel}</p>
                <a href="mailto:info@kolorpaper.com" className="text-purple-600 dark:text-purple-400 hover:text-orange-500 dark:hover:text-orange-400 transition-colors no-underline font-semibold">
                  info@kolorpaper.com
                </a>
              </div>
              <div>
                <p className="font-bold text-[#0F0728] dark:text-gray-100 mb-1">{c.followUs}</p>
                <div className="flex items-center gap-3">
                  <a href="https://www.facebook.com/kolorpaper" target="_blank" rel="noopener noreferrer" className="text-purple-600 dark:text-purple-400 hover:text-orange-500 dark:hover:text-orange-400 transition-colors font-semibold no-underline">
                    Facebook
                  </a>
                </div>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-[#0F0728] dark:text-gray-100 mb-4">{c.responseTime}</h2>
            <p>{c.responseBody}</p>
          </section>
        </div>
      </div>
    </>
  );
}
