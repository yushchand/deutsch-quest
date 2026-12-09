// Original B2 reading texts written for Deutsch Quest.
// Each text has a glossary and 5 questions:
// main idea, detail, author opinion, vocabulary in context, inference.

export const READING_TAGS = {
  mainIdea: "reading_main_idea",
  detail: "reading_detail",
  opinion: "author_opinion",
  vocab: "vocab_context",
  inference: "inference"
};

export const readingTexts = [
  {
    id: "reading-homeoffice",
    title: "Homeoffice und Arbeitswelt",
    level: "B2",
    topic: "Work and career",
    difficulty: "medium",
    xpReward: 50,
    context:
      "A commentary about working from home: what employees gain, what they lose, and what the author thinks companies should do.",
    text: `Seit einigen Jahren gehört das Homeoffice für viele Beschäftigte zum Alltag. Was zunächst als Notlösung galt, hat sich in zahlreichen Unternehmen als feste Arbeitsform etabliert. Befürworter betonen vor allem die gewonnene Flexibilität: Wer nicht täglich pendeln muss, spart Zeit und Geld und kann Beruf und Familie leichter miteinander vereinbaren. Zudem berichten viele Angestellte, dass sie zu Hause konzentrierter arbeiten, weil sie seltener durch Gespräche im Großraumbüro unterbrochen werden.

Dennoch ist das Modell keineswegs unumstritten. Kritiker weisen darauf hin, dass die Grenze zwischen Arbeit und Freizeit zunehmend verschwimmt. Wer seinen Laptop am Küchentisch aufklappt, fühlt sich oft auch abends noch verpflichtet, E-Mails zu beantworten. Diese ständige Erreichbarkeit kann auf Dauer zu Erschöpfung führen. Darüber hinaus fehlt vielen der informelle Austausch mit Kolleginnen und Kollegen, der nicht nur das Arbeitsklima verbessert, sondern häufig auch neue Ideen hervorbringt.

Meiner Ansicht nach liegt die Lösung weder im vollständigen Homeoffice noch in der Rückkehr zur strikten Präsenzpflicht. Sinnvoller erscheinen hybride Modelle, bei denen Teams gemeinsam festlegen, an welchen Tagen sie sich im Büro treffen. Entscheidend ist allerdings, dass Unternehmen klare Regeln schaffen, etwa zu Arbeitszeiten und Erreichbarkeit. Nur so kann verhindert werden, dass die Vorteile der Flexibilität durch neue Belastungen wieder aufgehoben werden.`,
    glossary: [
      { word: "die Notlösung", meaning: "stopgap, emergency solution" },
      { word: "sich etablieren", meaning: "to become established" },
      { word: "pendeln", meaning: "to commute" },
      { word: "vereinbaren", meaning: "to reconcile, to combine" },
      { word: "unumstritten", meaning: "undisputed" },
      { word: "verschwimmen", meaning: "to become blurred" },
      { word: "die Erreichbarkeit", meaning: "being reachable, availability" },
      { word: "die Präsenzpflicht", meaning: "obligation to work on site" },
      { word: "aufheben", meaning: "here: to cancel out" }
    ],
    unlockedVocabulary: [
      "die Erreichbarkeit",
      "die Vereinbarkeit",
      "die Erschöpfung",
      "die Belastung"
    ],
    tags: ["work", "reading_b2"],
    questions: [
      {
        id: "rh-q1",
        type: "main idea",
        prompt: "Worum geht es im Text hauptsächlich?",
        options: [
          "Um die Geschichte des Großraumbüros",
          "Um Vor- und Nachteile des Homeoffice und eine mögliche Lösung",
          "Um neue Gesetze zur Präsenzpflicht",
          "Um technische Probleme bei der Arbeit am Laptop"
        ],
        correctAnswer: "Um Vor- und Nachteile des Homeoffice und eine mögliche Lösung",
        explanation:
          "The text first lists advantages, then criticism, and ends with the author's suggestion of hybrid models. That is the main idea.",
        tags: ["reading_main_idea"],
        difficulty: "medium",
        xp: 10
      },
      {
        id: "rh-q2",
        type: "detail",
        prompt: "Warum arbeiten laut Text viele Angestellte zu Hause konzentrierter?",
        options: [
          "Weil sie abends mehr Zeit haben.",
          "Weil ihre Unternehmen sie stärker kontrollieren.",
          "Weil sie bessere Geräte besitzen.",
          "Weil sie seltener durch Gespräche unterbrochen werden."
        ],
        correctAnswer: "Weil sie seltener durch Gespräche unterbrochen werden.",
        explanation:
          "Paragraph 1: '... weil sie seltener durch Gespräche im Großraumbüro unterbrochen werden.'",
        tags: ["reading_detail"],
        difficulty: "easy",
        xp: 5
      },
      {
        id: "rh-q3",
        type: "author opinion",
        prompt: "Welche Position vertritt der Autor?",
        options: [
          "Er bevorzugt hybride Modelle mit klaren Regeln.",
          "Er fordert die vollständige Rückkehr ins Büro.",
          "Er hält das Homeoffice für die beste Lösung für alle.",
          "Er meint, Unternehmen sollten keine Regeln aufstellen."
        ],
        correctAnswer: "Er bevorzugt hybride Modelle mit klaren Regeln.",
        explanation:
          "'Meiner Ansicht nach liegt die Lösung weder im vollständigen Homeoffice noch in der Rückkehr zur strikten Präsenzpflicht.' He recommends hybrid models with clear rules.",
        tags: ["author_opinion"],
        difficulty: "medium",
        xp: 10
      },
      {
        id: "rh-q4",
        type: "vocabulary in context",
        prompt: "Was bedeutet „verschwimmt“ in „die Grenze zwischen Arbeit und Freizeit verschwimmt“?",
        options: [
          "Sie wird gesetzlich festgelegt.",
          "Sie verschwindet sofort ganz.",
          "Sie wird immer undeutlicher.",
          "Sie wird stärker kontrolliert."
        ],
        correctAnswer: "Sie wird immer undeutlicher.",
        explanation:
          "'verschwimmen' means to become blurred. The border between work and free time is still there but harder to see. 'zunehmend' shows a gradual process, not a sudden disappearance.",
        tags: ["vocab_context"],
        difficulty: "medium",
        xp: 10
      },
      {
        id: "rh-q5",
        type: "inference",
        prompt: "Was lässt sich aus dem Text schließen?",
        options: [
          "Homeoffice wird bald überall verboten.",
          "Ohne klare Regeln kann Homeoffice neue Belastungen schaffen.",
          "Informeller Austausch ist im Büro unwichtig.",
          "Pendeln ist für die meisten Menschen gesund."
        ],
        correctAnswer: "Ohne klare Regeln kann Homeoffice neue Belastungen schaffen.",
        explanation:
          "The last sentence implies that without rules, the benefits of flexibility can be cancelled out by new strain. This is never said directly, so you have to infer it.",
        tags: ["inference"],
        difficulty: "hard",
        xp: 15
      }
    ]
  },
  {
    id: "reading-ki-schule",
    title: "Künstliche Intelligenz in der Schule",
    level: "B2",
    topic: "Education",
    difficulty: "hard",
    xpReward: 50,
    context:
      "An opinion piece about AI tools in schools: the opportunities, the risks, and what the author thinks schools should do instead of banning them.",
    text: `Kaum ein Thema wird in Lehrerzimmern derzeit so leidenschaftlich diskutiert wie der Einsatz künstlicher Intelligenz im Unterricht. Programme, die innerhalb von Sekunden Aufsätze verfassen, Rechenwege erklären oder Texte übersetzen, stellen das traditionelle Verständnis von Lernen grundsätzlich infrage. Während manche Lehrkräfte ein generelles Verbot fordern, sehen andere darin eine Chance, den Unterricht individueller zu gestalten.

Tatsächlich bieten solche Anwendungen beachtliche Möglichkeiten. Schülerinnen und Schüler können sich Inhalte in ihrem eigenen Tempo erklären lassen und erhalten unmittelbar Rückmeldung zu ihren Fehlern. Besonders lernschwächere Jugendliche, die sich im Klassenverband oft nicht zu fragen trauen, könnten davon profitieren.

Allerdings birgt die Technik auch erhebliche Risiken. Wer sich Hausaufgaben vollständig von einem Programm erledigen lässt, trainiert weder sein Denkvermögen noch seine Ausdrucksfähigkeit. Hinzu kommt, dass die Antworten keineswegs immer zuverlässig sind: Sie klingen überzeugend, enthalten jedoch mitunter sachliche Fehler. Ohne fundiertes Vorwissen fällt es schwer, solche Fehler zu erkennen.

Ein pauschales Verbot halte ich dennoch für wenig sinnvoll, zumal die Jugendlichen diese Werkzeuge ohnehin außerhalb der Schule nutzen. Vielmehr sollte die Schule ihnen beibringen, kritisch mit den Ergebnissen umzugehen. Prüfungsformate müssten sich zudem stärker auf mündliche Leistungen und eigenständige Begründungen konzentrieren. Nur dann wird künstliche Intelligenz vom bequemen Abkürzungsweg zu einem echten Lernwerkzeug.`,
    glossary: [
      { word: "leidenschaftlich", meaning: "passionately" },
      { word: "infrage stellen", meaning: "to call into question" },
      { word: "die Rückmeldung", meaning: "feedback" },
      { word: "der Klassenverband", meaning: "the class as a group" },
      { word: "bergen (birgt)", meaning: "to contain, to hold (risks, dangers)" },
      { word: "mitunter", meaning: "occasionally, at times" },
      { word: "fundiert", meaning: "well-founded, solid" },
      { word: "pauschal", meaning: "blanket, sweeping" },
      { word: "zumal", meaning: "especially since" },
      { word: "der Abkürzungsweg", meaning: "shortcut" }
    ],
    unlockedVocabulary: [
      "die Künstliche Intelligenz",
      "die Rückmeldung",
      "die Lehrkraft",
      "die Anwendung"
    ],
    tags: ["education", "technology", "reading_b2"],
    questions: [
      {
        id: "rk-q1",
        type: "main idea",
        prompt: "Was ist das zentrale Thema des Textes?",
        options: [
          "Wie man mit KI-Programmen schneller Hausaufgaben erledigt",
          "Warum Lehrkräfte durch KI ersetzt werden",
          "Chancen und Risiken von KI im Unterricht und der richtige Umgang damit",
          "Die technische Entwicklung von Übersetzungsprogrammen"
        ],
        correctAnswer: "Chancen und Risiken von KI im Unterricht und der richtige Umgang damit",
        explanation:
          "The text weighs opportunities (paragraph 2) against risks (paragraph 3) and ends with a recommendation (paragraph 4).",
        tags: ["reading_main_idea"],
        difficulty: "medium",
        xp: 10
      },
      {
        id: "rk-q2",
        type: "detail",
        prompt: "Wer könnte laut Text besonders von KI-Anwendungen profitieren?",
        options: [
          "Lernschwächere Jugendliche, die sich im Unterricht nicht zu fragen trauen",
          "Lehrkräfte, die weniger korrigieren möchten",
          "Sehr gute Schüler, die schneller fertig werden wollen",
          "Eltern, die bei den Hausaufgaben helfen"
        ],
        correctAnswer: "Lernschwächere Jugendliche, die sich im Unterricht nicht zu fragen trauen",
        explanation:
          "Paragraph 2: 'Besonders lernschwächere Jugendliche, die sich im Klassenverband oft nicht zu fragen trauen, könnten davon profitieren.'",
        tags: ["reading_detail"],
        difficulty: "easy",
        xp: 5
      },
      {
        id: "rk-q3",
        type: "author opinion",
        prompt: "Wie steht der Autor zu einem Verbot von KI in der Schule?",
        options: [
          "Er unterstützt ein generelles Verbot.",
          "Er hat dazu keine Meinung.",
          "Er möchte KI nur bei Prüfungen erlauben.",
          "Er lehnt ein pauschales Verbot ab und will kritischen Umgang lehren."
        ],
        correctAnswer: "Er lehnt ein pauschales Verbot ab und will kritischen Umgang lehren.",
        explanation:
          "'Ein pauschales Verbot halte ich dennoch für wenig sinnvoll ... Vielmehr sollte die Schule ihnen beibringen, kritisch mit den Ergebnissen umzugehen.'",
        tags: ["author_opinion"],
        difficulty: "medium",
        xp: 10
      },
      {
        id: "rk-q4",
        type: "vocabulary in context",
        prompt: "„Die Technik birgt erhebliche Risiken.“ Was bedeutet „birgt“ hier?",
        options: [
          "beseitigt",
          "enthält",
          "verringert",
          "versteckt absichtlich"
        ],
        correctAnswer: "enthält",
        explanation:
          "'Risiken bergen' is a fixed, formal phrase meaning 'to contain/carry risks'. It does not mean hiding something on purpose.",
        tags: ["vocab_context"],
        difficulty: "hard",
        xp: 15
      },
      {
        id: "rk-q5",
        type: "inference",
        prompt: "Warum sollten sich Prüfungen laut Text stärker auf mündliche Leistungen konzentrieren?",
        options: [
          "Weil mündliche Prüfungen billiger sind.",
          "Weil Schüler lieber sprechen als schreiben.",
          "Weil schriftliche Aufgaben leicht von Programmen erledigt werden können.",
          "Weil Lehrkräfte keine Aufsätze mehr korrigieren wollen."
        ],
        correctAnswer: "Weil schriftliche Aufgaben leicht von Programmen erledigt werden können.",
        explanation:
          "The text says programs can write essays in seconds. Oral performance and independent reasoning are harder to outsource. You have to connect paragraph 1 and paragraph 4.",
        tags: ["inference"],
        difficulty: "hard",
        xp: 15
      }
    ]
  },
  {
    id: "reading-umwelt-konsum",
    title: "Umweltbewusstsein und Konsum",
    level: "B2",
    topic: "Environment",
    difficulty: "hard",
    xpReward: 50,
    context:
      "A commentary about the gap between people saying they care about the environment and how they actually shop, and who should take responsibility.",
    text: `Umfragen zufolge bezeichnet sich eine deutliche Mehrheit der Deutschen als umweltbewusst. Viele geben an, beim Einkaufen auf Nachhaltigkeit zu achten, Plastik zu vermeiden und regionale Produkte zu bevorzugen. Betrachtet man jedoch das tatsächliche Konsumverhalten, ergibt sich ein widersprüchliches Bild: Der Verbrauch an Kleidung, Elektronik und Flugreisen ist in den vergangenen Jahrzehnten kaum gesunken, in manchen Bereichen sogar gestiegen.

Fachleute sprechen in diesem Zusammenhang von einer Kluft zwischen Einstellung und Verhalten. Die Gründe dafür sind vielfältig. Nachhaltige Produkte sind häufig teurer, und nicht jeder Haushalt kann sich diese Mehrkosten leisten. Außerdem ist die Umweltwirkung eines Produkts für Verbraucher selten erkennbar, da lange Lieferketten und unübersichtliche Siegel eine fundierte Entscheidung erschweren. Nicht zuletzt spielt die Gewohnheit eine Rolle: Wer jahrelang bestimmte Marken kauft, ändert sein Verhalten nur ungern.

Es wäre allerdings zu einfach, die Verantwortung allein dem Einzelnen zuzuschieben. Solange umweltschädliche Produkte billiger sind als umweltfreundliche, wird sich das Kaufverhalten nur langsam ändern. Deshalb sind meines Erachtens auch Politik und Wirtschaft gefordert, etwa durch verbindliche Kennzeichnungen, langlebigere Geräte und finanzielle Anreize. Gleichwohl kann jeder Einzelne einen Beitrag leisten, indem er bewusster und vor allem weniger konsumiert. Denn das nachhaltigste Produkt ist häufig dasjenige, das gar nicht erst gekauft wird.`,
    glossary: [
      { word: "Umfragen zufolge", meaning: "according to surveys" },
      { word: "widersprüchlich", meaning: "contradictory" },
      { word: "die Kluft", meaning: "gap, gulf" },
      { word: "die Einstellung", meaning: "attitude" },
      { word: "die Lieferkette", meaning: "supply chain" },
      { word: "das Siegel", meaning: "label, seal (e.g. eco label)" },
      { word: "zuschieben", meaning: "to shift (blame/responsibility) onto" },
      { word: "meines Erachtens", meaning: "in my opinion (formal)" },
      { word: "verbindlich", meaning: "binding, mandatory" },
      { word: "gleichwohl", meaning: "nevertheless (formal)" }
    ],
    unlockedVocabulary: [
      "die Nachhaltigkeit",
      "die Lieferkette",
      "der Verbrauch",
      "der Anreiz"
    ],
    tags: ["environment", "economy", "reading_b2"],
    questions: [
      {
        id: "ru-q1",
        type: "main idea",
        prompt: "Welche Aussage fasst den Text am besten zusammen?",
        options: [
          "Zwischen umweltbewusster Einstellung und tatsächlichem Konsum besteht eine Lücke.",
          "Die Deutschen kaufen inzwischen nur noch regionale Produkte.",
          "Flugreisen sind in den letzten Jahren deutlich seltener geworden.",
          "Umweltsiegel sind für Verbraucher leicht zu verstehen."
        ],
        correctAnswer: "Zwischen umweltbewusster Einstellung und tatsächlichem Konsum besteht eine Lücke.",
        explanation:
          "The whole text explains the 'Kluft zwischen Einstellung und Verhalten': its causes and possible solutions.",
        tags: ["reading_main_idea"],
        difficulty: "medium",
        xp: 10
      },
      {
        id: "ru-q2",
        type: "detail",
        prompt: "Welcher Grund für diese Lücke wird im Text NICHT genannt?",
        options: [
          "Höhere Preise nachhaltiger Produkte",
          "Unübersichtliche Siegel und lange Lieferketten",
          "Fehlendes Interesse an Umweltthemen",
          "Gewohnheiten beim Einkaufen"
        ],
        correctAnswer: "Fehlendes Interesse an Umweltthemen",
        explanation:
          "Price, labels/supply chains and habit are all named in paragraph 2. A lack of interest is not: the text says most people do describe themselves as environmentally aware.",
        tags: ["reading_detail"],
        difficulty: "hard",
        xp: 15
      },
      {
        id: "ru-q3",
        type: "author opinion",
        prompt: "Wer trägt nach Meinung des Autors Verantwortung?",
        options: [
          "Nur die einzelnen Verbraucher",
          "Nur Politik und Wirtschaft",
          "Niemand, weil sich ohnehin nichts ändert",
          "Politik und Wirtschaft, aber auch jeder Einzelne"
        ],
        correctAnswer: "Politik und Wirtschaft, aber auch jeder Einzelne",
        explanation:
          "'Es wäre zu einfach, die Verantwortung allein dem Einzelnen zuzuschieben ... auch Politik und Wirtschaft gefordert ... Gleichwohl kann jeder Einzelne einen Beitrag leisten.' Watch out for the word 'auch'.",
        tags: ["author_opinion"],
        difficulty: "medium",
        xp: 10
      },
      {
        id: "ru-q4",
        type: "vocabulary in context",
        prompt: "„eine Kluft zwischen Einstellung und Verhalten“: Was bedeutet „Kluft“ hier?",
        options: [
          "eine enge Verbindung",
          "ein großer Unterschied",
          "ein neues Gesetz",
          "eine kurze Pause"
        ],
        correctAnswer: "ein großer Unterschied",
        explanation:
          "Literally a 'Kluft' is a chasm. Figuratively it means a large gap or difference, here between what people think and what they do.",
        tags: ["vocab_context"],
        difficulty: "medium",
        xp: 10
      },
      {
        id: "ru-q5",
        type: "inference",
        prompt: "Was meint der Autor mit dem letzten Satz?",
        options: [
          "Nachhaltige Produkte sollte man möglichst oft kaufen.",
          "Teure Produkte sind immer umweltfreundlicher.",
          "Man sollte nur noch gebrauchte Produkte kaufen.",
          "Weniger zu kaufen ist oft umweltfreundlicher als 'grün' zu kaufen."
        ],
        correctAnswer: "Weniger zu kaufen ist oft umweltfreundlicher als 'grün' zu kaufen.",
        explanation:
          "'Das nachhaltigste Produkt ist häufig dasjenige, das gar nicht erst gekauft wird' means that not buying at all often beats buying an eco product.",
        tags: ["inference"],
        difficulty: "hard",
        xp: 15
      }
    ]
  }
];

export function getReadingById(id) {
  return readingTexts.find((text) => text.id === id) || null;
}

export function getAllReadingIds() {
  return readingTexts.map((text) => text.id);
}