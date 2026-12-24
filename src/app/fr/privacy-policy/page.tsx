import { Metadata } from "next";
import Link from "next/link";
import { buildAlternates } from "@/lib/seo";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://kolorpaper.com';

export const metadata: Metadata = {
  title: "Politique de confidentialité",
  description: "Consultez la politique de confidentialité de KolorPaper. Découvrez comment nous collectons, utilisons et protégeons vos informations.",
  alternates: buildAlternates('/privacy-policy', 'fr'),
  openGraph: {
    locale: 'fr_FR',
    title: 'Politique de confidentialité',
    description: 'Consultez la politique de confidentialité de KolorPaper. Découvrez comment nous collectons, utilisons et protégeons vos informations.',
    url: `${siteUrl}/fr/privacy-policy`,
    siteName: 'KolorPaper',
    type: 'website',
  },
  twitter: {
    card: 'summary',
    title: 'Politique de confidentialité',
    description: 'Consultez la politique de confidentialité de KolorPaper. Découvrez comment nous collectons, utilisons et protégeons vos informations.',
  },
};

export default function FrenchPrivacyPolicy() {
  return (
    <div className="max-w-[800px] mx-auto px-6 py-20 min-h-[60vh]">
      <h1 className="text-4xl font-black text-[#0F0728] dark:text-gray-100 mb-8">Politique de confidentialité</h1>
      <div className="prose prose-purple max-w-none text-gray-700 dark:text-gray-300 space-y-6">
        <p>Dernière mise à jour : 14/07/2026</p>
        <p>KolorPaper respecte votre vie privée et s&rsquo;engage à protéger les informations personnelles ainsi qu&rsquo;à faire preuve de transparence sur la manière dont les informations peuvent être collectées, utilisées et traitées lorsque vous visitez ou utilisez notre site web.</p>
        <p>La présente Politique de confidentialité explique les types d&rsquo;informations que nous pouvons collecter, la manière dont nous pouvons les utiliser et les protéger, les circonstances dans lesquelles des informations peuvent être traitées par des prestataires de services tiers, ainsi que les choix et droits dont peuvent disposer les utilisateurs.</p>
        <p>En accédant à KolorPaper ou en utilisant le site, vous reconnaissez avoir lu et compris la présente Politique de confidentialité.</p>

        <section>
          <h2 className="text-2xl font-bold text-[#0F0728] dark:text-gray-100 mb-4">1. Informations que vous fournissez volontairement</h2>
          <p>Vous pouvez fournir volontairement des informations personnelles lorsque vous :</p>
          <ul className="list-disc pl-6 mt-2 space-y-2">
            <li>Nous contactez via un formulaire de contact.</li>
            <li>Envoyez des commentaires, questions, demandes, signalements ou autres messages.</li>
            <li>Soumettez une demande liée au droit d&rsquo;auteur, à la propriété intellectuelle, à la confidentialité ou à toute autre question juridique.</li>
            <li>Communiquez avec KolorPaper par les moyens de contact disponibles.</li>
          </ul>
          <p>Les informations que vous fournissez peuvent inclure :</p>
          <ul className="list-disc pl-6 mt-2 space-y-2">
            <li>Votre nom.</li>
            <li>Votre adresse e-mail.</li>
            <li>Le contenu de votre message.</li>
            <li>Tous documents, liens, informations ou autres éléments que vous choisissez de nous transmettre.</li>
          </ul>
          <p>Veuillez ne pas transmettre d&rsquo;informations personnelles qui ne sont pas nécessaires à l&rsquo;objet de votre demande.</p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-[#0F0728] dark:text-gray-100 mb-4">2. Informations collectées automatiquement</h2>
          <p>Lorsque vous accédez à KolorPaper, naviguez sur le site ou l&rsquo;utilisez, certaines informations techniques et d&rsquo;utilisation peuvent être collectées ou traitées automatiquement par le site web ou par les prestataires qui assurent son fonctionnement.</p>
          <p>Ces informations peuvent inclure :</p>
          <ul className="list-disc pl-6 mt-2 space-y-2">
            <li>Adresse IP (Internet Protocol).</li>
            <li>Type et version du navigateur.</li>
            <li>Type d&rsquo;appareil.</li>
            <li>Système d&rsquo;exploitation.</li>
            <li>Langue et paramètres généraux du navigateur.</li>
            <li>Pages consultées ou visitées.</li>
            <li>Pages, sites web ou moteurs de recherche de provenance.</li>
            <li>Date, heure et durée approximative des visites.</li>
            <li>Informations géographiques générales dérivées d&rsquo;une adresse IP, telles que le pays, la région ou la ville.</li>
            <li>Interactions avec le site web et activité de navigation.</li>
            <li>Demandes de téléchargement et activité générale de téléchargement.</li>
            <li>Informations sur les requêtes, le trafic, les performances et les diagnostics.</li>
            <li>Rapports d&rsquo;erreurs et journaux techniques.</li>
            <li>Identifiants de cookies ou identifiants techniques similaires.</li>
            <li>Signaux de sécurité, de prévention de la fraude, anti-bots et de détection des abus.</li>
          </ul>
          <p>Ces informations nous aident généralement à exploiter, maintenir, sécuriser, analyser et améliorer le site web. Les informations techniques ne permettent pas nécessairement de vous identifier directement.</p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-[#0F0728] dark:text-gray-100 mb-4">3. Comment nous utilisons les informations</h2>
          <p>Nous pouvons utiliser les informations collectées ou traitées pour :</p>
          <ul className="list-disc pl-6 mt-2 space-y-2">
            <li>Exploiter, maintenir et fournir KolorPaper.</li>
            <li>Fournir les pages du site, les images, les fichiers téléchargeables et d&rsquo;autres contenus.</li>
            <li>Améliorer les fonctionnalités, les performances, l&rsquo;accessibilité et l&rsquo;expérience utilisateur du site.</li>
            <li>Comprendre comment les visiteurs utilisent le site et interagissent avec lui.</li>
            <li>Analyser le trafic du site, les habitudes d&rsquo;utilisation, les contenus populaires et les performances techniques.</li>
            <li>Répondre aux questions, commentaires, demandes d&rsquo;assistance et autres communications.</li>
            <li>Traiter les demandes relatives aux droits d&rsquo;auteur, à la propriété intellectuelle, à la confidentialité ou aux questions juridiques.</li>
            <li>Diagnostiquer les problèmes techniques et corriger les erreurs.</li>
            <li>Maintenir la sécurité et la disponibilité du site web.</li>
            <li>Détecter les bots, les activités automatisées, le trafic malveillant, les comportements suspects et les accès non autorisés.</li>
            <li>Prévenir le scraping automatisé, les téléchargements excessifs, l&rsquo;extraction non autorisée de contenu, le spam, la fraude, les abus et les usages détournés.</li>
            <li>Appliquer des limites de téléchargement raisonnables, des limites de débit, des restrictions d&rsquo;accès et d&rsquo;autres mesures techniques de protection.</li>
            <li>Protéger le contenu, les services, les utilisateurs, l&rsquo;infrastructure et les droits légaux de KolorPaper.</li>
            <li>Faire respecter nos Conditions d&rsquo;utilisation.</li>
            <li>Respecter les lois, réglementations, obligations légales ou demandes légitimes applicables.</li>
          </ul>
          <p>Nous pouvons utiliser des informations agrégées ou anonymisées à des fins statistiques, analytiques, de sécurité, de recherche et d&rsquo;amélioration du site, dans la mesure permise par la loi applicable.</p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-[#0F0728] dark:text-gray-100 mb-4">4. Cookies et technologies similaires</h2>
          <p>KolorPaper peut utiliser des cookies et des technologies similaires pour faire fonctionner le site web, mémoriser certaines préférences, comprendre l&rsquo;utilisation du site, améliorer les performances, proposer des fonctionnalités pertinentes, assurer la sécurité et prendre en charge les services d&rsquo;analyse ou de publicité.</p>
          <p>Les cookies sont de petits fichiers ou éléments d&rsquo;information stockés sur ou associés à votre navigateur ou appareil.</p>
          <p>Les cookies et technologies similaires utilisés sur ou en lien avec KolorPaper peuvent inclure :</p>
          <ul className="list-disc pl-6 mt-2 space-y-2">
            <li><strong>Cookies essentiels :</strong> Utilisés pour le fonctionnement du site, la sécurité, la gestion du trafic, la prévention de la fraude et des abus, ainsi que d&rsquo;autres finalités techniques nécessaires.</li>
            <li><strong>Cookies de préférence :</strong> Utilisés pour mémoriser des paramètres ou des choix lorsque ces fonctionnalités sont disponibles.</li>
            <li><strong>Cookies d&rsquo;analyse :</strong> Utilisés pour comprendre le trafic du site, les interactions des visiteurs, les performances du contenu et l&rsquo;utilisation du site.</li>
            <li><strong>Cookies publicitaires :</strong> Utilisés par des partenaires publicitaires, le cas échéant, pour afficher, mesurer, limiter ou personnaliser les annonces, sous réserve de la loi applicable et des choix de l&rsquo;utilisateur.</li>
          </ul>
          <p>Certains cookies peuvent être déposés ou traités par des prestataires de services tiers.</p>
          <p>Lorsque la loi applicable l&rsquo;exige, KolorPaper peut demander votre consentement avant d&rsquo;utiliser des cookies non essentiels ou des technologies similaires.</p>
          <p>Vous pouvez gérer vos préférences en matière de cookies via un outil de consentement disponible ou via les paramètres de votre navigateur. Le blocage ou la suppression de certains cookies peut affecter certaines fonctionnalités du site web.</p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-[#0F0728] dark:text-gray-100 mb-4">5. Analyse d&rsquo;audience</h2>
          <p>KolorPaper peut utiliser des services d&rsquo;analyse tiers afin de mieux comprendre comment les visiteurs interagissent avec le site web et de mesurer le trafic, les performances, l&rsquo;engagement et l&rsquo;utilisation du contenu.</p>
          <p>Les services d&rsquo;analyse peuvent collecter ou traiter des informations telles que :</p>
          <ul className="list-disc pl-6 mt-2 space-y-2">
            <li>Les pages visitées.</li>
            <li>La localisation approximative.</li>
            <li>Les informations sur l&rsquo;appareil et le navigateur.</li>
            <li>Les sites web ou moteurs de recherche de provenance.</li>
            <li>Les interactions sur le site web.</li>
            <li>La durée des visites.</li>
            <li>Les identifiants techniques.</li>
            <li>Les données provenant de cookies ou de technologies similaires.</li>
          </ul>
          <p>Les informations d&rsquo;analyse peuvent être utilisées pour améliorer le contenu, l&rsquo;organisation, les performances, l&rsquo;accessibilité et l&rsquo;expérience utilisateur du site.</p>
          <p>Lorsque la loi applicable l&rsquo;exige, les technologies d&rsquo;analyse qui ne sont pas strictement nécessaires ne seront utilisées qu&rsquo;après obtention d&rsquo;un consentement approprié.</p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-[#0F0728] dark:text-gray-100 mb-4">6. Publicité</h2>
          <p>KolorPaper peut afficher des publicités fournies par des partenaires publicitaires tiers.</p>
          <p>Les partenaires publicitaires peuvent utiliser des cookies, des technologies similaires, des informations sur l&rsquo;appareil, des identifiants techniques, des informations de localisation approximative ou des informations sur les interactions avec le site web afin de :</p>
          <ul className="list-disc pl-6 mt-2 space-y-2">
            <li>Afficher des publicités.</li>
            <li>Mesurer les performances des publicités.</li>
            <li>Limiter la fréquence d&rsquo;affichage des publicités.</li>
            <li>Détecter les activités publicitaires invalides, frauduleuses ou abusives.</li>
            <li>Fournir des publicités personnalisées ou non personnalisées lorsque la loi applicable et les choix de l&rsquo;utilisateur le permettent.</li>
          </ul>
          <p>Lorsque cela est requis, des options peuvent être proposées aux utilisateurs pour accepter, refuser ou gérer certaines technologies publicitaires.</p>
          <p>KolorPaper ne contrôle pas directement tous les cookies, technologies ou pratiques de traitement des données utilisés par les fournisseurs publicitaires tiers. Ces fournisseurs peuvent traiter les informations conformément à leurs propres politiques de confidentialité et obligations légales applicables.</p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-[#0F0728] dark:text-gray-100 mb-4">7. Prestataires de services tiers</h2>
          <p>KolorPaper peut faire appel à des prestataires de services tiers de confiance pour soutenir le fonctionnement et la disponibilité du site web.</p>
          <p>Ces prestataires peuvent nous assister pour des services tels que :</p>
          <ul className="list-disc pl-6 mt-2 space-y-2">
            <li>L&rsquo;hébergement du site web et l&rsquo;infrastructure technique.</li>
            <li>Le stockage de données et les services de base de données.</li>
            <li>Le stockage et la diffusion de contenu.</li>
            <li>Les performances et l&rsquo;optimisation du site web.</li>
            <li>La sécurité et la gestion du trafic.</li>
            <li>La détection de bots et la prévention des abus.</li>
            <li>L&rsquo;analyse et la mesure d&rsquo;audience du site.</li>
            <li>Les services publicitaires.</li>
            <li>Le traitement des formulaires de contact.</li>
            <li>La surveillance des erreurs et l&rsquo;assistance technique.</li>
          </ul>
          <p>Ces prestataires peuvent traiter des informations limitées dans la mesure raisonnablement nécessaire pour fournir des services en notre nom, assurer la sécurité, respecter leurs obligations légales ou fournir leurs propres services le cas échéant.</p>
          <p>Nous encourageons les utilisateurs à consulter les politiques de confidentialité et les contrôles de confidentialité des services tiers concernés lorsque cela est pertinent.</p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-[#0F0728] dark:text-gray-100 mb-4">8. Comment les informations peuvent être partagées</h2>
          <p>KolorPaper ne vend pas d&rsquo;informations personnelles.</p>
          <p>Nous pouvons partager ou autoriser le traitement d&rsquo;informations uniquement lorsque cela est raisonnablement nécessaire à des fins telles que :</p>
          <ul className="list-disc pl-6 mt-2 space-y-2">
            <li>Exploiter, héberger, maintenir, sécuriser et améliorer le site web.</li>
            <li>Fournir les fonctionnalités du site et les services techniques.</li>
            <li>Diffuser du contenu et traiter les requêtes du site web.</li>
            <li>Fournir des services d&rsquo;analyse ou de publicité.</li>
            <li>Prévenir la fraude, le spam, le scraping, les abus automatisés, les menaces de sécurité ou les activités non autorisées.</li>
            <li>Faire respecter nos Conditions d&rsquo;utilisation et protéger nos droits.</li>
            <li>Répondre aux demandes légales, procédures judiciaires, ordonnances de tribunaux ou obligations réglementaires.</li>
            <li>Protéger la sécurité, les droits, les biens, les services ou l&rsquo;intégrité de KolorPaper, de ses utilisateurs ou de tiers.</li>
            <li>Réaliser une cession d&rsquo;activité, une fusion, une acquisition, une restructuration ou un transfert d&rsquo;actifs du site web, lorsque la loi applicable le permet.</li>
          </ul>
          <p>Les prestataires de services tiers peuvent traiter les informations selon leurs propres conditions, politiques de confidentialité, obligations légales ou accords conclus avec KolorPaper.</p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-[#0F0728] dark:text-gray-100 mb-4">9. Conservation des données</h2>
          <p>KolorPaper conserve les informations personnelles uniquement pendant la durée raisonnablement nécessaire pour atteindre les objectifs décrits dans la présente Politique de confidentialité, fournir les services demandés, répondre aux communications, assurer la sécurité, résoudre les litiges, faire respecter nos accords et satisfaire aux obligations légales applicables.</p>
          <p>Les durées de conservation peuvent varier en fonction de :</p>
          <ul className="list-disc pl-6 mt-2 space-y-2">
            <li>La nature des informations.</li>
            <li>La finalité pour laquelle elles ont été collectées.</li>
            <li>La nature d&rsquo;une demande ou d&rsquo;une communication.</li>
            <li>Les exigences en matière de sécurité et de prévention des abus.</li>
            <li>Les besoins techniques et opérationnels.</li>
            <li>Les obligations légales ou réglementaires applicables.</li>
          </ul>
          <p>Les journaux techniques, informations de sécurité, données d&rsquo;analyse, enregistrements liés aux téléchargements et données de prévention des abus peuvent être conservés pendant des périodes limitées dans la mesure raisonnablement nécessaire au fonctionnement, à l&rsquo;analyse, à la sécurité, à la prévention de la fraude et des abus ainsi qu&rsquo;à l&rsquo;application de nos règles.</p>
          <p>Les informations peuvent être supprimées, anonymisées ou agrégées lorsqu&rsquo;elles ne sont plus raisonnablement nécessaires, sous réserve de la loi applicable et des besoins opérationnels légitimes.</p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-[#0F0728] dark:text-gray-100 mb-4">10. Sécurité des données</h2>
          <p>KolorPaper met en œuvre des mesures techniques, administratives et organisationnelles raisonnables destinées à protéger les informations contre tout accès non autorisé, utilisation abusive, perte, altération, divulgation, destruction ou autre activité non autorisée.</p>
          <p>Ces mesures peuvent inclure des contrôles d&rsquo;accès, la surveillance du trafic, des systèmes de sécurité automatisés, une protection anti-bots, des outils de prévention des abus, des limites de débit, des limites de téléchargement et d&rsquo;autres protections techniques.</p>
          <p>Toutefois, aucun site web, aucune transmission sur Internet, aucun système de stockage électronique ni aucune méthode de sécurité ne peut être garanti comme totalement sécurisé.</p>
          <p>Par conséquent, KolorPaper ne peut garantir la sécurité absolue des informations transmises, traitées ou stockées en lien avec le site web.</p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-[#0F0728] dark:text-gray-100 mb-4">11. Confidentialité des enfants</h2>
          <p>KolorPaper propose des coloriages et des supports créatifs destinés à des utilisateurs d&rsquo;âges variés, notamment les enfants, les familles, les enseignants, les éducateurs et les adultes. Certains contenus sont conçus principalement pour les enfants, tandis que d&rsquo;autres coloriages peuvent convenir aux adolescents, aux adultes ou aux utilisateurs recherchant des dessins plus détaillés et avancés.</p>
          <p>Lorsque des enfants utilisent le site web, les parents, tuteurs légaux, enseignants, accompagnateurs ou autres adultes responsables sont encouragés à assurer une supervision appropriée.</p>
          <p>KolorPaper ne demande ni ne collecte sciemment d&rsquo;informations personnelles directement auprès d&rsquo;enfants de moins de 13 ans, ou en dessous de tout âge minimum supérieur requis par la loi locale applicable, sans autorisation ou consentement approprié lorsque la loi l&rsquo;exige.</p>
          <p>Les utilisateurs ne sont pas tenus de créer un compte ni de fournir d&rsquo;informations personnelles pour parcourir, consulter, télécharger ou imprimer des coloriages.</p>
          <p>Les enfants ne doivent pas soumettre d&rsquo;informations personnelles via les formulaires de contact, par e-mail ou via d&rsquo;autres fonctionnalités de communication sans l&rsquo;implication, la supervision ou l&rsquo;autorisation d&rsquo;un parent ou tuteur légal.</p>
          <p>Les parents, tuteurs, enseignants et autres adultes responsables doivent superviser l&rsquo;utilisation du site par les enfants et les aider à éviter de partager des informations personnelles en ligne.</p>
          <p>Si nous apprenons que des informations personnelles ont été collectées auprès d&rsquo;un enfant d&rsquo;une manière non conforme à la loi applicable, nous prendrons des mesures raisonnables pour supprimer ou traiter ces informations de manière appropriée.</p>
          <p>Si vous êtes parent ou tuteur légal et pensez qu&rsquo;un enfant a fourni des informations personnelles via KolorPaper, veuillez nous contacter via la page de contact afin que nous puissions examiner la situation et prendre les mesures appropriées.</p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-[#0F0728] dark:text-gray-100 mb-4">12. Vos droits et choix en matière de confidentialité</h2>
          <p>Selon votre lieu de résidence et la loi applicable, vous pouvez disposer de certains droits concernant vos informations personnelles.</p>
          <p>Ces droits peuvent notamment inclure la possibilité de :</p>
          <ul className="list-disc pl-6 mt-2 space-y-2">
            <li>Demander l&rsquo;accès aux informations personnelles vous concernant.</li>
            <li>Demander la rectification d&rsquo;informations personnelles inexactes ou incomplètes.</li>
            <li>Demander la suppression de certaines informations personnelles.</li>
            <li>Demander la limitation de certaines activités de traitement.</li>
            <li>Vous opposer à certaines utilisations de vos informations personnelles.</li>
            <li>Retirer votre consentement lorsque le traitement repose sur celui-ci.</li>
            <li>Demander des informations sur la manière dont les informations personnelles sont utilisées ou partagées.</li>
            <li>Gérer certaines préférences relatives aux cookies, à l&rsquo;analyse ou à la publicité.</li>
            <li>Introduire une réclamation auprès d&rsquo;une autorité de protection des données compétente, le cas échéant.</li>
          </ul>
          <p>Ces droits peuvent être soumis à des exceptions légales, à des exigences de vérification et à des limitations prévues par la loi applicable.</p>
          <p>Pour soumettre une demande relative à la confidentialité, veuillez nous contacter via la page de contact en fournissant suffisamment d&rsquo;informations pour nous permettre d&rsquo;identifier et de traiter votre demande.</p>
          <p>Nous pouvons demander des informations raisonnables afin de vérifier la demande et protéger les utilisateurs contre les accès non autorisés ou les demandes frauduleuses.</p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-[#0F0728] dark:text-gray-100 mb-4">13. Traitement et transferts internationaux de données</h2>
          <p>KolorPaper est accessible aux utilisateurs dans différents pays.</p>
          <p>Les informations peuvent être traitées, stockées ou transférées dans des pays autres que celui dans lequel vous vous trouvez, car les prestataires de services et l&rsquo;infrastructure technique du site peuvent opérer à l&rsquo;international.</p>
          <p>Les lois sur la protection des données peuvent varier d&rsquo;un pays à l&rsquo;autre.</p>
          <p>Lorsque la loi applicable l&rsquo;exige, des mesures raisonnables peuvent être mises en place afin d&rsquo;assurer une protection appropriée des informations personnelles transférées ou traitées à l&rsquo;international.</p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-[#0F0728] dark:text-gray-100 mb-4">14. Liens externes</h2>
          <p>KolorPaper peut contenir des liens vers des sites web externes, services, applications ou ressources de tiers.</p>
          <p>Nous ne sommes pas responsables du contenu, de la disponibilité, de la sécurité, des pratiques de confidentialité, des cookies ni des activités de traitement des données des sites web ou services tiers.</p>
          <p>La visite d&rsquo;un site web externe est soumise aux propres conditions et à la politique de confidentialité de ce site.</p>
          <p>Nous encourageons les utilisateurs à consulter les politiques de confidentialité des sites web tiers avant de fournir des informations personnelles.</p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-[#0F0728] dark:text-gray-100 mb-4">15. Modifications de la présente Politique de confidentialité</h2>
          <p>KolorPaper peut réviser, modifier, mettre à jour ou remplacer la présente Politique de confidentialité de temps à autre afin de refléter les évolutions des fonctionnalités du site, des technologies, des services, des exigences légales ou des pratiques de confidentialité.</p>
          <p>Toute modification sera publiée sur cette page avec une date de &laquo; Dernière mise à jour &raquo; actualisée.</p>
          <p>Les modifications prennent effet dès la publication de la Politique de confidentialité révisée, sauf indication contraire ou disposition légale différente.</p>
          <p>Nous encourageons les utilisateurs à consulter régulièrement la présente Politique de confidentialité.</p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-[#0F0728] dark:text-gray-100 mb-4">16. Nous contacter</h2>
          <p>Si vous avez des questions concernant la présente Politique de confidentialité, souhaitez exercer les droits en matière de confidentialité prévus par la loi applicable, estimez que des informations personnelles ont été traitées de manière inappropriée ou souhaitez soumettre une demande liée à la confidentialité, veuillez nous contacter via la <Link href="/fr/contact" className="text-purple-600 hover:text-purple-700 dark:text-purple-400 dark:hover:text-purple-300 underline">page de contact</Link> disponible sur le site KolorPaper ou par e-mail à l&rsquo;adresse <a href="mailto:info@kolorpaper.com" className="text-purple-600 hover:text-purple-700 dark:text-purple-400 dark:hover:text-purple-300 underline">info@kolorpaper.com</a>.</p>
        </section>
      </div>
    </div>
  );
}
