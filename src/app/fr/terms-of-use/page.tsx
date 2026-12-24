import { Metadata } from "next";
import Link from "next/link";
import { buildAlternates } from "@/lib/seo";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://kolorpaper.com';

export const metadata: Metadata = {
  title: "Conditions d'utilisation",
  description: "Consultez les conditions d'utilisation de KolorPaper. Découvrez les règles et directives relatives à l'utilisation de nos coloriages gratuits à imprimer.",
  alternates: buildAlternates('/terms-of-use', 'fr'),
  openGraph: {
    locale: 'fr_FR',
    title: "Conditions d'utilisation",
    description: "Consultez les conditions d'utilisation de KolorPaper. Découvrez les règles et directives relatives à l'utilisation de nos coloriages gratuits à imprimer.",
    url: `${siteUrl}/fr/terms-of-use`,
    siteName: 'KolorPaper',
    type: 'website',
  },
  twitter: {
    card: 'summary',
    title: "Conditions d'utilisation",
    description: "Consultez les conditions d'utilisation de KolorPaper. Découvrez les règles et directives relatives à l'utilisation de nos coloriages gratuits à imprimer.",
  },
};

export default function FrenchTermsOfUse() {
  return (
    <div className="max-w-[800px] mx-auto px-6 py-20 min-h-[60vh]">
      <h1 className="text-4xl font-black text-[#0F0728] dark:text-gray-100 mb-8">Conditions d&rsquo;utilisation</h1>
      <div className="prose prose-purple max-w-none text-gray-700 dark:text-gray-300 space-y-6">
        <p>Dernière mise à jour : 14/07/2026</p>
        <p>Bienvenue sur KolorPaper. Les présentes Conditions d&rsquo;utilisation régissent votre accès au site web KolorPaper et son utilisation, y compris ses coloriages, illustrations, images, fichiers téléchargeables, contenus écrits et autres ressources.</p>
        <p>En accédant à KolorPaper ou en l&rsquo;utilisant, vous acceptez de respecter les présentes Conditions d&rsquo;utilisation.</p>

        <section>
          <h2 className="text-2xl font-bold text-[#0F0728] dark:text-gray-100 mb-4">1. Acceptation des conditions</h2>
          <p>En accédant au site KolorPaper, en le parcourant, en l&rsquo;utilisant, en téléchargeant ou en imprimant ses contenus, vous reconnaissez avoir lu, compris et accepté d&rsquo;être lié par les présentes Conditions d&rsquo;utilisation ainsi que par toutes les lois et réglementations applicables.</p>
          <p>Si vous n&rsquo;acceptez pas ces Conditions, vous ne devez pas utiliser le site web ni télécharger ses contenus.</p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-[#0F0728] dark:text-gray-100 mb-4">2. Licence d&rsquo;utilisation personnelle et éducative</h2>
          <p>KolorPaper accorde aux utilisateurs une licence limitée, non exclusive, non transférable et révocable permettant d&rsquo;accéder aux coloriages, de les télécharger et de les imprimer pour un usage personnel, familial, scolaire et éducatif non commercial.</p>
          <p>Les parents, enseignants, éducateurs, accompagnateurs et organismes éducatifs à but non lucratif peuvent imprimer plusieurs exemplaires lorsque cela est raisonnablement nécessaire pour leurs enfants, élèves, participants en classe ou groupes éducatifs, à condition que les contenus ne soient pas vendus, redistribués, republiés ou utilisés à des fins commerciales.</p>
          <p>Les utilisations autorisées peuvent inclure :</p>
          <ul className="list-disc pl-6 mt-2 space-y-2">
            <li>L&rsquo;impression de coloriages pour un usage personnel ou familial.</li>
            <li>L&rsquo;utilisation de coloriages imprimés en classe ou dans le cadre d&rsquo;activités éducatives non commerciales.</li>
            <li>L&rsquo;impression de quantités raisonnables pour les élèves, enfants ou participants à des activités éducatives à but non lucratif.</li>
            <li>Le partage de liens vers les pages du site web KolorPaper.</li>
          </ul>
          <p>Le téléchargement ou l&rsquo;impression de contenus ne transfère aucun droit de propriété sur ces contenus et n&rsquo;accorde pas aux utilisateurs le droit de redistribuer, republier, vendre, concéder sous licence ou exploiter commercialement le contenu numérique ou imprimé.</p>
          <p>Tous les droits non expressément accordés en vertu des présentes Conditions sont réservés par KolorPaper.</p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-[#0F0728] dark:text-gray-100 mb-4">3. Utilisations interdites</h2>
          <p>Sauf autorisation écrite préalable obtenue auprès de KolorPaper, il est interdit aux utilisateurs de :</p>
          <ul className="list-disc pl-6 mt-2 space-y-2">
            <li>Vendre, concéder sous licence, louer, sous-licencier, distribuer ou exploiter commercialement les contenus de KolorPaper.</li>
            <li>Copier, reproduire, republier, téléverser, héberger, redistribuer ou mettre à disposition les fichiers d&rsquo;images ou les contenus téléchargeables de KolorPaper sur un autre site web, une application, une plateforme, un service de stockage cloud public, un compte de réseau social, une collection numérique ou un service de partage de fichiers.</li>
            <li>Inclure les contenus de KolorPaper dans des produits proposés à la vente, notamment des livres de coloriage, packs imprimables, téléchargements numériques, cahiers d&rsquo;activités, produits éducatifs, produits dérivés ou articles d&rsquo;impression à la demande.</li>
            <li>Utiliser les contenus de KolorPaper pour créer, alimenter, soutenir ou développer un site web de coloriages concurrent, une application, une bibliothèque numérique, une collection d&rsquo;images ou un service commercial.</li>
            <li>Supprimer, recadrer, masquer, effacer, modifier, couvrir ou remplacer le nom, le logo, le filigrane, la mention de droit d&rsquo;auteur ou toute autre marque de propriété de KolorPaper.</li>
            <li>Ajouter le nom, le logo, le filigrane ou la marque d&rsquo;une autre personne, d&rsquo;un autre site web, d&rsquo;une entreprise ou d&rsquo;une organisation aux contenus de KolorPaper d&rsquo;une manière laissant faussement croire à une propriété ou à une paternité.</li>
            <li>Revendiquer la propriété ou la paternité des contenus de KolorPaper ou les présenter comme des œuvres originales créées par une autre personne, un autre site web, une entreprise ou une organisation.</li>
            <li>Modifier, adapter, recolorer, décalquer, convertir ou altérer de toute autre manière les contenus de KolorPaper à des fins de redistribution, republication, revente ou exploitation commerciale.</li>
            <li>Utiliser les contenus dans le cadre d&rsquo;activités illégales, trompeuses, frauduleuses, nuisibles ou non autorisées.</li>
            <li>Utiliser les contenus de KolorPaper d&rsquo;une manière impliquant faussement un soutien, un parrainage, un partenariat ou une affiliation avec KolorPaper.</li>
          </ul>
          <p>Une attribution, un crédit ou un lien vers KolorPaper n&rsquo;accorde pas à lui seul l&rsquo;autorisation de reproduire, téléverser, redistribuer ou republier les contenus de KolorPaper.</p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-[#0F0728] dark:text-gray-100 mb-4">4. Téléchargement massif, scraping et extraction de contenu</h2>
          <p>Les utilisateurs ne peuvent pas copier, télécharger, extraire, collecter, scraper, explorer (crawler), reproduire, archiver ou obtenir de manière systématique tout ou une partie substantielle du contenu de KolorPaper sans autorisation écrite préalable.</p>
          <p>Cette restriction s&rsquo;applique notamment, sans s&rsquo;y limiter, aux éléments suivants :</p>
          <ul className="list-disc pl-6 mt-2 space-y-2">
            <li>Les coloriages.</li>
            <li>Les illustrations coloriées.</li>
            <li>Les dessins au trait.</li>
            <li>Les fichiers d&rsquo;images téléchargeables.</li>
            <li>Les illustrations retouchées ou adaptées.</li>
            <li>Les collections d&rsquo;images.</li>
            <li>Les titres et descriptions écrites.</li>
            <li>Les mots-clés, catégories et métadonnées.</li>
            <li>Le contenu des pages et l&rsquo;organisation du site web.</li>
            <li>Les collections, classifications et agencements de contenu.</li>
          </ul>
          <p>L&rsquo;utilisation de bots, scripts, navigateurs automatisés, logiciels de scraping, gestionnaires de téléchargement, agents d&rsquo;intelligence artificielle, systèmes d&rsquo;extraction automatisée ou outils similaires pour collecter, reproduire, archiver, republier, redistribuer ou créer une collection concurrente à partir du contenu de KolorPaper est interdite sans autorisation écrite préalable.</p>
          <p>La copie répétée ou cumulative de plus petites portions du site web peut également être considérée comme interdite lorsque cette activité entraîne l&rsquo;extraction, la reconstitution, la duplication, la republication ou la réutilisation d&rsquo;une partie substantielle de la bibliothèque de contenus de KolorPaper.</p>
          <p>KolorPaper se réserve le droit de restreindre ou bloquer l&rsquo;accès, de limiter les téléchargements, de bloquer les activités automatisées, de suspendre l&rsquo;accès ou de prendre toute autre mesure technique ou juridique appropriée en réponse à un scraping non autorisé, un téléchargement massif, une extraction de contenu ou une republication.</p>
          <p>Rien dans la présente section n&rsquo;est destiné à empêcher l&rsquo;indexation ordinaire par des moteurs de recherche légitimes dans le but d&rsquo;afficher et de renvoyer vers les pages de KolorPaper dans les résultats de recherche.</p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-[#0F0728] dark:text-gray-100 mb-4">5. Propriété intellectuelle et droits sur le contenu</h2>
          <p>Sauf indication contraire, KolorPaper conserve tous les droits et intérêts prévus par la loi applicable sur son site web, son image de marque, ses logos, la conception du site, les mises en page, les contenus écrits, les illustrations retouchées, les adaptations de coloriages, la préparation des dessins au trait, les modifications réalisées par des humains, les agencements d&rsquo;images, les titres, descriptions, catégories, mots-clés, collections sélectionnées ainsi que la sélection, l&rsquo;organisation, la coordination et la présentation de sa bibliothèque de contenus.</p>
          <p>Certains contenus visuels peuvent être créés ou développés avec l&rsquo;assistance d&rsquo;outils d&rsquo;intelligence artificielle, puis sélectionnés, édités, modifiés, affinés, agencés, convertis en dessins au trait, combinés à d&rsquo;autres éléments ou intégrés dans des mises en page par KolorPaper.</p>
          <p>KolorPaper ne revendique des droits sur son contenu et ses contributions créatives que dans la mesure permise par la loi applicable et ne revendique aucun droit exclusif sur un matériel qui n&rsquo;est pas légalement susceptible de protection.</p>
          <p>L&rsquo;édition, la sélection, l&rsquo;agencement, l&rsquo;organisation, la catégorisation, la présentation et la collection coordonnée des contenus publiés sur KolorPaper représentent un effort créatif, éditorial, technique et organisationnel substantiel.</p>
          <p>La copie, l&rsquo;extraction, la reproduction, la reconstitution, la redistribution ou la republication de tout ou d&rsquo;une partie substantielle de cette collection sont interdites, sauf autorisation expresse en vertu des présentes Conditions, autorisation écrite de KolorPaper ou autorisation prévue par la loi applicable.</p>
          <p>La mise à disposition de contenus pour une consultation, un téléchargement ou une impression gratuits ne place pas ces contenus dans le domaine public et n&rsquo;accorde aucune autorisation de redistribution, republication, revente, exploitation commerciale ou revendication de propriété.</p>
          <p>Certains noms, personnages, marques, logos ou autres droits de propriété intellectuelle de tiers mentionnés ou représentés sur le site web peuvent appartenir à leurs propriétaires respectifs.</p>
          <p>KolorPaper ne revendique aucun droit de propriété sur la propriété intellectuelle de tiers, et tout contenu de ce type demeure soumis aux droits de ses propriétaires respectifs.</p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-[#0F0728] dark:text-gray-100 mb-4">6. Republication, partage et attribution</h2>
          <p>Les utilisateurs sont invités à partager des liens dirigeant les visiteurs vers les pages du site web KolorPaper.</p>
          <p>Toutefois, sans autorisation écrite préalable, les utilisateurs ne peuvent pas copier, téléverser, héberger, intégrer, redistribuer, republier ou mettre à disposition les fichiers d&rsquo;images originaux ou les contenus téléchargeables via un autre site web, une application, une plateforme, un compte de réseau social, une collection publique ou une archive téléchargeable.</p>
          <p>La présence du nom, du logo, du filigrane ou de la marque KolorPaper sur une image ou un fichier n&rsquo;accorde aucune autorisation de republier, redistribuer, vendre ou utiliser commercialement ce contenu.</p>
          <p>Mentionner KolorPaper comme source, fournir une attribution ou inclure un lien vers le site web ne remplace pas l&rsquo;obligation d&rsquo;obtenir une autorisation lorsque celle-ci est requise en vertu des présentes Conditions.</p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-[#0F0728] dark:text-gray-100 mb-4">7. Intelligence artificielle et utilisation dans des ensembles de données</h2>
          <p>Sauf autorisation écrite expresse de KolorPaper, le contenu du site web ne peut pas être systématiquement copié, téléchargé, scrapé, extrait, collecté ou compilé dans le but de créer, entraîner, affiner, tester, évaluer, valider, améliorer ou enrichir :</p>
          <ul className="list-disc pl-6 mt-2 space-y-2">
            <li>Des modèles d&rsquo;intelligence artificielle.</li>
            <li>Des systèmes d&rsquo;apprentissage automatique (machine learning).</li>
            <li>Des modèles de génération d&rsquo;images.</li>
            <li>Des systèmes de vision par ordinateur.</li>
            <li>Des ensembles de données d&rsquo;entraînement.</li>
            <li>Des bases de données d&rsquo;images ou archives numériques.</li>
            <li>Des systèmes automatisés de génération de contenu.</li>
            <li>Des technologies, bases de données ou services similaires.</li>
          </ul>
          <p>Cette restriction ne s&rsquo;applique pas à l&rsquo;indexation ordinaire effectuée par des moteurs de recherche légitimes dans le but d&rsquo;afficher, classer et renvoyer vers les pages de KolorPaper dans les résultats de recherche.</p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-[#0F0728] dark:text-gray-100 mb-4">8. Plaintes relatives au droit d&rsquo;auteur et à la propriété intellectuelle</h2>
          <p>KolorPaper respecte les droits de propriété intellectuelle d&rsquo;autrui.</p>
          <p>Si vous êtes titulaire de droits d&rsquo;auteur, propriétaire d&rsquo;une marque, représentant autorisé ou autre détenteur de droits et pensez qu&rsquo;un contenu disponible sur KolorPaper porte atteinte à vos droits de propriété intellectuelle, veuillez nous contacter et fournir :</p>
          <ul className="list-disc pl-6 mt-2 space-y-2">
            <li>Votre nom complet et vos coordonnées.</li>
            <li>L&rsquo;identification de l&rsquo;œuvre protégée par le droit d&rsquo;auteur, de la marque ou de tout autre droit de propriété intellectuelle concerné.</li>
            <li>Une preuve de propriété ou d&rsquo;autorisation d&rsquo;agir au nom du titulaire des droits.</li>
            <li>L&rsquo;URL exacte ou les URL exactes du contenu prétendument contrefaisant.</li>
            <li>Une explication claire de l&rsquo;atteinte alléguée.</li>
            <li>Toute information supplémentaire raisonnablement nécessaire pour examiner la demande.</li>
          </ul>
          <p>KolorPaper examinera les plaintes dûment soumises et pourra supprimer, restreindre, modifier ou désactiver l&rsquo;accès au contenu lorsque cela est approprié.</p>
          <p>La soumission de réclamations de propriété intellectuelle fausses, trompeuses ou abusives peut entraîner le rejet de la demande et avoir des conséquences juridiques en vertu de la loi applicable.</p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-[#0F0728] dark:text-gray-100 mb-4">9. Exclusion de garantie</h2>
          <p>Les contenus et services disponibles sur KolorPaper sont fournis &laquo; en l&rsquo;état &raquo; et &laquo; selon leur disponibilité &raquo;.</p>
          <p>Dans toute la mesure permise par la loi applicable, KolorPaper n&rsquo;offre aucune garantie, expresse ou implicite, concernant :</p>
          <ul className="list-disc pl-6 mt-2 space-y-2">
            <li>L&rsquo;exactitude, l&rsquo;exhaustivité, la fiabilité ou la disponibilité du contenu du site web.</li>
            <li>La qualité marchande.</li>
            <li>L&rsquo;adéquation à un usage particulier.</li>
            <li>L&rsquo;absence de contrefaçon.</li>
            <li>Un fonctionnement continu, ininterrompu, sécurisé ou sans erreur du site web.</li>
            <li>La disponibilité d&rsquo;un coloriage, d&rsquo;une image, d&rsquo;un fichier, d&rsquo;une fonctionnalité ou d&rsquo;un service particulier.</li>
          </ul>
          <p>KolorPaper ne garantit pas que le site web sera toujours disponible ni exempt d&rsquo;erreurs, d&rsquo;interruptions, de problèmes techniques, de composants nuisibles, de pertes de données ou de perturbations temporaires de service.</p>
          <p>Le contenu du site web peut être modifié, mis à jour, remplacé, restreint ou supprimé à tout moment sans préavis.</p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-[#0F0728] dark:text-gray-100 mb-4">10. Limitation de responsabilité</h2>
          <p>Dans toute la mesure permise par la loi applicable, KolorPaper ainsi que ses propriétaires, exploitants, contributeurs ou représentants ne sauraient être tenus responsables de tout dommage direct, indirect, accessoire, spécial, consécutif ou autre résultant de :</p>
          <ul className="list-disc pl-6 mt-2 space-y-2">
            <li>L&rsquo;accès au site web ou son utilisation.</li>
            <li>L&rsquo;impossibilité d&rsquo;accéder au site web ou de l&rsquo;utiliser.</li>
            <li>Le téléchargement, l&rsquo;impression ou l&rsquo;utilisation des contenus du site web.</li>
            <li>La confiance accordée au contenu du site web.</li>
            <li>L&rsquo;indisponibilité temporaire du site web.</li>
            <li>La perte de données, de fichiers, de bénéfices, d&rsquo;opportunités ou d&rsquo;autres dommages résultant de l&rsquo;utilisation du site web.</li>
          </ul>
          <p>Certaines juridictions n&rsquo;autorisent pas certaines limitations ou exclusions de responsabilité. Dans ces cas, les présentes limitations s&rsquo;appliquent uniquement dans la mesure maximale permise par la loi applicable.</p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-[#0F0728] dark:text-gray-100 mb-4">11. Application et résiliation de l&rsquo;accès</h2>
          <p>KolorPaper se réserve le droit de restreindre, limiter, suspendre, bloquer ou résilier l&rsquo;accès au site web, à ses services ou à ses contenus lorsqu&rsquo;il existe des preuves raisonnables de :</p>
          <ul className="list-disc pl-6 mt-2 space-y-2">
            <li>Téléchargements massifs non autorisés.</li>
            <li>Téléchargements excessifs, anormaux ou automatisés.</li>
            <li>Scraping, crawling ou extraction automatisée de contenu.</li>
            <li>Violations répétées des présentes Conditions.</li>
            <li>Redistribution ou republication non autorisée.</li>
            <li>Exploitation commerciale des contenus du site web.</li>
            <li>Tentatives de contourner, désactiver, éviter, perturber ou déjouer les restrictions techniques ou mesures de sécurité.</li>
            <li>Activités susceptibles de nuire à KolorPaper, à ses utilisateurs, à ses services, à son infrastructure ou à sa bibliothèque de contenus.</li>
          </ul>
          <p>KolorPaper peut appliquer des limites de téléchargement raisonnables, des limites de débit, des restrictions d&rsquo;accès, des systèmes automatisés de prévention des abus, des protections anti-bots, des contrôles de trafic ou d&rsquo;autres mesures techniques afin de protéger le site web, maintenir la disponibilité du service, assurer un accès équitable et prévenir les téléchargements excessifs, automatisés, abusifs ou non autorisés.</p>
          <p>Les limites de téléchargement et autres restrictions techniques peuvent varier ou être ajustées au fil du temps en fonction de l&rsquo;utilisation du site, des exigences de sécurité, de la disponibilité du service, de considérations techniques ou d&rsquo;abus présumés.</p>
          <p>Les utilisateurs ne doivent pas contourner, désactiver, éviter, perturber, déjouer ou tenter de contourner les limites de téléchargement, limites de débit, contrôles d&rsquo;accès, systèmes anti-bots, systèmes automatisés de prévention des abus, dispositifs de sécurité ou autres mesures de protection technique mis en place par KolorPaper.</p>
          <p>Les utilisateurs ne doivent pas utiliser de bots, scripts, navigateurs automatisés, outils d&rsquo;automatisation de téléchargement, réseaux proxy, rotation de comptes ou d&rsquo;autres méthodes afin d&rsquo;éviter les restrictions de téléchargement, de dissimuler une activité automatisée ou d&rsquo;obtenir du contenu au-delà des limites ou autorisations accordées par KolorPaper.</p>
          <p>KolorPaper peut recourir à des mesures techniques, administratives ou juridiques raisonnables pour protéger son site web, ses services, son contenu, son infrastructure et ses droits.</p>
          <p>Toute restriction, suspension ou blocage d&rsquo;accès peut être temporaire ou permanent selon la nature, la fréquence et la gravité de l&rsquo;activité.</p>
          <p>Rien dans la présente section n&rsquo;est destiné à restreindre la navigation ordinaire sur le site, l&rsquo;utilisation personnelle ou éducative autorisée, ou l&rsquo;indexation légitime par les moteurs de recherche effectuée dans le but d&rsquo;afficher et de renvoyer vers les pages de KolorPaper dans les résultats de recherche.</p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-[#0F0728] dark:text-gray-100 mb-4">12. Révisions et modifications</h2>
          <p>KolorPaper peut réviser, modifier, mettre à jour ou remplacer les présentes Conditions d&rsquo;utilisation à tout moment.</p>
          <p>Toute modification prend effet dès la publication des Conditions mises à jour sur cette page, sauf indication contraire.</p>
          <p>La date de &laquo; Dernière mise à jour &raquo; figurant en haut de cette page indique la date de la révision la plus récente.</p>
          <p>En continuant d&rsquo;accéder à KolorPaper ou de l&rsquo;utiliser après la publication des modifications, vous acceptez d&rsquo;être lié par la version actuelle des présentes Conditions.</p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-[#0F0728] dark:text-gray-100 mb-4">13. Droit applicable</h2>
          <p>Les présentes Conditions sont régies et interprétées conformément aux lois applicables de Tunisie, sans égard aux principes de conflit de lois.</p>
          <p>Tout litige relatif aux présentes Conditions, à l&rsquo;utilisation de KolorPaper ou aux contenus du site web sera traité conformément à la loi applicable.</p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-[#0F0728] dark:text-gray-100 mb-4">14. Divisibilité</h2>
          <p>Si une disposition des présentes Conditions est jugée invalide, illégale ou inapplicable, cette disposition sera limitée ou supprimée uniquement dans la mesure minimale nécessaire.</p>
          <p>Les autres dispositions resteront pleinement valables et applicables.</p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-[#0F0728] dark:text-gray-100 mb-4">15. Contact</h2>
          <p>Si vous avez des questions concernant les présentes Conditions d&rsquo;utilisation, souhaitez demander une autorisation pour une utilisation non expressément permise par les présentes Conditions ou souhaitez soumettre une plainte relative à la propriété intellectuelle, veuillez nous contacter via la <Link href="/fr/contact" className="text-purple-600 hover:text-purple-700 dark:text-purple-400 dark:hover:text-purple-300 underline">page de contact</Link> disponible sur le site KolorPaper, ou par e-mail à l&rsquo;adresse <a href="mailto:info@kolorpaper.com" className="text-purple-600 hover:text-purple-700 dark:text-purple-400 dark:hover:text-purple-300 underline">info@kolorpaper.com</a>.</p>
        </section>
      </div>
    </div>
  );
}
