import { Metadata } from "next";
import Link from "next/link";
import { buildAlternates } from "@/lib/seo";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://kolorpaper.com';

export const metadata: Metadata = {
  title: "Política de privacidad",
  description: "Lee la política de privacidad de KolorPaper. Conoce cómo recopilamos, utilizamos y protegemos tu información.",
  alternates: buildAlternates('/privacy-policy', 'es'),
  openGraph: {
    locale: 'es_ES',
    title: 'Política de privacidad',
    description: 'Lee la política de privacidad de KolorPaper. Conoce cómo recopilamos, utilizamos y protegemos tu información.',
    url: `${siteUrl}/es/privacy-policy`,
    siteName: 'KolorPaper',
    type: 'website',
  },
  twitter: {
    card: 'summary',
    title: 'Política de privacidad',
    description: 'Lee la política de privacidad de KolorPaper. Conoce cómo recopilamos, utilizamos y protegemos tu información.',
  },
};

export default function SpanishPrivacyPolicy() {
  return (
    <div className="max-w-[800px] mx-auto px-6 py-20 min-h-[60vh]">
      <h1 className="text-4xl font-black text-[#0F0728] dark:text-gray-100 mb-8">Política de privacidad</h1>
      <div className="prose prose-purple max-w-none text-gray-700 dark:text-gray-300 space-y-6">
        <p>Última actualización: 14/07/2026</p>
        <p>KolorPaper respeta tu privacidad y se compromete a proteger la información personal y a ser transparente sobre cómo puede recopilarse, utilizarse y procesarse cuando visitas o utilizas nuestro sitio web.</p>
        <p>Esta Política de privacidad explica los tipos de información que podemos recopilar, cómo podemos utilizarla y protegerla, las circunstancias en las que puede ser procesada por proveedores de servicios de terceros y las opciones y derechos que pueden estar disponibles para los usuarios.</p>
        <p>Al acceder o utilizar KolorPaper, reconoces que has leído y comprendido esta Política de privacidad.</p>

        <section>
          <h2 className="text-2xl font-bold text-[#0F0728] dark:text-gray-100 mb-4">1. Información que proporcionas voluntariamente</h2>
          <p>Puedes proporcionar información personal voluntariamente cuando:</p>
          <ul className="list-disc pl-6 mt-2 space-y-2">
            <li>Nos contactas a través de un formulario de contacto.</li>
            <li>Envías comentarios, preguntas, solicitudes, reportes o consultas.</li>
            <li>Presentas una solicitud de derechos de autor, propiedad intelectual, privacidad u otro asunto legal.</li>
            <li>Te comunicas con KolorPaper a través de los métodos de contacto disponibles.</li>
          </ul>
          <p>La información que proporcionas puede incluir:</p>
          <ul className="list-disc pl-6 mt-2 space-y-2">
            <li>Tu nombre.</li>
            <li>Tu dirección de correo electrónico.</li>
            <li>El contenido de tu mensaje.</li>
            <li>Cualquier documento, enlace, información u otro material que decidas proporcionar.</li>
          </ul>
          <p>Por favor, no envíes información personal que no sea necesaria para el propósito de tu solicitud.</p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-[#0F0728] dark:text-gray-100 mb-4">2. Información recopilada automáticamente</h2>
          <p>Cuando accedes, navegas o utilizas KolorPaper, cierta información técnica y de uso puede ser recopilada o procesada automáticamente por el sitio web o por proveedores de servicios que respaldan su funcionamiento.</p>
          <p>Esta información puede incluir:</p>
          <ul className="list-disc pl-6 mt-2 space-y-2">
            <li>Dirección de Protocolo de Internet (IP).</li>
            <li>Tipo y versión del navegador.</li>
            <li>Tipo de dispositivo.</li>
            <li>Sistema operativo.</li>
            <li>Idioma y configuración general del navegador.</li>
            <li>Páginas vistas o visitadas.</li>
            <li>Páginas, sitios web o motores de búsqueda de referencia.</li>
            <li>Fecha, hora y duración aproximada de las visitas.</li>
            <li>Información geográfica general derivada de una dirección IP, como país, región o ciudad.</li>
            <li>Interacciones con el sitio web y actividad de navegación.</li>
            <li>Solicitudes de descarga y actividad general de descargas.</li>
            <li>Información de solicitudes, tráfico, rendimiento y diagnóstico.</li>
            <li>Informes de errores y registros técnicos.</li>
            <li>Identificadores de cookies o identificadores técnicos similares.</li>
            <li>Señales de seguridad, prevención de fraude, antibots y detección de abuso.</li>
          </ul>
          <p>Esta información generalmente nos ayuda a operar, mantener, proteger, analizar y mejorar el sitio web. La información técnica no te identifica necesariamente de forma directa.</p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-[#0F0728] dark:text-gray-100 mb-4">3. Cómo usamos la información</h2>
          <p>Podemos utilizar la información recopilada o procesada para:</p>
          <ul className="list-disc pl-6 mt-2 space-y-2">
            <li>Operar, mantener y ofrecer KolorPaper.</li>
            <li>Entregar páginas web, imágenes, materiales descargables y otro contenido.</li>
            <li>Mejorar la funcionalidad, el rendimiento, la accesibilidad y la experiencia del usuario.</li>
            <li>Comprender cómo los visitantes usan e interactúan con el sitio web.</li>
            <li>Analizar el tráfico, los patrones de uso, el contenido popular y el rendimiento técnico.</li>
            <li>Responder preguntas, comentarios, solicitudes de soporte y otras comunicaciones.</li>
            <li>Procesar solicitudes de derechos de autor, propiedad intelectual, privacidad o asuntos legales.</li>
            <li>Diagnosticar problemas técnicos y corregir errores.</li>
            <li>Mantener la seguridad y disponibilidad del sitio web.</li>
            <li>Detectar bots, actividad automatizada, tráfico malicioso, comportamientos sospechosos y accesos no autorizados.</li>
            <li>Prevenir el scraping automatizado, descargas excesivas, extracción no autorizada de contenido, spam, fraude, abuso y mal uso.</li>
            <li>Aplicar y hacer cumplir límites razonables de descarga, límites de frecuencia, restricciones de acceso y otras medidas técnicas de protección.</li>
            <li>Proteger el contenido, los servicios, los usuarios, la infraestructura y los derechos legales de KolorPaper.</li>
            <li>Hacer cumplir nuestros Términos de uso.</li>
            <li>Cumplir con leyes, regulaciones, obligaciones legales o solicitudes lícitas aplicables.</li>
          </ul>
          <p>Podemos utilizar información agregada o anonimizada con fines estadísticos, analíticos, de seguridad, investigación y mejora del sitio web cuando lo permita la ley aplicable.</p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-[#0F0728] dark:text-gray-100 mb-4">4. Cookies y tecnologías similares</h2>
          <p>KolorPaper puede utilizar cookies y tecnologías similares para operar el sitio web, recordar ciertas preferencias, comprender el uso del sitio, mejorar el rendimiento, ofrecer funciones relevantes, mantener la seguridad y respaldar servicios de analítica o publicidad.</p>
          <p>Las cookies son pequeños archivos o fragmentos de información almacenados o asociados con tu navegador o dispositivo.</p>
          <p>Las cookies y tecnologías similares utilizadas en o en relación con KolorPaper pueden incluir:</p>
          <ul className="list-disc pl-6 mt-2 space-y-2">
            <li><strong>Cookies esenciales:</strong> Utilizadas para la funcionalidad del sitio, seguridad, gestión de tráfico, prevención de fraude, prevención de abuso y otros fines técnicos necesarios.</li>
            <li><strong>Cookies de preferencias:</strong> Utilizadas para recordar configuraciones o elecciones cuando dichas funciones están disponibles.</li>
            <li><strong>Cookies de analítica:</strong> Utilizadas para comprender el tráfico del sitio, las interacciones de los visitantes, el rendimiento del contenido y el uso del sitio.</li>
            <li><strong>Cookies de publicidad:</strong> Utilizadas por socios publicitarios, cuando corresponda, para mostrar, medir, limitar o personalizar anuncios, sujeto a la ley aplicable y las elecciones del usuario.</li>
          </ul>
          <p>Algunas cookies pueden ser colocadas o procesadas por proveedores de servicios de terceros.</p>
          <p>Cuando lo exija la ley aplicable, KolorPaper puede solicitar consentimiento antes de utilizar cookies no esenciales o tecnologías similares.</p>
          <p>Puedes gestionar las preferencias de cookies mediante una herramienta de consentimiento disponible o a través de la configuración de tu navegador. Bloquear o eliminar ciertas cookies puede afectar algunas características o funcionalidades del sitio.</p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-[#0F0728] dark:text-gray-100 mb-4">5. Analítica</h2>
          <p>KolorPaper puede utilizar servicios de analítica de terceros para comprender mejor cómo interactúan los visitantes con el sitio y para medir el tráfico, el rendimiento, la participación y el uso del contenido.</p>
          <p>Los servicios de analítica pueden recopilar o procesar información como:</p>
          <ul className="list-disc pl-6 mt-2 space-y-2">
            <li>Páginas visitadas.</li>
            <li>Ubicación aproximada.</li>
            <li>Información del dispositivo y navegador.</li>
            <li>Sitios web o motores de búsqueda de referencia.</li>
            <li>Interacciones en el sitio web.</li>
            <li>Duración de la visita.</li>
            <li>Identificadores técnicos.</li>
            <li>Datos de cookies o tecnologías similares.</li>
          </ul>
          <p>La información de analítica puede utilizarse para mejorar el contenido, la organización, el rendimiento, la accesibilidad y la experiencia del usuario.</p>
          <p>Cuando lo exija la ley aplicable, las tecnologías de analítica que no sean estrictamente necesarias se utilizarán solo después de obtener el consentimiento adecuado.</p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-[#0F0728] dark:text-gray-100 mb-4">6. Publicidad</h2>
          <p>KolorPaper puede mostrar anuncios proporcionados por socios publicitarios de terceros.</p>
          <p>Los socios publicitarios pueden utilizar cookies, tecnologías similares, información del dispositivo, identificadores técnicos, ubicación aproximada o información sobre interacciones en el sitio web para:</p>
          <ul className="list-disc pl-6 mt-2 space-y-2">
            <li>Mostrar anuncios.</li>
            <li>Medir el rendimiento de los anuncios.</li>
            <li>Limitar la frecuencia con la que se muestran los anuncios.</li>
            <li>Detectar actividad publicitaria inválida, fraudulenta o abusiva.</li>
            <li>Ofrecer anuncios personalizados o no personalizados cuando lo permita la ley aplicable y las elecciones del usuario.</li>
          </ul>
          <p>Cuando corresponda, los usuarios pueden recibir opciones para aceptar, rechazar o gestionar ciertas tecnologías publicitarias.</p>
          <p>KolorPaper no controla directamente todas las cookies, tecnologías o prácticas de procesamiento de datos utilizadas por proveedores publicitarios externos. Dichos proveedores pueden procesar información de acuerdo con sus propias políticas de privacidad y obligaciones legales aplicables.</p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-[#0F0728] dark:text-gray-100 mb-4">7. Proveedores de servicios de terceros</h2>
          <p>KolorPaper puede utilizar proveedores de servicios de terceros de confianza para respaldar el funcionamiento y la disponibilidad del sitio web.</p>
          <p>Estos proveedores pueden ayudar con servicios tales como:</p>
          <ul className="list-disc pl-6 mt-2 space-y-2">
            <li>Alojamiento web e infraestructura técnica.</li>
            <li>Almacenamiento de datos y servicios de base de datos.</li>
            <li>Almacenamiento y entrega de contenido.</li>
            <li>Rendimiento y optimización del sitio web.</li>
            <li>Seguridad y gestión del tráfico.</li>
            <li>Detección de bots y prevención de abuso.</li>
            <li>Analítica y medición del sitio web.</li>
            <li>Servicios de publicidad.</li>
            <li>Procesamiento de formularios de contacto.</li>
            <li>Supervisión de errores y soporte técnico.</li>
          </ul>
          <p>Estos proveedores pueden procesar información limitada según sea razonablemente necesario para prestar servicios en nuestro nombre, mantener la seguridad, cumplir obligaciones legales o brindar sus propios servicios cuando corresponda.</p>
          <p>Recomendamos a los usuarios revisar las políticas y controles de privacidad de los servicios de terceros relevantes cuando corresponda.</p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-[#0F0728] dark:text-gray-100 mb-4">8. Cómo puede compartirse la información</h2>
          <p>KolorPaper no vende información personal.</p>
          <p>Podemos compartir o permitir el procesamiento de información únicamente cuando sea razonablemente necesario para fines como:</p>
          <ul className="list-disc pl-6 mt-2 space-y-2">
            <li>Operar, alojar, mantener, proteger y mejorar el sitio web.</li>
            <li>Proporcionar la funcionalidad y los servicios técnicos del sitio web.</li>
            <li>Entregar contenido y procesar solicitudes del sitio web.</li>
            <li>Proporcionar servicios de analítica o publicidad.</li>
            <li>Prevenir fraude, spam, scraping, abuso automatizado, amenazas de seguridad o actividad no autorizada.</li>
            <li>Hacer cumplir nuestros Términos de uso y proteger nuestros derechos.</li>
            <li>Responder a solicitudes lícitas, procedimientos legales, órdenes judiciales u obligaciones regulatorias.</li>
            <li>Proteger la seguridad, derechos, propiedad, servicios o protección de KolorPaper, sus usuarios u otros.</li>
            <li>Completar una transferencia comercial, fusión, adquisición, reestructuración o transferencia de activos del sitio web, cuando lo permita la ley aplicable.</li>
          </ul>
          <p>Los proveedores de servicios de terceros pueden procesar información bajo sus propios términos, políticas de privacidad, obligaciones legales o acuerdos con KolorPaper.</p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-[#0F0728] dark:text-gray-100 mb-4">9. Conservación de datos</h2>
          <p>KolorPaper conserva la información personal únicamente durante el tiempo razonablemente necesario para cumplir los fines descritos en esta Política de privacidad, prestar los servicios solicitados, responder comunicaciones, mantener la seguridad, resolver disputas, hacer cumplir acuerdos y cumplir con obligaciones legales aplicables.</p>
          <p>Los períodos de conservación pueden variar según:</p>
          <ul className="list-disc pl-6 mt-2 space-y-2">
            <li>El tipo de información.</li>
            <li>El propósito para el cual se recopiló.</li>
            <li>La naturaleza de una solicitud o comunicación.</li>
            <li>Requisitos de seguridad y prevención de abuso.</li>
            <li>Necesidades técnicas y operativas.</li>
            <li>Requisitos legales o regulatorios aplicables.</li>
          </ul>
          <p>Los registros técnicos, información de seguridad, información de analítica, registros relacionados con descargas y datos de prevención de abuso pueden conservarse durante períodos limitados según sea razonablemente necesario para la operación, análisis, seguridad, prevención de fraude, prevención de abuso y cumplimiento.</p>
          <p>La información puede eliminarse, anonimizarse o agregarse cuando ya no sea razonablemente necesaria, sujeto a la ley aplicable y necesidades operativas legítimas.</p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-[#0F0728] dark:text-gray-100 mb-4">10. Seguridad de los datos</h2>
          <p>KolorPaper utiliza medidas técnicas, administrativas y organizativas razonables diseñadas para proteger la información contra acceso no autorizado, uso indebido, pérdida, alteración, divulgación, destrucción u otra actividad no autorizada.</p>
          <p>Estas medidas pueden incluir controles de acceso, monitoreo de tráfico, sistemas automatizados de seguridad, protección contra bots, herramientas de prevención de abuso, límites de frecuencia, límites de descarga y otras salvaguardas técnicas.</p>
          <p>Sin embargo, ningún sitio web, transmisión por internet, sistema de almacenamiento electrónico o método de seguridad puede garantizarse como completamente seguro.</p>
          <p>Por lo tanto, KolorPaper no puede garantizar la seguridad absoluta de la información transmitida, procesada o almacenada en relación con el sitio web.</p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-[#0F0728] dark:text-gray-100 mb-4">11. Privacidad de los niños</h2>
          <p>KolorPaper ofrece dibujos para colorear y materiales creativos para usuarios de diferentes edades, incluidos niños, familias, profesores, educadores y adultos. Parte del contenido está diseñado principalmente para niños, mientras que otros materiales pueden ser adecuados para adolescentes, adultos o usuarios que buscan actividades más detalladas y avanzadas.</p>
          <p>Cuando los niños utilizan el sitio web, se anima a padres, tutores legales, profesores, cuidadores u otros adultos responsables a brindar una supervisión adecuada.</p>
          <p>KolorPaper no solicita ni recopila conscientemente información personal directamente de niños menores de 13 años, o de cualquier edad mínima superior requerida por la ley local aplicable, sin la autorización o consentimiento apropiado cuando sea legalmente exigido.</p>
          <p>No se requiere que los usuarios creen una cuenta ni proporcionen información personal para navegar, ver, descargar o imprimir dibujos para colorear.</p>
          <p>Los niños no deben enviar información personal a través de formularios de contacto, correo electrónico u otras funciones de comunicación sin la participación, supervisión o permiso de un padre o tutor legal.</p>
          <p>Padres, tutores, profesores y otros adultos responsables deben supervisar el uso del sitio por parte de los niños y ayudarlos a evitar compartir información personal en línea.</p>
          <p>Si tomamos conocimiento de que se ha recopilado información personal de un niño de manera incompatible con la ley aplicable, tomaremos medidas razonables para eliminar o gestionar adecuadamente dicha información.</p>
          <p>Si eres padre o tutor legal y crees que un niño ha proporcionado información personal a través de KolorPaper, por favor contáctanos mediante la página de contacto para que podamos revisar el asunto y tomar las medidas apropiadas.</p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-[#0F0728] dark:text-gray-100 mb-4">12. Tus derechos y opciones de privacidad</h2>
          <p>Según tu ubicación y la ley aplicable, puedes tener ciertos derechos con respecto a tu información personal.</p>
          <p>Estos derechos pueden incluir la posibilidad de:</p>
          <ul className="list-disc pl-6 mt-2 space-y-2">
            <li>Solicitar acceso a la información personal asociada contigo.</li>
            <li>Solicitar la corrección de información personal inexacta o incompleta.</li>
            <li>Solicitar la eliminación de cierta información personal.</li>
            <li>Solicitar la restricción de ciertas actividades de procesamiento.</li>
            <li>Oponerte a ciertos usos de la información personal.</li>
            <li>Retirar el consentimiento cuando el procesamiento se base en el consentimiento.</li>
            <li>Solicitar información sobre cómo se utiliza o comparte la información personal.</li>
            <li>Gestionar ciertas preferencias de cookies, analítica o publicidad.</li>
            <li>Presentar una reclamación ante una autoridad de protección de datos correspondiente cuando sea aplicable.</li>
          </ul>
          <p>Estos derechos pueden estar sujetos a excepciones legales, requisitos de verificación y limitaciones conforme a la ley aplicable.</p>
          <p>Para enviar una solicitud relacionada con la privacidad, contáctanos a través de la página de contacto y proporciona información suficiente para identificar y procesar tu solicitud.</p>
          <p>Podemos solicitar información razonable para verificar la solicitud y proteger a los usuarios contra accesos no autorizados o solicitudes fraudulentas.</p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-[#0F0728] dark:text-gray-100 mb-4">13. Procesamiento y transferencias internacionales de datos</h2>
          <p>KolorPaper está disponible para usuarios en diferentes países.</p>
          <p>La información puede ser procesada, almacenada o transferida en países distintos al país en el que te encuentras, ya que los proveedores de servicios del sitio web y la infraestructura técnica pueden operar internacionalmente.</p>
          <p>Las leyes de protección de datos pueden diferir entre países.</p>
          <p>Cuando lo exija la ley aplicable, podrán utilizarse medidas razonables para proporcionar una protección adecuada a la información personal transferida o procesada internacionalmente.</p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-[#0F0728] dark:text-gray-100 mb-4">14. Enlaces externos</h2>
          <p>KolorPaper puede contener enlaces a sitios web externos, servicios, aplicaciones o recursos de terceros.</p>
          <p>No somos responsables del contenido, disponibilidad, seguridad, prácticas de privacidad, cookies o actividades de procesamiento de datos de sitios web o servicios de terceros.</p>
          <p>Visitar un sitio web externo está sujeto a los propios términos y política de privacidad de ese sitio.</p>
          <p>Animamos a los usuarios a revisar las políticas de privacidad de sitios web de terceros antes de proporcionar información personal.</p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-[#0F0728] dark:text-gray-100 mb-4">15. Cambios en esta Política de privacidad</h2>
          <p>KolorPaper puede revisar, modificar, actualizar o reemplazar esta Política de privacidad periódicamente para reflejar cambios en las funciones del sitio web, tecnologías, servicios, requisitos legales o prácticas de privacidad.</p>
          <p>Cualquier cambio se publicará en esta página con una fecha de &ldquo;Última actualización&rdquo; revisada.</p>
          <p>Los cambios entran en vigor cuando se publica la Política de privacidad revisada, salvo que se indique o exija lo contrario por la ley aplicable.</p>
          <p>Animamos a los usuarios a revisar esta Política de privacidad periódicamente.</p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-[#0F0728] dark:text-gray-100 mb-4">16. Contáctanos</h2>
          <p>Si tienes preguntas sobre esta Política de privacidad, deseas ejercer los derechos de privacidad disponibles bajo la ley aplicable, crees que la información personal se ha gestionado indebidamente o deseas presentar una solicitud relacionada con la privacidad, contáctanos a través de la <Link href="/es/contact" className="text-purple-600 hover:text-purple-700 dark:text-purple-400 dark:hover:text-purple-300 underline">página de contacto</Link> disponible en el sitio web de KolorPaper o por correo electrónico a <a href="mailto:info@kolorpaper.com" className="text-purple-600 hover:text-purple-700 dark:text-purple-400 dark:hover:text-purple-300 underline">info@kolorpaper.com</a>.</p>
        </section>
      </div>
    </div>
  );
}
