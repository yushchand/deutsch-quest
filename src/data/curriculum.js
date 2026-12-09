// Curriculum map for Deutsch Quest Grammar Lab.
// The topic sequence is based on the supplied A2/B1/B2 grammar PDFs as reference.
// Explanations, examples and practice content are original.

function item({
  id,
  cefrLevel,
  category,
  topic,
  titleGerman,
  titleEnglish,
  summary,
  rules,
  originalExamples,
  prerequisites = [],
  questionTypes = [],
  difficultyRange = "medium",
  mistakeTags = [],
  examRelevance = "",
  status = "available"
}) {
  return {
    id,
    cefrLevel,
    category,
    topic,
    titleGerman,
    titleEnglish,
    summary,
    rules,
    originalExamples,
    prerequisites,
    questionTypes,
    difficultyRange,
    mistakeTags,
    examRelevance,
    status
  };
}

export const curriculum = [
  // A2
  item({
    id: "a2-weil-da",
    cefrLevel: "A2",
    category: "Subordinate clauses",
    topic: "causal subordinate clauses with weil and da",
    titleGerman: "Kausale Nebensätze mit weil und da",
    titleEnglish: "Causal subordinate clauses with weil and da",
    summary: "Use weil or da to explain a reason. The conjugated verb moves to the end of the subordinate clause.",
    rules: [
      "weil and da introduce a reason.",
      "In the subordinate clause, the conjugated verb stands at the end.",
      "If the subordinate clause comes first, the main clause begins with the conjugated verb."
    ],
    originalExamples: [
      "Ich bleibe zu Hause, weil ich morgen eine Prüfung habe.",
      "Da der Bus Verspätung hat, komme ich später."
    ],
    prerequisites: ["a1-basic-word-order"],
    questionTypes: ["complete sentence", "choose correct word order", "transform two sentences"],
    difficultyRange: "easy-medium",
    mistakeTags: ["weil_da", "subordinate_word_order"],
    examRelevance: "Useful for explaining reasons in writing and speaking."
  }),
  item({
    id: "a2-dative-accusative",
    cefrLevel: "A2",
    category: "Cases",
    topic: "verbs with dative and accusative objects",
    titleGerman: "Verben mit Dativ- und Akkusativobjekt",
    titleEnglish: "Verbs with dative and accusative objects",
    summary: "Some verbs have a person in dative and a thing in accusative.",
    rules: [
      "The receiver/person often takes dative.",
      "The thing given, shown or explained often takes accusative.",
      "With two nouns, dative usually comes before accusative."
    ],
    originalExamples: [
      "Ich gebe dem Lehrer die Aufgabe.",
      "Sie erklärt ihrer Freundin die Regel."
    ],
    prerequisites: ["a1-articles-cases"],
    questionTypes: ["case choice", "sentence ordering"],
    difficultyRange: "medium",
    mistakeTags: ["dative_accusative"],
    examRelevance: "Important for precise sentence building."
  }),
  item({
    id: "a2-pronoun-order",
    cefrLevel: "A2",
    category: "Pronouns",
    topic: "pronoun order with dative and accusative",
    titleGerman: "Reihenfolge von Dativ- und Akkusativpronomen",
    titleEnglish: "Pronoun order with dative and accusative",
    summary: "When both objects are pronouns, accusative normally comes before dative.",
    rules: [
      "Two nouns: dative before accusative.",
      "Pronoun + noun: pronoun usually comes first.",
      "Two pronouns: accusative before dative."
    ],
    originalExamples: [
      "Ich gebe es ihm.",
      "Sie zeigt sie uns."
    ],
    prerequisites: ["a2-dative-accusative"],
    questionTypes: ["choose correct pronoun order", "rewrite with pronouns"],
    difficultyRange: "medium",
    mistakeTags: ["pronoun_order", "dative_accusative"],
    examRelevance: "Helps avoid common word-order mistakes in speaking."
  }),
  item({
    id: "a2-modal-praeteritum",
    cefrLevel: "A2",
    category: "Tenses",
    topic: "modal verbs in Präteritum",
    titleGerman: "Modalverben im Präteritum",
    titleEnglish: "Modal verbs in the simple past",
    summary: "Modal verbs are often used in Präteritum, especially wollte, konnte, musste, sollte and durfte.",
    rules: [
      "The modal verb is conjugated in Präteritum.",
      "The main verb remains as an infinitive at the end.",
      "möchten becomes wollte when talking about past wishes."
    ],
    originalExamples: [
      "Ich musste gestern lange arbeiten.",
      "Wir konnten den Termin nicht verschieben."
    ],
    prerequisites: ["a1-modal-verbs"],
    questionTypes: ["verb form", "sentence completion"],
    difficultyRange: "easy-medium",
    mistakeTags: ["modal_praeteritum", "sentence_bracket"],
    examRelevance: "Useful for narrating past obligations and abilities."
  }),
  item({
    id: "a2-genitive",
    cefrLevel: "A2",
    category: "Cases",
    topic: "Genitiv",
    titleGerman: "Genitiv",
    titleEnglish: "Genitive case",
    summary: "The genitive shows possession or relationship and is common in formal German.",
    rules: [
      "Masculine and neuter nouns often add -s or -es.",
      "Feminine and plural nouns do not add an ending.",
      "Names can use -s: Annas Wohnung."
    ],
    originalExamples: [
      "Das ist die Meinung des Experten.",
      "Die Lösung der Aufgabe ist nicht eindeutig."
    ],
    prerequisites: ["a1-articles-cases"],
    questionTypes: ["article endings", "formal phrase completion"],
    difficultyRange: "medium",
    mistakeTags: ["genitive"],
    examRelevance: "Appears often in formal texts and academic-style B2 reading."
  }),
  item({
    id: "a2-n-declension",
    cefrLevel: "A2",
    category: "Nouns",
    topic: "n-declension",
    titleGerman: "n-Deklination",
    titleEnglish: "n-declension",
    summary: "Some masculine nouns take -n or -en in every case except nominative singular.",
    rules: [
      "Usually masculine nouns for people or animals.",
      "Examples include der Student, der Kollege, der Kunde.",
      "In accusative, dative and genitive singular, add -en or -n."
    ],
    originalExamples: [
      "Ich frage den Studenten.",
      "Sie hilft dem Kollegen."
    ],
    prerequisites: ["a1-cases"],
    questionTypes: ["choose noun ending", "case recognition"],
    difficultyRange: "medium",
    mistakeTags: ["n_declension"],
    examRelevance: "Important for accurate written German."
  }),
  item({
    id: "a2-adjective-declension",
    cefrLevel: "A2",
    category: "Adjectives",
    topic: "adjective declension",
    titleGerman: "Adjektivdeklination",
    titleEnglish: "Adjective endings",
    summary: "Adjectives before nouns take endings depending on article, gender, number and case.",
    rules: [
      "After definite articles, adjective endings are often -e or -en.",
      "After indefinite articles, the adjective carries more information.",
      "Plural dative usually ends in -en."
    ],
    originalExamples: [
      "Ich suche eine ruhige Wohnung.",
      "Mit den neuen Regeln bin ich einverstanden."
    ],
    prerequisites: ["a1-articles-cases"],
    questionTypes: ["ending choice", "gap fill"],
    difficultyRange: "medium-hard",
    mistakeTags: ["adjective_declension"],
    examRelevance: "Very common in writing, reading and formal descriptions."
  }),
  item({
    id: "a2-dass-clause",
    cefrLevel: "A2",
    category: "Subordinate clauses",
    topic: "dass clauses",
    titleGerman: "dass-Sätze",
    titleEnglish: "Clauses with dass",
    summary: "Use dass to report opinions, thoughts, knowledge and statements.",
    rules: [
      "dass introduces a subordinate clause.",
      "The conjugated verb goes to the end.",
      "A comma separates the main clause and the dass clause."
    ],
    originalExamples: [
      "Ich glaube, dass der Kurs hilfreich ist.",
      "Sie sagt, dass sie morgen kommt."
    ],
    prerequisites: ["a2-weil-da"],
    questionTypes: ["word order", "sentence transformation"],
    difficultyRange: "easy-medium",
    mistakeTags: ["dass_clause", "subordinate_word_order"],
    examRelevance: "Essential for expressing opinions in B2 speaking and writing."
  }),
  item({
    id: "a2-comparison",
    cefrLevel: "A2",
    category: "Adjectives",
    topic: "comparative and superlative",
    titleGerman: "Komparativ und Superlativ",
    titleEnglish: "Comparative and superlative",
    summary: "Use comparative and superlative forms to compare people, things and situations.",
    rules: [
      "Comparative usually adds -er.",
      "Superlative often uses am ... -sten.",
      "Use als for unequal comparisons."
    ],
    originalExamples: [
      "Diese Aufgabe ist schwieriger als die erste.",
      "Am wichtigsten ist regelmäßiges Üben."
    ],
    prerequisites: ["a1-adjectives"],
    questionTypes: ["choose form", "complete comparison"],
    difficultyRange: "easy-medium",
    mistakeTags: ["comparison"],
    examRelevance: "Useful in opinions, discussions and descriptions."
  }),
  item({
    id: "a2-reflexive-verbs",
    cefrLevel: "A2",
    category: "Verbs",
    topic: "reflexive verbs",
    titleGerman: "Reflexive Verben",
    titleEnglish: "Reflexive verbs",
    summary: "Reflexive verbs use a reflexive pronoun referring back to the subject.",
    rules: [
      "Common forms: mich, dich, sich, uns, euch, sich.",
      "Some verbs are always reflexive.",
      "The reflexive pronoun changes by person and sometimes by case."
    ],
    originalExamples: [
      "Ich interessiere mich für Politik.",
      "Wir bereiten uns auf die Prüfung vor."
    ],
    prerequisites: ["a1-pronouns"],
    questionTypes: ["pronoun choice", "preposition choice"],
    difficultyRange: "medium",
    mistakeTags: ["reflexive_verbs"],
    examRelevance: "Common in personal statements and exam discussions."
  }),
  item({
    id: "a2-prepositional-verbs",
    cefrLevel: "A2",
    category: "Verbs",
    topic: "verbs with prepositional objects",
    titleGerman: "Verben mit Präpositionalobjekt",
    titleEnglish: "Verbs with prepositional objects",
    summary: "Many German verbs require a fixed preposition.",
    rules: [
      "The preposition belongs to the verb.",
      "The following case depends on the preposition.",
      "These combinations must be learned as chunks."
    ],
    originalExamples: [
      "Ich warte auf eine Antwort.",
      "Sie nimmt an einem Sprachkurs teil."
    ],
    prerequisites: ["a1-prepositions"],
    questionTypes: ["choose preposition", "complete phrase"],
    difficultyRange: "medium",
    mistakeTags: ["prepositional_verbs"],
    examRelevance: "Very common in reading, writing and speaking."
  }),
  item({
    id: "a2-pronominal-adverbs",
    cefrLevel: "A2",
    category: "Pronouns",
    topic: "pronominal adverbs",
    titleGerman: "Pronominaladverbien",
    titleEnglish: "Da- and wo-compounds",
    summary: "Use da- and wo-compounds when a prepositional object refers to a thing, topic or clause.",
    rules: [
      "auf etwas → darauf",
      "über etwas → darüber",
      "With vowels, add -r-: daran, darauf, darüber."
    ],
    originalExamples: [
      "Ich freue mich darauf, dich zu sehen.",
      "Worüber habt ihr gesprochen?"
    ],
    prerequisites: ["a2-prepositional-verbs"],
    questionTypes: ["choose da-compound", "question formation"],
    difficultyRange: "medium-hard",
    mistakeTags: ["pronominal_adverbs", "prepositional_verbs"],
    examRelevance: "Useful for advanced, compact B2 sentences."
  }),
  item({
    id: "a2-conditional",
    cefrLevel: "A2",
    category: "Subordinate clauses",
    topic: "conditional clauses with wenn and falls",
    titleGerman: "Konditionale Nebensätze mit wenn und falls",
    titleEnglish: "Conditional clauses with wenn and falls",
    summary: "Use wenn or falls to describe a condition.",
    rules: [
      "wenn and falls introduce subordinate clauses.",
      "The conjugated verb stands at the end.",
      "If the conditional clause comes first, the main clause begins with the finite verb."
    ],
    originalExamples: [
      "Wenn ich Zeit habe, wiederhole ich die Wörter.",
      "Falls der Test schwer ist, bleibe ich ruhig."
    ],
    prerequisites: ["a2-weil-da"],
    questionTypes: ["word order", "connector choice"],
    difficultyRange: "medium",
    mistakeTags: ["conditional_clause", "subordinate_word_order"],
    examRelevance: "Important for advice, plans and hypothetical explanations."
  }),
  item({
    id: "a2-konjunktiv-ii-basic",
    cefrLevel: "A2",
    category: "Mood",
    topic: "Konjunktiv II with würde, hätte, wäre and modal verbs",
    titleGerman: "Konjunktiv II: würde, hätte, wäre, könnte",
    titleEnglish: "Basic Konjunktiv II",
    summary: "Use Konjunktiv II for polite requests, wishes and unreal situations.",
    rules: [
      "würde + infinitive is common for many verbs.",
      "haben and sein often use hätte and wäre.",
      "Modal verbs have forms like könnte, müsste, dürfte."
    ],
    originalExamples: [
      "Ich hätte gern einen Termin.",
      "Könnten Sie das bitte wiederholen?"
    ],
    prerequisites: ["a2-modal-praeteritum"],
    questionTypes: ["polite request", "unreal condition"],
    difficultyRange: "medium",
    mistakeTags: ["konjunktiv_ii"],
    examRelevance: "Essential for formal letters and polite speaking."
  }),
  item({
    id: "a2-two-way-prepositions",
    cefrLevel: "A2",
    category: "Prepositions",
    topic: "two-way prepositions with dative and accusative",
    titleGerman: "Wechselpräpositionen",
    titleEnglish: "Two-way prepositions",
    summary: "Use accusative for direction and dative for location with two-way prepositions.",
    rules: [
      "Direction/change of place: accusative.",
      "Location/static position: dative.",
      "Common two-way prepositions include in, an, auf, unter, über, vor, hinter, neben, zwischen."
    ],
    originalExamples: [
      "Ich lege das Buch auf den Tisch.",
      "Das Buch liegt auf dem Tisch."
    ],
    prerequisites: ["a1-cases"],
    questionTypes: ["case choice", "position vs movement"],
    difficultyRange: "medium",
    mistakeTags: ["two_way_prepositions", "position_movement_verbs"],
    examRelevance: "Useful in descriptions and everyday communication."
  }),
  item({
    id: "a2-position-movement",
    cefrLevel: "A2",
    category: "Verbs",
    topic: "position and movement verbs such as liegen/legen and stehen/stellen",
    titleGerman: "Positions- und Richtungsverben",
    titleEnglish: "Position and movement verbs",
    summary: "German distinguishes location verbs from placement/movement verbs.",
    rules: [
      "liegen, stehen, sitzen describe position.",
      "legen, stellen, setzen describe putting something somewhere.",
      "These pairs often combine with two-way prepositions."
    ],
    originalExamples: [
      "Die Tasche steht neben dem Stuhl.",
      "Ich stelle die Tasche neben den Stuhl."
    ],
    prerequisites: ["a2-two-way-prepositions"],
    questionTypes: ["verb pair choice", "case choice"],
    difficultyRange: "medium",
    mistakeTags: ["position_movement_verbs", "two_way_prepositions"],
    examRelevance: "Improves precision in descriptions."
  }),
  item({
    id: "a2-praeteritum",
    cefrLevel: "A2",
    category: "Tenses",
    topic: "Präteritum",
    titleGerman: "Präteritum",
    titleEnglish: "Simple past",
    summary: "Präteritum is common in written narration and with some frequent verbs.",
    rules: [
      "Weak verbs usually add -te.",
      "Strong verbs often change the stem vowel.",
      "Modal verbs and sein/haben are very common in Präteritum."
    ],
    originalExamples: [
      "Früher wohnte ich in einer kleinen Stadt.",
      "Der Zug kam zu spät."
    ],
    prerequisites: ["a2-modal-praeteritum"],
    questionTypes: ["verb form", "short narration"],
    difficultyRange: "medium",
    mistakeTags: ["praeteritum"],
    examRelevance: "Important for written narratives and reading."
  }),
  item({
    id: "a2-relative-clause",
    cefrLevel: "A2",
    category: "Subordinate clauses",
    topic: "relative clauses",
    titleGerman: "Relativsätze",
    titleEnglish: "Relative clauses",
    summary: "Relative clauses add information about a noun and use relative pronouns.",
    rules: [
      "The relative pronoun depends on gender, number and case.",
      "The conjugated verb goes to the end.",
      "Relative clauses are separated by commas."
    ],
    originalExamples: [
      "Das ist der Kurs, den ich gebucht habe.",
      "Die Frau, die neben mir sitzt, kommt aus Köln."
    ],
    prerequisites: ["a1-cases", "a2-dass-clause"],
    questionTypes: ["relative pronoun choice", "word order"],
    difficultyRange: "medium-hard",
    mistakeTags: ["relative_clause", "subordinate_word_order"],
    examRelevance: "Very useful for longer B2 sentences."
  }),
  item({
    id: "a2-plusquamperfekt",
    cefrLevel: "A2",
    category: "Tenses",
    topic: "Plusquamperfekt",
    titleGerman: "Plusquamperfekt",
    titleEnglish: "Past perfect",
    summary: "Use Plusquamperfekt for an action that happened before another past event.",
    rules: [
      "Form with hatte/war + Partizip II.",
      "Use it to show earlier past.",
      "Often appears with nachdem."
    ],
    originalExamples: [
      "Nachdem ich den Text gelesen hatte, beantwortete ich die Fragen.",
      "Sie war schon gegangen, als ich ankam."
    ],
    prerequisites: ["b1-perfekt", "a2-praeteritum"],
    questionTypes: ["tense choice", "sequence of events"],
    difficultyRange: "medium",
    mistakeTags: ["plusquamperfekt", "temporal_clause"],
    examRelevance: "Useful for precise narration and reading comprehension."
  }),
  item({
    id: "a2-purpose-damit",
    cefrLevel: "A2",
    category: "Subordinate clauses",
    topic: "purpose clauses with damit",
    titleGerman: "Finalsätze mit damit",
    titleEnglish: "Purpose clauses with damit",
    summary: "Use damit to express the purpose of an action, especially when subjects differ.",
    rules: [
      "damit introduces a subordinate clause.",
      "The conjugated verb moves to the end.",
      "If the subject is the same, um ... zu is often possible."
    ],
    originalExamples: [
      "Ich schreibe die Wörter auf, damit ich sie nicht vergesse.",
      "Die Lehrerin erklärt die Aufgabe, damit alle sie verstehen."
    ],
    prerequisites: ["a2-dass-clause"],
    questionTypes: ["connector choice", "word order"],
    difficultyRange: "medium",
    mistakeTags: ["purpose_clause", "subordinate_word_order"],
    examRelevance: "Helpful for giving reasons and goals in B2 writing."
  }),
  item({
    id: "a2-indefinite-pronouns",
    cefrLevel: "A2",
    category: "Pronouns",
    topic: "indefinite pronouns and articles",
    titleGerman: "Indefinitpronomen und unbestimmte Artikel",
    titleEnglish: "Indefinite pronouns and articles",
    summary: "Words like jemand, niemand, etwas, nichts, man and alle express indefinite persons or things.",
    rules: [
      "jemand and niemand refer to people.",
      "etwas and nichts refer to things or ideas.",
      "man is used for general statements."
    ],
    originalExamples: [
      "Niemand hat die Frage beantwortet.",
      "Man sollte regelmäßig wiederholen."
    ],
    prerequisites: ["a1-pronouns"],
    questionTypes: ["pronoun choice", "sentence completion"],
    difficultyRange: "easy-medium",
    mistakeTags: ["indefinite_pronouns"],
    examRelevance: "Useful for general statements in speaking and writing."
  }),
  item({
    id: "a2-indirect-question",
    cefrLevel: "A2",
    category: "Subordinate clauses",
    topic: "indirect questions with question words and ob",
    titleGerman: "Indirekte Fragesätze",
    titleEnglish: "Indirect questions",
    summary: "Use indirect questions after phrases like Können Sie mir sagen, Ich weiß nicht, and Es ist unklar.",
    rules: [
      "With a question word, keep the question word.",
      "For yes/no questions, use ob.",
      "The finite verb stands at the end."
    ],
    originalExamples: [
      "Können Sie mir sagen, wann der Kurs beginnt?",
      "Ich weiß nicht, ob ich die Prüfung bestehe."
    ],
    prerequisites: ["a2-dass-clause"],
    questionTypes: ["word order", "ob vs question word"],
    difficultyRange: "medium",
    mistakeTags: ["indirect_question", "subordinate_word_order"],
    examRelevance: "Useful in formal emails and polite questions."
  }),
  item({
    id: "a2-demonstratives",
    cefrLevel: "A2",
    category: "Pronouns",
    topic: "demonstrative articles and pronouns",
    titleGerman: "Demonstrativartikel und Demonstrativpronomen",
    titleEnglish: "Demonstratives",
    summary: "Words like dieser, diese, dieses point clearly to a person, object or idea.",
    rules: [
      "Demonstratives take adjective-like endings.",
      "They can stand before a noun or replace a noun.",
      "They are stronger than normal definite articles."
    ],
    originalExamples: [
      "Diese Lösung ist besser.",
      "Mit diesem Vorschlag bin ich einverstanden."
    ],
    prerequisites: ["a2-adjective-declension"],
    questionTypes: ["ending choice", "reference choice"],
    difficultyRange: "medium",
    mistakeTags: ["demonstratives", "adjective_declension"],
    examRelevance: "Useful for structured argumentation."
  }),
  item({
    id: "a2-futur-i",
    cefrLevel: "A2",
    category: "Tenses",
    topic: "Futur I",
    titleGerman: "Futur I",
    titleEnglish: "Future I",
    summary: "Futur I uses werden + infinitive, but German often uses present tense for planned future events.",
    rules: [
      "Futur I: werden + infinitive.",
      "The infinitive stands at the end.",
      "Present tense with a time expression can also refer to the future."
    ],
    originalExamples: [
      "Ich werde morgen den Text wiederholen.",
      "Nächste Woche schreibe ich einen Test."
    ],
    prerequisites: ["a1-present-tense"],
    questionTypes: ["form choice", "future meaning"],
    difficultyRange: "easy-medium",
    mistakeTags: ["futur_i", "werden", "sentence_bracket"],
    examRelevance: "Useful for plans, predictions and promises."
  }),
  item({
    id: "a2-negation",
    cefrLevel: "A2",
    category: "Negation",
    topic: "sentence negation with nicht",
    titleGerman: "Satznegation mit nicht",
    titleEnglish: "Sentence negation with nicht",
    summary: "nicht can negate the whole sentence or a specific part of the sentence.",
    rules: [
      "Negate nouns with kein when they have an indefinite or zero article.",
      "Use nicht for verbs, adjectives, adverbs and specific sentence parts.",
      "nicht often stands before what it negates."
    ],
    originalExamples: [
      "Ich habe keine Zeit.",
      "Ich arbeite heute nicht im Büro, sondern zu Hause."
    ],
    prerequisites: ["a1-basic-negation"],
    questionTypes: ["nicht vs kein", "position of nicht"],
    difficultyRange: "medium",
    mistakeTags: ["negation", "focused_negation"],
    examRelevance: "Essential for clear meaning and correction."
  }),

  // B1
  item({
    id: "b1-perfekt",
    cefrLevel: "B1",
    category: "Tenses",
    topic: "Perfekt with weak, strong, mixed, separable and inseparable verbs",
    titleGerman: "Perfekt",
    titleEnglish: "Present perfect",
    summary: "Perfekt is the main spoken past tense and uses haben or sein plus Partizip II.",
    rules: [
      "Most verbs use haben.",
      "Movement and change-of-state verbs often use sein.",
      "Separable verbs place ge after the prefix; inseparable verbs use no ge."
    ],
    originalExamples: [
      "Ich habe den Termin verschoben.",
      "Wir sind gestern nach München gefahren."
    ],
    prerequisites: ["a1-past-participles"],
    questionTypes: ["auxiliary choice", "participle form"],
    difficultyRange: "medium",
    mistakeTags: ["perfekt", "sentence_bracket"],
    examRelevance: "Required for narration and everyday reporting."
  }),
  item({
    id: "b1-praeteritum-plusquamperfekt",
    cefrLevel: "B1",
    category: "Tenses",
    topic: "Präteritum and Plusquamperfekt",
    titleGerman: "Präteritum und Plusquamperfekt",
    titleEnglish: "Simple past and past perfect",
    summary: "Use Präteritum for written past narration and Plusquamperfekt for earlier past.",
    rules: [
      "Präteritum is common in written texts.",
      "Plusquamperfekt shows what happened before another past event.",
      "Modal verbs, haben and sein are frequent in Präteritum."
    ],
    originalExamples: [
      "Der Bericht erschien am Montag.",
      "Nachdem wir angekommen waren, begann die Veranstaltung."
    ],
    prerequisites: ["a2-praeteritum", "a2-plusquamperfekt"],
    questionTypes: ["tense choice", "event order"],
    difficultyRange: "medium",
    mistakeTags: ["praeteritum", "plusquamperfekt"],
    examRelevance: "Important for reading and written storytelling."
  }),
  item({
    id: "b1-main-subordinate-questions",
    cefrLevel: "B1",
    category: "Sentence types",
    topic: "main clauses, subordinate clauses and question clauses",
    titleGerman: "Hauptsätze, Nebensätze und Fragesätze",
    titleEnglish: "Main clauses, subordinate clauses and question clauses",
    summary: "B1 requires secure control of verb position in different sentence types.",
    rules: [
      "Main clause: finite verb usually in position 2.",
      "Subordinate clause: finite verb at the end.",
      "Indirect question: question word or ob + verb at the end."
    ],
    originalExamples: [
      "Heute wiederhole ich Grammatik.",
      "Ich weiß nicht, ob die Antwort richtig ist."
    ],
    prerequisites: ["a2-dass-clause", "a2-indirect-question"],
    questionTypes: ["word order", "clause type recognition"],
    difficultyRange: "medium",
    mistakeTags: ["word_order", "subordinate_word_order"],
    examRelevance: "Core grammar for all Goethe tasks."
  }),
  item({
    id: "b1-genitive-functions",
    cefrLevel: "B1",
    category: "Cases",
    topic: "Genitive functions and genitive prepositions",
    titleGerman: "Genitiv: Funktionen und Präpositionen",
    titleEnglish: "Genitive functions and prepositions",
    summary: "B1 expands genitive use to formal prepositions such as wegen, trotz and während.",
    rules: [
      "Genitive can show possession, relationship or formal style.",
      "Some prepositions normally take genitive in formal German.",
      "Common examples include wegen, trotz, während, aufgrund."
    ],
    originalExamples: [
      "Trotz des schlechten Wetters fand die Veranstaltung statt.",
      "Aufgrund der hohen Nachfrage gibt es zusätzliche Termine."
    ],
    prerequisites: ["a2-genitive"],
    questionTypes: ["case choice", "formal phrase completion"],
    difficultyRange: "medium-hard",
    mistakeTags: ["genitive", "formal_style"],
    examRelevance: "Very useful for formal writing and reading."
  }),
  item({
    id: "b1-causal-concessive",
    cefrLevel: "B1",
    category: "Connectors",
    topic: "causal and concessive sentences",
    titleGerman: "Kausale und konzessive Sätze",
    titleEnglish: "Causal and concessive sentences",
    summary: "Use connectors to explain reasons and contrast expectations.",
    rules: [
      "weil, da, deshalb and deswegen express reason or consequence.",
      "obwohl, trotzdem and dennoch express contrast.",
      "Connector choice affects word order."
    ],
    originalExamples: [
      "Obwohl der Kurs teuer ist, hat sie sich angemeldet.",
      "Der Kurs ist teuer, trotzdem hat sie sich angemeldet."
    ],
    prerequisites: ["a2-weil-da"],
    questionTypes: ["connector choice", "same meaning transformation"],
    difficultyRange: "medium",
    mistakeTags: ["connectors", "subordinate_word_order"],
    examRelevance: "Essential for structured B2 argumentation."
  }),
  item({
    id: "b1-konjunktiv-ii-expanded",
    cefrLevel: "B1",
    category: "Mood",
    topic: "Konjunktiv II present, past and modal verbs",
    titleGerman: "Konjunktiv II erweitert",
    titleEnglish: "Expanded Konjunktiv II",
    summary: "Use Konjunktiv II for wishes, advice, polite requests and unreal past.",
    rules: [
      "würde + infinitive is common.",
      "hätte/wäre + Partizip II describes unreal past.",
      "Modal verbs have forms like müsste, könnte, dürfte."
    ],
    originalExamples: [
      "Wenn ich mehr gelernt hätte, hätte ich den Test bestanden.",
      "Du könntest jeden Tag zehn Minuten lesen."
    ],
    prerequisites: ["a2-konjunktiv-ii-basic"],
    questionTypes: ["unreal condition", "polite request", "past hypothesis"],
    difficultyRange: "medium-hard",
    mistakeTags: ["konjunktiv_ii", "conditional_clause"],
    examRelevance: "Important in formal letters, advice and discussion."
  }),
  item({
    id: "b1-local-temporal-prepositions",
    cefrLevel: "B1",
    category: "Prepositions",
    topic: "local and temporal prepositions",
    titleGerman: "Lokale und temporale Präpositionen",
    titleEnglish: "Local and temporal prepositions",
    summary: "Use prepositions accurately for place, direction and time.",
    rules: [
      "Local prepositions describe place or direction.",
      "Temporal prepositions describe time, duration or deadline.",
      "Each preposition requires a specific case."
    ],
    originalExamples: [
      "Seit einem Jahr lerne ich Deutsch.",
      "Wir treffen uns vor dem Bahnhof."
    ],
    prerequisites: ["a2-two-way-prepositions"],
    questionTypes: ["preposition choice", "case choice"],
    difficultyRange: "medium",
    mistakeTags: ["prepositions", "two_way_prepositions"],
    examRelevance: "Frequent in listening, reading and writing."
  }),
  item({
    id: "b1-temporal-clauses",
    cefrLevel: "B1",
    category: "Subordinate clauses",
    topic: "temporal clauses with wenn, als, bis, seit, während, nachdem, bevor",
    titleGerman: "Temporale Nebensätze",
    titleEnglish: "Temporal clauses",
    summary: "Temporal clauses show when one action happens in relation to another.",
    rules: [
      "als is used for one-time past events.",
      "wenn is used for repeated events or future/present conditions.",
      "nachdem often combines with Plusquamperfekt to show earlier past."
    ],
    originalExamples: [
      "Als ich in Deutschland ankam, sprach ich kaum Deutsch.",
      "Nachdem ich den Text gelesen hatte, beantwortete ich die Fragen."
    ],
    prerequisites: ["a2-plusquamperfekt"],
    questionTypes: ["connector choice", "tense sequence"],
    difficultyRange: "medium-hard",
    mistakeTags: ["temporal_clause", "plusquamperfekt"],
    examRelevance: "Useful for narratives and complex reading texts."
  }),
  item({
    id: "b1-relative-clauses-attribute",
    cefrLevel: "B1",
    category: "Subordinate clauses",
    topic: "relative clauses as attributes",
    titleGerman: "Relativsätze als Attribute",
    titleEnglish: "Relative clauses as attributes",
    summary: "Relative clauses add precise information about a noun.",
    rules: [
      "The relative pronoun depends on its role in the relative clause.",
      "The finite verb stands at the end.",
      "Prepositions can stand before the relative pronoun."
    ],
    originalExamples: [
      "Das ist ein Thema, über das viele diskutieren.",
      "Ich suche eine App, mit der ich Grammatik üben kann."
    ],
    prerequisites: ["a2-relative-clause"],
    questionTypes: ["relative pronoun choice", "preposition + relative pronoun"],
    difficultyRange: "medium-hard",
    mistakeTags: ["relative_clause", "prepositional_verbs"],
    examRelevance: "Key to longer B2 writing."
  }),
  item({
    id: "b1-modal-verbs",
    cefrLevel: "B1",
    category: "Verbs",
    topic: "modal verbs",
    titleGerman: "Modalverben",
    titleEnglish: "Modal verbs",
    summary: "Modal verbs express ability, obligation, permission, intention and recommendation.",
    rules: [
      "The modal verb is conjugated.",
      "The main verb stands as an infinitive at the end.",
      "Different modal verbs can change the tone strongly."
    ],
    originalExamples: [
      "Man sollte die Ergebnisse kritisch prüfen.",
      "Die Unterlagen müssen bis Freitag eingereicht werden."
    ],
    prerequisites: ["a2-modal-praeteritum"],
    questionTypes: ["meaning choice", "sentence bracket"],
    difficultyRange: "medium",
    mistakeTags: ["modal_verbs", "sentence_bracket"],
    examRelevance: "Useful for advice, obligation and formal instructions."
  }),
  item({
    id: "b1-infinitive-clauses",
    cefrLevel: "B1",
    category: "Infinitive structures",
    topic: "infinitive clauses",
    titleGerman: "Infinitivsätze mit zu",
    titleEnglish: "Infinitive clauses with zu",
    summary: "Infinitive clauses create compact B1/B2 sentences after many expressions.",
    rules: [
      "zu stands directly before the infinitive.",
      "With separable verbs, zu goes between prefix and verb.",
      "um ... zu expresses purpose when the subject is the same."
    ],
    originalExamples: [
      "Es ist wichtig, regelmäßig zu üben.",
      "Ich lerne Deutsch, um die Prüfung zu bestehen."
    ],
    prerequisites: ["a2-purpose-damit"],
    questionTypes: ["zu position", "damit vs um zu"],
    difficultyRange: "medium",
    mistakeTags: ["infinitive_clause", "purpose_clause"],
    examRelevance: "Improves formal B2 sentence variety."
  }),
  item({
    id: "b1-passive",
    cefrLevel: "B1",
    category: "Voice",
    topic: "passive voice",
    titleGerman: "Vorgangspassiv",
    titleEnglish: "Passive voice",
    summary: "The passive focuses on the action or result rather than the person doing it.",
    rules: [
      "Form: werden + Partizip II.",
      "The accusative object of the active sentence becomes the subject.",
      "The agent can be omitted if it is unknown or unimportant."
    ],
    originalExamples: [
      "Der Antrag wird geprüft.",
      "Die Ergebnisse wurden gestern veröffentlicht."
    ],
    prerequisites: ["b1-perfekt"],
    questionTypes: ["active-passive transformation", "auxiliary choice"],
    difficultyRange: "medium-hard",
    mistakeTags: ["passive", "werden"],
    examRelevance: "Common in official texts and formal writing."
  }),
  item({
    id: "b1-werden-functions",
    cefrLevel: "B1",
    category: "Verbs",
    topic: "meaning and function of werden",
    titleGerman: "Bedeutung und Funktion von werden",
    titleEnglish: "Meanings and functions of werden",
    summary: "werden can mean become, mark future, form passive or combine with Konjunktiv II structures.",
    rules: [
      "Main verb: Ich werde müde.",
      "Future: Ich werde morgen lernen.",
      "Passive: Der Text wird korrigiert."
    ],
    originalExamples: [
      "Die Aufgabe wird schwieriger.",
      "Der Termin wird verschoben."
    ],
    prerequisites: ["a2-futur-i", "b1-passive"],
    questionTypes: ["identify function", "sentence completion"],
    difficultyRange: "medium-hard",
    mistakeTags: ["werden", "passive", "futur_i"],
    examRelevance: "Important for reading comprehension and grammar accuracy."
  }),
  item({
    id: "b1-coordinating-conjunctions",
    cefrLevel: "B1",
    category: "Connectors",
    topic: "coordinating conjunctions",
    titleGerman: "Nebenordnende Konjunktionen",
    titleEnglish: "Coordinating conjunctions",
    summary: "Coordinating conjunctions connect equal sentence parts or clauses.",
    rules: [
      "und, oder, aber, denn and sondern do not send the verb to the end.",
      "sondern corrects a negative statement.",
      "denn gives a reason with main-clause word order."
    ],
    originalExamples: [
      "Ich lerne nicht abends, sondern morgens.",
      "Ich wiederhole die Wörter, denn morgen schreibe ich einen Test."
    ],
    prerequisites: ["a2-negation"],
    questionTypes: ["connector choice", "word order"],
    difficultyRange: "medium",
    mistakeTags: ["connectors", "focused_negation"],
    examRelevance: "Useful for clear B2 writing."
  }),

  // B2
  item({
    id: "b2-nouns-genus-number-case",
    cefrLevel: "B2",
    category: "Nouns",
    topic: "noun meaning, gender, number and case",
    titleGerman: "Nomen: Genus, Numerus und Kasus",
    titleEnglish: "Nouns: gender, number and case",
    summary: "B2 requires more secure control of noun categories and agreement.",
    rules: [
      "Every German noun has a grammatical gender.",
      "Articles and adjectives must agree with gender, number and case.",
      "Some nouns usually appear only in singular or plural."
    ],
    originalExamples: [
      "Die nachhaltige Lösung überzeugt viele Verbraucher.",
      "Mit diesen neuen Erkenntnissen verändert sich die Diskussion."
    ],
    prerequisites: ["a2-adjective-declension", "a2-genitive"],
    questionTypes: ["agreement", "article choice", "case recognition"],
    difficultyRange: "medium-hard",
    mistakeTags: ["adjective_declension", "genitive"],
    examRelevance: "Crucial for accurate B2 writing."
  }),
  item({
    id: "b2-sentence-types-position",
    cefrLevel: "B2",
    category: "Word order",
    topic: "sentence types and position of sentence elements",
    titleGerman: "Satzarten und Stellung der Satzglieder",
    titleEnglish: "Sentence types and position of sentence elements",
    summary: "B2 learners must control verb position, sentence brackets and information focus.",
    rules: [
      "The finite verb is central to German word order.",
      "Position 1 can be used to highlight information.",
      "Long sentences must still keep a clear sentence bracket."
    ],
    originalExamples: [
      "Aus diesem Grund entscheiden sich viele für ein hybrides Modell.",
      "Die Unterlagen müssen bis Freitag eingereicht werden."
    ],
    prerequisites: ["b1-main-subordinate-questions"],
    questionTypes: ["sentence ordering", "sentence bracket", "focus"],
    difficultyRange: "hard",
    mistakeTags: ["word_order", "sentence_bracket"],
    examRelevance: "Essential for high-quality B2 output."
  }),
  item({
    id: "b2-negation-focus",
    cefrLevel: "B2",
    category: "Negation",
    topic: "negation and focused negation",
    titleGerman: "Negation und Fokus",
    titleEnglish: "Negation and focus",
    summary: "The position of nicht changes what exactly is negated.",
    rules: [
      "nicht stands before the element it specifically negates.",
      "Use sondern to correct a negative statement.",
      "General negation follows typical placement rules but can vary with focus."
    ],
    originalExamples: [
      "Ich habe nicht den Preis kritisiert, sondern die Qualität.",
      "Sie arbeitet nicht im Büro, sondern zu Hause."
    ],
    prerequisites: ["a2-negation", "b1-coordinating-conjunctions"],
    questionTypes: ["choose correct nicht position", "meaning comparison"],
    difficultyRange: "hard",
    mistakeTags: ["focused_negation", "negation"],
    examRelevance: "Important for precise argumentative writing."
  }),
  item({
    id: "b2-adverbial-clauses",
    cefrLevel: "B2",
    category: "Subordinate clauses",
    topic: "adverbial clauses: causal, concessive, modal, conditional, temporal, consecutive and adversative",
    titleGerman: "Adverbiale Nebensätze",
    titleEnglish: "Adverbial subordinate clauses",
    summary: "B2 reading and writing rely heavily on connectors expressing reason, contrast, time, result and condition.",
    rules: [
      "Subordinating connectors send the finite verb to the end.",
      "Different connectors express different logical relationships.",
      "The same meaning can often be expressed with a main-clause connector."
    ],
    originalExamples: [
      "Obwohl die Maßnahme teuer ist, wird sie unterstützt.",
      "Die Nachfrage ist gestiegen, sodass die Preise erhöht wurden."
    ],
    prerequisites: ["b1-causal-concessive", "b1-temporal-clauses"],
    questionTypes: ["connector choice", "meaning transformation", "word order"],
    difficultyRange: "hard",
    mistakeTags: ["connectors", "consecutive_clause", "adversative_clause"],
    examRelevance: "Core B2 skill for reading and argumentation."
  }),
  item({
    id: "b2-object-subject-clauses",
    cefrLevel: "B2",
    category: "Subordinate clauses",
    topic: "clauses as subject and object",
    titleGerman: "Subjekt- und Objektsätze",
    titleEnglish: "Subject and object clauses",
    summary: "Entire clauses can function as the subject or object of a sentence.",
    rules: [
      "dass clauses can be objects after verbs of thinking, saying or feeling.",
      "ob clauses express indirect yes/no questions.",
      "Question-word clauses express indirect wh-questions."
    ],
    originalExamples: [
      "Dass viele Menschen gestresst sind, überrascht kaum.",
      "Es ist unklar, ob die Maßnahme ausreicht."
    ],
    prerequisites: ["a2-dass-clause", "a2-indirect-question"],
    questionTypes: ["clause role", "word order", "ob vs dass"],
    difficultyRange: "medium-hard",
    mistakeTags: ["dass_clause", "indirect_question", "subordinate_word_order"],
    examRelevance: "Common in formal texts and B2 essays."
  }),
  item({
    id: "b2-infinitive-purpose",
    cefrLevel: "B2",
    category: "Infinitive structures",
    topic: "infinitive clauses and purpose clauses",
    titleGerman: "Infinitivsätze und Finalsätze",
    titleEnglish: "Infinitive and purpose clauses",
    summary: "Use zu-infinitives and purpose clauses to make writing more compact and formal.",
    rules: [
      "zu-infinitive clauses often follow adjective-noun expressions and certain verbs.",
      "um ... zu expresses purpose with the same subject.",
      "damit is used especially when subjects are different."
    ],
    originalExamples: [
      "Viele nutzen Apps, um ihren Lernfortschritt zu kontrollieren.",
      "Die Schule erstellt Regeln, damit alle fair arbeiten."
    ],
    prerequisites: ["b1-infinitive-clauses", "a2-purpose-damit"],
    questionTypes: ["um zu vs damit", "zu position", "formal sentence transformation"],
    difficultyRange: "medium-hard",
    mistakeTags: ["infinitive_clause", "purpose_clause"],
    examRelevance: "Improves B2 written style and cohesion."
  }),
  item({
    id: "b2-connectors-paired",
    cefrLevel: "B2",
    category: "Connectors",
    topic: "advanced connectors and paired conjunctions",
    titleGerman: "Konnektoren und mehrteilige Konjunktionen",
    titleEnglish: "Advanced connectors and paired conjunctions",
    summary: "B2 argumentation needs precise connectors such as zwar...aber, sowohl...als auch, weder...noch and je...desto.",
    rules: [
      "Do not mix fixed pairs.",
      "je...desto uses comparative structures.",
      "Connectors can change both meaning and word order."
    ],
    originalExamples: [
      "Je häufiger man liest, desto sicherer wird der Satzbau.",
      "Die App trainiert sowohl Wortschatz als auch Grammatik."
    ],
    prerequisites: ["b1-coordinating-conjunctions", "b2-adverbial-clauses"],
    questionTypes: ["paired connector choice", "sentence ordering"],
    difficultyRange: "hard",
    mistakeTags: ["paired_conjunctions", "connectors", "word_order"],
    examRelevance: "Very useful for Goethe B2 writing and speaking."
  }),
  item({
    id: "b2-passive-formal",
    cefrLevel: "B2",
    category: "Voice",
    topic: "passive voice in formal style",
    titleGerman: "Passiv im formellen Stil",
    titleEnglish: "Passive voice in formal style",
    summary: "Use passive to focus on processes, rules and official actions.",
    rules: [
      "Present passive: wird + Partizip II.",
      "Past passive: wurde + Partizip II.",
      "Modal passive: muss/kann/soll + Partizip II + werden."
    ],
    originalExamples: [
      "Die Ergebnisse werden morgen veröffentlicht.",
      "Der Antrag muss bis Freitag eingereicht werden."
    ],
    prerequisites: ["b1-passive", "b1-modal-verbs"],
    questionTypes: ["active-passive transformation", "identify passive tense", "modal passive"],
    difficultyRange: "hard",
    mistakeTags: ["passive", "sentence_bracket", "werden"],
    examRelevance: "Common in official German and formal writing."
  }),
  item({
    id: "b2-nominalisation-formal",
    cefrLevel: "B2",
    category: "Style",
    topic: "nominalisation and formal written style",
    titleGerman: "Nominalisierung und formeller Stil",
    titleEnglish: "Nominalisation and formal style",
    summary: "Nominal style is common in formal B2 texts, reports and academic arguments.",
    rules: [
      "Verbs and clauses can often become noun phrases.",
      "Nominal style often uses genitive and prepositional phrases.",
      "Use it carefully; too much nominal style can sound heavy."
    ],
    originalExamples: [
      "Die tägliche Nutzung sozialer Medien hat zugenommen.",
      "Aufgrund der hohen Nachfrage kommt es zu Wartezeiten."
    ],
    prerequisites: ["b1-genitive-functions", "b2-nouns-genus-number-case"],
    questionTypes: ["rewrite formally", "choose formal expression"],
    difficultyRange: "hard",
    mistakeTags: ["nominalisation", "formal_style", "genitive"],
    examRelevance: "Raises the quality of B2 writing."
  }),
  item({
    id: "b2-tekamolo",
    cefrLevel: "B2",
    category: "Word order",
    topic: "TeKaMoLo and adverbial order",
    titleGerman: "TeKaMoLo und Adverbialreihenfolge",
    titleEnglish: "TeKaMoLo and adverbial order",
    summary: "TeKaMoLo is a useful guide for neutral order: temporal, causal, modal, local, although context can change focus.",
    rules: [
      "Temporal = when.",
      "Causal = why.",
      "Modal = how.",
      "Local = where or where to.",
      "German allows fronting for emphasis."
    ],
    originalExamples: [
      "Wir treffen uns morgen wegen der Prüfung online in der Lerngruppe.",
      "Aus Zeitgründen arbeitet sie heute zu Hause."
    ],
    prerequisites: ["b2-sentence-types-position"],
    questionTypes: ["best neutral order", "focus change"],
    difficultyRange: "hard",
    mistakeTags: ["tekamolo", "word_order"],
    examRelevance: "Helps produce natural longer sentences."
  }),
  item({
    id: "b2-exam-argumentation",
    cefrLevel: "B2",
    category: "Exam strategy",
    topic: "B2 argumentation structures",
    titleGerman: "Argumentationsstrukturen für B2",
    titleEnglish: "B2 argumentation structures",
    summary: "B2 tasks reward clear position, reasons, examples, contrast and conclusion.",
    rules: [
      "State your position clearly.",
      "Use connectors to show logic.",
      "Support arguments with concrete examples.",
      "End with a conclusion or recommendation."
    ],
    originalExamples: [
      "Meines Erachtens sollte die Schule klare Regeln einführen.",
      "Einerseits bietet das Homeoffice Flexibilität, andererseits kann die Erreichbarkeit zur Belastung werden."
    ],
    prerequisites: ["b2-connectors-paired", "b2-nominalisation-formal"],
    questionTypes: ["essay structure", "connector choice", "checklist feedback"],
    difficultyRange: "hard",
    mistakeTags: ["formal_style", "connectors", "author_opinion"],
    examRelevance: "Directly supports Goethe B2 writing and speaking."
  })
];

export const curriculumLevels = ["A2", "B1", "B2"];

export function getCurriculumByLevel(level) {
  if (!level || level === "All") return curriculum;
  return curriculum.filter((item) => item.cefrLevel === level);
}

export function getCurriculumItem(id) {
  return curriculum.find((item) => item.id === id) || curriculum[0];
}

export function getCurriculumByTag(tag) {
  return curriculum.filter((item) => item.mistakeTags.includes(tag));
}

export function getAvailableCurriculumTopics(level = "B2") {
  return getCurriculumByLevel(level).filter((item) => item.status === "available");
}

export function getMasteryForTopic(save, topicId) {
  const mastery = save?.grammarMastery?.[topicId];

  return {
    attempts: mastery?.attempts || 0,
    correct: mastery?.correct || 0,
    accuracy: mastery?.attempts ? Math.round((mastery.correct / mastery.attempts) * 100) : 0,
    state: mastery?.state || "introduced",
    lastPractised: mastery?.lastPractised || null
  };
}