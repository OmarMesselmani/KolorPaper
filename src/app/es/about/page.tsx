import Breadcrumbs from "@/components/Breadcrumbs";
import { buildAlternates } from "@/lib/seo";
import { Metadata } from "next";
import Link from "next/link";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://kolorpaper.com';

export const metadata: Metadata = {
  title: "Sobre nosotros - KolorPaper",
  description:
    "Conoce la misión de KolorPaper: ofrecer dibujos para colorear gratis de alta calidad que inspiren la creatividad de niños y adultos.",
  alternates: buildAlternates('/about', 'es'),
  openGraph: {
    locale: 'es_ES',
    title: 'Sobre nosotros - KolorPaper',
    description:
      'Conoce la misión de KolorPaper: ofrecer dibujos para colorear gratis de alta calidad.',
    url: `${siteUrl}/es/about`,
    siteName: 'KolorPaper',
    type: 'website',
  },
};

export default function SpanishAboutPage() {
  return (
    <div className="min-h-screen bg-gray-50/50 dark:bg-[#0A051A] overflow-hidden">
      <div className="relative pt-8 pb-16 lg:pt-16 lg:pb-20">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-50 via-white to-pink-50 dark:from-purple-900/20 dark:via-[#0F0728] dark:to-pink-900/10 -z-10" />
        <div className="max-w-[1240px] mx-auto px-6">
          <Breadcrumbs paths={[{ title: "Sobre nosotros", href: "/es/about" }]} />
          <div className="mt-12 max-w-3xl text-center mx-auto">
            <h1 className="text-4xl lg:text-6xl font-extrabold text-[#0F0728] dark:text-white tracking-tight mb-5 leading-tight">
              Imprime, colorea,{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-500">
                sonríe.
              </span>
            </h1>
            <p className="text-base lg:text-lg text-gray-600 dark:text-gray-300 leading-relaxed font-medium">
              Descubre la magia de la creatividad con KolorPaper. Creemos en ofrecer lienzos gratuitos y hermosos para que la imaginación de todos vuele libre.
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-[1240px] mx-auto px-6 -mt-8 mb-16 relative z-10">
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-white dark:bg-gray-900 rounded-3xl p-6 lg:p-8 shadow-sm border border-purple-100 dark:border-white/5">
            <h2 className="text-2xl font-bold text-[#0F0728] dark:text-white mb-3">Nuestra misión</h2>
            <p className="text-gray-600 dark:text-gray-400 text-base leading-relaxed">
              En KolorPaper creemos que cada niño y adulto merece un lienzo para su imaginación. Nuestra misión es ofrecer dibujos para colorear gratis de alta calidad que inspiren creatividad, aprendizaje y horas de expresión feliz.
            </p>
          </div>

          <div className="bg-white dark:bg-gray-900 rounded-3xl p-6 lg:p-8 shadow-sm border border-pink-100 dark:border-white/5">
            <h2 className="text-2xl font-bold text-[#0F0728] dark:text-white mb-3">Quiénes somos</h2>
            <p className="text-gray-600 dark:text-gray-400 text-base leading-relaxed">
              Somos un equipo apasionado de diseñadores, educadores y padres dedicados a crear contenido de colorear hermoso. Desde animales adorables hasta aventuras espaciales, cada página está pensada con cariño y atención al detalle.
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-[1240px] mx-auto px-6 mb-16">
        <div className="relative bg-gradient-to-r from-purple-600 to-pink-500 rounded-[2rem] p-1 shadow-lg">
          <div className="bg-white dark:bg-[#0A051A] rounded-[1.9rem] p-6 lg:p-10 text-center">
            <h2 className="text-3xl lg:text-4xl font-extrabold text-[#0F0728] dark:text-white mb-4">
              Una referencia a color para{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-500">
                cada dibujo
              </span>
            </h2>
            <p className="text-base lg:text-lg text-gray-600 dark:text-gray-400 leading-relaxed max-w-3xl mx-auto">
              KolorPaper ofrece un ejemplo bellamente coloreado para cada dibujo. Ya sea que quieras seguir la paleta original o crear tu propia obra maestra, la inspiración siempre está ahí.
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-[1240px] mx-auto px-6 py-16 text-center">
        <h2 className="text-3xl font-extrabold text-[#0F0728] dark:text-white mb-4">
          ¿Listo para empezar a colorear?
        </h2>
        <p className="text-base lg:text-lg text-gray-500 dark:text-gray-400 mb-8 max-w-2xl mx-auto">
          Toma tus crayones, marcadores o lápices de colores. Explora nuestra colección y deja brillar tu creatividad.
        </p>
        <Link
          href="/es/categories"
          className="inline-flex items-center gap-2 bg-gradient-to-r from-purple-600 via-pink-500 to-purple-600 bg-[length:200%_auto] text-white px-7 py-3 rounded-full font-bold text-base shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-500"
        >
          Explorar dibujos para colorear
        </Link>
      </div>
    </div>
  );
}
