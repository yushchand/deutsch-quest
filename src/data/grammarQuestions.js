// Original Grammar Dungeon questions for Deutsch Quest.
// Content is newly written and uses the supplied grammar PDFs only as curriculum reference.

export const grammarRooms = [
  {
    id: "room-connectors",
    title: "Room 1: Connector Chamber",
    shortTitle: "Connectors",
    description:
      "Train obwohl, trotzdem, deshalb, während, je...desto, weder...noch and paired structures.",
    questId: "grammar-connectors",
    reward: 50,
    tags: ["connectors", "paired_conjunctions", "subordinate_word_order"]
  },
  {
    id: "room-word-order",
    title: "Room 2: Word Order Labyrinth",
    shortTitle: "Word Order",
    description:
      "Practise subordinate clauses, sentence brackets, TeKaMoLo and focused negation.",
    questId: "grammar-word-order",
    reward: 50,
    tags: ["word_order", "sentence_bracket", "tekamolo", "focused_negation"]
  },
  {
    id: "room-passive-formal",
    title: "Room 3: Passive and Formal Style",
    shortTitle: "Passive/Formal",
    description:
      "Use Vorgangspassiv, nominalisation and formal B2 written style.",
    questId: "grammar-passive-formal",
    reward: 50,
    tags: ["passive", "nominalisation", "formal_email"]
  },
  {
    id: "room-b2-mixed",
    title: "Room 4: B2 Mixed Challenge",
    shortTitle: "Mixed B2",
    description:
      "A harder mix of Konjunktiv II, relative clauses, prepositions and advanced sentence logic.",
    questId: "grammar-b2-mixed",
    reward: 50,
    tags: ["konjunktiv_ii", "relative_clause", "prepositional_verbs", "adversative_clause"]
  }
];

export const grammarQuestions = [
  // Room 1: Connectors
  {
    id: "g-conn-01",
    roomId: "room-connectors",
    cefrLevel: "B2",
    topicId: "b2-connectors",
    topic: "obwohl vs trotzdem",
    prompt: "Choose the grammatically correct sentence.",
    options: [
      "Obwohl es stark regnet, gehen wir spazieren.",
      "Obwohl es regnet stark, gehen wir spazieren.",
      "Trotzdem es stark regnet, gehen wir spazieren.",
      "Obwohl regnet es stark, gehen wir spazieren."
    ],
    correctAnswer: "Obwohl es stark regnet, gehen wir spazieren.",
    acceptedAnswers: [],
    explanation:
      "After 'obwohl', the conjugated verb goes to the end of the subordinate clause: 'obwohl es stark regnet'. 'Trotzdem' normally connects main clauses, not subordinate clauses.",
    tag: "connectors",
    tags: ["connectors", "subordinate_word_order"],
    difficulty: "medium",
    xp: 10,
    sourceType: "original"
  },
  {
    id: "g-conn-02",
    roomId: "room-connectors",
    cefrLevel: "B2",
    topicId: "b2-connectors",
    topic: "trotzdem",
    prompt: "Complete the sentence: Das Gerät ist teuer. ______ kaufen es viele Kunden.",
    options: ["Obwohl", "Trotzdem", "Weil", "Damit"],
    correctAnswer: "Trotzdem",
    acceptedAnswers: [],
    explanation:
      "'Trotzdem' means 'nevertheless' and links two main clauses. The second sentence keeps normal main-clause word order: Trotzdem kaufen es viele Kunden.",
    tag: "connectors",
    tags: ["connectors"],
    difficulty: "easy",
    xp: 5,
    sourceType: "original"
  },
  {
    id: "g-conn-03",
    roomId: "room-connectors",
    cefrLevel: "B2",
    topicId: "b2-connectors",
    topic: "deshalb",
    prompt: "Choose the best connector: Viele Menschen arbeiten im Homeoffice, ______ müssen Unternehmen klare Regeln schaffen.",
    options: ["obwohl", "deshalb", "während", "je"],
    correctAnswer: "deshalb",
    acceptedAnswers: [],
    explanation:
      "'Deshalb' expresses a consequence: because many people work from home, companies must create clear rules.",
    tag: "connectors",
    tags: ["connectors", "consecutive_clause"],
    difficulty: "medium",
    xp: 10,
    sourceType: "original"
  },
  {
    id: "g-conn-04",
    roomId: "room-connectors",
    cefrLevel: "B2",
    topicId: "b2-connectors",
    topic: "während",
    prompt: "Choose the sentence with the correct use of 'während'.",
    options: [
      "Während einige Jugendliche KI kritisch nutzen, verlassen sich andere völlig darauf.",
      "Während nutzen einige Jugendliche KI kritisch, andere verlassen sich völlig darauf.",
      "Während einige Jugendliche nutzen KI kritisch, verlassen sich andere völlig darauf.",
      "Während einige Jugendliche KI kritisch nutzen, andere sich völlig darauf verlassen."
    ],
    correctAnswer:
      "Während einige Jugendliche KI kritisch nutzen, verlassen sich andere völlig darauf.",
    acceptedAnswers: [],
    explanation:
      "'Während' introduces a subordinate clause with the conjugated verb at the end. The main clause then starts with the conjugated verb: 'verlassen sich'.",
    tag: "connectors",
    tags: ["connectors", "subordinate_word_order", "adversative_clause"],
    difficulty: "hard",
    xp: 15,
    sourceType: "original"
  },
  {
    id: "g-conn-05",
    roomId: "room-connectors",
    cefrLevel: "B2",
    topicId: "b2-connectors",
    topic: "sowohl...als auch",
    prompt: "Choose the correct paired conjunction.",
    options: [
      "Die App trainiert sowohl Lesen als auch Grammatik.",
      "Die App trainiert weder Lesen als auch Grammatik.",
      "Die App trainiert sowohl Lesen noch Grammatik.",
      "Die App trainiert nicht nur Lesen sondern Grammatik nicht."
    ],
    correctAnswer: "Die App trainiert sowohl Lesen als auch Grammatik.",
    acceptedAnswers: [],
    explanation:
      "'Sowohl ... als auch' means 'both ... and'. 'Weder ... noch' means 'neither ... nor'. Do not mix the pairs.",
    tag: "paired_conjunctions",
    tags: ["paired_conjunctions", "connectors"],
    difficulty: "easy",
    xp: 5,
    sourceType: "original"
  },
  {
    id: "g-conn-06",
    roomId: "room-connectors",
    cefrLevel: "B2",
    topicId: "b2-connectors",
    topic: "weder...noch",
    prompt: "Complete: Er hat ______ die E-Mail beantwortet ______ den Termin bestätigt.",
    options: ["sowohl / als auch", "je / desto", "weder / noch", "entweder / als"],
    correctAnswer: "weder / noch",
    acceptedAnswers: [],
    explanation:
      "'Weder ... noch' expresses a double negative: neither the email nor the appointment confirmation happened.",
    tag: "paired_conjunctions",
    tags: ["paired_conjunctions", "negation"],
    difficulty: "medium",
    xp: 10,
    sourceType: "original"
  },
  {
    id: "g-conn-07",
    roomId: "room-connectors",
    cefrLevel: "B2",
    topicId: "b2-connectors",
    topic: "je...desto",
    prompt: "Choose the correct sentence.",
    options: [
      "Je länger man wartet, desto schwieriger wird die Entscheidung.",
      "Je länger wartet man, desto wird die Entscheidung schwieriger.",
      "Je man länger wartet, desto schwieriger die Entscheidung wird.",
      "Je länger man wartet, desto die Entscheidung schwieriger wird."
    ],
    correctAnswer: "Je länger man wartet, desto schwieriger wird die Entscheidung.",
    acceptedAnswers: [],
    explanation:
      "With 'je ... desto', the 'je' clause is subordinate-style and the 'desto' clause has the finite verb after the comparative phrase: 'desto schwieriger wird...'",
    tag: "paired_conjunctions",
    tags: ["paired_conjunctions", "word_order"],
    difficulty: "hard",
    xp: 15,
    sourceType: "original"
  },
  {
    id: "g-conn-08",
    roomId: "room-connectors",
    cefrLevel: "B2",
    topicId: "b2-connectors",
    topic: "consequence",
    prompt: "Which sentence expresses a consequence correctly?",
    options: [
      "Die Nachfrage ist gestiegen, sodass die Preise erhöht wurden.",
      "Die Nachfrage ist gestiegen, obwohl die Preise erhöht wurden.",
      "Die Nachfrage ist gestiegen, während die Preise erhöht wurden.",
      "Die Nachfrage ist gestiegen, falls die Preise erhöht wurden."
    ],
    correctAnswer: "Die Nachfrage ist gestiegen, sodass die Preise erhöht wurden.",
    acceptedAnswers: [],
    explanation:
      "'Sodass' introduces a consequence: demand rose, and as a result prices were increased.",
    tag: "consecutive_clause",
    tags: ["consecutive_clause", "connectors"],
    difficulty: "medium",
    xp: 10,
    sourceType: "original"
  },
  {
    id: "g-conn-09",
    roomId: "room-connectors",
    cefrLevel: "B2",
    topicId: "b2-connectors",
    topic: "concession",
    prompt: "Which sentence has the same meaning as: 'Das Produkt ist teuer. Trotzdem wird es oft gekauft.'",
    options: [
      "Das Produkt wird oft gekauft, weil es teuer ist.",
      "Obwohl das Produkt teuer ist, wird es oft gekauft.",
      "Falls das Produkt teuer ist, wird es oft gekauft.",
      "Damit das Produkt teuer ist, wird es oft gekauft."
    ],
    correctAnswer: "Obwohl das Produkt teuer ist, wird es oft gekauft.",
    acceptedAnswers: [],
    explanation:
      "'Trotzdem' and 'obwohl' can both express contrast/concession, but 'obwohl' sends the verb to the end of its clause.",
    tag: "connectors",
    tags: ["connectors", "subordinate_word_order"],
    difficulty: "medium",
    xp: 10,
    sourceType: "original"
  },

  // Room 2: Word Order
  {
    id: "g-word-01",
    roomId: "room-word-order",
    cefrLevel: "B2",
    topicId: "b2-word-order",
    topic: "subordinate word order",
    prompt: "Choose the correct subordinate clause.",
    options: [
      "Ich glaube, dass viele Menschen unterschätzen den Aufwand.",
      "Ich glaube, dass viele Menschen den Aufwand unterschätzen.",
      "Ich glaube, dass unterschätzen viele Menschen den Aufwand.",
      "Ich glaube, dass den Aufwand viele Menschen unterschätzen können nicht."
    ],
    correctAnswer: "Ich glaube, dass viele Menschen den Aufwand unterschätzen.",
    acceptedAnswers: [],
    explanation:
      "In a 'dass' clause, the finite verb goes to the end: '... dass viele Menschen den Aufwand unterschätzen.'",
    tag: "dass_clause",
    tags: ["dass_clause", "subordinate_word_order"],
    difficulty: "easy",
    xp: 5,
    sourceType: "original"
  },
  {
    id: "g-word-02",
    roomId: "room-word-order",
    cefrLevel: "B2",
    topicId: "b2-word-order",
    topic: "sentence bracket",
    prompt: "Choose the sentence with the correct sentence bracket.",
    options: [
      "Wir haben gestern über den Vorschlag lange diskutiert.",
      "Wir haben diskutiert gestern lange über den Vorschlag.",
      "Wir gestern haben lange über den Vorschlag diskutiert.",
      "Wir haben lange diskutiert über den Vorschlag gestern."
    ],
    correctAnswer: "Wir haben gestern über den Vorschlag lange diskutiert.",
    acceptedAnswers: [],
    explanation:
      "In Perfekt, the auxiliary is in position 2 and the participle goes to the end: 'haben ... diskutiert'. Other elements stand inside the bracket.",
    tag: "sentence_bracket",
    tags: ["sentence_bracket", "word_order", "perfekt"],
    difficulty: "medium",
    xp: 10,
    sourceType: "original"
  },
  {
    id: "g-word-03",
    roomId: "room-word-order",
    cefrLevel: "B2",
    topicId: "b2-tekamolo",
    topic: "TeKaMoLo",
    prompt: "Choose the most natural B2 word order.",
    options: [
      "Ich fahre wegen eines Termins morgen mit dem Zug nach Berlin.",
      "Ich fahre nach Berlin mit dem Zug morgen wegen eines Termins.",
      "Ich fahre mit dem Zug wegen eines Termins nach Berlin morgen.",
      "Ich fahre morgen nach Berlin wegen eines Termins mit dem Zug."
    ],
    correctAnswer: "Ich fahre wegen eines Termins morgen mit dem Zug nach Berlin.",
    acceptedAnswers: [],
    explanation:
      "A common neutral order is causal, temporal, modal, local: reason, time, manner, place. German allows variation, but this option is the clearest neutral B2 order.",
    tag: "tekamolo",
    tags: ["tekamolo", "word_order"],
    difficulty: "hard",
    xp: 15,
    sourceType: "original"
  },
  {
    id: "g-word-04",
    roomId: "room-word-order",
    cefrLevel: "B2",
    topicId: "b2-focused-negation",
    topic: "focused negation",
    prompt: "Choose the sentence that negates only the location, not the whole action.",
    options: [
      "Ich habe den Kurs nicht online besucht, sondern vor Ort.",
      "Ich habe nicht den Kurs online besucht, sondern vor Ort.",
      "Nicht ich habe den Kurs online besucht, sondern vor Ort.",
      "Ich habe den Kurs online nicht besucht, sondern vor Ort."
    ],
    correctAnswer: "Ich habe den Kurs nicht online besucht, sondern vor Ort.",
    acceptedAnswers: [],
    explanation:
      "'Nicht' stands directly before the element being negated. Here only 'online' is negated and replaced by 'vor Ort'.",
    tag: "focused_negation",
    tags: ["focused_negation", "word_order", "negation"],
    difficulty: "hard",
    xp: 15,
    sourceType: "original"
  },
  {
    id: "g-word-05",
    roomId: "room-word-order",
    cefrLevel: "B2",
    topicId: "b2-indirect-question",
    topic: "indirect question",
    prompt: "Complete: Können Sie mir sagen, ______?",
    options: [
      "wann beginnt der Kurs",
      "wann der Kurs beginnt",
      "wann beginnt den Kurs",
      "wann der Kurs beginnen"
    ],
    correctAnswer: "wann der Kurs beginnt",
    acceptedAnswers: [],
    explanation:
      "An indirect question is a subordinate clause: 'wann der Kurs beginnt' with the finite verb at the end.",
    tag: "indirect_question",
    tags: ["indirect_question", "subordinate_word_order"],
    difficulty: "medium",
    xp: 10,
    sourceType: "original"
  },
  {
    id: "g-word-06",
    roomId: "room-word-order",
    cefrLevel: "B2",
    topicId: "b2-relative-clause",
    topic: "relative clauses",
    prompt: "Choose the correct relative clause.",
    options: [
      "Das ist der Kollege, dem ich gestern geholfen habe.",
      "Das ist der Kollege, den ich gestern geholfen habe.",
      "Das ist der Kollege, der ich gestern geholfen habe.",
      "Das ist der Kollege, dessen ich gestern geholfen habe."
    ],
    correctAnswer: "Das ist der Kollege, dem ich gestern geholfen habe.",
    acceptedAnswers: [],
    explanation:
      "'helfen' takes dative, so the relative pronoun for a masculine person is 'dem'.",
    tag: "relative_clause",
    tags: ["relative_clause", "dative_accusative"],
    difficulty: "medium",
    xp: 10,
    sourceType: "original"
  },
  {
    id: "g-word-07",
    roomId: "room-word-order",
    cefrLevel: "B2",
    topicId: "b2-pronoun-order",
    topic: "pronoun order",
    prompt: "Choose the correct pronoun order.",
    options: [
      "Ich gebe es ihm morgen zurück.",
      "Ich gebe ihm es morgen zurück.",
      "Ich gebe morgen es ihm zurück.",
      "Ich gebe zurück es ihm morgen."
    ],
    correctAnswer: "Ich gebe es ihm morgen zurück.",
    acceptedAnswers: [],
    explanation:
      "When both objects are pronouns, accusative normally comes before dative: 'es ihm'.",
    tag: "pronoun_order",
    tags: ["pronoun_order", "dative_accusative", "sentence_bracket"],
    difficulty: "medium",
    xp: 10,
    sourceType: "original"
  },
  {
    id: "g-word-08",
    roomId: "room-word-order",
    cefrLevel: "B2",
    topicId: "b2-sentence-bracket",
    topic: "modal sentence bracket",
    prompt: "Choose the correct sentence.",
    options: [
      "Die Unterlagen müssen bis Freitag eingereicht werden.",
      "Die Unterlagen müssen eingereicht bis Freitag werden.",
      "Die Unterlagen werden müssen bis Freitag eingereicht.",
      "Die Unterlagen müssen werden bis Freitag eingereicht."
    ],
    correctAnswer: "Die Unterlagen müssen bis Freitag eingereicht werden.",
    acceptedAnswers: [],
    explanation:
      "With a modal verb plus passive infinitive, the modal is conjugated in position 2 and 'eingereicht werden' stands at the end.",
    tag: "sentence_bracket",
    tags: ["sentence_bracket", "passive", "word_order"],
    difficulty: "hard",
    xp: 15,
    sourceType: "original"
  },
  {
    id: "g-word-09",
    roomId: "room-word-order",
    cefrLevel: "B2",
    topicId: "b2-negation",
    topic: "nicht position",
    prompt: "Choose the sentence with the correct general negation.",
    options: [
      "Er hat sich nicht auf die Prüfung vorbereitet.",
      "Er hat nicht sich auf die Prüfung vorbereitet.",
      "Er hat sich auf die Prüfung nicht vorbereitet.",
      "Er nicht hat sich auf die Prüfung vorbereitet."
    ],
    correctAnswer: "Er hat sich nicht auf die Prüfung vorbereitet.",
    acceptedAnswers: [],
    explanation:
      "For general negation with a reflexive verb and prepositional phrase, 'nicht' usually stands before the prepositional complement: 'nicht auf die Prüfung'.",
    tag: "negation",
    tags: ["negation", "word_order", "prepositional_verbs"],
    difficulty: "medium",
    xp: 10,
    sourceType: "original"
  },

  // Room 3: Passive and formal style
  {
    id: "g-pass-01",
    roomId: "room-passive-formal",
    cefrLevel: "B2",
    topicId: "b2-passive",
    topic: "Vorgangspassiv",
    prompt: "Convert to passive: 'Die Behörde prüft den Antrag.'",
    options: [
      "Der Antrag wird von der Behörde geprüft.",
      "Der Antrag ist von der Behörde geprüft.",
      "Den Antrag wird von der Behörde geprüft.",
      "Der Antrag wurde von der Behörde prüfen."
    ],
    correctAnswer: "Der Antrag wird von der Behörde geprüft.",
    acceptedAnswers: [],
    explanation:
      "Present passive is formed with 'werden' plus Partizip II: 'wird geprüft'. The accusative object becomes the nominative subject.",
    tag: "passive",
    tags: ["passive"],
    difficulty: "medium",
    xp: 10,
    sourceType: "original"
  },
  {
    id: "g-pass-02",
    roomId: "room-passive-formal",
    cefrLevel: "B2",
    topicId: "b2-passive",
    topic: "passive without agent",
    prompt: "Which passive sentence sounds most natural in formal writing?",
    options: [
      "Die Gebühren werden bis Ende des Monats bezahlt.",
      "Man bezahlt die Gebühren bis Ende des Monats.",
      "Die Gebühren bezahlen bis Ende des Monats.",
      "Die Gebühren wird bis Ende des Monats bezahlt."
    ],
    correctAnswer: "Die Gebühren werden bis Ende des Monats bezahlt.",
    acceptedAnswers: [],
    explanation:
      "Formal German often uses passive without naming the agent. 'Gebühren' is plural, so the auxiliary is 'werden'.",
    tag: "passive",
    tags: ["passive", "formal_style"],
    difficulty: "medium",
    xp: 10,
    sourceType: "original"
  },
  {
    id: "g-pass-03",
    roomId: "room-passive-formal",
    cefrLevel: "B2",
    topicId: "b2-passive",
    topic: "modal passive",
    prompt: "Choose the correct modal passive sentence.",
    options: [
      "Der Vertrag muss bis morgen unterschrieben werden.",
      "Der Vertrag muss bis morgen unterschrieben wird.",
      "Der Vertrag muss werden bis morgen unterschrieben.",
      "Der Vertrag wird muss bis morgen unterschrieben."
    ],
    correctAnswer: "Der Vertrag muss bis morgen unterschrieben werden.",
    acceptedAnswers: [],
    explanation:
      "With a modal verb, the passive infinitive goes to the end: 'unterschrieben werden'.",
    tag: "passive",
    tags: ["passive", "sentence_bracket"],
    difficulty: "hard",
    xp: 15,
    sourceType: "original"
  },
  {
    id: "g-pass-04",
    roomId: "room-passive-formal",
    cefrLevel: "B2",
    topicId: "b2-nominalisation",
    topic: "nominalisation",
    prompt: "Choose the best nominalised version of: 'Viele Menschen nutzen soziale Medien täglich.'",
    options: [
      "Die tägliche Nutzung sozialer Medien ist für viele Menschen selbstverständlich.",
      "Das tägliche nutzen soziale Medien ist für viele Menschen selbstverständlich.",
      "Viele Menschen sind täglich Nutzung von sozialen Medien.",
      "Soziale Medien täglich nutzen viele Menschen selbstverständlich."
    ],
    correctAnswer:
      "Die tägliche Nutzung sozialer Medien ist für viele Menschen selbstverständlich.",
    acceptedAnswers: [],
    explanation:
      "Nominalisation often uses a noun such as 'die Nutzung'. With genitive plural: 'sozialer Medien'.",
    tag: "nominalisation",
    tags: ["nominalisation", "genitive", "formal_style"],
    difficulty: "hard",
    xp: 15,
    sourceType: "original"
  },
  {
    id: "g-pass-05",
    roomId: "room-passive-formal",
    cefrLevel: "B2",
    topicId: "b2-formal-style",
    topic: "formal email",
    prompt: "Which sentence is most appropriate in a formal complaint email?",
    options: [
      "Ich bitte Sie daher um eine zeitnahe Rückmeldung.",
      "Schreib mir schnell zurück, okay?",
      "Das ist echt nervig, also mach was.",
      "Du musst mir sofort antworten."
    ],
    correctAnswer: "Ich bitte Sie daher um eine zeitnahe Rückmeldung.",
    acceptedAnswers: [],
    explanation:
      "Formal B2 writing uses polite structures such as 'Ich bitte Sie...' and formal 'Sie'. The other options are too informal or impolite.",
    tag: "formal_email",
    tags: ["formal_email", "formal_style"],
    difficulty: "easy",
    xp: 5,
    sourceType: "original"
  },
  {
    id: "g-pass-06",
    roomId: "room-passive-formal",
    cefrLevel: "B2",
    topicId: "b2-formal-style",
    topic: "formal connectors",
    prompt: "Choose the most formal connector for a written argument.",
    options: [
      "Außerdem",
      "Und halt",
      "Na ja",
      "Also irgendwie"
    ],
    correctAnswer: "Außerdem",
    acceptedAnswers: [],
    explanation:
      "'Außerdem' is appropriate in formal written argumentation. The other choices are colloquial fillers.",
    tag: "formal_style",
    tags: ["formal_style", "connectors"],
    difficulty: "easy",
    xp: 5,
    sourceType: "original"
  },
  {
    id: "g-pass-07",
    roomId: "room-passive-formal",
    cefrLevel: "B2",
    topicId: "b2-werden",
    topic: "werden",
    prompt: "What is the function of 'werden' in: 'Die Ergebnisse werden morgen veröffentlicht.'?",
    options: [
      "future only",
      "passive auxiliary",
      "main verb meaning become",
      "Konjunktiv II"
    ],
    correctAnswer: "passive auxiliary",
    acceptedAnswers: [],
    explanation:
      "'Werden' plus Partizip II forms passive here: 'werden veröffentlicht'. It is not Futur I because there is no infinitive main verb.",
    tag: "werden",
    tags: ["werden", "passive"],
    difficulty: "medium",
    xp: 10,
    sourceType: "original"
  },
  {
    id: "g-pass-08",
    roomId: "room-passive-formal",
    cefrLevel: "B2",
    topicId: "b2-formal-style",
    topic: "formal style",
    prompt: "Choose the sentence that best fits formal written German.",
    options: [
      "Aufgrund der hohen Nachfrage kommt es zu längeren Wartezeiten.",
      "Weil so viele Leute wollen, dauert es halt länger.",
      "Es dauert mega lange, weil viele Bock drauf haben.",
      "Viele Leute wollen es, deshalb ist alles bisschen langsam."
    ],
    correctAnswer: "Aufgrund der hohen Nachfrage kommt es zu längeren Wartezeiten.",
    acceptedAnswers: [],
    explanation:
      "The correct option uses formal nominal style: 'aufgrund der hohen Nachfrage' and 'Wartezeiten'.",
    tag: "formal_style",
    tags: ["formal_style", "nominalisation", "genitive"],
    difficulty: "medium",
    xp: 10,
    sourceType: "original"
  },
  {
    id: "g-pass-09",
    roomId: "room-passive-formal",
    cefrLevel: "B2",
    topicId: "b2-passive",
    topic: "past passive",
    prompt: "Choose the correct Präteritum passive.",
    options: [
      "Der Antrag wurde gestern abgelehnt.",
      "Der Antrag wird gestern abgelehnt.",
      "Der Antrag hat gestern abgelehnt.",
      "Der Antrag war gestern ablehnen."
    ],
    correctAnswer: "Der Antrag wurde gestern abgelehnt.",
    acceptedAnswers: [],
    explanation:
      "Präteritum passive uses 'wurde' plus Partizip II: 'wurde abgelehnt'.",
    tag: "passive",
    tags: ["passive", "praeteritum"],
    difficulty: "medium",
    xp: 10,
    sourceType: "original"
  },

  // Room 4: Mixed B2
  {
    id: "g-mix-01",
    roomId: "room-b2-mixed",
    cefrLevel: "B2",
    topicId: "b2-konjunktiv-ii",
    topic: "Konjunktiv II",
    prompt: "Choose the correct polite request.",
    options: [
      "Könnten Sie mir bitte die Unterlagen zusenden?",
      "Können Sie mir bitte die Unterlagen zusenden konnten?",
      "Würden Sie mir bitte die Unterlagen zusenden können?",
      "Sie könnten mir bitte die Unterlagen zusenden würden."
    ],
    correctAnswer: "Könnten Sie mir bitte die Unterlagen zusenden?",
    acceptedAnswers: ["Würden Sie mir bitte die Unterlagen zusenden?"],
    explanation:
      "'Könnten Sie...?' is a correct polite Konjunktiv II request. 'Würden Sie...' can also be correct, but among the options only the first is clean and natural.",
    tag: "konjunktiv_ii",
    tags: ["konjunktiv_ii", "formal_email"],
    difficulty: "easy",
    xp: 5,
    sourceType: "original"
  },
  {
    id: "g-mix-02",
    roomId: "room-b2-mixed",
    cefrLevel: "B2",
    topicId: "b2-prepositional-verbs",
    topic: "prepositional verbs",
    prompt: "Complete: Viele Menschen zweifeln ______, ob die Maßnahme ausreicht.",
    options: ["an", "auf", "für", "mit"],
    correctAnswer: "an",
    acceptedAnswers: [],
    explanation:
      "The verb is 'an etwas zweifeln'. With a clause, you say: 'daran zweifeln, ob...' or 'an der Wirksamkeit zweifeln'.",
    tag: "prepositional_verbs",
    tags: ["prepositional_verbs", "pronominal_adverbs"],
    difficulty: "hard",
    xp: 15,
    sourceType: "original"
  },
  {
    id: "g-mix-03",
    roomId: "room-b2-mixed",
    cefrLevel: "B2",
    topicId: "b2-pronominal-adverbs",
    topic: "pronominal adverbs",
    prompt: "Choose the correct pronominal adverb.",
    options: [
      "Ich freue mich darauf, bald in Berlin zu studieren.",
      "Ich freue mich auf es, bald in Berlin zu studieren.",
      "Ich freue mich dazu, bald in Berlin zu studieren.",
      "Ich freue mich daran, bald in Berlin zu studieren."
    ],
    correctAnswer: "Ich freue mich darauf, bald in Berlin zu studieren.",
    acceptedAnswers: [],
    explanation:
      "When the object of a preposition is a clause, German often uses da-compounds: 'sich auf etwas freuen' → 'sich darauf freuen, ... zu ...'",
    tag: "pronominal_adverbs",
    tags: ["pronominal_adverbs", "infinitive_clause"],
    difficulty: "medium",
    xp: 10,
    sourceType: "original"
  },
  {
    id: "g-mix-04",
    roomId: "room-b2-mixed",
    cefrLevel: "B2",
    topicId: "b2-infinitive-clause",
    topic: "zu-infinitive",
    prompt: "Choose the correct infinitive clause.",
    options: [
      "Es ist wichtig, regelmäßig deutsche Texte zu lesen.",
      "Es ist wichtig, regelmäßig deutsche Texte lesen.",
      "Es ist wichtig, zu regelmäßig deutsche Texte lesen.",
      "Es ist wichtig, regelmäßig zu deutsche Texte lesen."
    ],
    correctAnswer: "Es ist wichtig, regelmäßig deutsche Texte zu lesen.",
    acceptedAnswers: [],
    explanation:
      "In a simple infinitive clause, 'zu' stands directly before the infinitive: 'zu lesen'.",
    tag: "infinitive_clause",
    tags: ["infinitive_clause", "word_order"],
    difficulty: "easy",
    xp: 5,
    sourceType: "original"
  },
  {
    id: "g-mix-05",
    roomId: "room-b2-mixed",
    cefrLevel: "B2",
    topicId: "b2-relative-clause",
    topic: "relative clause with preposition",
    prompt: "Choose the correct relative clause.",
    options: [
      "Das Thema, über das wir diskutiert haben, ist sehr aktuell.",
      "Das Thema, über dem wir diskutiert haben, ist sehr aktuell.",
      "Das Thema, das wir diskutiert haben darüber, ist sehr aktuell.",
      "Das Thema, worüber wir diskutiert haben, ist sehr aktuell."
    ],
    correctAnswer: "Das Thema, über das wir diskutiert haben, ist sehr aktuell.",
    acceptedAnswers: [],
    explanation:
      "For things, relative pronouns can follow prepositions. 'Über' takes accusative here: 'über das'. 'Worüber' is fine in indirect questions but not the best standard relative form here.",
    tag: "relative_clause",
    tags: ["relative_clause", "prepositional_verbs"],
    difficulty: "hard",
    xp: 15,
    sourceType: "original"
  },
  {
    id: "g-mix-06",
    roomId: "room-b2-mixed",
    cefrLevel: "B2",
    topicId: "b2-genitive",
    topic: "genitive",
    prompt: "Choose the correct genitive phrase.",
    options: [
      "wegen des schlechten Wetters",
      "wegen dem schlechten Wetter",
      "wegen das schlechte Wetter",
      "wegen den schlechten Wetter"
    ],
    correctAnswer: "wegen des schlechten Wetters",
    acceptedAnswers: [],
    explanation:
      "In formal German, 'wegen' takes genitive: 'wegen des schlechten Wetters'. Colloquial dative exists, but B2 written German expects genitive.",
    tag: "genitive",
    tags: ["genitive", "formal_style"],
    difficulty: "medium",
    xp: 10,
    sourceType: "original"
  },
  {
    id: "g-mix-07",
    roomId: "room-b2-mixed",
    cefrLevel: "B2",
    topicId: "b2-adjective-declension",
    topic: "adjective declension",
    prompt: "Complete: mit ______ Lösung",
    options: [
      "einer kreativen",
      "eine kreative",
      "einem kreativen",
      "einen kreativen"
    ],
    correctAnswer: "einer kreativen",
    acceptedAnswers: [],
    explanation:
      "'Mit' takes dative. 'Lösung' is feminine, so it is 'mit einer kreativen Lösung'.",
    tag: "adjective_declension",
    tags: ["adjective_declension", "two_way_prepositions"],
    difficulty: "medium",
    xp: 10,
    sourceType: "original"
  },
  {
    id: "g-mix-08",
    roomId: "room-b2-mixed",
    cefrLevel: "B2",
    topicId: "b2-konjunktiv-ii",
    topic: "unreal condition",
    prompt: "Choose the correct unreal conditional sentence.",
    options: [
      "Wenn ich mehr Zeit hätte, würde ich jeden Tag Deutsch lesen.",
      "Wenn ich mehr Zeit habe, würde ich jeden Tag Deutsch lesen.",
      "Wenn ich mehr Zeit hätte, ich würde jeden Tag Deutsch lesen.",
      "Wenn hätte ich mehr Zeit, würde ich jeden Tag Deutsch lesen."
    ],
    correctAnswer: "Wenn ich mehr Zeit hätte, würde ich jeden Tag Deutsch lesen.",
    acceptedAnswers: [],
    explanation:
      "Unreal condition: 'wenn ... hätte' with verb at the end of the subordinate clause, then 'würde' in position 1 of the main clause after the comma.",
    tag: "konjunktiv_ii",
    tags: ["konjunktiv_ii", "conditional_clause", "subordinate_word_order"],
    difficulty: "medium",
    xp: 10,
    sourceType: "original"
  },
  {
    id: "g-mix-09",
    roomId: "room-b2-mixed",
    cefrLevel: "B2",
    topicId: "b2-adversative",
    topic: "adversative clause",
    prompt: "Choose the sentence with the correct adversative meaning.",
    options: [
      "Während einige Menschen weniger konsumieren, kaufen andere immer mehr.",
      "Weil einige Menschen weniger konsumieren, kaufen andere immer mehr.",
      "Damit einige Menschen weniger konsumieren, kaufen andere immer mehr.",
      "Falls einige Menschen weniger konsumieren, kaufen andere immer mehr."
    ],
    correctAnswer: "Während einige Menschen weniger konsumieren, kaufen andere immer mehr.",
    acceptedAnswers: [],
    explanation:
      "'Während' can express contrast: while one group does one thing, another group does the opposite.",
    tag: "adversative_clause",
    tags: ["adversative_clause", "connectors"],
    difficulty: "medium",
    xp: 10,
    sourceType: "original"
  }
];

export function getQuestionsByRoom(roomId) {
  return grammarQuestions.filter((question) => question.roomId === roomId);
}

export function getQuestionById(id) {
  return grammarQuestions.find((question) => question.id === id) || null;
}

export function getMixedGrammarSet(count = 10) {
  return grammarQuestions.slice(0, count);
}

export function getGrammarRoom(roomId) {
  return grammarRooms.find((room) => room.id === roomId) || grammarRooms[0];
}