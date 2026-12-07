export const javaquestChapters = [
  {
    title: 'Deine ersten Vergleiche',
    tasks: [
      { id: 1, title: 'Willkommen' },
      { id: 2, title: 'Vorzeichen' },
      { id: 3, title: 'Level Up' },
      { id: 4, title: 'Passwort' },
      { id: 5, title: 'Altersfreigabe' },
      { id: 6, title: 'Zahlenvergleich' },
      { id: 7, title: 'Gleichstand' },
      { id: 9, title: 'Guthaben' },
      { id: 10, title: 'Billionär' },
    ],
  },
  {
    title: 'Logik, yeah!',
    tasks: [
      { id: 12, title: 'Luftfeuchtigkeit' },
      { id: 13, title: 'Wochenende' },
      { id: 15, title: 'Achterbahn' },
      { id: 16, title: 'Geheimnis' },
      { id: 18, title: 'Wetter' },
      { id: 19, title: 'MVG' },
      { id: 20, title: 'Rabatt' },
      { id: 17, title: 'Museum' },
      { id: 14, title: 'Spielfeld' },
    ],
  },
  {
    title: 'Unter Kontrolle',
    tasks: [
      { id: 21, title: 'Auf die Plätze' },
      { id: 22, title: 'Ho Ho Ho' },
      { id: 23, title: 'Der Schrei' },
      { id: 24, title: 'Alphabet' },
      { id: 25, title: 'Collatz' },
      { id: 26, title: 'Inflation' },
      { id: 27, title: 'Weihnachtsbäckerei' },
    ],
  },
  {
    title: 'Keine Angst vor Mathe 🙈',
    tasks: [
      { id: 28, title: 'Teilbarkeit' },
      { id: 29, title: 'Gerade oder ungerade' },
      { id: 30, title: 'Pythagoras' },
      { id: 31, title: 'Nachbarn' },
      { id: 32, title: 'Potenz' },
      { id: 33, title: 'Diskriminante' },
      { id: 34, title: 'Skalarprodukt' },
      { id: 35, title: 'Nullstelle' },
    ],
  },
  {
    title: 'Zeichenketten (Strings)',
    tasks: [
      { id: 36, title: 'Hauptstadt' },
      { id: 37, title: 'Gleichheit' },
      { id: 38, title: 'Sein oder Nichtsein' },
      { id: 39, title: 'Passwortsicherheit 1' },
      { id: 40, title: 'Passwortsicherheit 2' },
      { id: 41, title: 'Dateiendung' },
      { id: 42, title: 'Links auffüllen' },
      { id: 43, title: 'E-Mail-Check' },
      { id: 44, title: 'Suchbegriff' },
      { id: 45, title: 'Längenvergleich' },
    ],
  },
  {
    title: 'Felder (Arrays)',
    tasks: [
      { id: 46, title: 'Summe' },
      { id: 47, title: 'Grenzen' },
      { id: 48, title: 'Finde Index' },
      { id: 49, title: 'Alles positiv' },
      { id: 50, title: 'Echo' },
      { id: 51, title: 'Klon' },
      { id: 52, title: 'Spiegelbild' },
      { id: 53, title: 'Sortiert' },
    ],
  },
  {
    title: 'OOP',
    tasks: [
      { id: 54, title: 'Beitragskonto' },
      { id: 55, title: 'Verkettete Liste (rekursiv)' },
      { id: 56, title: 'Verkettete Liste (iterativ)' },
      { id: 57, title: 'Thermostat' },
      { id: 58, title: 'Punkt' },
      { id: 59, title: 'Zoo' },
      { id: 60, title: 'Tierheim' },
      { id: 61, title: 'Passwortmanager' },
      { id: 62, title: 'Bibliothek' },
    ],
  },
  {
    title: 'Eine weite Welt',
    tasks: [
      { id: 63, title: 'Gleitkomma-Vergleich' },
      { id: 64, title: 'Strecke' },
      { id: 65, title: 'Wahrheitstabelle' },
      { id: 66, title: 'Game of Life' },
      { id: 67, title: 'Terminüberschneidung' },
      { id: 68, title: 'Binäre Suche' },
    ],
  },
]

/**
 * @type {Map<number, {
 *   chapter: number
 *   chapterTitle: string
 *   position: number
 *   title: string
 * }>}
 */
export const javaquestLevelsById = new Map()

javaquestChapters.forEach((chapter, chapterIndex) => {
  chapter.tasks.forEach((task, taskIndex) => {
    javaquestLevelsById.set(task.id, {
      chapter: chapterIndex + 1,
      chapterTitle: chapter.title,
      position: taskIndex + 1,
      title: task.title,
    })
  })
})

/**
 * Alle Aufgaben-IDs in didaktischer Reihenfolge:
 * Kapitel für Kapitel, innerhalb des Kapitels nach Position.
 * @type {number[]}
 */
export const javaquestOrderedIds = javaquestChapters.flatMap((chapter) =>
  chapter.tasks.map((task) => task.id)
)
