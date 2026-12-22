import { Metadata } from "next";
import Link from "next/link";
import { buildAlternates } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Política de privacidad",
  description: "Lee la política de privacidad de KolorPaper y conoce cómo recopilamos, usamos y protegemos tu información.",
  alternates: buildAlternates('/privacy-policy', 'es'),
};

export default function SpanishPrivacyPolicy() {
  return (
    <div className="max-w-[800px] mx-auto px-6 py-20 min-h-[60vh]">
      <h1 className="text-4xl font-black text-[#0F0728] dark:text-gray-100 mb-8">Política de privacidad</h1>
      <div className="prose prose-purple max-w-none text-gray-700 dark:text-gray-300 space-y-6">
        <p>Última actualización: 14/07/2026</p>
        <p>
          KolorPaper respeta tu privacidad y se compromete a proteger la información personal y a ser transparente sobre cómo puede recopilarse, utilizarse y procesarse cuando visitas nuestro sitio web.
        </p>

        <section>
          <h2 className="text-2xl font-bold text-[#0F0728] dark:text-gray-100 mb-4">1. Información que proporcionas voluntariamente</h2>
          <p>Puedes proporcionar información personal cuando te pones en contacto con nosotros mediante el formulario de contacto, nos envías comentarios, sugerencias o solicitudes de derechos de autor (nombre, correo electrónico y contenido del mensaje).</p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-[#0F0728] dark:text-gray-100 mb-4">2. Información recopilada automáticamente</h2>
          <p>Al navegar por KolorPaper, ciertos datos técnicos pueden recopilarse automáticamente: dirección IP, tipo de navegador y dispositivo, sistema operativo, páginas visitadas, fecha y hora de la visita, ubicación geográfica aproximada, actividad de descarga e identificadores de cookies y seguridad.</p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-[#0F0728] dark:text-gray-100 mb-4">3. Cómo usamos la información</h2>
          <p>Utilizamos esta información para operar y mejorar el sitio, responder mensajes, analizar el tráfico, garantizar la seguridad, prevenir bots, scraping y descargas abusivas, y cumplir con obligaciones legales.</p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-[#0F0728] dark:text-gray-100 mb-4">4. Cookies y tecnologías similares</h2>
          <p>Podemos usar cookies esenciales, de preferencias (como el idioma seleccionado), de analítica y de publicidad. Puedes gestionar las cookies desde la configuración de tu navegador.</p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-[#0F0728] dark:text-gray-100 mb-4">5. Proveedores de servicios y compartición</h2>
          <p>KolorPaper no vende información personal. Podemos trabajar con proveedores de alojamiento, CDN, base de datos, seguridad y analítica únicamente en la medida necesaria para operar el sitio.</p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-[#0F0728] dark:text-gray-100 mb-4">6. Privacidad de los niños</h2>
          <p>No es necesario crear una cuenta ni proporcionar datos personales para navegar, descargar o imprimir nuestros dibujos. No recopilamos conscientemente datos personales de menores de 13 años sin la autorización correspondiente.</p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-[#0F0728] dark:text-gray-100 mb-4">7. Tus derechos y cambios en esta política</h2>
          <p>Dependiendo de tu ubicación, puedes solicitar acceso, corrección o eliminación de tus datos personales. Podemos actualizar esta política periódicamente publicando la nueva versión en esta página.</p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-[#0F0728] dark:text-gray-100 mb-4">8. Contacto</h2>
          <p>
            Si tienes preguntas sobre esta Política de privacidad, escríbenos a través de nuestra{" "}
            <Link href="/es/contact" className="text-purple-600 dark:text-purple-400 underline">
              página de contacto
            </Link>{" "}
            o por correo a{" "}
            <a href="mailto:info@kolorpaper.com" className="text-purple-600 dark:text-purple-400 underline">
              info@kolorpaper.com
            </a>.
          </p>
        </section>
      </div>
    </div>
  );
}
