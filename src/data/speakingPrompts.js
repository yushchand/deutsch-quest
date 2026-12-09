// Original B2 speaking prompts.
// Version 1 uses written rehearsal and a self-assessment checklist.
// Browser speech recognition is intentionally not required.

export const speakingPrompts = [
  {
    id: "speaking-online-learning",
    title: "Online-Lernen oder Präsenzunterricht?",
    level: "B2",
    type: "short-presentation",
    topic: "Education",
    reward: 40,
    preparationMinutes: 3,
    speakingMinutes: 3,
    taskGerman:
      "Halten Sie einen kurzen Vortrag zum Thema „Online-Lernen oder Präsenzunterricht?“. Schreiben Sie zuerst Ihre Sprechvorlage in Stichpunkten oder ganzen Sätzen.",
    structure: [
      "Nennen Sie das Thema und erklären Sie, warum es aktuell ist.",
      "Beschreiben Sie einen Vorteil des Online-Lernens.",
      "Beschreiben Sie einen Vorteil des Präsenzunterrichts.",
      "Nennen Sie ein Beispiel aus Ihrer Erfahrung oder Beobachtung.",
      "Äußern Sie Ihre Meinung und schließen Sie den Vortrag ab."
    ],
    usefulLanguage: [
      "In meinem Vortrag möchte ich über ... sprechen.",
      "Ein wesentlicher Vorteil besteht darin, dass ...",
      "Im Gegensatz dazu ...",
      "Ein Beispiel dafür ist ...",
      "Meiner Meinung nach ...",
      "Zusammenfassend lässt sich sagen, dass ..."
    ],
    modelAnswer: `In meinem Vortrag möchte ich über die Frage sprechen, ob Online-Lernen oder Präsenzunterricht besser ist. Das Thema ist aktuell, weil digitale Kurse inzwischen an vielen Schulen und Universitäten angeboten werden.

Ein wesentlicher Vorteil des Online-Lernens besteht darin, dass man unabhängig vom Ort lernen kann. Außerdem lassen sich Videos und Übungen oft wiederholen. Im Gegensatz dazu ermöglicht der Präsenzunterricht einen direkten Austausch mit Lehrkräften und anderen Lernenden. Fragen können sofort geklärt werden, und viele Menschen können sich in einer Gruppe besser konzentrieren.

Ein Beispiel dafür ist mein Deutschlernen: Online-Materialien helfen mir beim selbstständigen Üben, aber schwierige Grammatik verstehe ich oft schneller, wenn jemand meine Fragen direkt beantwortet.

Meiner Meinung nach ist eine Kombination am sinnvollsten. Digitale Angebote sorgen für Flexibilität, während regelmäßige Treffen Motivation und persönlichen Kontakt bieten. Zusammenfassend lässt sich sagen, dass beide Lernformen Vorteile haben und sich gut ergänzen können.`,
    feedbackTags: ["speaking_structure", "connectors", "opinion"]
  },
  {
    id: "speaking-work-life",
    title: "Arbeit und Freizeit im Gleichgewicht",
    level: "B2",
    type: "short-presentation",
    topic: "Work",
    reward: 40,
    preparationMinutes: 3,
    speakingMinutes: 3,
    taskGerman:
      "Sprechen Sie über das Thema „Work-Life-Balance“. Bereiten Sie eine klare Einleitung, zwei Argumente, ein Beispiel und einen Schluss vor.",
    structure: [
      "Erklären Sie kurz, was Work-Life-Balance bedeutet.",
      "Nennen Sie Ursachen für ein schlechtes Gleichgewicht.",
      "Beschreiben Sie mögliche Folgen.",
      "Geben Sie ein konkretes Beispiel.",
      "Machen Sie Vorschläge und formulieren Sie ein Fazit."
    ],
    usefulLanguage: [
      "Unter Work-Life-Balance versteht man ...",
      "Ein Grund dafür könnte sein, dass ...",
      "Dies kann dazu führen, dass ...",
      "Beispielsweise ...",
      "Arbeitgeber sollten ...",
      "Abschließend möchte ich betonen, dass ..."
    ],
    modelAnswer: `Unter Work-Life-Balance versteht man ein gesundes Gleichgewicht zwischen Beruf und Privatleben. Dieses Gleichgewicht ist wichtig, weil dauerhafte Überlastung sowohl die Gesundheit als auch die Arbeitsleistung beeinträchtigen kann.

Ein Grund für eine schlechte Balance ist die ständige Erreichbarkeit. Viele Beschäftigte beantworten auch nach Feierabend Nachrichten. Darüber hinaus führen Personalmangel und hoher Zeitdruck dazu, dass Überstunden zur Gewohnheit werden. Dies kann zu Schlafmangel, Erschöpfung und Konflikten in der Familie führen.

Beispielsweise kenne ich Menschen, die im Homeoffice länger arbeiten als früher im Büro, weil die Grenze zwischen Arbeit und Freizeit verschwimmt.

Arbeitgeber sollten deshalb klare Regeln zur Erreichbarkeit einführen. Beschäftigte könnten außerdem feste Pausen planen und nach Feierabend berufliche Geräte ausschalten. Abschließend möchte ich betonen, dass eine gute Work-Life-Balance nicht nur Privatsache ist. Auch Unternehmen tragen Verantwortung dafür.`,
    feedbackTags: ["speaking_structure", "work", "connectors"]
  },
  {
    id: "speaking-social-media",
    title: "Soziale Medien: Information oder Ablenkung?",
    level: "B2",
    type: "discussion-statement",
    topic: "Media",
    reward: 40,
    preparationMinutes: 3,
    speakingMinutes: 3,
    taskGerman:
      "Nehmen Sie Stellung zur Aussage: „Soziale Medien informieren uns besser als traditionelle Medien.“",
    structure: [
      "Geben Sie die Aussage mit eigenen Worten wieder.",
      "Nennen Sie ein Argument dafür.",
      "Nennen Sie ein Argument dagegen.",
      "Geben Sie ein konkretes Beispiel.",
      "Formulieren Sie Ihre eigene Position und ein Fazit."
    ],
    usefulLanguage: [
      "Die Aussage behauptet, dass ...",
      "Dafür spricht, dass ...",
      "Dagegen lässt sich einwenden, dass ...",
      "Ein gutes Beispiel dafür ist ...",
      "Aus meiner Sicht ...",
      "Alles in allem ..."
    ],
    modelAnswer: `Die Aussage behauptet, dass soziale Medien eine bessere Informationsquelle als traditionelle Medien seien. Dafür spricht, dass Nachrichten dort sehr schnell verbreitet werden. Außerdem können Menschen direkt von Ereignissen berichten, bevor große Medien darüber informieren.

Dagegen lässt sich jedoch einwenden, dass die Informationen nicht immer geprüft werden. Falsche Behauptungen können sich innerhalb kurzer Zeit verbreiten, weil viele Nutzer nur die Überschrift lesen. Traditionelle Medien arbeiten meistens mit journalistischen Regeln und korrigieren Fehler öffentlich.

Ein gutes Beispiel dafür sind Meldungen während einer Krise. In sozialen Netzwerken findet man zwar schnell aktuelle Hinweise, aber oft auch alte Bilder oder erfundene Zahlen.

Aus meiner Sicht können soziale Medien eine nützliche Ergänzung sein, sofern man die Quelle kritisch prüft und mehrere Berichte vergleicht. Alles in allem informieren sie uns nicht automatisch besser, sondern vor allem schneller.`,
    feedbackTags: ["speaking_structure", "media", "author_opinion"]
  }
];

export function getSpeakingPromptById(id) {
  return speakingPrompts.find((prompt) => prompt.id === id) || speakingPrompts[0];
}