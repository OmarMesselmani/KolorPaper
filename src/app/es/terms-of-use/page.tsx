import { Metadata } from "next";
import Link from "next/link";
import { buildAlternates } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Términos de uso",
  description: "Lee los términos de uso de KolorPaper y las normas para utilizar nuestros dibujos para colorear gratis para imprimir.",
  alternates: buildAlternates('/terms-of-use', 'es'),
};

export default function SpanishTermsOfUse() {
  return (
    <div className="max-w-[800px] mx-auto px-6 py-20 min-h-[60vh]">
      <h1 className="text-4xl font-black text-[#0F0728] dark:text-gray-100 mb-8">Términos de uso</h1>
      <div className="prose prose-purple max-w-none text-gray-700 dark:text-gray-300 space-y-6">
        <p>Última actualización: 14/07/2026</p>
        <p>
          Bienvenido a KolorPaper. Al acceder o utilizar este sitio web y sus materiales descargables, aceptas cumplir con estos Términos de uso.
        </p>

        <section>
          <h2 className="text-2xl font-bold text-[#0F0728] dark:text-gray-100 mb-4">1. Licencia de uso personal y educativo</h2>
          <p>KolorPaper concede una licencia limitada, no exclusiva y revocable para ver, descargar e imprimir dibujos para colorear para uso personal, familiar, en el aula y educativo no comercial.</p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-[#0F0728] dark:text-gray-100 mb-4">2. Usos prohibidos</h2>
          <p>Sin permiso previo por escrito, no está permitido vender, redistribuir, republicar, alojar en otros sitios o redes, eliminar la marca o logotipo de KolorPaper, ni incluir nuestros materiales en productos comerciales o libros para la venta.</p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-[#0F0728] dark:text-gray-100 mb-4">3. Descargas masivas, scraping e IA</h2>
          <p>Está prohibido copiar, extraer o recopilar sistemáticamente el contenido de KolorPaper mediante bots, scripts o herramientas automatizadas, así como utilizarlo para entrenar sistemas o modelos de inteligencia artificial sin autorización expresa por escrito.</p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-[#0F0728] dark:text-gray-100 mb-4">4. Propiedad intelectual y reclamaciones</h2>
          <p>KolorPaper conserva todos los derechos aplicables sobre el diseño, la marca, las ediciones y la selección del contenido. Si crees que algún material infringe tus derechos de propiedad intelectual, contáctanos indicando las URL exactas y la prueba de titularidad.</p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-[#0F0728] dark:text-gray-100 mb-4">5. Exención de responsabilidad y cambios</h2>
          <p>El contenido se ofrece &ldquo;tal cual&rdquo; y &ldquo;según disponibilidad&rdquo;. Podemos actualizar estos Términos de uso en cualquier momento publicando la versión revisada en esta página.</p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-[#0F0728] dark:text-gray-100 mb-4">6. Contacto</h2>
          <p>
            Si tienes preguntas sobre estos Términos de uso, visita nuestra{" "}
            <Link href="/es/contact" className="text-purple-600 dark:text-purple-400 underline">
              página de contacto
            </Link>{" "}
            o escribe a{" "}
            <a href="mailto:info@kolorpaper.com" className="text-purple-600 dark:text-purple-400 underline">
              info@kolorpaper.com
            </a>.
          </p>
        </section>
      </div>
    </div>
  );
}
