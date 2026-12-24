import { Metadata } from "next";
import Link from "next/link";
import { buildAlternates } from "@/lib/seo";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://kolorpaper.com';

export const metadata: Metadata = {
  title: "Datenschutzerklärung",
  description: "Lies die Datenschutzerklärung von KolorPaper. Erfahre, wie wir deine Daten erheben, verwenden und schützen.",
  alternates: buildAlternates('/privacy-policy', 'de'),
  openGraph: {
    locale: 'de_DE',
    title: 'Datenschutzerklärung',
    description: 'Lies die Datenschutzerklärung von KolorPaper. Erfahre, wie wir deine Daten erheben, verwenden und schützen.',
    url: `${siteUrl}/de/privacy-policy`,
    siteName: 'KolorPaper',
    type: 'website',
  },
  twitter: {
    card: 'summary',
    title: 'Datenschutzerklärung',
    description: 'Lies die Datenschutzerklärung von KolorPaper. Erfahre, wie wir deine Daten erheben, verwenden und schützen.',
  },
};

export default function GermanPrivacyPolicy() {
  return (
    <div className="max-w-[800px] mx-auto px-6 py-20 min-h-[60vh]">
      <h1 className="text-4xl font-black text-[#0F0728] dark:text-gray-100 mb-8">Datenschutzerklärung</h1>
      <div className="prose prose-purple max-w-none text-gray-700 dark:text-gray-300 space-y-6">
        <p>Zuletzt aktualisiert: 14/07/2026</p>
        <p>KolorPaper respektiert deine Privatsphäre und verpflichtet sich, personenbezogene Daten zu schützen sowie transparent darüber zu informieren, wie Daten erhoben, verwendet und verarbeitet werden können, wenn du unsere Website besuchst oder nutzt.</p>
        <p>Diese Datenschutzerklärung erläutert, welche Arten von Daten wir erheben können, wie wir diese Daten verwenden und schützen, unter welchen Umständen Daten durch Drittanbieter verarbeitet werden können und welche Wahlmöglichkeiten und Rechte den Nutzern zustehen können.</p>
        <p>Durch den Zugriff auf oder die Nutzung von KolorPaper bestätigst du, dass du diese Datenschutzerklärung gelesen und verstanden hast.</p>

        <section>
          <h2 className="text-2xl font-bold text-[#0F0728] dark:text-gray-100 mb-4">1. Freiwillig bereitgestellte Informationen</h2>
          <p>Du kannst uns freiwillig personenbezogene Daten zur Verfügung stellen, wenn du:</p>
          <ul className="list-disc pl-6 mt-2 space-y-2">
            <li>Uns über ein Kontaktformular kontaktierst.</li>
            <li>Feedback, Fragen, Anfragen, Meldungen oder sonstige Nachrichten sendest.</li>
            <li>Eine Anfrage zu Urheberrechten, geistigem Eigentum, Datenschutz oder anderen rechtlichen Angelegenheiten einreichst.</li>
            <li>Über die verfügbaren Kontaktwege mit KolorPaper kommunizierst.</li>
          </ul>
          <p>Die von dir bereitgestellten Daten können Folgendes umfassen:</p>
          <ul className="list-disc pl-6 mt-2 space-y-2">
            <li>Deinen Namen.</li>
            <li>Deine E-Mail-Adresse.</li>
            <li>Den Inhalt deiner Nachricht.</li>
            <li>Alle Dokumente, Links, Informationen oder sonstigen Materialien, die du freiwillig übermittelst.</li>
          </ul>
          <p>Bitte übermittle keine personenbezogenen Daten, die für den Zweck deiner Anfrage nicht erforderlich sind.</p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-[#0F0728] dark:text-gray-100 mb-4">2. Automatisch erhobene Informationen</h2>
          <p>Wenn du auf KolorPaper zugreifst, die Website durchsuchst oder nutzt, können bestimmte technische Daten und Nutzungsdaten automatisch von der Website oder von Dienstleistern, die deren Betrieb unterstützen, erhoben oder verarbeitet werden.</p>
          <p>Diese Informationen können Folgendes umfassen:</p>
          <ul className="list-disc pl-6 mt-2 space-y-2">
            <li>Internetprotokoll-Adresse (IP-Adresse).</li>
            <li>Browsertyp und Browserversion.</li>
            <li>Gerätetyp.</li>
            <li>Betriebssystem.</li>
            <li>Sprache und allgemeine Browsereinstellungen.</li>
            <li>Angesehene oder besuchte Seiten.</li>
            <li>Verweisende Seiten, Websites oder Suchmaschinen.</li>
            <li>Datum, Uhrzeit und ungefähre Dauer der Besuche.</li>
            <li>Allgemeine geografische Informationen, die aus einer IP-Adresse abgeleitet werden, wie Land, Region oder Stadt.</li>
            <li>Website-Interaktionen und Navigationsaktivitäten.</li>
            <li>Download-Anfragen und allgemeine Download-Aktivitäten.</li>
            <li>Anfrage-, Traffic-, Leistungs- und Diagnoseinformationen.</li>
            <li>Fehlerberichte und technische Protokolle.</li>
            <li>Cookie-Kennungen oder ähnliche technische Kennungen.</li>
            <li>Signale zur Sicherheit, Betrugsprävention, Bot-Abwehr und Missbrauchserkennung.</li>
          </ul>
          <p>Diese Informationen helfen uns im Allgemeinen dabei, die Website zu betreiben, zu warten, zu sichern, zu analysieren und zu verbessern. Technische Informationen identifizieren dich nicht zwangsläufig direkt.</p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-[#0F0728] dark:text-gray-100 mb-4">3. Wie wir Informationen verwenden</h2>
          <p>Wir können erhobene oder verarbeitete Informationen für folgende Zwecke verwenden:</p>
          <ul className="list-disc pl-6 mt-2 space-y-2">
            <li>Betrieb, Wartung und Bereitstellung von KolorPaper.</li>
            <li>Auslieferung von Website-Seiten, Bildern, herunterladbaren Materialien und anderen Inhalten.</li>
            <li>Verbesserung der Funktionalität, Leistung, Barrierefreiheit und Benutzerfreundlichkeit der Website.</li>
            <li>Verständnis darüber, wie Besucher die Website nutzen und mit ihr interagieren.</li>
            <li>Analyse des Website-Traffics, der Nutzungsmuster, beliebter Inhalte und der technischen Leistung.</li>
            <li>Beantwortung von Fragen, Feedback, Support-Anfragen und sonstiger Kommunikation.</li>
            <li>Bearbeitung von Urheberrechts-, Markenrechts-, Datenschutz- oder Rechtsanfragen.</li>
            <li>Diagnose technischer Probleme und Behebung von Fehlern.</li>
            <li>Aufrechterhaltung der Sicherheit und Verfügbarkeit der Website.</li>
            <li>Erkennung von Bots, automatisierten Aktivitäten, schädlichem Traffic, verdächtigem Verhalten und unbefugtem Zugriff.</li>
            <li>Verhinderung von automatisiertem Scraping, übermäßigem Herunterladen, unbefugter Inhaltsextraktion, Spam, Betrug, Missbrauch und Fehlgebrauch.</li>
            <li>Anwendung und Durchsetzung angemessener Download-Limits, Rate-Limits, Zugriffsbeschränkungen und anderer technischer Schutzmaßnahmen.</li>
            <li>Schutz der Inhalte, Dienste, Nutzer, Infrastruktur und gesetzlichen Rechte von KolorPaper.</li>
            <li>Durchsetzung unserer Nutzungsbedingungen.</li>
            <li>Einhaltung geltender Gesetze, Vorschriften, rechtlicher Verpflichtungen oder rechtmäßiger behördlicher Anfragen.</li>
          </ul>
          <p>Wir können aggregierte oder anonymisierte Daten für statistische, analytische, sicherheitsbezogene, Forschungs- und Website-Verbesserungszwecke verwenden, soweit dies nach geltendem Recht zulässig ist.</p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-[#0F0728] dark:text-gray-100 mb-4">4. Cookies und ähnliche Technologien</h2>
          <p>KolorPaper kann Cookies und ähnliche Technologien verwenden, um die Website zu betreiben, bestimmte Einstellungen zu speichern, die Website-Nutzung zu verstehen, die Leistung zu verbessern, relevante Funktionen bereitzustellen, die Sicherheit zu gewährleisten und Analyse- oder Werbedienste zu unterstützen.</p>
          <p>Cookies sind kleine Dateien oder Datensätze, die in deinem Browser oder auf deinem Gerät gespeichert oder diesem zugeordnet werden.</p>
          <p>Zu den auf oder in Verbindung mit KolorPaper verwendeten Cookies und ähnlichen Technologien können gehören:</p>
          <ul className="list-disc pl-6 mt-2 space-y-2">
            <li><strong>Notwendige Cookies:</strong> Werden für die Funktionalität der Website, Sicherheit, Traffic-Steuerung, Betrugs- und Missbrauchsprävention sowie andere notwendige technische Zwecke verwendet.</li>
            <li><strong>Präferenz-Cookies:</strong> Werden verwendet, um Einstellungen oder Auswahlmöglichkeiten zu speichern, sofern solche Funktionen verfügbar sind.</li>
            <li><strong>Analyse-Cookies:</strong> Werden verwendet, um Website-Traffic, Besucherinteraktionen, Inhaltsleistung und Website-Nutzung zu verstehen.</li>
            <li><strong>Werbe-Cookies:</strong> Werden gegebenenfalls von Werbepartnern verwendet, um Anzeigen anzuzeigen, zu messen, zu begrenzen oder zu personalisieren, vorbehaltlich des geltenden Rechts und der Nutzerauswahl.</li>
          </ul>
          <p>Einige Cookies können von Drittanbietern gesetzt oder verarbeitet werden.</p>
          <p>Soweit gesetzlich vorgeschrieben, kann KolorPaper vor der Verwendung nicht notwendiger Cookies oder ähnlicher Technologien eine Einwilligung einholen.</p>
          <p>Du kannst Cookie-Einstellungen möglicherweise über ein verfügbares Cookie-Einwilligungstool oder über deine Browsereinstellungen verwalten. Das Blockieren oder Löschen bestimmter Cookies kann einige Funktionen der Website beeinträchtigen.</p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-[#0F0728] dark:text-gray-100 mb-4">5. Analyse</h2>
          <p>KolorPaper kann Analysedienste von Drittanbietern verwenden, um besser zu verstehen, wie Besucher mit der Website interagieren, und um Traffic, Leistung, Engagement und Inhaltsnutzung zu messen.</p>
          <p>Analysedienste können unter anderem folgende Informationen erheben oder verarbeiten:</p>
          <ul className="list-disc pl-6 mt-2 space-y-2">
            <li>Besuchte Seiten.</li>
            <li>Ungefährer Standort.</li>
            <li>Geräte- und Browserinformationen.</li>
            <li>Verweisende Websites oder Suchmaschinen.</li>
            <li>Website-Interaktionen.</li>
            <li>Besuchsdauer.</li>
            <li>Technische Kennungen.</li>
            <li>Daten aus Cookies oder ähnlichen Technologien.</li>
          </ul>
          <p>Analyseinformationen können verwendet werden, um Inhalte, Struktur, Leistung, Barrierefreiheit und Benutzerfreundlichkeit der Website zu verbessern.</p>
          <p>Soweit gesetzlich vorgeschrieben, werden Analysetechnologien, die nicht unbedingt erforderlich sind, nur nach Einholung einer entsprechenden Einwilligung verwendet.</p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-[#0F0728] dark:text-gray-100 mb-4">6. Werbung</h2>
          <p>KolorPaper kann Werbeanzeigen anzeigen, die von externen Werbepartnern bereitgestellt werden.</p>
          <p>Werbepartner können Cookies, ähnliche Technologien, Geräteinformationen, technische Kennungen, ungefähre Standortinformationen oder Informationen über Website-Interaktionen verwenden, um:</p>
          <ul className="list-disc pl-6 mt-2 space-y-2">
            <li>Werbeanzeigen anzuzeigen.</li>
            <li>Die Leistung von Werbeanzeigen zu messen.</li>
            <li>Zu begrenzen, wie oft Werbeanzeigen eingeblendet werden.</li>
            <li>Ungültige, betrügerische oder missbräuchliche Werbeaktivitäten zu erkennen.</li>
            <li>Personalisierte oder nicht personalisierte Werbeanzeigen bereitzustellen, sofern dies nach geltendem Recht und den Nutzereinstellungen zulässig ist.</li>
          </ul>
          <p>Soweit erforderlich, können Nutzern Optionen angeboten werden, bestimmte Werbetechnologien zu akzeptieren, abzulehnen oder zu verwalten.</p>
          <p>KolorPaper kontrolliert nicht direkt alle Cookies, Technologien oder Datenverarbeitungspraktiken externer Werbeanbieter. Diese Anbieter können Daten gemäß ihren eigenen Datenschutzrichtlinien und geltenden gesetzlichen Verpflichtungen verarbeiten.</p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-[#0F0728] dark:text-gray-100 mb-4">7. Drittanbieter-Dienstleister</h2>
          <p>KolorPaper kann vertrauenswürdige Drittanbieter einsetzen, um den Betrieb und die Verfügbarkeit der Website zu unterstützen.</p>
          <p>Diese Anbieter können unter anderem bei folgenden Diensten unterstützen:</p>
          <ul className="list-disc pl-6 mt-2 space-y-2">
            <li>Website-Hosting und technische Infrastruktur.</li>
            <li>Datenspeicherung und Datenbankdienste.</li>
            <li>Speicherung und Auslieferung von Inhalten.</li>
            <li>Website-Leistung und -Optimierung.</li>
            <li>Sicherheit und Traffic-Management.</li>
            <li>Bot-Erkennung und Missbrauchsprävention.</li>
            <li>Analyse und Website-Messung.</li>
            <li>Werbedienste.</li>
            <li>Verarbeitung von Kontaktformularen.</li>
            <li>Fehlerüberwachung und technischer Support.</li>
          </ul>
          <p>Diese Anbieter können begrenzte Informationen verarbeiten, soweit dies vernünftigerweise erforderlich ist, um Dienste in unserem Auftrag zu erbringen, die Sicherheit zu gewährleisten, gesetzliche Verpflichtungen zu erfüllen oder gegebenenfalls ihre eigenen Dienste bereitzustellen.</p>
          <p>Wir empfehlen den Nutzern, bei Bedarf die Datenschutzrichtlinien und Datenschutzeinstellungen der jeweiligen Drittanbieterdienste zu prüfen.</p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-[#0F0728] dark:text-gray-100 mb-4">8. Wie Informationen geteilt werden können</h2>
          <p>KolorPaper verkauft keine personenbezogenen Daten.</p>
          <p>Wir können Informationen nur dann weitergeben oder deren Verarbeitung zulassen, wenn dies für Zwecke wie die folgenden vernünftigerweise erforderlich ist:</p>
          <ul className="list-disc pl-6 mt-2 space-y-2">
            <li>Betrieb, Hosting, Wartung, Sicherung und Verbesserung der Website.</li>
            <li>Bereitstellung von Website-Funktionen und technischen Diensten.</li>
            <li>Auslieferung von Inhalten und Verarbeitung von Website-Anfragen.</li>
            <li>Bereitstellung von Analyse- oder Werbediensten.</li>
            <li>Verhinderung von Betrug, Spam, Scraping, automatisiertem Missbrauch, Sicherheitsbedrohungen oder unbefugten Aktivitäten.</li>
            <li>Durchsetzung unserer Nutzungsbedingungen und Schutz unserer Rechte.</li>
            <li>Beantwortung rechtmäßiger Anfragen, Gerichtsverfahren, gerichtlicher Anordnungen oder behördlicher Verpflichtungen.</li>
            <li>Schutz der Sicherheit, Rechte, des Eigentums, der Dienste oder der Integrität von KolorPaper, seinen Nutzern oder Dritten.</li>
            <li>Durchführung einer Unternehmensübertragung, Fusion, Übernahme, Umstrukturierung oder Übertragung von Website-Vermögenswerten, soweit nach geltendem Recht zulässig.</li>
          </ul>
          <p>Drittanbieter können Informationen gemäß ihren eigenen Bedingungen, Datenschutzrichtlinien, gesetzlichen Verpflichtungen oder Vereinbarungen mit KolorPaper verarbeiten.</p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-[#0F0728] dark:text-gray-100 mb-4">9. Datenspeicherung</h2>
          <p>KolorPaper speichert personenbezogene Daten nur so lange, wie es vernünftigerweise erforderlich ist, um die in dieser Datenschutzerklärung beschriebenen Zwecke zu erfüllen, angeforderte Dienste bereitzustellen, auf Mitteilungen zu antworten, die Sicherheit aufrechtzuerhalten, Streitigkeiten beizulegen, Vereinbarungen durchzusetzen und geltende gesetzliche Verpflichtungen zu erfüllen.</p>
          <p>Die Aufbewahrungsfristen können je nach folgenden Faktoren variieren:</p>
          <ul className="list-disc pl-6 mt-2 space-y-2">
            <li>Art der Informationen.</li>
            <li>Zweck, für den sie erhoben wurden.</li>
            <li>Art einer Anfrage oder Kommunikation.</li>
            <li>Anforderungen an Sicherheit und Missbrauchsprävention.</li>
            <li>Technische und betriebliche Erfordernisse.</li>
            <li>Geltende gesetzliche oder behördliche Vorgaben.</li>
          </ul>
          <p>Technische Protokolle, Sicherheitsinformationen, Analysedaten, downloadbezogene Aufzeichnungen und Daten zur Missbrauchsprävention können für begrenzte Zeiträume gespeichert werden, soweit dies für den Betrieb, die Analyse, die Sicherheit, die Betrugs- und Missbrauchsprävention sowie die Durchsetzung vernünftigerweise erforderlich ist.</p>
          <p>Informationen können gelöscht, anonymisiert oder aggregiert werden, wenn sie nicht mehr vernünftigerweise benötigt werden, vorbehaltlich geltenden Rechts und berechtigter betrieblicher Anforderungen.</p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-[#0F0728] dark:text-gray-100 mb-4">10. Datensicherheit</h2>
          <p>KolorPaper setzt angemessene technische, administrative und organisatorische Maßnahmen ein, um Informationen vor unbefugtem Zugriff, Missbrauch, Verlust, Veränderung, Offenlegung, Zerstörung oder sonstigen unbefugten Aktivitäten zu schützen.</p>
          <p>Zu diesen Maßnahmen können Zugriffskontrollen, Traffic-Überwachung, automatisierte Sicherheitssysteme, Bot-Schutz, Werkzeuge zur Missbrauchsprävention, Rate-Limits, Download-Limits und andere technische Schutzvorkehrungen gehören.</p>
          <p>Keine Website, keine Internetübertragung, kein elektronisches Speichersystem und keine Sicherheitsmethode kann jedoch als vollständig sicher garantiert werden.</p>
          <p>Daher kann KolorPaper keine absolute Sicherheit für Informationen garantieren, die an die Website übermittelt, von ihr verarbeitet oder im Zusammenhang mit ihr gespeichert werden.</p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-[#0F0728] dark:text-gray-100 mb-4">11. Datenschutz von Kindern</h2>
          <p>KolorPaper bietet Ausmalbilder und kreative Materialien für Nutzer verschiedener Altersgruppen, darunter Kinder, Familien, Lehrkräfte, Pädagogen und Erwachsene. Einige Inhalte sind vorwiegend für Kinder konzipiert, während andere Ausmalvorlagen für Jugendliche, Erwachsene oder Nutzer geeignet sein können, die detailliertere und anspruchsvollere Ausmalaktivitäten suchen.</p>
          <p>Wenn Kinder die Website nutzen, werden Eltern, Erziehungsberechtigte, Lehrkräfte, Betreuer oder andere verantwortliche Erwachsene ermutigt, eine angemessene Aufsicht zu gewährleisten.</p>
          <p>KolorPaper fordert oder erhebt wissentlich keine personenbezogenen Daten direkt von Kindern unter 13 Jahren oder unter einem höheren gesetzlich vorgeschriebenen Mindestalter ohne entsprechende Genehmigung oder Einwilligung, sofern gesetzlich erforderlich.</p>
          <p>Nutzer müssen kein Konto erstellen und keine personenbezogenen Daten angeben, um Ausmalbilder zu durchsuchen, anzusehen, herunterzuladen oder auszudrucken.</p>
          <p>Kinder sollten ohne Beteiligung, Aufsicht oder Erlaubnis eines Elternteils oder Erziehungsberechtigten keine personenbezogenen Daten über Kontaktformulare, E-Mail oder andere Kommunikationsfunktionen übermitteln.</p>
          <p>Eltern, Erziehungsberechtigte, Lehrkräfte und andere verantwortliche Erwachsene sollten die Nutzung der Website durch Kinder beaufsichtigen und ihnen helfen, keine personenbezogenen Daten online weiterzugeben.</p>
          <p>Wenn wir erfahren, dass personenbezogene Daten eines Kindes auf eine Weise erhoben wurden, die nicht mit dem geltenden Recht vereinbar ist, werden wir angemessene Schritte unternehmen, um diese Daten zu löschen oder ordnungsgemäß zu behandeln.</p>
          <p>Wenn du Elternteil oder Erziehungsberechtigter bist und glaubst, dass ein Kind über KolorPaper personenbezogene Daten angegeben hat, kontaktiere uns bitte über die Kontaktseite, damit wir die Angelegenheit prüfen und geeignete Maßnahmen ergreifen können.</p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-[#0F0728] dark:text-gray-100 mb-4">12. Deine Datenschutzrechte und Wahlmöglichkeiten</h2>
          <p>Je nach deinem Standort und dem geltenden Recht hast du möglicherweise bestimmte Rechte in Bezug auf deine personenbezogenen Daten.</p>
          <p>Diese Rechte können unter anderem die Möglichkeit umfassen:</p>
          <ul className="list-disc pl-6 mt-2 space-y-2">
            <li>Auskunft über die mit dir verbundenen personenbezogenen Daten zu verlangen.</li>
            <li>Die Berichtigung unrichtiger oder unvollständiger personenbezogener Daten zu verlangen.</li>
            <li>Die Löschung bestimmter personenbezogener Daten zu verlangen.</li>
            <li>Die Einschränkung bestimmter Verarbeitungstätigkeiten zu verlangen.</li>
            <li>Bestimmten Verwendungen personenbezogener Daten zu widersprechen.</li>
            <li>Eine Einwilligung zu widerrufen, sofern die Verarbeitung auf einer Einwilligung beruht.</li>
            <li>Informationen darüber anzufordern, wie personenbezogene Daten verwendet oder weitergegeben werden.</li>
            <li>Bestimmte Cookie-, Analyse- oder Werbeeinstellungen zu verwalten.</li>
            <li>Gegebenenfalls eine Beschwerde bei einer zuständigen Datenschutzbehörde einzureichen.</li>
          </ul>
          <p>Diese Rechte können gesetzlichen Ausnahmen, Überprüfungsanforderungen und Einschränkungen nach geltendem Recht unterliegen.</p>
          <p>Um eine datenschutzbezogene Anfrage zu stellen, kontaktiere uns bitte über die Kontaktseite und gib ausreichende Informationen an, damit wir deine Anfrage zuordnen und bearbeiten können.</p>
          <p>Wir können angemessene Informationen zur Verifizierung der Anfrage anfordern, um Nutzer vor unbefugtem Zugriff oder betrügerischen Anfragen zu schützen.</p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-[#0F0728] dark:text-gray-100 mb-4">13. Internationale Datenverarbeitung und -übermittlung</h2>
          <p>KolorPaper steht Nutzern in verschiedenen Ländern zur Verfügung.</p>
          <p>Informationen können in anderen Ländern als dem Land, in dem du dich befindest, verarbeitet, gespeichert oder dorthin übermittelt werden, da Website-Dienstleister und technische Infrastrukturen international betrieben werden können.</p>
          <p>Die Datenschutzgesetze können von Land zu Land unterschiedlich sein.</p>
          <p>Soweit gesetzlich vorgeschrieben, können angemessene Maßnahmen ergriffen werden, um einen geeigneten Schutz für international übermittelte oder verarbeitete personenbezogene Daten zu gewährleisten.</p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-[#0F0728] dark:text-gray-100 mb-4">14. Externe Links</h2>
          <p>KolorPaper kann Links zu externen Websites, Diensten, Anwendungen oder Ressourcen Dritter enthalten.</p>
          <p>Wir sind nicht verantwortlich für den Inhalt, die Verfügbarkeit, die Sicherheit, die Datenschutzpraktiken, die Cookies oder die Datenverarbeitungsaktivitäten externer Websites oder Dienste.</p>
          <p>Der Besuch einer externen Website unterliegt den jeweiligen Nutzungsbedingungen und Datenschutzrichtlinien dieser Website.</p>
          <p>Wir empfehlen den Nutzern, die Datenschutzrichtlinien externer Websites zu prüfen, bevor sie personenbezogene Daten angeben.</p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-[#0F0728] dark:text-gray-100 mb-4">15. Änderungen dieser Datenschutzerklärung</h2>
          <p>KolorPaper kann diese Datenschutzerklärung von Zeit zu Zeit überarbeiten, ändern, aktualisieren oder ersetzen, um Änderungen an Website-Funktionen, Technologien, Diensten, gesetzlichen Anforderungen oder Datenschutzpraktiken widerzuspiegeln.</p>
          <p>Alle Änderungen werden auf dieser Seite mit einem aktualisierten Datum unter &bdquo;Zuletzt aktualisiert&ldquo; veröffentlicht.</p>
          <p>Änderungen treten mit der Veröffentlichung der überarbeiteten Datenschutzerklärung in Kraft, sofern nicht anders angegeben oder gesetzlich vorgeschrieben.</p>
          <p>Wir empfehlen den Nutzern, diese Datenschutzerklärung regelmäßig zu überprüfen.</p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-[#0F0728] dark:text-gray-100 mb-4">16. Kontakt</h2>
          <p>Wenn du Fragen zu dieser Datenschutzerklärung hast, dir nach geltendem Recht zustehende Datenschutzrechte ausüben möchtest, glaubst, dass personenbezogene Daten unsachgemäß behandelt wurden, oder eine datenschutzbezogene Anfrage stellen möchtest, kontaktiere uns bitte über die <Link href="/de/contact" className="text-purple-600 hover:text-purple-700 dark:text-purple-400 dark:hover:text-purple-300 underline">Kontaktseite</Link> auf der KolorPaper-Website oder per E-Mail an <a href="mailto:info@kolorpaper.com" className="text-purple-600 hover:text-purple-700 dark:text-purple-400 dark:hover:text-purple-300 underline">info@kolorpaper.com</a>.</p>
        </section>
      </div>
    </div>
  );
}
