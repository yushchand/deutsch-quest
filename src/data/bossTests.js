// Original B2 Mini Boss Test for Deutsch Quest.
// This combines reading, grammar, writing and speaking.
// Pass mark: 75%. Passing awards the "B2 Demo Challenger" badge.

export const bossTests = [
  {
    id: "b2-mini-boss",
    title: "B2 Mini Boss Test",
    level: "B2",
    description:
      "Complete a mixed Goethe-style challenge covering reading, grammar, writing and speaking.",
    passMark: 75,
    reward: 150,
    estimatedMinutes: 45,
    badge: {
      id: "badge-b2-demo-challenger",
      name: "B2 Demo Challenger",
      description: "Awarded for passing the B2 Mini Boss Test."
    },

    reading: {
      id: "boss-reading-digital-detox",
      title: "Digitale Auszeiten im Alltag",
      topic: "Technology, health and society",
      level: "B2",
      context:
        "A commentary about digital breaks and why individual discipline alone may not solve the problem.",
      text: `Smartphones begleiten viele Menschen vom Aufstehen bis zum Einschlafen. Sie dienen als Wecker, Nachrichtenzentrale, Navigationsgerät und Unterhaltungsmedium. Gerade weil sie so viele nützliche Funktionen vereinen, fällt es schwer, sie bewusst beiseitezulegen. Selbst kurze Wartezeiten werden häufig genutzt, um Nachrichten zu lesen oder soziale Netzwerke zu prüfen.

Als Reaktion darauf werden sogenannte digitale Auszeiten immer beliebter. Manche schalten ihr Telefon abends vollständig aus, andere verzichten am Wochenende auf soziale Medien. Solche Maßnahmen können durchaus hilfreich sein. Wer nicht ständig auf Benachrichtigungen reagiert, arbeitet konzentrierter und nimmt seine Umgebung bewusster wahr. Allerdings gelingt es vielen nur für kurze Zeit, ihre Gewohnheiten zu verändern.

Das liegt nicht ausschließlich an mangelnder Disziplin. Zahlreiche Anwendungen sind so gestaltet, dass sie die Aufmerksamkeit möglichst lange binden. Neue Inhalte werden ohne Ende angezeigt, während Hinweise auf Nachrichten das Gefühl erzeugen, etwas zu verpassen. Deshalb greift die Forderung, jeder müsse lediglich verantwortungsvoller mit seinem Telefon umgehen, zu kurz.

Meines Erachtens sind sowohl die Nutzer als auch die Anbieter gefordert. Einzelne können Benachrichtigungen ausschalten und feste bildschirmfreie Zeiten einführen. Gleichzeitig sollten Plattformen Einstellungen anbieten, die eine selbstbestimmte Nutzung erleichtern. Digitale Technik ist nicht grundsätzlich schädlich. Problematisch wird sie dort, wo sie unsere Aufmerksamkeit kontrolliert, statt uns bei unseren Zielen zu unterstützen.`,
      glossary: [
        {
          word: "etwas beiseitelegen",
          meaning: "to put something aside"
        },
        {
          word: "auf etwas verzichten",
          meaning: "to do without something"
        },
        {
          word: "durchaus",
          meaning: "certainly, indeed"
        },
        {
          word: "die Gewohnheit",
          meaning: "habit"
        },
        {
          word: "mangelnde Disziplin",
          meaning: "lack of discipline"
        },
        {
          word: "die Aufmerksamkeit binden",
          meaning: "to hold someone's attention"
        },
        {
          word: "zu kurz greifen",
          meaning: "to be insufficient or oversimplified"
        },
        {
          word: "selbstbestimmt",
          meaning: "self-determined"
        }
      ],
      questions: [
        {
          id: "boss-read-01",
          type: "main idea",
          prompt: "Was ist die Hauptaussage des Textes?",
          options: [
            "Smartphones sollten vollständig verboten werden.",
            "Digitale Auszeiten sind unnötig, weil Technik immer hilfreich ist.",
            "Ein bewusster Umgang mit Technik erfordert Maßnahmen von Nutzern und Anbietern.",
            "Nur soziale Netzwerke verursachen Konzentrationsprobleme."
          ],
          correctAnswer:
            "Ein bewusster Umgang mit Technik erfordert Maßnahmen von Nutzern und Anbietern.",
          explanation:
            "The final paragraph states that both users and providers have responsibilities. The author does not demand a complete ban.",
          tags: ["reading_main_idea"],
          difficulty: "medium",
          xp: 10
        },
        {
          id: "boss-read-02",
          type: "detail",
          prompt:
            "Welchen Vorteil digitaler Auszeiten nennt der Text ausdrücklich?",
          options: [
            "Man benötigt keinen Wecker mehr.",
            "Man arbeitet konzentrierter.",
            "Man bekommt mehr Nachrichten.",
            "Man lernt automatisch schneller."
          ],
          correctAnswer: "Man arbeitet konzentrierter.",
          explanation:
            "Paragraph 2 says that people who do not constantly react to notifications work with better concentration.",
          tags: ["reading_detail"],
          difficulty: "easy",
          xp: 5
        },
        {
          id: "boss-read-03",
          type: "author opinion",
          prompt:
            "Warum hält der Autor den Hinweis auf persönliche Verantwortung allein für unzureichend?",
          options: [
            "Weil die meisten Menschen kein Smartphone besitzen",
            "Weil Anwendungen gezielt versuchen, die Aufmerksamkeit lange zu binden",
            "Weil digitale Auszeiten gesetzlich verboten sind",
            "Weil Benachrichtigungen nicht ausgeschaltet werden können"
          ],
          correctAnswer:
            "Weil Anwendungen gezielt versuchen, die Aufmerksamkeit lange zu binden",
          explanation:
            "The author argues that many applications are designed to keep users engaged, so the issue is not simply a lack of personal discipline.",
          tags: ["author_opinion", "reading_detail"],
          difficulty: "medium",
          xp: 10
        },
        {
          id: "boss-read-04",
          type: "vocabulary in context",
          prompt:
            "Was bedeutet „greift zu kurz“ im dritten Absatz?",
          options: [
            "ist zu teuer",
            "ist nicht umfassend genug",
            "kommt zu spät",
            "ist technisch unmöglich"
          ],
          correctAnswer: "ist nicht umfassend genug",
          explanation:
            "'Zu kurz greifen' means that an explanation or solution does not consider enough of the problem.",
          tags: ["vocab_context"],
          difficulty: "hard",
          xp: 15
        },
        {
          id: "boss-read-05",
          type: "inference",
          prompt:
            "Welche Maßnahme würde am ehesten zur Position des Autors passen?",
          options: [
            "Alle Smartphones nach 18 Uhr verbieten",
            "Die Verantwortung vollständig den Nutzern überlassen",
            "Benachrichtigungen begrenzen und Plattformen zu besseren Einstellungen verpflichten",
            "Digitale Geräte nur noch beruflich verwenden"
          ],
          correctAnswer:
            "Benachrichtigungen begrenzen und Plattformen zu besseren Einstellungen verpflichten",
          explanation:
            "This combines personal action with provider responsibility, matching the author's balanced position.",
          tags: ["inference", "author_opinion"],
          difficulty: "hard",
          xp: 15
        }
      ]
    },

    grammarQuestions: [
      {
        id: "boss-grammar-01",
        cefrLevel: "B2",
        topicId: "b2-connectors-paired",
        topic: "concessive connectors",
        prompt: "Choose the correct sentence.",
        options: [
          "Obwohl digitale Pausen hilfreich sind, halten viele Menschen sie nicht lange durch.",
          "Obwohl digitale Pausen sind hilfreich, halten viele Menschen sie nicht lange durch.",
          "Trotzdem digitale Pausen hilfreich sind, viele Menschen halten sie nicht lange durch.",
          "Obwohl sind digitale Pausen hilfreich, halten sie viele Menschen nicht lange durch."
        ],
        correctAnswer:
          "Obwohl digitale Pausen hilfreich sind, halten viele Menschen sie nicht lange durch.",
        acceptedAnswers: [],
        explanation:
          "'Obwohl' introduces a subordinate clause, so the finite verb 'sind' goes to the end. After the initial subordinate clause, the main clause starts with 'halten'.",
        tag: "connectors",
        tags: ["connectors", "subordinate_word_order"],
        difficulty: "medium",
        xp: 10,
        sourceType: "original"
      },
      {
        id: "boss-grammar-02",
        cefrLevel: "B2",
        topicId: "b2-sentence-types-position",
        topic: "sentence bracket",
        prompt: "Choose the sentence with the correct sentence bracket.",
        options: [
          "Viele Benachrichtigungen können die Konzentration erheblich beeinträchtigen.",
          "Viele Benachrichtigungen können beeinträchtigen die Konzentration erheblich.",
          "Viele Benachrichtigungen die Konzentration können erheblich beeinträchtigen.",
          "Viele Benachrichtigungen können die Konzentration beeinträchtigen erheblich."
        ],
        correctAnswer:
          "Viele Benachrichtigungen können die Konzentration erheblich beeinträchtigen.",
        acceptedAnswers: [],
        explanation:
          "The conjugated modal verb is in position 2 and the infinitive stands at the end: 'können ... beeinträchtigen'.",
        tag: "sentence_bracket",
        tags: ["sentence_bracket", "word_order"],
        difficulty: "medium",
        xp: 10,
        sourceType: "original"
      },
      {
        id: "boss-grammar-03",
        cefrLevel: "B2",
        topicId: "b2-passive-formal",
        topic: "modal passive",
        prompt:
          "Complete: Die Datenschutzeinstellungen ______ leichter gefunden werden.",
        options: ["müssen", "müssen werden", "werden müssen gefunden", "müssten gefunden"],
        correctAnswer: "müssen",
        acceptedAnswers: [],
        explanation:
          "The full sentence is 'Die Datenschutzeinstellungen müssen leichter gefunden werden.' The option supplies the conjugated modal; 'gefunden werden' is already present.",
        tag: "passive",
        tags: ["passive", "sentence_bracket"],
        difficulty: "hard",
        xp: 15,
        sourceType: "original"
      },
      {
        id: "boss-grammar-04",
        cefrLevel: "B2",
        topicId: "b2-konjunktiv-ii",
        topic: "Konjunktiv II",
        prompt: "Choose the correct unreal conditional sentence.",
        options: [
          "Wenn weniger Benachrichtigungen erscheinen würden, könnten sich viele Menschen besser konzentrieren.",
          "Wenn weniger Benachrichtigungen würden erscheinen, viele Menschen könnten sich besser konzentrieren.",
          "Wenn weniger Benachrichtigungen erschienen werden, könnten viele Menschen besser konzentrieren.",
          "Wenn würden weniger Benachrichtigungen erscheinen, könnten sich viele Menschen besser konzentrieren."
        ],
        correctAnswer:
          "Wenn weniger Benachrichtigungen erscheinen würden, könnten sich viele Menschen besser konzentrieren.",
        acceptedAnswers: [],
        explanation:
          "In the subordinate clause, the infinitive and 'würden' stand at the end. The main clause uses 'könnten' in Konjunktiv II.",
        tag: "konjunktiv_ii",
        tags: ["konjunktiv_ii", "conditional_clause", "subordinate_word_order"],
        difficulty: "hard",
        xp: 15,
        sourceType: "original"
      },
      {
        id: "boss-grammar-05",
        cefrLevel: "B2",
        topicId: "b2-object-subject-clauses",
        topic: "indirect questions",
        prompt: "Complete: Viele Nutzer wissen nicht, ______.",
        options: [
          "wie sie alle Benachrichtigungen ausschalten können",
          "wie können sie alle Benachrichtigungen ausschalten",
          "wie sie können alle Benachrichtigungen ausschalten",
          "wie alle Benachrichtigungen sie ausschalten können"
        ],
        correctAnswer:
          "wie sie alle Benachrichtigungen ausschalten können",
        acceptedAnswers: [],
        explanation:
          "An indirect question uses subordinate-clause order. With a modal verb, the infinitive and modal stand at the end: 'ausschalten können'.",
        tag: "indirect_question",
        tags: ["indirect_question", "subordinate_word_order"],
        difficulty: "medium",
        xp: 10,
        sourceType: "original"
      },
      {
        id: "boss-grammar-06",
        cefrLevel: "B2",
        topicId: "b2-nominalisation-formal",
        topic: "nominalisation",
        prompt:
          "Choose the most formal nominalised version of: 'Viele Menschen nutzen ihr Smartphone ständig.'",
        options: [
          "Die ständige Nutzung des Smartphones ist weit verbreitet.",
          "Das ständig Nutzen vom Smartphone ist weit verbreitet.",
          "Viele Menschen sind ständig das Smartphone nutzen.",
          "Die Menschen nutzen ständig, was das Smartphone ist."
        ],
        correctAnswer:
          "Die ständige Nutzung des Smartphones ist weit verbreitet.",
        acceptedAnswers: [],
        explanation:
          "'Die Nutzung' is the correct nominalisation. 'des Smartphones' is a formal genitive phrase.",
        tag: "nominalisation",
        tags: ["nominalisation", "genitive", "formal_style"],
        difficulty: "hard",
        xp: 15,
        sourceType: "original"
      },
      {
        id: "boss-grammar-07",
        cefrLevel: "B2",
        topicId: "b2-negation-focus",
        topic: "focused negation",
        prompt:
          "Which sentence means that the speaker rejects notifications, not digital technology in general?",
        options: [
          "Ich lehne nicht digitale Technik ab, sondern ständige Benachrichtigungen.",
          "Ich lehne digitale Technik nicht ab, sondern ständige Benachrichtigungen.",
          "Nicht ich lehne digitale Technik ab, sondern ständige Benachrichtigungen.",
          "Ich nicht lehne digitale Technik ab, sondern ständige Benachrichtigungen."
        ],
        correctAnswer:
          "Ich lehne nicht digitale Technik ab, sondern ständige Benachrichtigungen.",
        acceptedAnswers: [],
        explanation:
          "'Nicht' stands directly before 'digitale Technik', the element being corrected by 'sondern ständige Benachrichtigungen'.",
        tag: "focused_negation",
        tags: ["focused_negation", "negation"],
        difficulty: "hard",
        xp: 15,
        sourceType: "original"
      },
      {
        id: "boss-grammar-08",
        cefrLevel: "B2",
        topicId: "b2-connectors-paired",
        topic: "paired conjunctions",
        prompt: "Complete: Die App ist ______ praktisch, ______ sie lenkt auch häufig ab.",
        options: [
          "zwar / aber",
          "sowohl / noch",
          "weder / als auch",
          "je / aber"
        ],
        correctAnswer: "zwar / aber",
        acceptedAnswers: [],
        explanation:
          "'Zwar ... aber' acknowledges one point and then introduces a contrasting point.",
        tag: "paired_conjunctions",
        tags: ["paired_conjunctions", "connectors"],
        difficulty: "medium",
        xp: 10,
        sourceType: "original"
      },
      {
        id: "boss-grammar-09",
        cefrLevel: "B2",
        topicId: "b2-tekamolo",
        topic: "TeKaMoLo",
        prompt: "Choose the most natural neutral word order.",
        options: [
          "Viele Menschen schalten abends aus gesundheitlichen Gründen bewusst ihr Smartphone im Schlafzimmer aus.",
          "Viele Menschen schalten im Schlafzimmer bewusst abends ihr Smartphone aus gesundheitlichen Gründen aus.",
          "Viele Menschen aus gesundheitlichen Gründen ihr Smartphone schalten abends im Schlafzimmer bewusst aus.",
          "Viele Menschen schalten bewusst im Schlafzimmer aus gesundheitlichen Gründen abends ihr Smartphone aus."
        ],
        correctAnswer:
          "Viele Menschen schalten abends aus gesundheitlichen Gründen bewusst ihr Smartphone im Schlafzimmer aus.",
        acceptedAnswers: [],
        explanation:
          "The selected option follows a natural temporal-causal-modal-local order: abends, aus gesundheitlichen Gründen, bewusst, im Schlafzimmer.",
        tag: "tekamolo",
        tags: ["tekamolo", "word_order", "sentence_bracket"],
        difficulty: "hard",
        xp: 15,
        sourceType: "original"
      },
      {
        id: "boss-grammar-10",
        cefrLevel: "B2",
        topicId: "b2-infinitive-purpose",
        topic: "purpose clauses",
        prompt:
          "Choose the correct sentence when the subjects are different.",
        options: [
          "Plattformen sollten klare Einstellungen anbieten, damit Nutzer ihre Aufmerksamkeit besser kontrollieren können.",
          "Plattformen sollten klare Einstellungen anbieten, um Nutzer ihre Aufmerksamkeit besser kontrollieren zu können.",
          "Plattformen sollten klare Einstellungen anbieten, damit können Nutzer ihre Aufmerksamkeit besser kontrollieren.",
          "Plattformen sollten klare Einstellungen anbieten, um die Nutzer können ihre Aufmerksamkeit besser kontrollieren."
        ],
        correctAnswer:
          "Plattformen sollten klare Einstellungen anbieten, damit Nutzer ihre Aufmerksamkeit besser kontrollieren können.",
        acceptedAnswers: [],
        explanation:
          "The subjects differ: platforms offer settings, while users control their attention. Therefore 'damit' is required.",
        tag: "purpose_clause",
        tags: ["purpose_clause", "subordinate_word_order"],
        difficulty: "medium",
        xp: 10,
        sourceType: "original"
      }
    ],

    writing: {
      id: "boss-writing-digital-balance",
      title: "Forumsbeitrag: Digitale Balance",
      type: "forum-post",
      targetWordCount: 120,
      recommendedMinutes: 15,
      prompt:
        "Schreiben Sie einen Forumsbeitrag zum Thema „Brauchen wir feste bildschirmfreie Zeiten?“",
      instructions: [
        "Äußern Sie Ihre Meinung.",
        "Nennen Sie mindestens einen Vorteil bildschirmfreier Zeiten.",
        "Gehen Sie auf einen möglichen Nachteil ein.",
        "Machen Sie einen konkreten Vorschlag für den Alltag."
      ],
      usefulLanguage: [
        "Meines Erachtens ...",
        "Ein wesentlicher Vorteil besteht darin, dass ...",
        "Allerdings muss berücksichtigt werden, dass ...",
        "Aus diesem Grund schlage ich vor, ...",
        "Zusammenfassend lässt sich sagen, dass ..."
      ],
      checklist: [
        {
          id: "boss-writing-opinion",
          label: "I clearly stated my opinion.",
          points: 1,
          tag: "author_opinion"
        },
        {
          id: "boss-writing-advantage",
          label: "I explained at least one advantage.",
          points: 1,
          tag: "formal_style"
        },
        {
          id: "boss-writing-disadvantage",
          label: "I discussed at least one disadvantage.",
          points: 1,
          tag: "connectors"
        },
        {
          id: "boss-writing-suggestion",
          label: "I made a concrete suggestion.",
          points: 1,
          tag: "formal_style"
        },
        {
          id: "boss-writing-connectors",
          label: "I used at least three suitable connectors.",
          points: 1,
          tag: "connectors"
        },
        {
          id: "boss-writing-structure",
          label: "My text has a clear introduction, body and conclusion.",
          points: 1,
          tag: "formal_style"
        },
        {
          id: "boss-writing-words",
          label: "I wrote at least 120 words.",
          points: 1,
          tag: "formal_style"
        },
        {
          id: "boss-writing-review",
          label: "I checked verb position, cases and adjective endings.",
          points: 1,
          tag: "word_order"
        }
      ],
      modelAnswer: `Meines Erachtens sind feste bildschirmfreie Zeiten sinnvoll, weil digitale Geräte einen immer größeren Teil unseres Alltags bestimmen. Ein wesentlicher Vorteil besteht darin, dass man sich ohne Benachrichtigungen besser auf Gespräche, Arbeit oder Erholung konzentrieren kann. Außerdem fällt es vielen Menschen leichter einzuschlafen, wenn sie ihr Smartphone am Abend nicht mehr benutzen.

Allerdings muss berücksichtigt werden, dass digitale Geräte auch praktisch und manchmal notwendig sind. Wer beruflich erreichbar sein muss oder auf eine wichtige Nachricht wartet, kann nicht immer vollständig auf das Smartphone verzichten.

Aus diesem Grund schlage ich flexible, aber verbindliche Regeln vor. Beispielsweise könnte man während der Mahlzeiten und in der letzten Stunde vor dem Schlafengehen alle Benachrichtigungen ausschalten. Familien könnten außerdem gemeinsam festlegen, wann Geräte beiseitegelegt werden.

Zusammenfassend lässt sich sagen, dass bildschirmfreie Zeiten die Lebensqualität verbessern können, sofern sie realistisch geplant werden.`
    },

    speaking: {
      id: "boss-speaking-technology",
      title: "Kurzvortrag: Technik und Lebensqualität",
      type: "short-presentation",
      preparationMinutes: 3,
      speakingMinutes: 3,
      prompt:
        "Sprechen Sie über die Frage: „Verbessert digitale Technik unsere Lebensqualität?“",
      structure: [
        "Führen Sie in das Thema ein.",
        "Nennen Sie mindestens einen Vorteil.",
        "Nennen Sie mindestens einen Nachteil.",
        "Geben Sie ein konkretes Beispiel.",
        "Äußern Sie Ihre Meinung und formulieren Sie ein Fazit."
      ],
      usefulLanguage: [
        "In meinem Vortrag möchte ich über ... sprechen.",
        "Dafür spricht, dass ...",
        "Dagegen lässt sich einwenden, dass ...",
        "Ein Beispiel dafür ist ...",
        "Aus meiner Sicht ...",
        "Abschließend lässt sich sagen, dass ..."
      ],
      checklist: [
        {
          id: "boss-speaking-introduction",
          label: "I introduced the topic clearly.",
          points: 1,
          tag: "speaking_structure"
        },
        {
          id: "boss-speaking-advantage",
          label: "I explained at least one advantage.",
          points: 1,
          tag: "speaking_structure"
        },
        {
          id: "boss-speaking-disadvantage",
          label: "I explained at least one disadvantage.",
          points: 1,
          tag: "speaking_structure"
        },
        {
          id: "boss-speaking-example",
          label: "I included a concrete example.",
          points: 1,
          tag: "speaking_structure"
        },
        {
          id: "boss-speaking-opinion",
          label: "I stated and supported my opinion.",
          points: 1,
          tag: "author_opinion"
        },
        {
          id: "boss-speaking-connectors",
          label: "I used connectors to organise my answer.",
          points: 1,
          tag: "connectors"
        },
        {
          id: "boss-speaking-conclusion",
          label: "I ended with a clear conclusion.",
          points: 1,
          tag: "speaking_structure"
        },
        {
          id: "boss-speaking-delivery",
          label: "I spoke clearly without reading every sentence.",
          points: 1,
          tag: "speaking_fluency"
        }
      ],
      modelAnswer: `In meinem Vortrag möchte ich über die Frage sprechen, ob digitale Technik unsere Lebensqualität verbessert. Dafür spricht, dass viele Aufgaben schneller und einfacher erledigt werden können. Wir können Informationen sofort finden, mit Menschen in anderen Ländern sprechen und zahlreiche Dienstleistungen von zu Hause aus nutzen.

Dagegen lässt sich einwenden, dass die ständige Erreichbarkeit Stress verursachen kann. Außerdem unterbrechen Benachrichtigungen häufig unsere Konzentration. Ein Beispiel dafür ist das Lernen: Digitale Wörterbücher sind sehr hilfreich, soziale Netzwerke können jedoch gleichzeitig stark ablenken.

Aus meiner Sicht verbessert Technik unser Leben nur dann, wenn wir sie bewusst einsetzen. Wir sollten Geräte nicht grundsätzlich ablehnen, aber klare Grenzen festlegen. Beispielsweise kann man während konzentrierter Arbeit Benachrichtigungen ausschalten.

Abschließend lässt sich sagen, dass digitale Technik ein nützliches Werkzeug ist. Sie sollte uns bei unseren Zielen unterstützen, statt unsere Aufmerksamkeit vollständig zu kontrollieren.`
    }
  }
];

export const b2MiniBossTest = bossTests[0];

export function getBossTestById(id) {
  return bossTests.find((test) => test.id === id) || bossTests[0];
}

export function getBossQuestionCount(test = b2MiniBossTest) {
  return (
    (test.reading?.questions?.length || 0) +
    (test.grammarQuestions?.length || 0)
  );
}

export function getBossChecklistMaximum(test = b2MiniBossTest) {
  const writingPoints =
    test.writing?.checklist?.reduce(
      (total, item) => total + (item.points || 0),
      0
    ) || 0;

  const speakingPoints =
    test.speaking?.checklist?.reduce(
      (total, item) => total + (item.points || 0),
      0
    ) || 0;

  return {
    writing: writingPoints,
    speaking: speakingPoints,
    total: writingPoints + speakingPoints
  };
}