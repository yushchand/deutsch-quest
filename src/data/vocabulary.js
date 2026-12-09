// Original B2 vocabulary for Deutsch Quest: 100 words in 10 topics.
// Fields: id, german, article (null for non-nouns), plural, english, topic, level, exampleGerman.

export const vocabularyTopics = [
  "Work",
  "Education",
  "Technology",
  "Environment",
  "Society",
  "Health",
  "Media",
  "Economy",
  "Abstract nouns",
  "Useful connectors"
];

function w(id, topic, german, article, plural, english, exampleGerman) {
  return { id, topic, german, article, plural, english, exampleGerman, level: "B2" };
}

export const vocabulary = [
  // Work
  w("v-work-01", "Work", "Arbeitsbedingung", "die", "Arbeitsbedingungen", "working condition", "Die Gewerkschaft fordert bessere Arbeitsbedingungen für alle Beschäftigten."),
  w("v-work-02", "Work", "Beschäftigte", "der/die", "Beschäftigten", "employee (adjectival noun)", "Viele Beschäftigte wünschen sich flexiblere Arbeitszeiten."),
  w("v-work-03", "Work", "Erreichbarkeit", "die", null, "availability, being reachable", "Ständige Erreichbarkeit führt bei vielen Menschen zu Stress."),
  w("v-work-04", "Work", "Vereinbarkeit", "die", null, "compatibility, reconciling (e.g. work and family)", "Die Vereinbarkeit von Beruf und Familie ist ein zentrales Thema."),
  w("v-work-05", "Work", "Bewerbungsgespräch", "das", "Bewerbungsgespräche", "job interview", "Im Bewerbungsgespräch wurde sie nach ihren Stärken gefragt."),
  w("v-work-06", "Work", "kündigen", null, null, "to resign, to terminate", "Nach drei Jahren hat er seine Stelle gekündigt."),
  w("v-work-07", "Work", "Weiterbildung", "die", "Weiterbildungen", "further training", "Das Unternehmen bietet seinen Mitarbeitenden regelmäßig Weiterbildungen an."),
  w("v-work-08", "Work", "Belastung", "die", "Belastungen", "strain, burden", "Die hohe Belastung im Pflegeberuf wird oft unterschätzt."),
  w("v-work-09", "Work", "Gehalt", "das", "Gehälter", "salary", "Die Gehälter in dieser Branche sind in den letzten Jahren gestiegen."),
  w("v-work-10", "Work", "sich bewerben um", null, null, "to apply for", "Sie hat sich um eine Stelle im Ausland beworben."),

  // Education
  w("v-edu-01", "Education", "Lehrkraft", "die", "Lehrkräfte", "teacher (formal)", "Viele Lehrkräfte klagen über zu große Klassen."),
  w("v-edu-02", "Education", "Rückmeldung", "die", "Rückmeldungen", "feedback", "Eine schnelle Rückmeldung hilft beim Lernen."),
  w("v-edu-03", "Education", "Bildungssystem", "das", "Bildungssysteme", "education system", "Das deutsche Bildungssystem unterscheidet sich vonLand zu Land."),
  w("v-edu-04", "Education", "Prüfungsvorbereitung", "die", "Prüfungsvorbereitungen", "exam preparation", "Die Prüfungsvorbereitung kostet ihn täglich zwei Stunden."),
  w("v-edu-05", "Education", "Abschluss", "der", "Abschlüsse", "degree, qualification", "Ohne anerkannten Abschluss ist der Berufseinstieg schwierig."),
  w("v-edu-06", "Education", "Kenntnis", "die", "Kenntnisse", "knowledge, skill", "Für diese Stelle sind gute Deutschkenntnisse erforderlich."),
  w("v-edu-07", "Education", "vermitteln", null, null, "to convey, to teach", "Gute Lehrkräfte vermitteln nicht nur Wissen, sondern auch Methoden."),
  w("v-edu-08", "Education", "Lernfortschritt", "der", "Lernfortschritte", "learning progress", "Regelmäßige Tests machen den Lernfortschritt sichtbar."),
  w("v-edu-09", "Education", "Nachhilfe", "die", null, "tutoring", "Immer mehr Eltern bezahlen private Nachhilfe für ihre Kinder."),
  w("v-edu-10", "Education", "sich etwas aneignen", null, null, "to acquire (knowledge)", "Im Selbststudium hat sie sich einen großen Wortschatz angeeignet."),

  // Technology
  w("v-tech-01", "Technology", "Künstliche Intelligenz", "die", null, "artificial intelligence", "Künstliche Intelligenz verändert viele Berufsfelder grundlegend."),
  w("v-tech-02", "Technology", "Anwendung", "die", "Anwendungen", "application, app", "Diese Anwendung erklärt Grammatikregeln mit Beispielen."),
  w("v-tech-03", "Technology", "Datenschutz", "der", null, "data protection", "Beim Einsatz neuer Software spielt der Datenschutz eine große Rolle."),
  w("v-tech-04", "Technology", "Entwicklung", "die", "Entwicklungen", "development", "Die technische Entwicklung schreitet schneller voran als die Gesetzgebung."),
  w("v-tech-05", "Technology", "zuverlässig", null, null, "reliable", "Die Ergebnisse sind nicht immer zuverlässig und sollten geprüft werden."),
  w("v-tech-06", "Technology", "Gerät", "das", "Geräte", "device", "Langlebige Geräte schonen Umwelt und Geldbeutel."),
  w("v-tech-07", "Technology", "Nutzung", "die", null, "use, usage", "Die tägliche Nutzung sozialer Medien hat deutlich zugenommen."),
  w("v-tech-08", "Technology", "ersetzen", null, null, "to replace", "Maschinen können viele Tätigkeiten ersetzen, aber nicht alle."),
  w("v-tech-09", "Technology", "Fortschritt", "der", "Fortschritte", "progress", "Der technische Fortschritt bringt Chancen und Risiken mit sich."),
  w("v-tech-10", "Technology", "Algorithmus", "der", "Algorithmen", "algorithm", "Welche Inhalte wir sehen, entscheiden häufig Algorithmen."),

  // Environment
  w("v-env-01", "Environment", "Nachhaltigkeit", "die", null, "sustainability", "Nachhaltigkeit ist für viele Kunden ein wichtiges Kaufkriterium."),
  w("v-env-02", "Environment", "Klimawandel", "der", null, "climate change", "Der Klimawandel betrifft alle Regionen der Welt."),
  w("v-env-03", "Environment", "Verbrauch", "der", null, "consumption", "Der Verbrauch an Verpackungsmaterial ist weiter gestiegen."),
  w("v-env-04", "Environment", "Lieferkette", "die", "Lieferketten", "supply chain", "Lange Lieferketten erschweren eine faire Produktion."),
  w("v-env-05", "Environment", "umweltschädlich", null, null, "harmful to the environment", "Besonders umweltschädlich sind kurze Flugreisen."),
  w("v-env-06", "Environment", "vermeiden", null, null, "to avoid", "Viele Haushalte versuchen, unnötigen Müll zu vermeiden."),
  w("v-env-07", "Environment", "Anreiz", "der", "Anreize", "incentive", "Finanzielle Anreize können das Verhalten der Verbraucher verändern."),
  w("v-env-08", "Environment", "Ressource", "die", "Ressourcen", "resource", "Wasser ist in vielen Ländern eine knappe Ressource."),
  w("v-env-09", "Environment", "Kennzeichnung", "die", "Kennzeichnungen", "labelling", "Eine verbindliche Kennzeichnung würde den Vergleich erleichtern."),
  w("v-env-10", "Environment", "Auswirkung", "die", "Auswirkungen", "effect, impact", "Die Auswirkungen des Konsums zeigen sich oft erst viel später."),

  // Society
  w("v-soc-01", "Society", "Gesellschaft", "die", "Gesellschaften", "society", "In einer alternden Gesellschaft steigt der Bedarf an Pflegekräften."),
  w("v-soc-02", "Society", "Verantwortung", "die", null, "responsibility", "Die Verantwortung sollte nicht allein dem Einzelnen zugeschoben werden."),
  w("v-soc-03", "Society", "Chancengleichheit", "die", null, "equal opportunity", "Chancengleichheit beginnt bereits im Kindergarten."),
  w("v-soc-04", "Society", "Vorurteil", "das", "Vorurteile", "prejudice", "Vorurteile entstehen oft dort, wo persönliche Erfahrungen fehlen."),
  w("v-soc-05", "Society", "Integration", "die", null, "integration", "Sprachkurse sind ein zentraler Bestandteil der Integration."),
  w("v-soc-06", "Society", "ehrenamtlich", null, null, "voluntary, honorary", "Sie engagiert sich ehrenamtlich in einem Sportverein."),
  w("v-soc-07", "Society", "Kluft", "die", "Klüfte", "gap, divide", "Die Kluft zwischen Einstellung und Verhalten ist erstaunlich groß."),
  w("v-soc-08", "Society", "Zusammenhalt", "der", null, "cohesion, solidarity", "In Krisenzeiten zeigt sich der gesellschaftliche Zusammenhalt."),
  w("v-soc-09", "Society", "benachteiligt", null, null, "disadvantaged", "Benachteiligte Jugendliche brauchen gezielte Unterstützung."),
  w("v-soc-10", "Society", "Maßnahme", "die", "Maßnahmen", "measure, step", "Die Regierung hat mehrere Maßnahmen gegen die Krise beschlossen."),

  // Health
  w("v-health-01", "Health", "Erschöpfung", "die", null, "exhaustion", "Dauerhafte Erschöpfung ist ein ernstes Warnsignal."),
  w("v-health-02", "Health", "Vorsorge", "die", null, "prevention, check-up", "Regelmäßige Vorsorge kann schwere Krankheiten verhindern."),
  w("v-health-03", "Health", "Ernährung", "die", null, "diet, nutrition", "Eine ausgewogene Ernährung wirkt sich positiv auf die Konzentration aus."),
  w("v-health-04", "Health", "Bewegungsmangel", "der", null, "lack of exercise", "Bewegungsmangel gilt als Risikofaktor für viele Erkrankungen."),
  w("v-health-05", "Health", "Behandlung", "die", "Behandlungen", "treatment", "Die Behandlung dauert mehrere Wochen."),
  w("v-health-06", "Health", "sich erholen", null, null, "to recover", "Nach dem Projekt musste er sich erst einmal erholen."),
  w("v-health-07", "Health", "Belastbarkeit", "die", null, "resilience, capacity to cope", "Die psychische Belastbarkeit ist von Mensch zu Mensch verschieden."),
  w("v-health-08", "Health", "Krankenkasse", "die", "Krankenkassen", "health insurance fund", "Die Krankenkasse übernimmt einen Teil der Kosten."),
  w("v-health-09", "Health", "Schlafmangel", "der", null, "lack of sleep", "Schlafmangel verschlechtert sowohl Gedächtnis als auch Laune."),
  w("v-health-10", "Health", "sich auswirken auf", null, null, "to have an effect on", "Stress wirkt sich negativ auf das Immunsystem aus."),

  // Media
  w("v-media-01", "Media", "Berichterstattung", "die", null, "reporting, coverage", "Die Berichterstattung war in diesem Fall sehr einseitig."),
  w("v-media-02", "Media", "Quelle", "die", "Quellen", "source", "Vor dem Teilen sollte man die Quelle sorgfältig prüfen."),
  w("v-media-03", "Media", "Meinungsfreiheit", "die", null, "freedom of opinion", "Die Meinungsfreiheit ist im Grundgesetz verankert."),
  w("v-media-04", "Media", "Schlagzeile", "die", "Schlagzeilen", "headline", "Reißerische Schlagzeilen sollen vor allem Klicks erzeugen."),
  w("v-media-05", "Media", "glaubwürdig", null, null, "credible", "Eine glaubwürdige Quelle nennt Zahlen und Belege."),
  w("v-media-06", "Media", "verbreiten", null, null, "to spread", "Falschmeldungen verbreiten sich in sozialen Netzwerken besonders schnell."),
  w("v-media-07", "Media", "Einfluss", "der", "Einflüsse", "influence", "Der Einfluss sozialer Medien auf Jugendliche wird kontrovers diskutiert."),
  w("v-media-08", "Media", "Unterhaltung", "die", null, "entertainment", "Viele nutzen Streamingdienste vor allem zur Unterhaltung."),
  w("v-media-09", "Media", "kritisch hinterfragen", null, null, "to question critically", "Man sollte Suchergebnisse immer kritisch hinterfragen."),
  w("v-media-10", "Media", "Reichweite", "die", "Reichweiten", "reach", "Ein kurzes Video kann eine enorme Reichweite erzielen."),

  // Economy
  w("v-econ-01", "Economy", "Nachfrage", "die", null, "demand", "Aufgrund der hohen Nachfrage sind die Preise gestiegen."),
  w("v-econ-02", "Economy", "Angebot", "das", "Angebote", "supply, offer", "Das Angebot an günstigen Wohnungen ist stark gesunken."),
  w("v-econ-03", "Economy", "Wettbewerb", "der", null, "competition", "Der internationale Wettbewerb zwingt Firmen zu Investitionen."),
  w("v-econ-04", "Economy", "Umsatz", "der", "Umsätze", "revenue, turnover", "Das Unternehmen konnte seinen Umsatz um zehn Prozent steigern."),
  w("v-econ-05", "Economy", "Mehrkosten", "die", null, "additional costs (plural)", "Nicht jeder Haushalt kann sich diese Mehrkosten leisten."),
  w("v-econ-06", "Economy", "investieren in", null, null, "to invest in", "Die Firma investiert in erneuerbare Energien."),
  w("v-econ-07", "Economy", "Arbeitsmarkt", "der", "Arbeitsmärkte", "labour market", "Der Arbeitsmarkt verlangt heute mehr digitale Kompetenzen."),
  w("v-econ-08", "Economy", "Verbraucher", "der", "Verbraucher", "consumer", "Verbraucher achten zunehmend auf Herkunft und Herstellung."),
  w("v-econ-09", "Economy", "Gewinn", "der", "Gewinne", "profit", "Ein Teil des Gewinns fließt in die Forschung."),
  w("v-econ-10", "Economy", "Krise", "die", "Krisen", "crisis", "In der Krise zeigte sich, wie anfällig lange Lieferketten sind."),

  // Abstract nouns
  w("v-abs-01", "Abstract nouns", "Voraussetzung", "die", "Voraussetzungen", "prerequisite, condition", "Eine wichtige Voraussetzung für Erfolg ist Ausdauer."),
  w("v-abs-02", "Abstract nouns", "Zusammenhang", "der", "Zusammenhänge", "connection, context", "Zwischen Schlaf und Konzentration besteht ein klarer Zusammenhang."),
  w("v-abs-03", "Abstract nouns", "Entscheidung", "die", "Entscheidungen", "decision", "Eine fundierte Entscheidung braucht verlässliche Informationen."),
  w("v-abs-04", "Abstract nouns", "Möglichkeit", "die", "Möglichkeiten", "possibility, option", "Digitale Werkzeuge bieten beachtliche Möglichkeiten."),
  w("v-abs-05", "Abstract nouns", "Bedeutung", "die", "Bedeutungen", "meaning, significance", "Die Bedeutung dieses Begriffs hängt vom Kontext ab."),
  w("v-abs-06", "Abstract nouns", "Absicht", "die", "Absichten", "intention", "Mit dieser Maßnahme verfolgt die Stadt eine klare Absicht."),
  w("v-abs-07", "Abstract nouns", "Ausnahme", "die", "Ausnahmen", "exception", "Diese Regel gilt ohne Ausnahme für alle Teilnehmenden."),
  w("v-abs-08", "Abstract nouns", "Gewohnheit", "die", "Gewohnheiten", "habit", "Alte Gewohnheiten lassen sich nur langsam verändern."),
  w("v-abs-09", "Abstract nouns", "Herausforderung", "die", "Herausforderungen", "challenge", "Die größte Herausforderung besteht darin, dranzubleiben."),
  w("v-abs-10", "Abstract nouns", "Erkenntnis", "die", "Erkenntnisse", "insight, finding", "Neue Erkenntnisse zwingen uns, die These zu überdenken."),

  // Useful connectors
  w("v-conn-01", "Useful connectors", "darüber hinaus", null, null, "moreover, furthermore", "Darüber hinaus spart man Zeit und Fahrtkosten."),
  w("v-conn-02", "Useful connectors", "dennoch", null, null, "nevertheless", "Das Argument klingt überzeugend, dennoch bleiben Zweifel."),
  w("v-conn-03", "Useful connectors", "folglich", null, null, "consequently", "Die Kosten steigen, folglich sinkt die Nachfrage."),
  w("v-conn-04", "Useful connectors", "im Gegensatz dazu", null, null, "in contrast to that", "Im Gegensatz dazu bevorzugen jüngere Befragte flexible Modelle."),
  w("v-conn-05", "Useful connectors", "zusammenfassend", null, null, "in summary", "Zusammenfassend lässt sich sagen, dass beide Seiten Recht haben."),
  w("v-conn-06", "Useful connectors", "meines Erachtens", null, null, "in my opinion (formal)", "Meines Erachtens ist ein Verbot wenig sinnvoll."),
  w("v-conn-07", "Useful connectors", "einerseits ... andererseits", null, null, "on the one hand ... on the other hand", "Einerseits spart man Zeit, andererseits fehlt der persönliche Kontakt."),
  w("v-conn-08", "Useful connectors", "gleichwohl", null, null, "nevertheless (formal)", "Gleichwohl kann jeder Einzelne einen Beitrag leisten."),
  w("v-conn-09", "Useful connectors", "zumal", null, null, "especially since", "Ein Verbot wäre wirkungslos, zumal die Geräte überall verfügbar sind."),
  w("v-conn-10", "Useful connectors", "aus diesem Grund", null, null, "for this reason", "Aus diesem Grund fordern Fachleute klare Regeln.")
];

export function getVocabularyByTopic(topic) {
  if (!topic || topic === "All") return vocabulary;
  return vocabulary.filter((word) => word.topic === topic);
}

export function getWordById(id) {
  return vocabulary.find((word) => word.id === id) || null;
}

export function searchVocabulary(query = "") {
  const needle = query.trim().toLocaleLowerCase("de-DE");
  if (!needle) return vocabulary;

  return vocabulary.filter((word) =>
    `${word.german} ${word.english} ${word.topic} ${word.exampleGerman}`
      .toLocaleLowerCase("de-DE")
      .includes(needle)
  );
}