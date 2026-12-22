import { Metadata } from "next";
import Link from "next/link";
import { buildAlternates } from "@/lib/seo";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://kolorpaper.com';

export const metadata: Metadata = {
  title: "Términos de uso",
  description: "Lee los términos de uso de KolorPaper. Conoce las normas y pautas para utilizar nuestros dibujos para colorear gratis para imprimir.",
  alternates: buildAlternates('/terms-of-use', 'es'),
  openGraph: {
    locale: 'es_ES',
    title: 'Términos de uso',
    description: 'Lee los términos de uso de KolorPaper. Conoce las normas y pautas para utilizar nuestros dibujos para colorear gratis para imprimir.',
    url: `${siteUrl}/es/terms-of-use`,
    siteName: 'KolorPaper',
    type: 'website',
  },
  twitter: {
    card: 'summary',
    title: 'Términos de uso',
    description: 'Lee los términos de uso de KolorPaper. Conoce las normas y pautas para utilizar nuestros dibujos para colorear gratis para imprimir.',
  },
};

export default function SpanishTermsOfUse() {
  return (
    <div className="max-w-[800px] mx-auto px-6 py-20 min-h-[60vh]">
      <h1 className="text-4xl font-black text-[#0F0728] dark:text-gray-100 mb-8">Términos de uso</h1>
      <div className="prose prose-purple max-w-none text-gray-700 dark:text-gray-300 space-y-6">
        <p>Última actualización: 14/07/2026</p>
        <p>Bienvenido a KolorPaper. Estos Términos de uso rigen tu acceso y uso del sitio web KolorPaper, incluidos sus dibujos para colorear, ilustraciones, imágenes, materiales descargables, contenido escrito y otros recursos.</p>
        <p>Al acceder o utilizar KolorPaper, aceptas cumplir estos Términos de uso.</p>

        <section>
          <h2 className="text-2xl font-bold text-[#0F0728] dark:text-gray-100 mb-4">1. Aceptación de los términos</h2>
          <p>Al acceder, navegar, utilizar, descargar o imprimir materiales de KolorPaper, reconoces que has leído, comprendido y aceptado quedar vinculado por estos Términos de uso y por todas las leyes y regulaciones aplicables.</p>
          <p>Si no estás de acuerdo con estos Términos, no debes utilizar el sitio web ni descargar sus materiales.</p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-[#0F0728] dark:text-gray-100 mb-4">2. Licencia de uso personal y educativo</h2>
          <p>KolorPaper concede a los usuarios una licencia limitada, no exclusiva, intransferible y revocable para acceder, descargar e imprimir dibujos para colorear para uso personal, familiar, en el aula y educativo no comercial.</p>
          <p>Padres, profesores, educadores, cuidadores y organizaciones educativas sin fines de lucro pueden imprimir múltiples copias cuando sea razonablemente necesario para uso de sus hijos, estudiantes, participantes de clase o grupos educativos, siempre que los materiales no se vendan, redistribuyan, republiquen ni utilicen con fines comerciales.</p>
          <p>Los usos permitidos pueden incluir:</p>
          <ul className="list-disc pl-6 mt-2 space-y-2">
            <li>Imprimir dibujos para colorear para uso personal o familiar.</li>
            <li>Usar dibujos impresos para colorear en aulas o actividades educativas no comerciales.</li>
            <li>Imprimir cantidades razonables para estudiantes, niños o participantes en actividades educativas sin fines de lucro.</li>
            <li>Compartir enlaces a páginas del sitio web de KolorPaper.</li>
          </ul>
          <p>Descargar o imprimir materiales no transfiere la propiedad de los mismos y no otorga a los usuarios el derecho a redistribuir, republicar, vender, licenciar o explotar comercialmente el contenido digital o impreso.</p>
          <p>Todos los derechos no concedidos expresamente en virtud de estos Términos quedan reservados por KolorPaper.</p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-[#0F0728] dark:text-gray-100 mb-4">3. Usos prohibidos</h2>
          <p>Salvo que se haya obtenido permiso previo por escrito de KolorPaper, los usuarios no pueden:</p>
          <ul className="list-disc pl-6 mt-2 space-y-2">
            <li>Vender, licenciar, alquilar, sublicenciar, distribuir o explotar comercialmente materiales de KolorPaper.</li>
            <li>Copiar, reproducir, republicar, subir, alojar, redistribuir o poner a disposición archivos de imagen o materiales descargables de KolorPaper en otro sitio web, aplicación, plataforma, servicio público de almacenamiento en la nube, cuenta de redes sociales, colección digital o servicio para compartir archivos.</li>
            <li>Incluir materiales de KolorPaper en productos ofrecidos a la venta, incluidos libros para colorear, paquetes imprimibles, descargas digitales, libros de actividades, productos educativos, mercancía o productos de impresión bajo demanda.</li>
            <li>Utilizar materiales de KolorPaper para crear, nutrir, apoyar o ampliar un sitio web, aplicación, biblioteca digital, colección de imágenes o servicio comercial competidor de páginas para colorear.</li>
            <li>Eliminar, recortar, ocultar, borrar, modificar, cubrir o reemplazar el nombre, logotipo, marca de agua, aviso de derechos de autor u otras marcas de propiedad de KolorPaper.</li>
            <li>Añadir el nombre, logotipo, marca de agua o identidad visual de otra persona, sitio web, empresa u organización a materiales de KolorPaper de manera que sugiera falsamente propiedad o autoría.</li>
            <li>Reclamar propiedad o autoría de materiales de KolorPaper o presentarlos como obras originales creadas por otra persona, sitio web, empresa u organización.</li>
            <li>Modificar, adaptar, recolorear, calcar, convertir o alterar de cualquier otro modo materiales de KolorPaper con fines de redistribución, republicación, reventa o explotación comercial.</li>
            <li>Utilizar los materiales en actividades ilegales, engañosas, fraudulentas, dañinas o no autorizadas.</li>
            <li>Utilizar materiales de KolorPaper de manera que implique falsamente respaldo, patrocinio, asociación o afiliación con KolorPaper.</li>
          </ul>
          <p>La atribución, el crédito o un enlace a KolorPaper no otorga por sí mismo permiso para reproducir, subir, redistribuir o republicar materiales de KolorPaper.</p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-[#0F0728] dark:text-gray-100 mb-4">4. Descarga masiva, scraping y extracción de contenido</h2>
          <p>Los usuarios no pueden copiar, descargar, extraer, recopilar, raspar (scraping), rastrear, reproducir, archivar ni obtener sistemáticamente la totalidad o una parte sustancial del contenido de KolorPaper sin permiso previo por escrito.</p>
          <p>Esta restricción se aplica, entre otros, a:</p>
          <ul className="list-disc pl-6 mt-2 space-y-2">
            <li>Dibujos para colorear.</li>
            <li>Ilustraciones a color.</li>
            <li>Imágenes de arte lineal.</li>
            <li>Archivos de imagen descargables.</li>
            <li>Ilustraciones editadas o adaptadas.</li>
            <li>Colecciones de imágenes.</li>
            <li>Títulos y descripciones escritas.</li>
            <li>Etiquetas, categorías y metadatos.</li>
            <li>Contenido de páginas y organización del sitio web.</li>
            <li>Colecciones, clasificaciones y disposiciones de contenido.</li>
          </ul>
          <p>El uso de bots, scripts, navegadores automatizados, software de scraping, gestores de descarga, agentes de inteligencia artificial, sistemas de extracción automatizada o herramientas similares para recopilar, reproducir, archivar, republicar, redistribuir o crear una colección competidora a partir del contenido de KolorPaper está prohibido sin permiso previo por escrito.</p>
          <p>La copia repetida o acumulativa de porciones más pequeñas del sitio web también puede considerarse prohibida cuando dicha actividad resulte en la extracción, reconstrucción, duplicación, republicación o reutilización de una parte sustancial de la biblioteca de contenido de KolorPaper.</p>
          <p>KolorPaper se reserva el derecho de restringir o bloquear el acceso, limitar las descargas, bloquear la actividad automatizada, suspender el acceso o tomar otras medidas técnicas o legales apropiadas en respuesta al scraping no autorizado, la descarga masiva, la extracción de contenido o la republicación.</p>
          <p>Nada en esta sección tiene por objeto impedir la indexación ordinaria por parte de motores de búsqueda legítimos con el fin de mostrar y enlazar páginas de KolorPaper en los resultados de búsqueda.</p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-[#0F0728] dark:text-gray-100 mb-4">5. Propiedad intelectual y derechos de contenido</h2>
          <p>Salvo que se indique lo contrario, KolorPaper conserva todos los derechos e intereses disponibles bajo la ley aplicable sobre su sitio web, marca, logotipos, diseño web, estructura de páginas, contenido escrito, ilustraciones editadas, adaptaciones de dibujos para colorear, preparación de arte lineal, modificaciones creadas por humanos, disposiciones de imágenes, títulos, descripciones, categorías, etiquetas, colecciones curadas y la selección, organización, coordinación y presentación de su biblioteca de contenido.</p>
          <p>Algunos materiales visuales pueden ser creados o desarrollados con la asistencia de herramientas de inteligencia artificial y posteriormente seleccionados, editados, modificados, perfeccionados, organizados, convertidos en arte lineal, combinados con otros elementos o incorporados en diseños de página por KolorPaper.</p>
          <p>KolorPaper reclama derechos sobre su contenido y contribuciones creativas únicamente en la medida permitida por la ley aplicable y no reclama derechos exclusivos sobre material que no sea legalmente elegible para protección.</p>
          <p>La edición, selección, disposición, organización, categorización, presentación y colección coordinada de materiales publicados en KolorPaper representan un esfuerzo creativo, editorial, técnico y organizativo sustancial.</p>
          <p>Copiar, extraer, reproducir, reconstruir, redistribuir o republicar la totalidad o una parte sustancial de esta colección está prohibido, salvo que esté expresamente permitido bajo estos Términos, autorizado por escrito por KolorPaper o permitido por la ley aplicable.</p>
          <p>La disponibilidad del contenido para su visualización, descarga o impresión gratuita no coloca dicho contenido en el dominio público ni otorga permiso para su redistribución, republicación, reventa, explotación comercial o reclamación de propiedad.</p>
          <p>Ciertos nombres, personajes, marcas comerciales, logotipos, marcas u otra propiedad intelectual de terceros mencionados o representados en el sitio web pueden pertenecer a sus respectivos propietarios.</p>
          <p>KolorPaper no reclama propiedad sobre la propiedad intelectual de terceros, y cualquier contenido de este tipo permanece sujeto a los derechos de sus respectivos propietarios.</p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-[#0F0728] dark:text-gray-100 mb-4">6. Republicación, intercambio y atribución</h2>
          <p>Los usuarios pueden compartir libremente enlaces que dirijan a los visitantes a páginas del sitio web de KolorPaper.</p>
          <p>Sin embargo, salvo que se haya obtenido permiso previo por escrito, los usuarios no pueden copiar, subir, alojar, incrustar, redistribuir, republicar ni poner a disposición los archivos de imagen originales o materiales descargables a través de otro sitio web, aplicación, plataforma, cuenta de redes sociales, colección pública o archivo descargable.</p>
          <p>La presencia del nombre, logotipo, marca de agua o identidad visual de KolorPaper en una imagen o archivo no otorga permiso para republicar, redistribuir, vender o usar comercialmente dicho material.</p>
          <p>Proporcionar atribución, mencionar a KolorPaper como fuente o incluir un enlace al sitio web no sustituye el requisito de obtener permiso cuando dicho permiso sea requerido bajo estos Términos.</p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-[#0F0728] dark:text-gray-100 mb-4">7. Inteligencia artificial y uso de conjuntos de datos</h2>
          <p>Salvo autorización expresa por escrito de KolorPaper, el contenido del sitio web no puede ser copiado, descargado, raspado, extraído, recopilado ni compilado sistemáticamente con el fin de crear, entrenar, ajustar (fine-tuning), probar, evaluar, validar, mejorar o enriquecer:</p>
          <ul className="list-disc pl-6 mt-2 space-y-2">
            <li>Modelos de inteligencia artificial.</li>
            <li>Sistemas de aprendizaje automático (machine learning).</li>
            <li>Modelos de generación de imágenes.</li>
            <li>Sistemas de visión por computadora.</li>
            <li>Conjuntos de datos de entrenamiento.</li>
            <li>Conjuntos de datos de imágenes o archivos digitales.</li>
            <li>Sistemas automatizados de generación de contenido.</li>
            <li>Tecnologías, bases de datos o servicios similares.</li>
          </ul>
          <p>Esta restricción no se aplica a la indexación ordinaria realizada por motores de búsqueda legítimos con el fin de mostrar, clasificar y enlazar páginas de KolorPaper en los resultados de búsqueda.</p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-[#0F0728] dark:text-gray-100 mb-4">8. Reclamaciones de derechos de autor y propiedad intelectual</h2>
          <p>KolorPaper respeta los derechos de propiedad intelectual de terceros.</p>
          <p>Si eres propietario de derechos de autor, titular de una marca comercial, representante autorizado u otro titular de derechos y crees que algún contenido disponible en KolorPaper infringe tus derechos de propiedad intelectual, contáctanos y proporciona:</p>
          <ul className="list-disc pl-6 mt-2 space-y-2">
            <li>Tu nombre completo e información de contacto.</li>
            <li>Identificación de la obra protegida por derechos de autor, marca comercial u otra propiedad intelectual involucrada.</li>
            <li>Prueba de propiedad o autorización para actuar en nombre del titular de los derechos.</li>
            <li>La URL o URL exactas del contenido presuntamente infractor.</li>
            <li>Una explicación clara de la presunta infracción.</li>
            <li>Cualquier información adicional razonablemente necesaria para revisar la solicitud.</li>
          </ul>
          <p>KolorPaper revisará las reclamaciones debidamente presentadas y podrá eliminar, restringir, modificar o deshabilitar el acceso al contenido cuando corresponda.</p>
          <p>Presentar reclamaciones de propiedad intelectual falsas, engañosas o abusivas puede resultar en el rechazo de la solicitud y tener consecuencias legales conforme a la ley aplicable.</p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-[#0F0728] dark:text-gray-100 mb-4">9. Exención de responsabilidad</h2>
          <p>Los materiales y servicios disponibles en KolorPaper se proporcionan &ldquo;tal cual&rdquo; y &ldquo;según disponibilidad&rdquo;.</p>
          <p>En la máxima medida permitida por la ley aplicable, KolorPaper no ofrece garantías, expresas ni implícitas, con respecto a:</p>
          <ul className="list-disc pl-6 mt-2 space-y-2">
            <li>La exactitud, integridad, fiabilidad o disponibilidad del contenido del sitio web.</li>
            <li>Comerciabilidad.</li>
            <li>Idoneidad para un propósito particular.</li>
            <li>No infracción.</li>
            <li>Operación continua, ininterrumpida, segura o libre de errores del sitio web.</li>
            <li>La disponibilidad de cualquier dibujo para colorear, imagen, archivo, función o servicio en particular.</li>
          </ul>
          <p>KolorPaper no garantiza que el sitio web esté siempre disponible o libre de errores, interrupciones, problemas técnicos, componentes dañinos, pérdida de datos o interrupciones temporales del servicio.</p>
          <p>El contenido del sitio web puede ser modificado, actualizado, reemplazado, restringido o eliminado en cualquier momento sin previo aviso.</p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-[#0F0728] dark:text-gray-100 mb-4">10. Limitación de responsabilidad</h2>
          <p>En la máxima medida permitida por la ley aplicable, KolorPaper y sus propietarios, operadores, colaboradores o representantes no serán responsables de ningún daño directo, indirecto, incidental, especial, consecuente o de otro tipo derivado de:</p>
          <ul className="list-disc pl-6 mt-2 space-y-2">
            <li>El acceso o uso del sitio web.</li>
            <li>La incapacidad para acceder o usar el sitio web.</li>
            <li>La descarga, impresión o uso de materiales del sitio web.</li>
            <li>La confianza depositada en el contenido del sitio web.</li>
            <li>La indisponibilidad temporal del sitio web.</li>
            <li>La pérdida de datos, archivos, beneficios, oportunidades u otros daños resultantes del uso del sitio web.</li>
          </ul>
          <p>Algunas jurisdicciones pueden no permitir ciertas limitaciones o exclusiones de responsabilidad. En tales casos, estas limitaciones se aplicarán únicamente en la máxima medida permitida por la ley aplicable.</p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-[#0F0728] dark:text-gray-100 mb-4">11. Aplicación y terminación del acceso</h2>
          <p>KolorPaper se reserva el derecho de restringir, limitar, suspender, bloquear o terminar el acceso al sitio web, sus servicios o sus materiales cuando exista evidencia razonable de:</p>
          <ul className="list-disc pl-6 mt-2 space-y-2">
            <li>Descarga masiva no autorizada.</li>
            <li>Descarga excesiva, anormal o automatizada.</li>
            <li>Scraping, rastreo o extracción automatizada de contenido.</li>
            <li>Violaciones repetidas de estos Términos.</li>
            <li>Redistribución o republicación no autorizada.</li>
            <li>Explotación comercial de materiales del sitio web.</li>
            <li>Intentos de eludir, deshabilitar, evadir, interferir o sortear restricciones técnicas o medidas de seguridad.</li>
            <li>Actividades que puedan dañar a KolorPaper, sus usuarios, sus servicios, su infraestructura o su biblioteca de contenido.</li>
          </ul>
          <p>KolorPaper puede aplicar límites razonables de descarga, límites de frecuencia, restricciones de acceso, sistemas automatizados de prevención de abuso, protecciones antibots, controles de tráfico u otras medidas técnicas para proteger el sitio web, mantener la disponibilidad del servicio, garantizar un acceso justo y prevenir descargas excesivas, automatizadas, abusivas o no autorizadas.</p>
          <p>Los límites de descarga y otras restricciones técnicas pueden variar o ajustarse con el tiempo según el uso del sitio web, los requisitos de seguridad, la disponibilidad del servicio, consideraciones técnicas o sospechas de abuso.</p>
          <p>Los usuarios no pueden eludir, deshabilitar, evadir, interferir, vulnerar ni intentar sortear los límites de descarga, límites de frecuencia, controles de acceso, sistemas antibots, sistemas automatizados de prevención de abuso, funciones de seguridad u otras medidas técnicas de protección implementadas por KolorPaper.</p>
          <p>Los usuarios no pueden utilizar bots, scripts, navegadores automatizados, herramientas de automatización de descargas, redes proxy, rotación de cuentas u otros métodos con el fin de evitar restricciones de descarga, ocultar actividad automatizada u obtener contenido más allá de los límites o permisos proporcionados por KolorPaper.</p>
          <p>KolorPaper puede utilizar medidas técnicas, administrativas o legales razonables para proteger su sitio web, servicios, contenido, infraestructura y derechos.</p>
          <p>Cualquier restricción, suspensión o bloqueo de acceso puede ser temporal o permanente, según la naturaleza, frecuencia y gravedad de la actividad.</p>
          <p>Nada en esta sección tiene la intención de restringir la navegación ordinaria del sitio web, el uso personal o educativo permitido, o la indexación legítima por motores de búsqueda realizada con el propósito de mostrar y enlazar páginas de KolorPaper en los resultados de búsqueda.</p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-[#0F0728] dark:text-gray-100 mb-4">12. Revisiones y cambios</h2>
          <p>KolorPaper puede revisar, modificar, actualizar o reemplazar estos Términos de uso en cualquier momento.</p>
          <p>Cualquier cambio entrará en vigor cuando los Términos actualizados se publiquen en esta página, salvo que se indique lo contrario.</p>
          <p>La fecha de &ldquo;Última actualización&rdquo; en la parte superior de esta página indica cuándo se revisaron por última vez los Términos.</p>
          <p>Al continuar accediendo o utilizando KolorPaper después de que se publiquen los cambios, aceptas quedar vinculado por la versión actual de estos Términos.</p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-[#0F0728] dark:text-gray-100 mb-4">13. Ley aplicable</h2>
          <p>Estos Términos se regirán e interpretarán de acuerdo con las leyes aplicables de Túnez, sin tener en cuenta los principios de conflicto de leyes.</p>
          <p>Cualquier disputa relacionada con estos Términos, el uso de KolorPaper o los materiales del sitio web se resolverá de acuerdo con la ley aplicable.</p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-[#0F0728] dark:text-gray-100 mb-4">14. Divisibilidad</h2>
          <p>Si alguna disposición de estos Términos se considera inválida, ilegal o inaplicable, dicha disposición se limitará o eliminará únicamente en la medida mínima necesaria.</p>
          <p>Las disposiciones restantes continuarán siendo válidas y exigibles.</p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-[#0F0728] dark:text-gray-100 mb-4">15. Contacto</h2>
          <p>Si tienes preguntas sobre estos Términos de uso, deseas solicitar permiso para un uso no expresamente permitido en virtud de estos Términos o deseas presentar una reclamación de propiedad intelectual, contáctanos a través de la <Link href="/es/contact" className="text-purple-600 hover:text-purple-700 dark:text-purple-400 dark:hover:text-purple-300 underline">página de contacto</Link> disponible en el sitio web de KolorPaper, o puedes contactarnos por correo electrónico a <a href="mailto:info@kolorpaper.com" className="text-purple-600 hover:text-purple-700 dark:text-purple-400 dark:hover:text-purple-300 underline">info@kolorpaper.com</a>.</p>
        </section>
      </div>
    </div>
  );
}
