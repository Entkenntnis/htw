import moment from 'moment'

/**
 * @param {string} dateStr
 */
function dt(dateStr) {
  return moment(dateStr).valueOf()
}

/** @type {import("./types.js").ExperimentDefinition[]} */
export const experimentDefs = [
  {
    id: 1,
    description: 'Nicht blinzeln: Dry Run ohne Änderungen',
    challenge: 24,
    startTs: new Date('2025-10-21 02:00 GMT+0200').getTime(),
    endTs: new Date('2025-11-04 01:00 GMT+0100').getTime(),
    baseImg: '/experiments/1_base_trial.jpg',
    trialImg: '/experiments/1_base_trial.jpg',
    results: {
      numEvents: 10706,
      nShowBase: 382,
      nShowTrial: 417,
      nVisitorsBase: 294,
      nVisitorsTrial: 331,
      nSolversBase: 259,
      nSolversTrial: 283,
    },
    learning:
      'Der Dry Run lieferte wie erwartet kein Ergebnis. Es war bisschen viel Noise dabei, deshalb hat es etwas länger gedauert, bis sich die Daten stabilisiert haben. SRM-Check war zeitweise sehr gut, zeitweise arg unausgeglichen. Es ist gut zu sehen, dass die Unterschiede doch klein sind und nicht signifikant. Mein Messinstrument erweist sich als zuverlässig.',
  },
  {
    id: 2,
    description:
      'Zitronentinte: Was passiert, wenn ich den einen Füll-Satz von Kiwi weglasse? Im Base ist die längere Version, im Trial die kürzere. Hat die zusätzliche "Deko" einen Einfluss auf die Metrik?',
    challenge: 5,
    startTs: new Date('2025-10-21 02:00 GMT+0200').getTime(),
    endTs: new Date('2025-11-04 01:00 GMT+0100').getTime(),
    baseImg: '/experiments/2_base.png',
    trialImg: '/experiments/2_trial.png',
    results: {
      numEvents: 6299,
      nShowBase: 370,
      nShowTrial: 419,
      nVisitorsBase: 298,
      nVisitorsTrial: 355,
      nSolversBase: 264,
      nSolversTrial: 302,
    },
    learning:
      'Die größte Überraschung ist die zeitweise sogar signifikante (so darf ich das eigentlich nicht ausdrücken) Unterscheidung der Klick-Rate auf die Aufgabe. Das ist erstmal sehr verwunderlich, weil die SpielerInnen ja vor dem Öffnen der Aufgabe gar nicht wissen können, was sie in der Aufgabe erwartet.  Meine Hypothese: Im Kontext von Klassenzimmern gibt es Kontaminierungseffekte, Menschen empfehlen Aufgaben weiter - und es scheint so zu sein, dass die kürzere Version einen Ticken eher dazu führt, dass Menschen die Aufgabe weiterempfehlen. Aber die höhere Rate zeigt sich nicht in einer messbaren Veränderung der Lösungsrate. Das Publikum hat hier also keine definitive Antwort. Die Entscheidung liegt bei der Jury.',
  },
  {
    id: 3,
    description:
      'Booyah! -> Agent: Ich vermute, dass der base Titel zu kryptisch ist und viele Menschen abschreckt. Überprüfe diese Hypothese.',
    challenge: 86,
    startTs: new Date('2025-10-21 02:00 GMT+0200').getTime(),
    endTs: new Date('2025-11-11 01:00 GMT+0100').getTime(),
    baseImg: '/experiments/3_base.jpg',
    trialImg: '/experiments/3_trial.jpg',
    results: {
      numEvents: 10017,
      nShowBase: 301,
      nShowTrial: 300,
      nVisitorsBase: 179,
      nVisitorsTrial: 175,
      nSolversBase: 82,
      nSolversTrial: 95,
    },
    learning:
      'Erstaunlich ist der Uplift innerhalb der Aufgabe - auch wenn der Effekt nicht signifikant ist, selbst bei der Größe. Also gar nicht intuitiv für mich: dass der Titel am Lösen der Aufgabe mehr ändert als an der Klickrate. Ich werde weiter probieren.',
  },
  {
    id: 4,
    description:
      'Geburtstag: Fokus auf Blick-In-Den-Quellcode als Skill, um effektiv zu hacken',
    challenge: 77,
    startTs: new Date('2025-10-21 02:00 GMT+0200').getTime(),
    endTs: new Date('2025-11-11 01:00 GMT+0100').getTime(),
    baseImg: '/experiments/4_base.jpg',
    trialImg: '/experiments/4_trial.jpg',
    results: {
      numEvents: 7288,
      nShowBase: 252,
      nShowTrial: 226,
      nVisitorsBase: 172,
      nVisitorsTrial: 159,
      nSolversBase: 103,
      nSolversTrial: 90,
    },
    learning:
      'Es ist eigentlich erstaunlich, wie gar keinen Unterschied diese Änderung gemacht hat - weder positiv noch negativ. Die Daten sind komplett neutral. Das heißt, dass ich die Änderung damit übernehmen kann.',
  },
  {
    id: 5,
    description:
      'Einhorn: neue Aufgabenstellung ohne Pflicht-Verlinkung, dafür mehr auf der Seite integriert mit einer "Standard"-Aufgabe zu Geometrie.',
    challenge: 23,
    startTs: new Date('2025-10-24 02:00 GMT+0200').getTime(),
    endTs: new Date('2025-11-02 15:00:00 GMT+0100').getTime(),
    baseImg: '/experiments/5_base.jpg',
    trialImg: '/experiments/5_trial.jpg',
    results: {
      numEvents: 2977,
      nShowBase: 93,
      nShowTrial: 76,
      nVisitorsBase: 56,
      nVisitorsTrial: 41,
      nSolversBase: 34,
      nSolversTrial: 10,
    },
    learning:
      'Die neue Aufgabe hat klar schlechter performt, sie ist weniger zugänglich als ich hoffte. Es wird einen neuen Testlauf mit einer anderen Variante der Aufgabe geben.',
  },
  {
    id: 6,
    description:
      'Minecraft III: welchen Effekt hat der direkte Hinweis? Was ist, wenn ich diesen Hinweis auslasse? Ich erwarte eine Reduktion.',
    challenge: 112,
    startTs: new Date('2025-10-22 02:00 GMT+0200').getTime(),
    endTs: new Date('2025-11-12 01:00 GMT+0100').getTime(),
    baseImg: '/experiments/6_base.jpg',
    trialImg: '/experiments/6_trial.jpg',
    results: {
      numEvents: 9051,
      nShowBase: 270,
      nShowTrial: 266,
      nVisitorsBase: 189,
      nVisitorsTrial: 207,
      nSolversBase: 103,
      nSolversTrial: 125,
    },
    learning:
      'Schock: Die Version ohne Hinweis funktioniert signifikant besser. Eine separate Analyse der Gesamt-Lösungsrate zeigt eine Steigerung von 23% und mit Signifikanz (p=0.0376, two-sided). Ein so klares Ergebnis habe ich nicht erwartet. Das heißt also: der Hinweis ist abschreckend und es gibt nur wenige Leute, die damit interagieren. Ich kann ihn also ohne Probleme löschen.',
  },
  {
    id: 7,
    description:
      'Baum: minimale Änderung durch Entfernung des Links, erwarte keinen Effekt.',
    challenge: 114,
    startTs: new Date('2025-11-02 01:00 GMT+0100').getTime(),
    endTs: new Date('2025-11-16 01:00 GMT+0100').getTime(),
    baseImg: '/experiments/7.jpg',
    trialImg: '/experiments/7.jpg',
    results: {
      numEvents: 5691,
      nShowBase: 250,
      nShowTrial: 257,
      nVisitorsBase: 153,
      nVisitorsTrial: 164,
      nSolversBase: 128,
      nSolversTrial: 138,
    },
    learning:
      'Der Link hat absolut keinen messbaren Effekt gehabt, er kann also entfernt werden.',
  },
  {
    id: 8,
    description:
      'Inception: Ersetze mit Anwendung binäre Suche. Erwarte eine geringere Lösungsrate, aber wenn der Unterschied nicht zu krass, würde ich die vorherige Aufgabe ersetzen.',
    challenge: 84,
    startTs: new Date('2025-11-05 01:00 GMT+0100').getTime(),
    endTs: new Date('2025-11-26 01:00 GMT+0100').getTime(),
    baseImg: '/experiments/8_base.jpg',
    trialImg: '/experiments/8_trial.jpg',
    results: {
      numEvents: 6771,
      nShowBase: 199,
      nShowTrial: 209,
      nVisitorsBase: 105,
      nVisitorsTrial: 96,
      nSolversBase: 91,
      nSolversTrial: 60,
    },
    learning:
      'Dieses Ergebnis überzeugt noch nicht. Ich sollte mich nochmal an das Drawing-Board setzen und die Idee verfeinern. Da lässt sich sicherlich noch etwas mehr rausholen aus dem Konzept. Weil an sich ist die Idee schon witzig.',
  },
  {
    id: 9,
    description:
      'Einhorn: neue Iteration mit einer leicht vereinfachten Variante der Geometrie-Aufgabe',
    challenge: 23,
    startTs: new Date('2025-11-16 01:00 GMT+0100').getTime(),
    endTs: new Date('2025-12-28 01:00 GMT+0100').getTime(),
    baseImg: '/experiments/9_base.jpg',
    trialImg: '/experiments/9_trial.jpg',
    results: {
      numEvents: 18707,
      nShowBase: 494,
      nShowTrial: 513,
      nVisitorsBase: 313,
      nVisitorsTrial: 332,
      nSolversBase: 193,
      nSolversTrial: 189,
    },
    learning:
      'Joah, kein Unterschied. Es liegt also komplett in meiner Freiheit zu entscheiden, welche Variante besser ist. Ich möchte aber anmerken: es ist absolut verrückt, dass zwei so komplett unterschiedliche Aufgaben so nah an einander in Bezug auf Lösungsraten landen. Mir gefällt die Idee von "äquivalenten Paaren" and Challenges, die super unterschiedlich sind, aber in Bezug auf ihre Success-Rate austauschbar. Das erzeugt interessante Szenarien mit dynamischen Inhalten.',
  },
  {
    id: 10,
    description:
      'Ankunft in Sirtach: sprachlich gekürzte Version der Geschichte',
    challenge: 57,
    startTs: new Date('2025-11-08 01:00 GMT+0100').getTime(),
    endTs: new Date('2025-12-20 01:00 GMT+0100').getTime(),
    baseImg: '/experiments/10_base.jpg',
    trialImg: '/experiments/10_trial.jpg',
    results: {
      numEvents: 11549,
      nShowBase: 306,
      nShowTrial: 348,
      nVisitorsBase: 248,
      nVisitorsTrial: 281,
      nSolversBase: 106,
      nSolversTrial: 158,
    },
    learning:
      'Die gekürzte Version hat 32% besser funktioniert. Hiermit kann ich endlich eine Zahl angeben, wie stark der Effekt der Textlänge ist auf die Lösungsrate. Ich habe das Ergebnis natürlich schon bisschen gepeaked und das im neuen Story-Modus berücksichtigt: die Texte sind kürzer, aber auch separiert von den Challenges, so dass man nicht so stark über sie stolpert und sie im eigenen Tempo machen kann.',
  },
  {
    id: 11,
    description:
      'Community-Area: Wieder ein A/A Test, um punktuell ein paar Daten zu erheben und natürlich für die Stabilität',
    challenge: 300,
    startTs: new Date('2025-11-07 01:00 GMT+0100').getTime(),
    endTs: new Date('2025-11-21 01:00 GMT+0100').getTime(),
    baseImg: '/experiments/11.jpg',
    trialImg: '/experiments/11.jpg',
    results: {
      numEvents: 12065,
      nShowBase: 374,
      nShowTrial: 352,
      nVisitorsBase: 41,
      nVisitorsTrial: 44,
      nSolversBase: 26,
      nSolversTrial: 27,
    },
    learning:
      'Der Uplift von 14 Prozent wirkt viel, aber aufgrund der insgesamt kleinen Rate von ~12% ist das nicht signifikant und das wird durch den hohen p-Wert deutlich. Da muss ich echt aufpassen, nichts reinzuinterpretieren bei anderen Experimenten. Bin ich mit 12% zufrieden? Ich weiß es nicht. Es ist nicht viel, aber auch nicht so kritisch finde ich.',
  },
  {
    id: 12,
    description: 'Nicht blinzeln: Macht das Bild von Kiwi einen Unterschied?',
    challenge: 24,
    startTs: new Date('2025-11-08 01:00 GMT+0100').getTime(),
    endTs: new Date('2025-11-22 01:00 GMT+0100').getTime(),
    baseImg: '/experiments/12_base.jpg',
    trialImg: '/experiments/12_trial.jpg',
    results: {
      numEvents: 10752,
      nShowBase: 459,
      nShowTrial: 436,
      nVisitorsBase: 339,
      nVisitorsTrial: 332,
      nSolversBase: 299,
      nSolversTrial: 300,
    },
    learning:
      'Kein Unterschied - wirklich GAR keiner. Hm, soll ich das Bild einbauen? Für die Konsistenz, ja, macht schon Sinn.',
  },
  {
    id: 13,
    description: 'Notiz: Wie groß ist der Effekt von COMLINK?',
    challenge: 16,
    startTs: new Date('2025-11-08 01:00 GMT+0100').getTime(),
    endTs: new Date('2025-11-29 01:00 GMT+0100').getTime(),
    baseImg: '/experiments/13_base.jpg',
    trialImg: '/experiments/13_trial.jpg',
    results: {
      numEvents: 17553,
      nShowBase: 613,
      nShowTrial: 624,
      nVisitorsBase: 351,
      nVisitorsTrial: 355,
      nSolversBase: 204,
      nSolversTrial: 172,
    },
    learning:
      'COMLINK macht einen Unterschied! Ich hab das Experiment leider verkehrt herum aufgesetzt, aber umgerechnet erhöht COMLINK die Lösungsrate um gut 20%, signifikant. Freu freu. Ein Moment zu feiern und eine Bestätigung, dass ein Hinweis-System der richtige Weg ist.',
  },
  {
    id: 14,
    description: 'Geburstag: Wie groß ist der Effekt von COMLINK?',
    challenge: 77,
    startTs: new Date('2025-11-12 00:01 GMT+0100').getTime(),
    endTs: new Date('2025-12-03 00:01 GMT+0100').getTime(),
    baseImg: '/experiments/14_base.jpg',
    trialImg: '/experiments/14_trial.jpg',
    results: {
      numEvents: 7793,
      nShowBase: 245,
      nShowTrial: 277,
      nVisitorsBase: 166,
      nVisitorsTrial: 166,
      nSolversBase: 89,
      nSolversTrial: 85,
    },
    learning:
      'Keine signifikante Veränderung, hier ist base ohne und trial mit COMLINK. Zugegen, die Hinweise sind auch recht halbgar gewesen. Ich bin mir unsicher, ob ich das unsignifikante Ergebnis beachten soll oder nicht. Es ist fast signifikant, könnte eventuell darauf hinweisen, dass COMLINK einen leicht negativen Einfluss hat? Naja, ich hatte davor auch öfters solche Einflüsse und die waren bisher sehr häufig noise. Daher: kein Ergebnis in diesem Experiment. Entweder ich biete einen besseren Hinweis an ... oder lasse die Aufgabe auch erstmal ohne COMLINK, weil kein so akuter Hinweis-Bedarf ist.',
  },
  {
    id: 15,
    description: 'Booyah -> 007: Vielleicht ist dieser Hook noch besser?',
    challenge: 86,
    startTs: new Date('2025-11-12 00:02+0100').getTime(),
    endTs: new Date('2025-12-10 00:02+0100').getTime(),
    baseImg: '/experiments/15_base.jpg',
    trialImg: '/experiments/15_trial.jpg',
    results: {
      numEvents: 15706,
      nShowBase: 508,
      nShowTrial: 470,
      nVisitorsBase: 263,
      nVisitorsTrial: 307,
      nSolversBase: 128,
      nSolversTrial: 142,
    },
    learning:
      'Umgerechnet wurde die Lösungsrate um 20% erhöht, indem ich den Titel auf ein populäreres Thema umgedichtet habe. Es ist eine Bestätigung: Nuancen machen einen Unterschied! Aufgabe ist jetzt überarbeitet und nochmal ein Bug gefixed',
  },
  {
    id: 16,
    description:
      'Taschenrechner: Pilot für neues Profilbild von Bex, ich finde das Bild drückt den Charakter von Bex besser aus. Es hat zwar nichts mit der Aufgabe an sich inhaltlich zu tun, aber ich bin trotzdem gespannt, ob das Bild Effekte verursacht.',
    challenge: 110,
    startTs: new Date('2025-11-13 00:01+0100').getTime(),
    endTs: new Date('2025-11-14 14:00+0100').getTime(),
    baseImg: '/experiments/16_base.jpg',
    trialImg: '/experiments/16_trial.jpg',
    results: {
      numEvents: 1222,
      nShowBase: 69,
      nShowTrial: 81,
      nVisitorsBase: 45,
      nVisitorsTrial: 55,
      nSolversBase: 39,
      nSolversTrial: 50,
    },
    learning:
      'Nichts Signifikantes, hab das Experiment früher abgebrochen, weil ich jetzt eine neue Version des Bilds erstellt habe, die auf jeden Fall stärker ist bzw. wo ich mich mehr dazu verbunden fühle, deshalb überschreibe ich damit das Ergebnis des Experiments. Auch wenn ein minimaler Uplift zu sehen ist, wie gesagt, es ist nicht signifikant, sehr wahrscheinlich totaler Zufall.',
  },
  {
    id: 17,
    description:
      'UNIX: Die ursprüngliche Version mit Zeitstempel tritt gegen eine neue Version mit root als Antwort an.',
    challenge: 30,
    startTs: new Date('2025-11-17 00:01+0100').getTime(),
    endTs: new Date('2025-12-15 00:01+0100').getTime(),
    baseImg: '/experiments/17_base.jpg',
    trialImg: '/experiments/17_trial.jpg',
    results: {
      numEvents: 12209,
      nShowBase: 316,
      nShowTrial: 316,
      nVisitorsBase: 150,
      nVisitorsTrial: 136,
      nSolversBase: 77,
      nSolversTrial: 19,
    },
    learning:
      'Komplett gescheitert. Eine solche Frage kann ich viel besser im Quiz abfragen, als hier in einer Challenge. Aber so deutlich hätte ich das Ergebnis wirklich nicht erwartet. Ist schon krass. Und das sind die überraschenden Momente: wenn eine anscheinend simple aussehende Aufgabe doch gut performt.',
  },
  {
    id: 18,
    description:
      'Verdächtig: Eine andere Version, mit Fokus auf dem Erkennen gefälschter E-Mail-Adressen.',
    challenge: 79,
    startTs: new Date('2025-11-17 01:01+0100').getTime(),
    endTs: new Date('2025-12-22 01:01+0100').getTime(),
    baseImg: '/experiments/18_base.jpg',
    trialImg: '/experiments/18_trial.jpg',
    results: {
      numEvents: 16050,
      nShowBase: 362,
      nShowTrial: 365,
      nVisitorsBase: 209,
      nVisitorsTrial: 208,
      nSolversBase: 63,
      nSolversTrial: 65,
    },
    learning:
      'Ich könnte schwören! Die Aufgabe hatte zwischen drin einen wahnsinnig hohen Uplift. Ich war absolut sicher, dass die neue Version besser performt. Das Ergebnis ist jetzt ist ... KOMPLETT NEUTRAL!? Bei Stichproben der Größe 100 - 200 muss ich halt auch wirklich mehr aufpassen. Das Experiment lief jetzt aber auch wirklich lange und das durch eine sehr aktive Phase. Es wäre gut, auch in Zukunft bei der Gesamtgröße im Bereich 500+ erst wirklich die Daten anzufassen, weil es darunter ... halt echt immer wieder schwierig ist.',
  },
  {
    id: 19,
    description:
      'Umfrage: Ich möchte wissen, was die Kids über Hacking und das Internet denken. Um keinen Schaden anzurichten, mache ich das hier als 50/50 Split.',
    challenge: 118,
    startTs: new Date('2025-11-21 00:01+0100').getTime(),
    endTs: new Date('2025-12-19 00:01+0100').getTime(),
    baseImg: '/experiments/19_base.jpg',
    trialImg: '/experiments/19_trial.jpg',
    results: {
      numEvents: 20617,
      nShowBase: 837,
      nShowTrial: 814,
      nVisitorsBase: 498,
      nVisitorsTrial: 529,
      nSolversBase: 383,
      nSolversTrial: 403,
    },
    learning:
      'Hier, endlich! Kann ich drauf zeigen und sagen: yes, es gibt den Klassenzimmer-Effekt. Ich meine damit, dass Schülys ihre Sitznachbarn mit-steuern beim gemeinsamen Arbeiten. Die temporäre Version mit den Fragen zu Hacking hat eine größere Sog-Wirkung. 9% und das auch noch signifikant. Bisschen Vorsicht ist natürlich immer noch angebracht - Noise kann auch hier noch reingespielt haben. Ich finde es interessant, dass eine Gesamtanalyse nicht zu einer höheren Lösungsrate führt. Die Sog-Wirkung ist eher ein subtiler Indikator, dass ... hm: dass die Kids sich freuen, gefragt zu werden. Mir hat die Umfrage auch sehr Spaß gemacht. Ich denke, in Zukunft kann ich das durchaus öfters vielleicht auch einfach separat anbieten, in "Pop-Up-Survey"-Style.',
  },
  {
    id: 20,
    description:
      'Gemälde: Messung des Effekts von COMLINK, base ist OHNE und trial ist MIT, Effekt sollte minimal sein, da Aufgabe nicht so schwer',
    challenge: 68,
    startTs: new Date('2025-11-23 00:01+0100').getTime(),
    endTs: new Date('2025-12-14 00:01+0100').getTime(),
    baseImg: '/experiments/20_base.jpg',
    trialImg: '/experiments/20_trial.jpg',
    results: {
      numEvents: 12630,
      nShowBase: 713,
      nShowTrial: 661,
      nVisitorsBase: 455,
      nVisitorsTrial: 443,
      nSolversBase: 436,
      nSolversTrial: 415,
    },
    learning:
      'Was mache ich hier? Wie erwartet macht COMLINK auf die Lösung einer Aufgabe nicht so einen Effekt, weder positiv noch negativ. Es ist basically clutter. Ich habe leider, andere Effekte wie Spaß oder Motivation zu checken. Ich denke, ich lasse es erstmal so und mache mir eine mentale Notiz, dass es auch Aufgabe gibt, die einfach genug sind, dass Leute keine Hinweise brauchen und der Churn eher woanders liegt.',
  },
  {
    id: 21,
    description:
      'Minecraft: A/A-Test, um nochmal die Stabilität und das Noise-Level zu überprüfen.',
    challenge: 336,
    startTs: new Date('2025-11-26 00:01+0100').getTime(),
    endTs: new Date('2025-12-10 00:01+0100').getTime(),
    baseImg: '/experiments/21_base.jpg',
    trialImg: '/experiments/21_base.jpg',
    results: {
      numEvents: 9207,
      nShowBase: 449,
      nShowTrial: 392,
      nVisitorsBase: 330,
      nVisitorsTrial: 294,
      nSolversBase: 236,
      nSolversTrial: 195,
    },
    learning:
      '2 Wochen könnten etwas kurz gewesen sein ... weil ich einen relativ schlechten SRM-Wert habe. Aber die Signifikanz-Barriere hält Stand und stellt sicher, dass das Ergebnis nicht als nennenswert dargestellt wird.',
  },
  {
    id: 22,
    description:
      'Geburtstag -> Codeknacker, neuer Titel und einheitlicheres Thema, mal sehen ob das einen Effekt hat',
    challenge: 77,
    startTs: new Date('2026-01-06 00:01+0100').getTime(),
    endTs: new Date('2026-02-03 00:01+0100').getTime(),
    baseImg: '/experiments/22_base.jpg',
    trialImg: '/experiments/22_trial.jpg',
    results: {
      numEvents: 14826,
      nShowBase: 459,
      nShowTrial: 479,
      nVisitorsBase: 293,
      nVisitorsTrial: 318,
      nSolversBase: 150,
      nSolversTrial: 163,
    },
    learning:
      'Ich weiß nicht so recht. Die Änderung am Titel/Theme hat jetzt nicht so einen großen Unterschied gemacht. Generell ist die Challenge jetzt nicht suuuper spannend, daher weiß ich auch nicht, ob ich langfristig bei diesem Thema bleiben möchte, eine Lösungsrate von 50% ist jetzt auch eher im Durchschnitt. An sich finde ich das Konzept nicht ganz verkehrt, in den Quellcode zu blicken. Vielleicht könnte ich in Zukunft das Konzept etwas schärfen und eine gezieltere Aufgabe dazu stellen.',
  },
  {
    id: 23,
    description:
      'Ankunft in Sirtach / Einreiseformular: biete eine Möglichkeit an, das HTML direkt zu bearbeiten',
    challenge: 57,
    startTs: new Date('2026-01-06 00:02+0100').getTime(),
    endTs: new Date('2026-02-24 00:02+0100').getTime(),
    baseImg: '/experiments/23_base.jpg',
    trialImg: '/experiments/23_trial.jpg',
    results: {
      numEvents: 13196,
      nShowBase: 310,
      nShowTrial: 307,
      nVisitorsBase: 242,
      nVisitorsTrial: 215,
      nSolversBase: 58,
      nSolversTrial: 69,
    },
    learning:
      'Ich kann sagen, dass der prominente HTML-Bearbeiten-Button seine Wirkung getan hat, also gut, dass ich das Experiment getan habe. Leider nicht super-absolut-eindeutig, aber ich nehme, was ich bekommen kann. Die verringerte Besuchsrate ist dagegen signifikant, was ich wirklich sehr seltsam finde, also warum? Wie passiert sowas? Kann es sein, dass die Leute "HTML" sehen und dann die Aufgabe abschreiben und auch ihren Freunden nicht empfehlen? Wird im Klassenzimmer diese Aufgabe so oft erreicht? Bei der Menge an Anrufen kann ich eigentlich nicht sagen, dass das Noise ist. Vielleicht habe ich doch noch eine falsche Vorstellung davon, wie Aufgaben "in freier Wildbahn" funktionieren.',
  },
  {
    id: 24,
    description: 'Inception: Neue mehr on-topic und hacky Version',
    challenge: 84,
    startTs: new Date('2026-01-13 00:01+0100').getTime(),
    endTs: new Date('2026-02-10 00:01+0100').getTime(),
    baseImg: '/experiments/24_base.jpg',
    trialImg: '/experiments/24_trial.jpg',
    results: {
      numEvents: 15450,
      nShowBase: 458,
      nShowTrial: 415,
      nVisitorsBase: 212,
      nVisitorsTrial: 296,
      nSolversBase: 170,
      nSolversTrial: 53,
    },
    learning:
      'Ziemlicher Fail, ich muss wieder zurück ans Zeichenbrett und mir was neues überlegen.',
  },
  {
    id: 25,
    description:
      'Geheimtext: neue Implementation des Interfaces das hoffentlich besser zugänglich ist',
    challenge: 59,
    startTs: new Date('2026-01-07 00:02+0100').getTime(),
    endTs: new Date('2026-02-04 00:02+0100').getTime(),
    baseImg: '/experiments/25_base.jpg',
    trialImg: '/experiments/25_trial.jpg',
    results: {
      numEvents: 15355,
      nShowBase: 355,
      nShowTrial: 360,
      nVisitorsBase: 211,
      nVisitorsTrial: 208,
      nSolversBase: 49,
      nSolversTrial: 50,
    },
    learning:
      'Absolut kein Ergebnis. Keine Verbesserung und keine Verschlechterung. Ich weiß auch nicht, was der beste Weg ist. Ich könnte mir vorstellen, die jetzige Original-Version zu behalten und als schwere Variante zu markieren und dann eine leichtere Version zu testen. Hm, ich weiß es noch nicht, es wartet noch ein bisschen Arbeit.',
  },
  {
    id: 26,
    description:
      'Scratch: wusste gar nicht, dass das Ziehen der Objekte aktiv war. Probiere eine verschärfte Variante ohne das Ziehen, mal sehen ob das einen Effekt hat, ist ja nur eine minimale Anpassung.',
    challenge: 87,
    startTs: new Date('2026-01-10 00:01+0100').getTime(),
    endTs: new Date('2026-02-14 00:01+0100').getTime(),
    baseImg: '/experiments/26_base.jpg',
    trialImg: '/experiments/26_trial.jpg',
    results: {
      numEvents: 6880,
      nShowBase: 260,
      nShowTrial: 244,
      nVisitorsBase: 143,
      nVisitorsTrial: 121,
      nSolversBase: 121,
      nSolversTrial: 74,
    },
    learning:
      'Auch hier wieder: die Version ohne das Ziehen performt absolut deutlich schlechter. Auch dieses Feature ist kritisch und sollte nicht weggelassen werden. Ich hätte keinen so starken Effekt erwartet. Das zeigt vielleicht, wie viele NutzerInnen tatsächlich mobil unterwegs sind.',
  },
  {
    id: 27,
    description:
      'Minecraft III: Neue Version, komplettes Applet mit Redstone und Logik, zum Interagieren und Ausprobieren.',
    challenge: 112,
    startTs: new Date('2026-01-13 00:01+0100').getTime(),
    endTs: new Date('2026-02-10 00:01+0100').getTime(),
    baseImg: '/experiments/27_base.jpg',
    trialImg: '/experiments/27_trial.jpg',
    results: {
      numEvents: 18010,
      nShowBase: 533,
      nShowTrial: 516,
      nVisitorsBase: 402,
      nVisitorsTrial: 381,
      nSolversBase: 167,
      nSolversTrial: 277,
    },
    learning:
      'Nicht viel zu sagen, die neue Version hat mit 75% Uplift komplett gewonnen.',
  },
  {
    id: 28,
    description:
      'Community-Area: Verbessertes Onboarding und klareres Call-to-Action',
    challenge: 300,
    startTs: new Date('2026-01-15 00:01+0100').getTime(),
    endTs: new Date('2026-02-19 00:01+0100').getTime(),
    baseImg: '/experiments/28_base.jpg',
    trialImg: '/experiments/28_trial.jpg',
    results: {
      numEvents: 36685,
      nShowBase: 956,
      nShowTrial: 942,
      nVisitorsBase: 140,
      nVisitorsTrial: 116,
      nSolversBase: 77,
      nSolversTrial: 81,
    },
    learning:
      'Erstmal ein klares Signal, dass die optisch ansprechendere Version mehr geklickt wird, das ist gut zu wissen. Der Invite auf der Map dagegen hat nicht wirklich was gebracht, schade. Egal, es sind denke ich wirklich genug Daten, dass ich sicher sagen kann, dass die Idee jetzt nicht die gewünschte Wirkung hat. Stattdessen werde ich nochmal ein Experiment starten mit einer leicht angepassten Version der verkürzten, graphischen Version.',
  },
  {
    id: 29,
    description:
      'Klick mich: Hat die Größe des Buttons einen Einfluss auf die Lösungsrate?',
    challenge: 53,
    startTs: new Date('2026-01-15 00:02+0100').getTime(),
    endTs: new Date('2026-02-12 00:02+0100').getTime(),
    baseImg: '/experiments/29_base.jpg',
    trialImg: '/experiments/29_trial.jpg',
    results: {
      numEvents: 16889,
      nShowBase: 645,
      nShowTrial: 615,
      nVisitorsBase: 479,
      nVisitorsTrial: 450,
      nSolversBase: 340,
      nSolversTrial: 300,
    },
    learning:
      'Falls meine Hypothese war, dass der große Button bei der Lösung hilft - konnte das nicht bestätigt werden, wenn, dann zeigen die Daten eher fast auf eine minimale Verschlechterung. Die Datenbasis ist groß genug, dass ich das Experiment abschließen kann. Es gibt denke ich dann nichts mehr zu tun, das Trial läuft aus und ich kehre zur normalen Version zurück.',
  },
  {
    id: 30,
    description:
      'Einhorn: Also was macht dieser Hinweis, bringt der überhaupt was? Testen!',
    challenge: 23,
    startTs: new Date('2026-01-15 00:03+0100').getTime(),
    endTs: new Date('2026-02-26 00:03+0100').getTime(),
    baseImg: '/experiments/30_base.jpg',
    trialImg: '/experiments/30_trial.jpg',
    results: {
      numEvents: 13047,
      nShowBase: 424,
      nShowTrial: 414,
      nVisitorsBase: 264,
      nVisitorsTrial: 265,
      nSolversBase: 189,
      nSolversTrial: 167,
    },
    learning:
      'Der Hinweis lenkt ab und die Aufgabe ist so, wie sie ist, eigentlich auch ganz solide. Finde ich auch schöner, ohne diesen komischen Hinweis da unten. Jetzt ist das Ganze etwas cleaner und ich kann auch mit gutem Gewissen den Hinweis weglassen, weil ich weiß, dass dadurch die Performance nicht schlechter wird.',
  },
  {
    id: 31,
    description:
      'Verschiebung: ist ein technischer Titel wie ROT13 attraktiver?',
    challenge: 18,
    startTs: new Date('2026-01-18 00:01+0100').getTime(),
    endTs: new Date('2026-02-15 00:01+0100').getTime(),
    baseImg: '/experiments/31_base.jpg',
    trialImg: '/experiments/31_trial.jpg',
    results: {
      numEvents: 7064,
      nShowBase: 292,
      nShowTrial: 284,
      nVisitorsBase: 147,
      nVisitorsTrial: 143,
      nSolversBase: 128,
      nSolversTrial: 133,
    },
    learning:
      'Der technische Titel hat einen hauch-dünnen positiven Effekt, ich finde ihn auch sympathischer, weil er direkter auf das Thema zeigt. Ich werde also den technischen Titel (der ja auch das Original war) daher übernehmen.',
  },
  {
    id: 32,
    description:
      'Querlesen: Ich würde gerne den Text etwas aufpeppen mit anderer Schriftart. Hoffentlich ist das keine Barriere.',
    challenge: 41,
    startTs: new Date('2026-01-17 00:01+0100').getTime(),
    endTs: new Date('2026-02-14 00:01+0100').getTime(),
    baseImg: '/experiments/32_base.jpg',
    trialImg: '/experiments/32_trial.jpg',
    results: {
      numEvents: 5840,
      nShowBase: 211,
      nShowTrial: 196,
      nVisitorsBase: 145,
      nVisitorsTrial: 141,
      nSolversBase: 112,
      nSolversTrial: 74,
    },
    learning:
      'Ein bisschen schockierend wie deutlich schlechter die Variante mit Handschrift performt. Meine Vermutung ist, dass die Handschrift nicht so gut in der Lage ist, zwischen fett und normal zu unterscheiden - und in diesem Unterschied der wesentliche Hinweis liegt und wirklich viele Leute diesen Hinweis brauchen. Ich bleibe daher bei der jetzigen Variante. Im Rahmen dieser Überlegungen habe ich aber meine handschriftliche Font geändert und werde mal Excalifont für das Tagebuch nutzen als besser lesbare Version.',
  },
  {
    id: 33,
    description:
      'Winkelschrift: Das grün ist etwas grell, passe es stattdessen an die Farbe von Josh an. Mal sehen ob das einen Unterschied macht.',
    challenge: 50,
    startTs: new Date('2026-01-17 00:02+0100').getTime(),
    endTs: new Date('2026-02-14 00:02+0100').getTime(),
    baseImg: '/experiments/33_base.jpg',
    trialImg: '/experiments/33_trial.jpg',
    results: {
      numEvents: 7575,
      nShowBase: 203,
      nShowTrial: 246,
      nVisitorsBase: 110,
      nVisitorsTrial: 130,
      nSolversBase: 48,
      nSolversTrial: 54,
    },
    learning:
      'Das Experiment ist ein gutes Beispiel für einen Durchlauf ohne Ergebnis. Es ist nicht besser geworden, es ist nicht schlechter geworden. Ich darf es also so auswählen, wie es mir gefällt. Und ich finde ... die neon-grüne Version doch besser, sie hat was cooles und hacky. Ich lasse es also einfach so, wie es ist, cool, cool.',
  },
  {
    id: 34,
    description:
      'Baum: alternative Aufgabe zum Passwort-Abfragen, mal sehen ob sie ähnliches Engagement erzeugt',
    challenge: 114,
    startTs: new Date('2026-01-28 00:01+0100').getTime(),
    endTs: new Date('2026-02-25 00:01+0100').getTime(),
    baseImg: '/experiments/34_base.jpg',
    trialImg: '/experiments/34_trial.jpg',
    results: {
      numEvents: 16470,
      nShowBase: 697,
      nShowTrial: 726,
      nVisitorsBase: 470,
      nVisitorsTrial: 463,
      nSolversBase: 377,
      nSolversTrial: 360,
    },
    learning:
      'Es ist gut zu Wissen, dass das Konzept der Aufgabe verständlich ist und die Leute auch so ähnlich wie bei Baum draufklicken. Aber ich finde das nicht sympathisch, vor allem nicht als Teil des Lernpfads. Ich werde also Baum behalten, ich habe doch gemerkt, wie sehr mir die Aufgabe fehlt. So ganz hauchdünn ist Baum auch besser für die Lernenden, wobei an der Position im Lernpfad eigentlich jede Aufgabe gut performt. Die Passwort-Abfrage kann ich dann an anderer Stelle ansetzen, zum Beispiel auf der Map als Icon.',
  },
  {
    id: 35,
    description:
      'Zeitmaschine: nutze eine lokale Kopie, mal sehen ob der schnellere Zugriff einen Unterschied macht',
    challenge: 26,
    startTs: new Date('2026-02-06 00:01+0100').getTime(),
    endTs: new Date('2026-03-27 00:01+0100').getTime(),
    baseImg: '/experiments/35_base.jpg',
    trialImg: '/experiments/35_trial.jpg',
    results: {
      numEvents: 9281,
      nShowBase: 281,
      nShowTrial: 229,
      nVisitorsBase: 156,
      nVisitorsTrial: 132,
      nSolversBase: 66,
      nSolversTrial: 67,
    },
    learning:
      'Das ist ein solcher Fall, wo die Veränderung nicht signifikant ist, wahrscheinlich wegen der "relativ kleinen" Stichprobe. Es besteht aber die Wahrscheinlichkeit, dass die neue Version einfach besser funktioniert, deshalb lohnt es sich glaube ich, die lokale Version zu nutzen. Naja, und die outlinks zeigen ja alle auf das Archiv, also in der Hinsicht bleibt das Erlebnis authentisch.',
  },
  {
    id: 36,
    description:
      'Start: bitte, steinigt mich nicht, dass ich ausgerechnet diese zwei Zahlen gewählt habe. Nur 2 Wochen zum Testen. Ich habe keine Ahnung, ob ich überhaupt sinnvoll für die Startchallenge einen A/B-Test fahren kann ...',
    challenge: 1,
    startTs: new Date('2026-02-09 00:01+0100').getTime(),
    endTs: new Date('2026-02-23 00:01+0100').getTime(),
    baseImg: '/experiments/36_base.jpg',
    trialImg: '/experiments/36_trial.jpg',
    results: {
      numEvents: 2932,
      nShowBase: 392,
      nShowTrial: 374,
      nVisitorsBase: 386,
      nVisitorsTrial: 370,
      nSolversBase: 356,
      nSolversTrial: 337,
    },
    learning:
      'Keine Veränderung. Und ich denke, dass dieser Witz es nicht wirklich wert ist, daher lasse ich es so, wie es ist. Gut zu wissen, dass Start eine Lösungsrate von 92% hat - und ja, ich kann auch für Start Experimente fahren.',
  },
  {
    id: 37,
    description:
      'Inception: neue Aufgabe angelehnt an die redacted Dateien, wo man mit der Maus den Text wieder sichtbar machen kann.',
    challenge: 84,
    startTs: new Date('2026-02-18 00:01+0100').getTime(),
    endTs: new Date('2026-03-25 00:01+0100').getTime(),
    baseImg: '/experiments/37_base.jpg',
    trialImg: '/experiments/37_trial.jpg',
    results: {
      numEvents: 10160,
      nShowBase: 327,
      nShowTrial: 338,
      nVisitorsBase: 139,
      nVisitorsTrial: 193,
      nSolversBase: 119,
      nSolversTrial: 132,
    },
    learning:
      'Boah, das ist schwierig. Einerseits gibt es deutlich mehr Leute, die die Aufgabe öffnen, weil der Titel interessanter ist. Gleichzeitig ist die Aufgabe schwieriger - in Summe wird die Aufgabe trotzdem ganz wenig mehr gelöst. Das ist jetzt meine Entscheidung, welche Art von Aufgaben ich bevorzugen möchte.',
  },
  {
    id: 38,
    description:
      'HTML: dynamische Antwort im Vergleich mit statischer Antwort, ich erwarte eine Verschlechterung, aber um wie viel?',
    challenge: 6,
    startTs: new Date('2026-02-15 00:02+0100').getTime(),
    endTs: new Date('2026-03-22 00:02+0100').getTime(),
    baseImg: '/experiments/38_base.jpg',
    trialImg: '/experiments/38_trial.jpg',
    results: {
      numEvents: 16041,
      nShowBase: 652,
      nShowTrial: 652,
      nVisitorsBase: 413,
      nVisitorsTrial: 413,
      nSolversBase: 333,
      nSolversTrial: 319,
    },
    learning:
      'Der Unterschied ist wirklich fast nicht merkbar. Das zeigt, dass die Leute eigentlich schon mit Copy-Paste arbeiten, right? Weil ansonsten würde ich einen größeren Unterschied merken. Ich meine, ein ganz kleines bisschen ist die Lösungsrate runter, aber bei weitem nicht so viel wie ich erwartet habe. Das ist gut zu wissen für die Zukunft.',
  },
  {
    id: 39,
    description:
      'Notiz: Ein etwas expliziterer Tipp, dass man auf den Link klickt.',
    challenge: 16,
    startTs: new Date('2026-02-15 00:03+0100').getTime(),
    endTs: new Date('2026-03-29 00:03+0100').getTime(),
    baseImg: '/experiments/39_base.jpg',
    trialImg: '/experiments/39_trial.jpg',
    results: {
      numEvents: 37961,
      nShowBase: 1163,
      nShowTrial: 1149,
      nVisitorsBase: 731,
      nVisitorsTrial: 699,
      nSolversBase: 387,
      nSolversTrial: 378,
    },
    learning:
      'Das ist mal sehr eindeutig kein Ergebnis! Ich kann die Oberfläche also so lassen, wie davor und brauche nicht einen Link einzubauen. Andererseits heißt das aber auch, dass dieser Ansatz nicht funktioniert, hm, sad.',
  },
  {
    id: 40,
    description:
      'Community-Area: Verbessertes Onboarding 2 mit Bild statt viel Text',
    challenge: 300,
    startTs: new Date('2026-02-25 00:01+0100').getTime(),
    endTs: new Date('2026-04-01 00:01+0100').getTime(),
    baseImg: '/experiments/40_base.jpg',
    trialImg: '/experiments/40_trial.jpg',
    results: {
      numEvents: 34193,
      nShowBase: 887,
      nShowTrial: 896,
      nVisitorsBase: 139,
      nVisitorsTrial: 128,
      nSolversBase: 67,
      nSolversTrial: 82,
    },
    learning:
      'Die neue Version mit dem Bild ist ziemlich erfolgreich. Ich kann also umsteigen und die neue Version nutzen, aber vielleicht mit bisschen mehr Kontext, so dass man weiß, dass man mitmachen kann.',
  },
  {
    id: 41,
    description:
      'Ankunft in Sirtach: eine deutlich vereinfachte Variante mit bereits vorgegebenen (auskommentieren) Quellcode + explizite Anleitung, in der Hoffnung, den Charakter der Aufgabe zu behalten und sie doch zugänglich zu behalten.',
    challenge: 57,
    startTs: new Date('2026-02-28 00:01+0100').getTime(),
    endTs: new Date('2026-04-18 00:01+0200').getTime(),
    baseImg: '/experiments/41_base.jpg',
    trialImg: '/experiments/41_trial.jpg',
    results: {
      numEvents: 11775,
      nShowBase: 272,
      nShowTrial: 288,
      nVisitorsBase: 217,
      nVisitorsTrial: 229,
      nSolversBase: 54,
      nSolversTrial: 77,
    },
    learning:
      'Deutliche und sichtbare Steigerung, das ist eine Erleichterung, weil ich bisher immer dachte, dass diese Aufgabe notorisch schwer zu integrieren ist. Mit diesem Update bin ich aber jetzt ganz happy.',
  },
  {
    id: 42,
    description:
      'Umfrage: probiere es mal, eine größere Änderung an der Umfrage zu machen ohne die Auswertung kaputtzumachen.',
    challenge: 118,
    startTs: new Date('2026-03-10 00:01+0100').getTime(),
    endTs: new Date('2026-04-07 00:01+0200').getTime(),
    baseImg: '/experiments/42_base.jpg',
    trialImg: '/experiments/42_trial.jpg',
    results: {
      numEvents: 3753,
      nShowBase: 170,
      nShowTrial: 180,
      nVisitorsBase: 118,
      nVisitorsTrial: 110,
      nSolversBase: 102,
      nSolversTrial: 96,
    },
    learning:
      'So, also die CTR-Analyse zeigt, dass die Daten etwas unstabil waren, das ist schon interessant, aber die Datenbasis war auch nicht so riesig. Dadurch, dass es keine Regression gab, kann ich davon ausgehen, dass die neue Umfrage jetzt das Lösungsverhalten nicht wirklich beeinflusst und Leute, die die Umfrage davor ausgefüllt hätten, sie weiter ausfüllen würden.',
  },
  {
    id: 43,
    description:
      'UNIX: Ich probiere mal COMLINK aus mit Link zu einem Konverter.',
    challenge: 30,
    startTs: new Date('2026-07-07 00:01+0200').getTime(),
    endTs: new Date('2026-08-04 00:01+0200').getTime(),
    baseImg: '/experiments/43_base.jpg',
    trialImg: '/experiments/43_trial.jpg',
    results: {
      numEvents: 28848,
      nShowBase: 736,
      nShowTrial: 734,
      nVisitorsBase: 385,
      nVisitorsTrial: 364,
      nSolversBase: 202,
      nSolversTrial: 215,
    },
    learning:
      'Bei der Menge an Leuten hätte ich ein klareres Ergebnis erwartet. Aber so, wie es jetzt ist, bringt das COMLINK vielleicht einen Vorteil, vielleicht auch nicht. Ich würde daher an der Stelle erstmal rejecten und stattdessen nochmal eine andere Version probieren, vielleicht mit mehr Erklärung, vielleicht auch mit einem anderen Thema.',
  },
  {
    id: 44,
    description:
      'Verdächtig: Lösungsrate ist immer noch super niedrig, ich versuche es mal mit einer Version, die bisschen Humor reinbringt',
    challenge: 79,
    startTs: new Date('2026-07-07 00:02+0200').getTime(),
    endTs: new Date('2026-08-04 00:02+0200').getTime(),
    baseImg: '/experiments/44_base.jpg',
    trialImg: '/experiments/44_trial.jpg',
    results: {
      numEvents: 25055,
      nShowBase: 597,
      nShowTrial: 575,
      nVisitorsBase: 361,
      nVisitorsTrial: 344,
      nSolversBase: 112,
      nSolversTrial: 179,
    },
    learning:
      'Absolut klare Empfehlung, diese Änderung umzusetzen, also ein krass hoher Effekt und das Engagement ist deutlich besser. Es ist selten, dass eine Änderung so klare Ergebnisse zeigt. Und ich würde auch sagen, von der Mechanik her ist die Aufgabe sogar anspruchsvoller geworden, weil man mehr Informationen verknüpfen muss. Der Humor gefällt mir ... und kommt anscheinend auch bei der Zielgruppe an.',
  },
  {
    id: 45,
    description:
      'Start: Neues, gestuftes Hinweissystem. Auch wenn die erste Aufgabe wahrscheinlich schon saturiert ist, schadet eine Messung nicht.',
    challenge: 1,
    beginnersOnly: true,
    betterComlink: true,
    startTs: new Date('2030-02-01 00:01+0100').getTime(), // TODO
    endTs: new Date('2030-03-01 00:01+0100').getTime(), // TODO
  },
  {
    id: 46,
    description:
      'Nicht blinzeln: Neues, gestuftes Hinweissystem als Alternative zum bisherigen COM-LINK mit hoffentlich besserer Zugänglichkeit.',
    challenge: 24,
    beginnersOnly: true,
    betterComlink: true,
    startTs: new Date('2030-02-01 00:01+0100').getTime(), // TODO
    endTs: new Date('2030-03-01 00:01+0100').getTime(), // TODO
  },
  {
    id: 47,
    description:
      'Zitronentinte: Die visuellen Hinweise könnten klarer sein und erklären, was die Aufgabe ist.',
    challenge: 5,
    beginnersOnly: true,
    betterComlink: true,
    startTs: new Date('2030-02-01 00:01+0100').getTime(), // TODO
    endTs: new Date('2030-03-01 00:01+0100').getTime(), // TODO
  },
  {
    id: 48,
    description:
      'Benutzername: Wie bekomme ich die Leute dazu, Dinge auszuprobieren?',
    challenge: 15,
    beginnersOnly: true,
    betterComlink: true,
    startTs: new Date('2030-02-01 00:01+0100').getTime(), // TODO
    endTs: new Date('2030-03-01 00:01+0100').getTime(), // TODO
  },
  {
    id: 49,
    description:
      'Notiz: Mich nervt es tatsächlich, dass mobile Browser es sooo schwer machen, die URL zu verändern',
    challenge: 16,
    beginnersOnly: true,
    betterComlink: true,
    startTs: new Date('2030-02-01 00:01+0100').getTime(), // TODO
    endTs: new Date('2030-03-01 00:01+0100').getTime(), // TODO
  },
  {
    id: 50,
    description:
      'Taschenrechner: Nicht jeder Hinweis braucht zwingend eine Visual, aber sobald der Gedanken komplizierter wird, z.B. bei Hinweis 3, sollte man schon was bauen.',
    challenge: 110,
    beginnersOnly: true,
    betterComlink: true,
    startTs: new Date('2030-02-01 00:01+0100').getTime(), // TODO
    endTs: new Date('2030-03-01 00:01+0100').getTime(), // TODO
  },
  {
    id: 51,
    description:
      'Gemälde: Eine so "einfache" Aufgabe, aber ich sollte nicht unterschätzen, wie viel Unterstützung Menschen brauchen.',
    challenge: 68,
    beginnersOnly: true,
    betterComlink: true,
    startTs: new Date('2030-02-01 00:01+0100').getTime(), // TODO
    endTs: new Date('2030-03-01 00:01+0100').getTime(), // TODO
  },
  {
    id: 52,
    description:
      'Minecraft: COMLINK ist bei der Aufgabe ESSENTIELL, weil viele Menschen sich doch nicht so gut mit Minecraft auskenne.',
    challenge: 336,
    beginnersOnly: true,
    betterComlink: true,
    startTs: new Date('2030-02-01 00:01+0100').getTime(), // TODO
    endTs: new Date('2030-03-01 00:01+0100').getTime(), // TODO
  },
  {
    id: 53,
    description:
      'HTML: Eigentlich eine ziemlich klare Sache, oder? Die Hinweise sollten eine gute Ergänzung sein zu den vorhandenen Hilfestellungen.',
    challenge: 6,
    beginnersOnly: true,
    betterComlink: true,
    startTs: new Date('2030-02-01 00:01+0100').getTime(), // TODO
    endTs: new Date('2030-03-01 00:01+0100').getTime(), // TODO
  },
  {
    id: 54,
    description:
      "ASCII: Ich vertraue vielleicht der KI zu viel, aber die Visuals sind gar nicht so schlecht und passen gut zum Inhalt, soooo. Let's try it.",
    challenge: 4,
    beginnersOnly: true,
    betterComlink: true,
    startTs: new Date('2030-02-01 00:01+0100').getTime(), // TODO
    endTs: new Date('2030-03-01 00:01+0100').getTime(), // TODO
  },
]
