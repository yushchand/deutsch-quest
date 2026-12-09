// Original B2 listening missions for Deutsch Quest.
// The browser's Web Speech API reads each German script aloud.
// A transcript remains available when speech synthesis is unavailable.

export const listeningTasks = [
  {
    id: "listening-train-announcement",
    title: "Durchsage am Bahnhof",
    level: "B2",
    topic: "Travel and public transport",
    difficulty: "medium",
    reward: 40,
    context:
      "You are at a railway station. Listen to an announcement about a delayed train and changed departure information.",
    instructions:
      "Listen twice if necessary. Try to answer without opening the transcript first.",
    scriptGerman: `Achtung an Gleis sieben. Der Intercity zweitausendeinhundertvierunddreißig nach Hamburg über Hannover, planmäßige Abfahrt um vierzehn Uhr zweiundzwanzig, fährt heute etwa fünfundzwanzig Minuten später ab. Grund dafür ist eine technische Störung am vorausfahrenden Zug.

Bitte beachten Sie außerdem, dass der Zug heute nicht von Gleis sieben, sondern von Gleis elf abfährt. Reisende nach Hannover können alternativ den Regionalexpress um vierzehn Uhr dreißig von Gleis neun benutzen. Dieser Zug hält jedoch zusätzlich in Celle und erreicht Hannover deshalb nur etwa zehn Minuten früher als der verspätete Intercity.

Fahrgäste mit einer Platzreservierung für den Intercity behalten ihren reservierten Sitzplatz. Die Wagenreihung wurde nicht geändert. Reisende mit Anschlusszügen ab Hannover werden gebeten, sich nach der Ankunft an das Servicepersonal zu wenden. Wir bitten die Verspätung und die kurzfristige Gleisänderung zu entschuldigen.`,
    tags: ["listening_detail", "travel", "numbers"],
    questions: [
      {
        id: "lt-train-q1",
        prompt: "Wie groß ist die angekündigte Verspätung?",
        options: [
          "etwa zehn Minuten",
          "etwa fünfundzwanzig Minuten",
          "etwa dreißig Minuten",
          "etwa fünfundvierzig Minuten"
        ],
        correctAnswer: "etwa fünfundzwanzig Minuten",
        explanation:
          "The announcement says: 'fährt heute etwa fünfundzwanzig Minuten später ab.'",
        tags: ["listening_detail", "numbers"],
        difficulty: "easy",
        xp: 5
      },
      {
        id: "lt-train-q2",
        prompt: "Von welchem Gleis fährt der Intercity heute ab?",
        options: ["Gleis sieben", "Gleis neun", "Gleis elf", "Gleis vierzehn"],
        correctAnswer: "Gleis elf",
        explanation:
          "The train was originally assigned to platform 7, but it will depart from platform 11.",
        tags: ["listening_detail"],
        difficulty: "medium",
        xp: 10
      },
      {
        id: "lt-train-q3",
        prompt: "Warum ist der Intercity verspätet?",
        options: [
          "Wegen schlechten Wetters",
          "Wegen fehlenden Personals",
          "Wegen einer technischen Störung am vorausfahrenden Zug",
          "Wegen einer Baustelle am Bahnhof"
        ],
        correctAnswer: "Wegen einer technischen Störung am vorausfahrenden Zug",
        explanation:
          "The reason is a technical problem affecting the train travelling ahead of the Intercity.",
        tags: ["listening_detail", "causal_clause"],
        difficulty: "medium",
        xp: 10
      },
      {
        id: "lt-train-q4",
        prompt: "Was gilt für bereits reservierte Sitzplätze?",
        options: [
          "Sie müssen neu reserviert werden.",
          "Sie gelten nur im Regionalexpress.",
          "Sie bleiben im Intercity gültig.",
          "Sie werden automatisch storniert."
        ],
        correctAnswer: "Sie bleiben im Intercity gültig.",
        explanation:
          "Passengers retain their reserved seats because the order of the carriages has not changed.",
        tags: ["listening_detail"],
        difficulty: "medium",
        xp: 10
      },
      {
        id: "lt-train-q5",
        prompt: "Was sollen Reisende mit Anschlusszügen ab Hannover tun?",
        options: [
          "Sofort ein Taxi bestellen",
          "Den Intercity nicht benutzen",
          "Sich nach der Ankunft an das Servicepersonal wenden",
          "Schon jetzt eine neue Fahrkarte kaufen"
        ],
        correctAnswer: "Sich nach der Ankunft an das Servicepersonal wenden",
        explanation:
          "The final part asks passengers with connections to contact service staff after arriving in Hannover.",
        tags: ["listening_detail", "inference"],
        difficulty: "hard",
        xp: 15
      }
    ]
  },
  {
    id: "listening-work-life-interview",
    title: "Interview zur Work-Life-Balance",
    level: "B2",
    topic: "Work and health",
    difficulty: "hard",
    reward: 40,
    context:
      "A radio presenter interviews a workplace psychologist about stress, remote work and healthy boundaries.",
    instructions:
      "Listen for the expert's main argument, examples and practical recommendations.",
    scriptGerman: `Moderatorin: Frau Doktor Keller, viele Unternehmen werben heute mit flexiblen Arbeitszeiten. Führt mehr Flexibilität automatisch zu einer besseren Work-Life-Balance?

Dr. Keller: Nicht unbedingt. Flexibilität kann den Alltag erleichtern, besonders für Menschen mit Kindern oder langen Arbeitswegen. Sie kann jedoch auch dazu führen, dass Beschäftigte länger arbeiten, weil ein klarer Feierabend fehlt. Entscheidend ist also nicht nur, wo oder wann gearbeitet wird, sondern ob verbindliche Grenzen bestehen.

Moderatorin: Welche Anzeichen deuten darauf hin, dass diese Grenzen fehlen?

Dr. Keller: Ein typisches Zeichen ist, dass jemand auch spät am Abend berufliche Nachrichten prüft und dabei das Gefühl hat, sofort antworten zu müssen. Weitere Warnzeichen sind Schlafprobleme, Konzentrationsschwierigkeiten und zunehmende Gereiztheit. Problematisch wird es besonders dann, wenn die Erholung am Wochenende nicht mehr ausreicht.

Moderatorin: Was können Arbeitgeber konkret tun?

Dr. Keller: Erstens sollten sie deutlich kommunizieren, dass außerhalb der vereinbarten Arbeitszeit keine Antwort erwartet wird. Zweitens müssen Führungskräfte diese Regel selbst einhalten. Es bringt wenig, eine Richtlinie einzuführen und dann um Mitternacht E-Mails zu verschicken. Außerdem sollten Arbeitsaufgaben realistisch verteilt werden. Ein Zeitmanagement-Kurs löst keinen dauerhaften Personalmangel.

Moderatorin: Und was können Beschäftigte selbst tun?

Dr. Keller: Sie können feste Zeiten für den Arbeitsbeginn und das Arbeitsende festlegen und Benachrichtigungen danach ausschalten. Dennoch darf die Verantwortung nicht ausschließlich beim Einzelnen liegen. Eine gesunde Arbeitskultur ist immer eine gemeinsame Aufgabe.`,
    tags: ["listening_main_idea", "listening_detail", "work", "health"],
    questions: [
      {
        id: "lt-work-q1",
        prompt: "Was ist die Hauptaussage von Dr. Keller?",
        options: [
          "Flexible Arbeitszeiten verbessern immer die Work-Life-Balance.",
          "Homeoffice sollte vollständig abgeschafft werden.",
          "Flexibilität hilft nur, wenn klare Grenzen und eine gesunde Arbeitskultur bestehen.",
          "Beschäftigte sind allein für ihre Erholung verantwortlich."
        ],
        correctAnswer:
          "Flexibilität hilft nur, wenn klare Grenzen und eine gesunde Arbeitskultur bestehen.",
        explanation:
          "The expert repeatedly stresses that flexibility alone is insufficient. Binding limits and a shared healthy work culture are necessary.",
        tags: ["listening_main_idea", "author_opinion"],
        difficulty: "hard",
        xp: 15
      },
      {
        id: "lt-work-q2",
        prompt: "Welches Warnzeichen nennt Dr. Keller NICHT?",
        options: [
          "Schlafprobleme",
          "Konzentrationsschwierigkeiten",
          "Zunehmende Gereiztheit",
          "Häufige Erkältungen"
        ],
        correctAnswer: "Häufige Erkältungen",
        explanation:
          "She mentions sleep problems, difficulty concentrating and irritability. Frequent colds are not mentioned.",
        tags: ["listening_detail"],
        difficulty: "hard",
        xp: 15
      },
      {
        id: "lt-work-q3",
        prompt: "Warum sollten Führungskräfte selbst spätabends keine E-Mails verschicken?",
        options: [
          "Weil E-Mails nachts technisch nicht zugestellt werden",
          "Weil ihr Verhalten sonst der offiziellen Regel widerspricht",
          "Weil Beschäftigte abends keinen Internetzugang haben",
          "Weil alle Nachrichten zuerst kontrolliert werden müssen"
        ],
        correctAnswer: "Weil ihr Verhalten sonst der offiziellen Regel widerspricht",
        explanation:
          "A rule saying that no evening response is expected loses credibility if managers themselves send messages at midnight.",
        tags: ["listening_detail", "inference"],
        difficulty: "medium",
        xp: 10
      },
      {
        id: "lt-work-q4",
        prompt: "Was meint Dr. Keller mit: „Ein Zeitmanagement-Kurs löst keinen dauerhaften Personalmangel“?",
        options: [
          "Zeitmanagement-Kurse sollten länger dauern.",
          "Personalmangel entsteht durch schlechte Computer.",
          "Individuelle Organisation kann strukturelle Überlastung nicht beseitigen.",
          "Beschäftigte sollten schneller arbeiten lernen."
        ],
        correctAnswer:
          "Individuelle Organisation kann strukturelle Überlastung nicht beseitigen.",
        explanation:
          "The sentence criticises treating a staffing problem as an individual time-management problem.",
        tags: ["inference", "vocab_context"],
        difficulty: "hard",
        xp: 15
      },
      {
        id: "lt-work-q5",
        prompt: "Welche Maßnahme empfiehlt Dr. Keller den Beschäftigten?",
        options: [
          "Nach Feierabend alle Aufgaben zu Hause fortsetzen",
          "Feste Arbeitszeiten setzen und Benachrichtigungen ausschalten",
          "Auf flexible Arbeitszeiten vollständig verzichten",
          "Jede berufliche Nachricht sofort beantworten"
        ],
        correctAnswer: "Feste Arbeitszeiten setzen und Benachrichtigungen ausschalten",
        explanation:
          "Her practical recommendation is to define clear start and finish times and turn off notifications afterwards.",
        tags: ["listening_detail"],
        difficulty: "easy",
        xp: 5
      }
    ]
  },
  {
    id: "listening-technology-opinion",
    title: "Radiokommentar: Digitale Bequemlichkeit",
    level: "B2",
    topic: "Technology and society",
    difficulty: "hard",
    reward: 40,
    context:
      "A radio commentator discusses whether digital services truly save time or simply create new expectations.",
    instructions:
      "Pay attention to contrasts. The speaker does not reject technology but questions how it is used.",
    scriptGerman: `Digitale Dienste versprechen uns vor allem eines: mehr Zeit. Bankgeschäfte lassen sich vom Sofa aus erledigen, Einkäufe kommen bis zur Haustür, und Nachrichten erreichen uns innerhalb weniger Sekunden. Trotzdem haben viele Menschen nicht das Gefühl, über mehr freie Zeit zu verfügen. Wie lässt sich dieser Widerspruch erklären?

Ein Grund besteht darin, dass jede technische Erleichterung neue Erwartungen erzeugt. Weil Nachrichten sofort ankommen, wird häufig auch eine sofortige Antwort erwartet. Weil Informationen jederzeit verfügbar sind, sollen Entscheidungen schneller getroffen werden. Die gewonnene Zeit wird also nicht unbedingt zur Erholung genutzt, sondern mit weiteren Aufgaben gefüllt.

Hinzu kommt, dass digitale Angebote Aufmerksamkeit verlangen. Eine einzelne Benachrichtigung kostet zwar nur wenige Sekunden. Wenn das Telefon jedoch den ganzen Tag über Nachrichten, Werbung und Erinnerungen anzeigt, wird konzentriertes Arbeiten schwierig. Wir wechseln ständig zwischen Aufgaben und benötigen anschließend Zeit, um uns erneut zu konzentrieren.

Das bedeutet nicht, dass wir auf digitale Technik verzichten sollten. Sie erleichtert viele Tätigkeiten und ermöglicht Menschen den Zugang zu Informationen und Dienstleistungen. Allerdings sollten wir bewusster entscheiden, welche Dienste tatsächlich nützlich sind. Nicht jede mögliche Beschleunigung verbessert unseren Alltag. Manchmal entsteht Lebensqualität gerade dadurch, dass etwas nicht sofort geschieht.`,
    tags: ["listening_main_idea", "author_opinion", "technology", "society"],
    questions: [
      {
        id: "lt-tech-q1",
        prompt: "Welchen Widerspruch beschreibt der Sprecher am Anfang?",
        options: [
          "Digitale Geräte werden billiger, aber seltener gekauft.",
          "Digitale Dienste sollen Zeit sparen, aber viele Menschen empfinden keine zusätzliche Freizeit.",
          "Menschen nutzen das Internet, obwohl es keine Informationen bietet.",
          "Online-Einkäufe dauern länger als Einkäufe im Geschäft."
        ],
        correctAnswer:
          "Digitale Dienste sollen Zeit sparen, aber viele Menschen empfinden keine zusätzliche Freizeit.",
        explanation:
          "The introduction contrasts the promise of saved time with people's feeling that they have no more free time.",
        tags: ["listening_main_idea"],
        difficulty: "medium",
        xp: 10
      },
      {
        id: "lt-tech-q2",
        prompt: "Was geschieht laut Sprecher häufig mit der gewonnenen Zeit?",
        options: [
          "Sie wird vollständig zur Erholung genutzt.",
          "Sie wird mit weiteren Aufgaben gefüllt.",
          "Sie wird ausschließlich für Sport genutzt.",
          "Sie wird von den Arbeitgebern bezahlt."
        ],
        correctAnswer: "Sie wird mit weiteren Aufgaben gefüllt.",
        explanation:
          "The speaker explicitly says that saved time is often filled with additional tasks instead of rest.",
        tags: ["listening_detail"],
        difficulty: "easy",
        xp: 5
      },
      {
        id: "lt-tech-q3",
        prompt: "Warum können Benachrichtigungen die Arbeit beeinträchtigen?",
        options: [
          "Weil jede Nachricht mehrere Stunden dauert",
          "Weil sie das Telefon beschädigen",
          "Weil häufige Unterbrechungen die Konzentration stören",
          "Weil sie nur während der Arbeitszeit erscheinen"
        ],
        correctAnswer: "Weil häufige Unterbrechungen die Konzentration stören",
        explanation:
          "Repeated notifications make people switch tasks and then spend time regaining concentration.",
        tags: ["listening_detail", "causal_clause"],
        difficulty: "medium",
        xp: 10
      },
      {
        id: "lt-tech-q4",
        prompt: "Welche Haltung vertritt der Sprecher gegenüber digitaler Technik?",
        options: [
          "Er lehnt digitale Technik vollständig ab.",
          "Er betrachtet sie nur als positiv.",
          "Er erkennt ihre Vorteile an, fordert aber einen bewussteren Umgang.",
          "Er fordert, alle Dienstleistungen zu automatisieren."
        ],
        correctAnswer:
          "Er erkennt ihre Vorteile an, fordert aber einen bewussteren Umgang.",
        explanation:
          "He says technology makes many tasks easier, but people should decide more consciously which services are genuinely useful.",
        tags: ["author_opinion", "listening_main_idea"],
        difficulty: "hard",
        xp: 15
      },
      {
        id: "lt-tech-q5",
        prompt: "Wie ist der letzte Satz zu verstehen?",
        options: [
          "Langsame Technik ist grundsätzlich besser.",
          "Lebensqualität kann steigen, wenn man nicht immer sofort reagieren muss.",
          "Alle digitalen Geräte sollten nachts ausgeschaltet werden.",
          "Dienstleistungen sollten absichtlich verspätet angeboten werden."
        ],
        correctAnswer:
          "Lebensqualität kann steigen, wenn man nicht immer sofort reagieren muss.",
        explanation:
          "The ending argues that speed is not always an improvement. Freedom from immediate reactions can improve quality of life.",
        tags: ["inference", "author_opinion"],
        difficulty: "hard",
        xp: 15
      }
    ]
  }
];

export function getListeningTaskById(id) {
  return listeningTasks.find((task) => task.id === id) || listeningTasks[0];
}