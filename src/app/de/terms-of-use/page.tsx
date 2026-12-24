import { Metadata } from "next";
import Link from "next/link";
import { buildAlternates } from "@/lib/seo";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://kolorpaper.com';

export const metadata: Metadata = {
  title: "Nutzungsbedingungen",
  description: "Lies die Nutzungsbedingungen von KolorPaper. Informiere dich über die Regeln und Richtlinien zur Nutzung unserer kostenlosen Ausmalbilder zum Ausdrucken.",
  alternates: buildAlternates('/terms-of-use', 'de'),
  openGraph: {
    locale: 'de_DE',
    title: 'Nutzungsbedingungen',
    description: 'Lies die Nutzungsbedingungen von KolorPaper. Informiere dich über die Regeln und Richtlinien zur Nutzung unserer kostenlosen Ausmalbilder zum Ausdrucken.',
    url: `${siteUrl}/de/terms-of-use`,
    siteName: 'KolorPaper',
    type: 'website',
  },
  twitter: {
    card: 'summary',
    title: 'Nutzungsbedingungen',
    description: 'Lies die Nutzungsbedingungen von KolorPaper. Informiere dich über die Regeln und Richtlinien zur Nutzung unserer kostenlosen Ausmalbilder zum Ausdrucken.',
  },
};

export default function GermanTermsOfUse() {
  return (
    <div className="max-w-[800px] mx-auto px-6 py-20 min-h-[60vh]">
      <h1 className="text-4xl font-black text-[#0F0728] dark:text-gray-100 mb-8">Nutzungsbedingungen</h1>
      <div className="prose prose-purple max-w-none text-gray-700 dark:text-gray-300 space-y-6">
        <p>Zuletzt aktualisiert: 14/07/2026</p>
        <p>Willkommen bei KolorPaper. Diese Nutzungsbedingungen regeln deinen Zugriff auf und die Nutzung der KolorPaper-Website einschließlich ihrer Ausmalbilder, Illustrationen, Bilder, herunterladbaren Materialien, schriftlichen Inhalte und sonstigen Ressourcen.</p>
        <p>Durch den Zugriff auf oder die Nutzung von KolorPaper erklärst du dich damit einverstanden, diese Nutzungsbedingungen einzuhalten.</p>

        <section>
          <h2 className="text-2xl font-bold text-[#0F0728] dark:text-gray-100 mb-4">1. Annahme der Bedingungen</h2>
          <p>Durch das Zugreifen, Durchsuchen, Nutzen, Herunterladen oder Ausdrucken von Materialien von KolorPaper bestätigst du, dass du diese Nutzungsbedingungen sowie alle geltenden Gesetze und Vorschriften gelesen, verstanden und als verbindlich anerkannt hast.</p>
          <p>Wenn du mit diesen Bedingungen nicht einverstanden bist, solltest du die Website nicht nutzen und keine Materialien herunterladen.</p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-[#0F0728] dark:text-gray-100 mb-4">2. Lizenz für die private und schulische Nutzung</h2>
          <p>KolorPaper gewährt Nutzern eine eingeschränkte, nicht ausschließliche, nicht übertragbare und widerrufliche Lizenz zum Zugreifen, Herunterladen und Ausdrucken von Ausmalbildern für den persönlichen, familiären, unterrichtlichen und nichtkommerziellen Bildungsgebrauch.</p>
          <p>Eltern, Lehrkräfte, Pädagogen, Betreuer und gemeinnützige Bildungseinrichtungen dürfen mehrere Kopien ausdrucken, wenn dies für die Nutzung durch ihre Kinder, Schüler, Kursteilnehmer oder Bildungsgruppen vernünftigerweise erforderlich ist, sofern die Materialien nicht verkauft, weiterverbreitet, erneut veröffentlicht oder für kommerzielle Zwecke genutzt werden.</p>
          <p>Zu den zulässigen Nutzungen gehören unter anderem:</p>
          <ul className="list-disc pl-6 mt-2 space-y-2">
            <li>Das Ausdrucken von Ausmalbildern für den persönlichen oder familiären Gebrauch.</li>
            <li>Die Verwendung gedruckter Ausmalbilder im Unterricht oder bei nichtkommerziellen Bildungsaktivitäten.</li>
            <li>Das Ausdrucken angemessener Mengen für Schüler, Kinder oder Teilnehmer an gemeinnützigen Bildungsaktivitäten.</li>
            <li>Das Teilen von Links zu Seiten auf der KolorPaper-Website.</li>
          </ul>
          <p>Das Herunterladen oder Ausdrucken von Materialien überträgt kein Eigentum an den Materialien und gewährt Nutzern nicht das Recht, die digitalen oder gedruckten Inhalte weiterzuverbreiten, erneut zu veröffentlichen, zu verkaufen, zu lizenzieren oder kommerziell zu verwerten.</p>
          <p>Alle Rechte, die in diesen Bedingungen nicht ausdrücklich gewährt werden, bleiben KolorPaper vorbehalten.</p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-[#0F0728] dark:text-gray-100 mb-4">3. Unzulässige Nutzungen</h2>
          <p>Sofern keine vorherige schriftliche Genehmigung von KolorPaper eingeholt wurde, ist es Nutzern untersagt:</p>
          <ul className="list-disc pl-6 mt-2 space-y-2">
            <li>Materialien von KolorPaper zu verkaufen, zu lizenzieren, zu vermieten, unterzulizenzieren, zu vertreiben oder kommerziell zu verwerten.</li>
            <li>Bilddateien oder herunterladbare Materialien von KolorPaper zu kopieren, zu vervielfältigen, erneut zu veröffentlichen, hochzuladen, zu hosten, weiterzuverbreiten oder auf einer anderen Website, Anwendung, Plattform, einem öffentlichen Cloud-Speicherdienst, einem Social-Media-Konto, einer digitalen Sammlung oder einem Filesharing-Dienst bereitzustellen.</li>
            <li>Materialien von KolorPaper in zum Verkauf angebotene Produkte einzubinden, einschließlich Malbüchern, druckbaren Paketen, digitalen Downloads, Aktivitätsbüchern, Bildungsprodukten, Merchandise-Artikeln oder Print-on-Demand-Produkten.</li>
            <li>Materialien von KolorPaper zu verwenden, um eine konkurrierende Ausmalbilder-Website, Anwendung, digitale Bibliothek, Bildersammlung oder einen kommerziellen Dienst zu erstellen, zu befüllen, zu unterstützen oder auszubauen.</li>
            <li>Den Namen, das Logo, das Wasserzeichen, den Urheberrechtshinweis oder andere Eigentumskennzeichnungen von KolorPaper zu entfernen, zuzuschneiden, zu verdecken, zu löschen, zu verändern oder zu ersetzen.</li>
            <li>Den Namen, das Logo, das Wasserzeichen oder das Branding einer anderen Person, Website, Firma oder Organisation zu Materialien von KolorPaper hinzuzufügen, sodass fälschlicherweise eine Eigentümerschaft oder Urheberschaft suggeriert wird.</li>
            <li>Eigentum oder Urheberschaft an Materialien von KolorPaper zu beanspruchen oder sie als Originalwerke einer anderen Person, Website, Firma oder Organisation darzustellen.</li>
            <li>Materialien von KolorPaper zum Zweck der Weiterverbreitung, erneuten Veröffentlichung, des Weiterverkaufs oder der kommerziellen Verwertung zu verändern, anzupassen, neu einzufärben, nachzuzeichnen, umzuwandeln oder anderweitig zu bearbeiten.</li>
            <li>Die Materialien für rechtswidrige, irreführende, betrügerische, schädliche oder unbefugte Aktivitäten zu nutzen.</li>
            <li>Materialien von KolorPaper in einer Weise zu verwenden, die fälschlicherweise eine Empfehlung, ein Sponsoring, eine Partnerschaft oder eine Zugehörigkeit zu KolorPaper impliziert.</li>
          </ul>
          <p>Eine Namensnennung, Quellenangabe oder ein Link zu KolorPaper allein gewährt keine Erlaubnis zur Vervielfältigung, zum Hochladen, zur Weiterverbreitung oder zur erneuten Veröffentlichung von Materialien von KolorPaper.</p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-[#0F0728] dark:text-gray-100 mb-4">4. Massen-Downloads, Scraping und Inhaltsextraktion</h2>
          <p>Nutzer dürfen ohne vorherige schriftliche Genehmigung nicht systematisch alle oder einen wesentlichen Teil der Inhalte von KolorPaper kopieren, herunterladen, extrahieren, sammeln, scrapen, crawlen, vervielfältigen, archivieren oder beschaffen.</p>
          <p>Diese Beschränkung gilt unter anderem für:</p>
          <ul className="list-disc pl-6 mt-2 space-y-2">
            <li>Ausmalbilder.</li>
            <li>Farbige Illustrationen.</li>
            <li>Linienzeichnungen.</li>
            <li>Herunterladbare Bilddateien.</li>
            <li>Bearbeitete oder angepasste Illustrationen.</li>
            <li>Bildersammlungen.</li>
            <li>Titel und schriftliche Beschreibungen.</li>
            <li>Tags, Kategorien und Metadaten.</li>
            <li>Seiteninhalte und Website-Struktur.</li>
            <li>Sammlungen, Klassifizierungen und Inhaltsanordnungen.</li>
          </ul>
          <p>Die Verwendung von Bots, Skripten, automatisierten Browsern, Scraping-Software, Download-Managern, KI-Agenten, automatisierten Extraktionssystemen oder ähnlichen Werkzeugen zum Sammeln, Vervielfältigen, Archivieren, erneuten Veröffentlichen, Weiterverbreiten oder Erstellen einer konkurrierenden Sammlung aus Inhalten von KolorPaper ist ohne vorherige schriftliche Genehmigung untersagt.</p>
          <p>Auch das wiederholte oder kumulative Kopieren kleinerer Teile der Website kann als unzulässig angesehen werden, wenn diese Aktivität zur Extraktion, Rekonstruktion, Vervielfältigung, erneuten Veröffentlichung oder Wiederverwendung eines wesentlichen Teils der KolorPaper-Inhaltsbibliothek führt.</p>
          <p>KolorPaper behält sich das Recht vor, als Reaktion auf unbefugtes Scraping, Massen-Downloads, Inhaltsextraktion oder erneute Veröffentlichung den Zugriff einzuschränken oder zu sperren, Downloads zu begrenzen, automatisierte Aktivitäten zu blockieren, den Zugang auszusetzen oder andere geeignete technische oder rechtliche Maßnahmen zu ergreifen.</p>
          <p>Nichts in diesem Abschnitt soll die gewöhnliche Indexierung durch legitime Suchmaschinen zum Zweck der Anzeige und Verlinkung von KolorPaper-Seiten in Suchergebnissen verhindern.</p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-[#0F0728] dark:text-gray-100 mb-4">5. Geistiges Eigentum und Inhaltsrechte</h2>
          <p>Sofern nicht anders angegeben, behält KolorPaper alle nach geltendem Recht bestehenden Rechte und Ansprüche an seiner Website, seinem Branding, seinen Logos, dem Website-Design, den Seitenlayouts, den schriftlichen Inhalten, bearbeiteten Illustrationen, Ausmalbild-Anpassungen, Linienzeichnungs-Aufbereitungen, von Menschen erstellten Änderungen, Bildanordnungen, Titeln, Beschreibungen, Kategorien, Tags, kuratierten Sammlungen sowie an der Auswahl, Organisation, Koordination und Präsentation seiner Inhaltsbibliothek.</p>
          <p>Einige visuelle Materialien können mit Unterstützung von Werkzeugen der künstlichen Intelligenz erstellt oder entwickelt und anschließend von KolorPaper ausgewählt, bearbeitet, modifiziert, verfeinert, angeordnet, in Linienzeichnungen umgewandelt, mit anderen Elementen kombiniert oder in Seitenlayouts integriert worden sein.</p>
          <p>KolorPaper beansprucht Rechte an seinen Inhalten und kreativen Beiträgen nur in dem nach geltendem Recht zulässigen Umfang und beansprucht keine ausschließlichen Rechte an Materialien, die rechtlich nicht schutzfähig sind.</p>
          <p>Die Bearbeitung, Auswahl, Anordnung, Organisation, Kategorisierung, Präsentation und koordinierte Sammlung der auf KolorPaper veröffentlichten Materialien stellen einen erheblichen kreativen, redaktionellen, technischen und organisatorischen Aufwand dar.</p>
          <p>Das Kopieren, Extrahieren, Vervielfältigen, Rekonstruieren, Weiterverbreiten oder erneute Veröffentlichen der gesamten Sammlung oder eines wesentlichen Teils davon ist untersagt, sofern dies nicht ausdrücklich nach diesen Bedingungen gestattet, schriftlich von KolorPaper genehmigt oder anderweitig nach geltendem Recht zulässig ist.</p>
          <p>Die Verfügbarkeit von Inhalten zum kostenlosen Ansehen, Herunterladen oder Ausdrucken macht diese Inhalte nicht gemeinfrei und gewährt keine Erlaubnis zur Weiterverbreitung, erneuten Veröffentlichung, zum Weiterverkauf, zur kommerziellen Verwertung oder zur Beanspruchung von Eigentumsrechten.</p>
          <p>Bestimmte Namen, Charaktere, Marken, Logos oder sonstiges geistiges Eigentum Dritter, auf das auf der Website Bezug genommen wird oder das dargestellt wird, können Eigentum der jeweiligen Rechteinhaber sein.</p>
          <p>KolorPaper beansprucht kein Eigentum am geistigen Eigentum Dritter, und alle derartigen Inhalte unterliegen weiterhin den Rechten ihrer jeweiligen Eigentümer.</p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-[#0F0728] dark:text-gray-100 mb-4">6. Erneute Veröffentlichung, Teilen und Quellenangabe</h2>
          <p>Nutzer sind herzlich eingeladen, Links zu teilen, die Besucher zu Seiten auf der KolorPaper-Website führen.</p>
          <p>Ohne vorherige schriftliche Genehmigung dürfen Nutzer jedoch die ursprünglichen Bilddateien oder herunterladbaren Materialien nicht kopieren, hochladen, hosten, einbetten, weiterverbreiten, erneut veröffentlichen oder über eine andere Website, Anwendung, Plattform, ein Social-Media-Konto, eine öffentliche Sammlung oder ein herunterladbares Archiv verfügbar machen.</p>
          <p>Das Vorhandensein des Namens, Logos, Wasserzeichens oder Brandings von KolorPaper auf einem Bild oder einer Datei gewährt keine Erlaubnis zur erneuten Veröffentlichung, Weiterverbreitung, zum Verkauf oder zur kommerziellen Nutzung dieses Materials.</p>
          <p>Eine Quellenangabe, die Nennung von KolorPaper als Quelle oder die Aufnahme eines Links zur Website ersetzt nicht die Pflicht zur Einholung einer Genehmigung, sofern eine Genehmigung nach diesen Bedingungen erforderlich ist.</p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-[#0F0728] dark:text-gray-100 mb-4">7. Künstliche Intelligenz und Nutzung in Datensätzen</h2>
          <p>Sofern nicht ausdrücklich schriftlich von KolorPaper genehmigt, dürfen Website-Inhalte nicht systematisch kopiert, heruntergeladen, gescrapt, extrahiert, gesammelt oder zusammengestellt werden, um Folgendes zu erstellen, zu trainieren, feinzutunen, zu testen, zu bewerten, zu validieren, zu verbessern oder anzureichern:</p>
          <ul className="list-disc pl-6 mt-2 space-y-2">
            <li>Modelle der künstlichen Intelligenz.</li>
            <li>Systeme des maschinellen Lernens.</li>
            <li>Bildgenerierungsmodelle.</li>
            <li>Computer-Vision-Systeme.</li>
            <li>Trainingsdatensätze.</li>
            <li>Bilddatensätze oder digitale Archive.</li>
            <li>Automatisierte Systeme zur Inhaltserstellung.</li>
            <li>Ähnliche Technologien, Datenbanken oder Dienste.</li>
          </ul>
          <p>Diese Beschränkung gilt nicht für die gewöhnliche Indexierung durch legitime Suchmaschinen zum Zweck der Anzeige, Bewertung und Verlinkung von KolorPaper-Seiten in Suchergebnissen.</p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-[#0F0728] dark:text-gray-100 mb-4">8. Beschwerden wegen Urheberrechts- und Schutzrechtsverletzungen</h2>
          <p>KolorPaper respektiert die Rechte am geistigen Eigentum anderer.</p>
          <p>Wenn du Urheberrechtsinhaber, Markeninhaber, bevollmächtigter Vertreter oder ein anderer Rechteinhaber bist und glaubst, dass auf KolorPaper verfügbare Inhalte deine Rechte am geistigen Eigentum verletzen, kontaktiere uns bitte und gib Folgendes an:</p>
          <ul className="list-disc pl-6 mt-2 space-y-2">
            <li>Deinen vollständigen Namen und deine Kontaktdaten.</li>
            <li>Die genaue Bezeichnung des betroffenen urheberrechtlich geschützten Werks, der Marke oder des sonstigen geistigen Eigentums.</li>
            <li>Einen Nachweis über das Eigentum oder die Befugnis, im Namen des Rechteinhabers zu handeln.</li>
            <li>Die genaue URL oder die genauen URLs der mutmaßlich rechtsverletzenden Inhalte.</li>
            <li>Eine klare Erläuterung der behaupteten Rechtsverletzung.</li>
            <li>Alle weiteren Informationen, die zur Prüfung der Anfrage vernünftigerweise erforderlich sind.</li>
          </ul>
          <p>KolorPaper wird ordnungsgemäß eingereichte Beschwerden prüfen und kann Inhalte bei Bedarf entfernen, einschränken, ändern oder den Zugriff darauf deaktivieren.</p>
          <p>Das Einreichen falscher, irreführender oder missbräuchlicher Schutzrechtsansprüche kann zur Ablehnung der Anfrage führen und nach geltendem Recht rechtliche Konsequenzen nach sich ziehen.</p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-[#0F0728] dark:text-gray-100 mb-4">9. Haftungsausschluss</h2>
          <p>Die auf KolorPaper verfügbaren Materialien und Dienste werden &bdquo;wie besehen&ldquo; und &bdquo;wie verfügbar&ldquo; bereitgestellt.</p>
          <p>Soweit nach geltendem Recht maximal zulässig, übernimmt KolorPaper keine ausdrücklichen oder stillschweigenden Gewährleistungen hinsichtlich:</p>
          <ul className="list-disc pl-6 mt-2 space-y-2">
            <li>Der Richtigkeit, Vollständigkeit, Zuverlässigkeit oder Verfügbarkeit von Website-Inhalten.</li>
            <li>Der Marktgängigkeit.</li>
            <li>Der Eignung für einen bestimmten Zweck.</li>
            <li>Der Nichtverletzung von Rechten Dritter.</li>
            <li>Eines kontinuierlichen, ununterbrochenen, sicheren oder fehlerfreien Betriebs der Website.</li>
            <li>Der Verfügbarkeit eines bestimmten Ausmalbildes, Bildes, einer Datei, Funktion oder eines Dienstes.</li>
          </ul>
          <p>KolorPaper garantiert nicht, dass die Website jederzeit verfügbar oder frei von Fehlern, Unterbrechungen, technischen Problemen, schädlichen Komponenten, Datenverlust oder vorübergehenden Dienststörungen ist.</p>
          <p>Website-Inhalte können jederzeit ohne vorherige Ankündigung geändert, aktualisiert, ersetzt, eingeschränkt oder entfernt werden.</p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-[#0F0728] dark:text-gray-100 mb-4">10. Haftungsbeschränkung</h2>
          <p>Soweit nach geltendem Recht maximal zulässig, haften KolorPaper sowie dessen Eigentümer, Betreiber, Mitwirkende oder Vertreter nicht für direkte, indirekte, zufällige, besondere, Folge- oder sonstige Schäden, die sich ergeben aus:</p>
          <ul className="list-disc pl-6 mt-2 space-y-2">
            <li>Dem Zugriff auf oder der Nutzung der Website.</li>
            <li>Der Unmöglichkeit, auf die Website zuzugreifen oder sie zu nutzen.</li>
            <li>Dem Herunterladen, Ausdrucken oder Verwenden von Website-Materialien.</li>
            <li>Dem Vertrauen auf Website-Inhalte.</li>
            <li>Der vorübergehenden Nichtverfügbarkeit der Website.</li>
            <li>Dem Verlust von Daten, Dateien, Gewinnen, Geschäftsmöglichkeiten oder sonstigen Schäden infolge der Nutzung der Website.</li>
          </ul>
          <p>Einige Rechtsordnungen lassen bestimmte Haftungsbeschränkungen oder -ausschlüsse möglicherweise nicht zu. In solchen Fällen gelten diese Beschränkungen nur im nach geltendem Recht maximal zulässigen Umfang.</p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-[#0F0728] dark:text-gray-100 mb-4">11. Durchsetzung und Beendigung des Zugangs</h2>
          <p>KolorPaper behält sich das Recht vor, den Zugriff auf die Website, ihre Dienste oder ihre Materialien einzuschränken, zu begrenzen, auszusetzen, zu sperren oder zu beenden, wenn hinreichende Hinweise auf Folgendes vorliegen:</p>
          <ul className="list-disc pl-6 mt-2 space-y-2">
            <li>Unbefugte Massen-Downloads.</li>
            <li>Übermäßiges, ungewöhnliches oder automatisiertes Herunterladen.</li>
            <li>Automatisiertes Scraping, Crawling oder Inhaltsextraktion.</li>
            <li>Wiederholte Verstöße gegen diese Bedingungen.</li>
            <li>Unbefugte Weiterverbreitung oder erneute Veröffentlichung.</li>
            <li>Kommerzielle Verwertung von Website-Materialien.</li>
            <li>Versuche, technische Beschränkungen oder Sicherheitsmaßnahmen zu umgehen, zu deaktivieren, zu stören oder auszuhebeln.</li>
            <li>Aktivitäten, die KolorPaper, seinen Nutzern, Diensten, seiner Infrastruktur oder seiner Inhaltsbibliothek schaden könnten.</li>
          </ul>
          <p>KolorPaper kann angemessene Download-Limits, Rate-Limits, Zugriffsbeschränkungen, automatisierte Missbrauchspräventionssysteme, Bot-Schutzmaßnahmen, Traffic-Kontrollen oder andere technische Maßnahmen anwenden, um die Website zu schützen, die Dienstverfügbarkeit aufrechtzuerhalten, einen fairen Zugang zu gewährleisten und übermäßiges, automatisiertes, missbräuchliches oder unbefugtes Herunterladen zu verhindern.</p>
          <p>Download-Limits und andere technische Beschränkungen können im Laufe der Zeit je nach Website-Nutzung, Sicherheitsanforderungen, Dienstverfügbarkeit, technischen Erwägungen oder Missbrauchsverdacht variieren oder angepasst werden.</p>
          <p>Nutzer dürfen Download-Limits, Rate-Limits, Zugriffskontrollen, Bot-Schutzsysteme, automatisierte Missbrauchspräventionssysteme, Sicherheitsfunktionen oder andere von KolorPaper implementierte technische Schutzmaßnahmen nicht umgehen, deaktivieren, stören, außer Kraft setzen oder zu umgehen versuchen.</p>
          <p>Nutzer dürfen keine Bots, Skripte, automatisierten Browser, Download-Automatisierungstools, Proxy-Netzwerke, Kontorotation oder andere Methoden verwenden, um Download-Beschränkungen zu umgehen, automatisierte Aktivitäten zu verschleiern oder Inhalte über die von KolorPaper vorgesehenen Grenzen oder Berechtigungen hinaus zu beziehen.</p>
          <p>KolorPaper kann angemessene technische, administrative oder rechtliche Maßnahmen ergreifen, um seine Website, Dienste, Inhalte, Infrastruktur und Rechte zu schützen.</p>
          <p>Jede Einschränkung, Aussetzung oder Sperrung des Zugangs kann je nach Art, Häufigkeit und Schwere der Aktivität vorübergehend oder dauerhaft erfolgen.</p>
          <p>Nichts in diesem Abschnitt soll das gewöhnliche Durchsuchen der Website, die zulässige private oder schulische Nutzung oder die legitime Suchmaschinenindexierung zum Zweck der Anzeige und Verlinkung von KolorPaper-Seiten in Suchergebnissen einschränken.</p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-[#0F0728] dark:text-gray-100 mb-4">12. Überarbeitungen und Änderungen</h2>
          <p>KolorPaper kann diese Nutzungsbedingungen jederzeit überarbeiten, ändern, aktualisieren oder ersetzen.</p>
          <p>Alle Änderungen treten mit der Veröffentlichung der aktualisierten Bedingungen auf dieser Seite in Kraft, sofern nicht anders angegeben.</p>
          <p>Das Datum unter &bdquo;Zuletzt aktualisiert&ldquo; oben auf dieser Seite gibt an, wann die Bedingungen zuletzt überarbeitet wurden.</p>
          <p>Durch den fortgesetzten Zugriff auf oder die Nutzung von KolorPaper nach der Veröffentlichung von Änderungen erklärst du dich mit der jeweils aktuellen Fassung dieser Bedingungen einverstanden.</p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-[#0F0728] dark:text-gray-100 mb-4">13. Anwendbares Recht</h2>
          <p>Diese Bedingungen unterliegen den geltenden Gesetzen Tunesiens und sind in Übereinstimmung mit diesen auszulegen, unter Ausschluss der Grundsätze des internationalen Privatrechts.</p>
          <p>Alle Streitigkeiten im Zusammenhang mit diesen Bedingungen, der Nutzung von KolorPaper oder den Materialien der Website werden in Übereinstimmung mit dem geltenden Recht behandelt.</p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-[#0F0728] dark:text-gray-100 mb-4">14. Salvatorische Klausel</h2>
          <p>Sollte eine Bestimmung dieser Bedingungen für ungültig, rechtswidrig oder nicht durchsetzbar befunden werden, wird diese Bestimmung nur im minimal erforderlichen Umfang eingeschränkt oder entfernt.</p>
          <p>Die übrigen Bestimmungen bleiben weiterhin gültig und durchsetzbar.</p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-[#0F0728] dark:text-gray-100 mb-4">15. Kontakt</h2>
          <p>Wenn du Fragen zu diesen Nutzungsbedingungen hast, eine Genehmigung für eine nach diesen Bedingungen nicht ausdrücklich gestattete Nutzung anfragen oder eine Beschwerde wegen Verletzung geistigen Eigentums einreichen möchtest, kontaktiere uns bitte über die <Link href="/de/contact" className="text-purple-600 hover:text-purple-700 dark:text-purple-400 dark:hover:text-purple-300 underline">Kontaktseite</Link> auf der KolorPaper-Website oder per E-Mail an <a href="mailto:info@kolorpaper.com" className="text-purple-600 hover:text-purple-700 dark:text-purple-400 dark:hover:text-purple-300 underline">info@kolorpaper.com</a>.</p>
        </section>
      </div>
    </div>
  );
}
