// Original B2 writing challenges for Deutsch Quest.
// Automatic feedback is based on structure, required ideas, connectors and word count.

export const writingPrompts = [
  {
    id: "writing-ai-school",
    title: "Forum Post: KI in der Schule",
    level: "B2",
    type: "forum-post",
    topic: "Technology and education",
    targetWordCount: 150,
    reward: 40,
    timeLimitMinutes: 30,
    situation:
      "In einem Online-Forum wird darüber diskutiert, ob Schülerinnen und Schüler künstliche Intelligenz für Hausaufgaben verwenden dürfen.",
    taskGerman:
      "Schreiben Sie einen Forumsbeitrag zum Thema „Künstliche Intelligenz beim Lernen“.",
    instructions: [
      "Äußern Sie Ihre Meinung zur Nutzung künstlicher Intelligenz beim Lernen.",
      "Nennen Sie mindestens einen Vorteil.",
      "Beschreiben Sie mindestens ein mögliches Problem.",
      "Machen Sie einen konkreten Vorschlag für einen sinnvollen Umgang damit."
    ],
    requiredPoints: [
      {
        id: "opinion",
        label: "State your opinion",
        keywords: [
          "meiner meinung",
          "meines erachtens",
          "aus meiner sicht",
          "ich bin der ansicht",
          "ich finde",
          "ich denke"
        ]
      },
      {
        id: "advantage",
        label: "Give an advantage",
        keywords: [
          "vorteil",
          "hilfreich",
          "unterstützen",
          "schnell",
          "rückmeldung",
          "eigenes tempo",
          "erklären"
        ]
      },
      {
        id: "problem",
        label: "Describe a problem",
        keywords: [
          "nachteil",
          "problem",
          "risiko",
          "fehler",
          "abhängig",
          "zuverlässig",
          "betrug"
        ]
      },
      {
        id: "suggestion",
        label: "Make a suggestion",
        keywords: [
          "vorschlag",
          "sollte",
          "könnte",
          "regeln",
          "sinnvoll",
          "empfehlen",
          "beibringen"
        ]
      }
    ],
    usefulLanguage: [
      "Meines Erachtens ...",
      "Ein wesentlicher Vorteil besteht darin, dass ...",
      "Allerdings darf man nicht übersehen, dass ...",
      "Aus diesem Grund wäre es sinnvoll, ...",
      "Zusammenfassend lässt sich sagen, dass ..."
    ],
    modelAnswer: `Künstliche Intelligenz wird beim Lernen eine immer größere Rolle spielen. Meines Erachtens wäre es deshalb falsch, solche Programme grundsätzlich zu verbieten. Ein wesentlicher Vorteil besteht darin, dass Lernende sofort eine Rückmeldung erhalten und sich schwierige Inhalte mehrmals erklären lassen können. Dadurch können sie in ihrem eigenen Tempo arbeiten.

Allerdings darf man nicht übersehen, dass die Antworten solcher Programme Fehler enthalten können. Außerdem besteht das Risiko, dass Schülerinnen und Schüler ihre Aufgaben nicht mehr selbst bearbeiten und dadurch wichtige Fähigkeiten verlieren. Wer jeden Text automatisch schreiben lässt, verbessert weder seinen Wortschatz noch seine Ausdrucksfähigkeit.

Aus diesem Grund wäre es sinnvoll, klare Regeln für die Nutzung künstlicher Intelligenz einzuführen. Die Programme könnten zum Beispiel zur Ideensuche oder zur Korrektur verwendet werden, während die eigentliche Lösung selbstständig erarbeitet werden muss. Lehrkräfte sollten außerdem zeigen, wie man Ergebnisse kritisch prüft und zuverlässige Quellen erkennt.

Zusammenfassend lässt sich sagen, dass künstliche Intelligenz ein hilfreiches Lernwerkzeug sein kann, sofern sie bewusst und verantwortungsvoll eingesetzt wird.`,
    feedbackTags: ["formal_style", "connectors", "word_order"]
  },
  {
    id: "writing-course-complaint",
    title: "Formelle E-Mail: Beschwerde über einen Sprachkurs",
    level: "B2",
    type: "formal-email",
    topic: "Education and customer service",
    targetWordCount: 150,
    reward: 40,
    timeLimitMinutes: 30,
    situation:
      "Sie haben einen Intensivsprachkurs gebucht. Mehrere Leistungen aus der Kursbeschreibung wurden jedoch nicht angeboten.",
    taskGerman:
      "Schreiben Sie eine formelle E-Mail an die Leitung der Sprachschule.",
    instructions: [
      "Erklären Sie, welchen Kurs Sie gebucht haben.",
      "Beschreiben Sie mindestens zwei konkrete Probleme.",
      "Erklären Sie, welche Folgen die Probleme für Sie hatten.",
      "Fordern Sie eine konkrete Lösung oder Erstattung."
    ],
    requiredPoints: [
      {
        id: "booking",
        label: "Explain the booking",
        keywords: [
          "gebucht",
          "angemeldet",
          "intensivkurs",
          "sprachkurs",
          "kursbeschreibung"
        ]
      },
      {
        id: "problems",
        label: "Describe problems",
        keywords: [
          "problem",
          "ausgefallen",
          "fehlte",
          "nicht angeboten",
          "zu groß",
          "wechselnde lehrkräfte",
          "unterricht"
        ]
      },
      {
        id: "consequences",
        label: "Explain consequences",
        keywords: [
          "dadurch",
          "deshalb",
          "folge",
          "konnte nicht",
          "lernfortschritt",
          "prüfung"
        ]
      },
      {
        id: "request",
        label: "Request a solution",
        keywords: [
          "erstatten",
          "erstattung",
          "rückzahlung",
          "ersatzkurs",
          "bitte sie",
          "lösung",
          "entschädigung"
        ]
      }
    ],
    usefulLanguage: [
      "Sehr geehrte Damen und Herren,",
      "hiermit möchte ich mich über ... beschweren.",
      "Laut Kursbeschreibung sollte ...",
      "Tatsächlich wurde jedoch ...",
      "Ich bitte Sie daher um ...",
      "Mit freundlichen Grüßen"
    ],
    modelAnswer: `Sehr geehrte Damen und Herren,

hiermit möchte ich mich über den B2-Intensivkurs beschweren, den ich im vergangenen Monat bei Ihnen gebucht habe. Laut Kursbeschreibung sollten täglich vier Unterrichtsstunden sowie zwei individuelle Beratungsgespräche angeboten werden.

Tatsächlich sind jedoch mehrere Unterrichtsstunden kurzfristig ausgefallen. Darüber hinaus haben die Lehrkräfte häufig gewechselt, sodass wichtige Themen mehrfach begonnen, aber nicht abgeschlossen wurden. Auch die versprochenen Beratungsgespräche fanden nicht statt.

Diese Probleme hatten erhebliche Folgen für meine Prüfungsvorbereitung. Da ich keine persönliche Rückmeldung zu meinen schriftlichen Aufgaben erhalten habe, konnte ich meine Schwächen nicht gezielt bearbeiten. Außerdem musste ich zusätzlich privaten Unterricht buchen, wodurch weitere Kosten entstanden sind.

Ich bitte Sie daher um eine teilweise Erstattung der Kursgebühr oder um einen kostenlosen Ersatzkurs. Bitte teilen Sie mir innerhalb der nächsten zehn Werktage mit, welche Lösung Sie anbieten können.

Mit freundlichen Grüßen

Alex Berger`,
    feedbackTags: ["formal_email", "formal_style", "connectors"]
  },
  {
    id: "writing-city-traffic",
    title: "Forumsbeitrag: Weniger Autos in der Innenstadt",
    level: "B2",
    type: "forum-post",
    topic: "Environment and city life",
    targetWordCount: 150,
    reward: 40,
    timeLimitMinutes: 30,
    situation:
      "Ihre Stadt plant, den privaten Autoverkehr in der Innenstadt stark einzuschränken.",
    taskGerman:
      "Schreiben Sie einen Forumsbeitrag zum Thema „Autofreie Innenstadt“.",
    instructions: [
      "Äußern Sie Ihre Meinung zum Plan.",
      "Nennen Sie Vorteile für Stadt und Umwelt.",
      "Gehen Sie auf mögliche Nachteile ein.",
      "Schlagen Sie mindestens eine Alternative oder Ergänzung vor."
    ],
    requiredPoints: [
      {
        id: "opinion",
        label: "State your opinion",
        keywords: [
          "meiner meinung",
          "meines erachtens",
          "aus meiner sicht",
          "ich halte",
          "ich finde"
        ]
      },
      {
        id: "advantages",
        label: "Name advantages",
        keywords: [
          "vorteil",
          "luft",
          "lärm",
          "sicher",
          "umwelt",
          "lebensqualität",
          "platz"
        ]
      },
      {
        id: "disadvantages",
        label: "Discuss disadvantages",
        keywords: [
          "nachteil",
          "problem",
          "geschäft",
          "ältere",
          "mobilität",
          "erreichbar",
          "pendler"
        ]
      },
      {
        id: "alternative",
        label: "Suggest an alternative",
        keywords: [
          "alternative",
          "öffentliche verkehrsmittel",
          "bus",
          "bahn",
          "parkplatz",
          "park and ride",
          "sollte",
          "könnte"
        ]
      }
    ],
    usefulLanguage: [
      "Grundsätzlich halte ich den Vorschlag für ...",
      "Einerseits ..., andererseits ...",
      "Ein weiterer Vorteil wäre ...",
      "Dabei muss jedoch berücksichtigt werden, dass ...",
      "Als Alternative könnte die Stadt ..."
    ],
    modelAnswer: `Grundsätzlich halte ich den Plan, den Autoverkehr in der Innenstadt einzuschränken, für sinnvoll. Weniger Autos würden nicht nur die Luftqualität verbessern, sondern auch den Lärm reduzieren. Darüber hinaus könnten bisherige Parkflächen für Bäume, Radwege oder Sitzplätze genutzt werden, was die Lebensqualität erhöhen würde.

Andererseits muss berücksichtigt werden, dass nicht alle Menschen auf das Auto verzichten können. Besonders ältere Personen, Menschen mit Behinderungen und Pendler aus ländlichen Regionen benötigen manchmal eine direkte Verbindung ins Zentrum. Auch kleine Geschäfte befürchten, dass sie weniger Kundschaft erreichen wird.

Meines Erachtens sollte die Stadt das Verbot deshalb schrittweise einführen. Gleichzeitig müssten Busse und Bahnen häufiger fahren und günstiger werden. Sinnvoll wären außerdem Park-and-Ride-Plätze am Stadtrand sowie Ausnahmen für Menschen, die aus gesundheitlichen oder beruflichen Gründen ein Auto benötigen.

Zusammenfassend bin ich für eine weitgehend autofreie Innenstadt, sofern gute Alternativen geschaffen werden. Ein Verbot allein reicht nicht aus; es muss Teil eines durchdachten Verkehrskonzepts sein.`,
    feedbackTags: ["connectors", "formal_style", "environment"]
  }
];

export function getWritingPromptById(id) {
  return writingPrompts.find((prompt) => prompt.id === id) || writingPrompts[0];
}