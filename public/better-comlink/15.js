const BETTER_COMLINK = {
  version: 1,
  hints: [
    {
      level: 1,
      title: 'Hinweis 1',
      blocks: [
        {
          type: 'html',
          html: `
            <figure class="bc-graphic">
              <svg
                viewBox="0 0 420 86"
                role="img"
                aria-labelledby="bc-g1-title bc-g1-desc"
              >
                <title id="bc-g1-title">Hinweis 1</title>
                <desc id="bc-g1-desc">
                  Das Antwortfeld mit dem Beispielnamen anna42. Der Mauszeiger
                  zeigt auf den Los-Button.
                </desc>

                <rect
                  x="72"
                  y="20"
                  width="222"
                  height="38"
                  rx="4"
                  fill="#ffffff"
                  stroke="#222222"
                />
                <text x="84" y="45" fill="#444444" font-size="16">
                  anna42
                </text>
                <line
                  x1="134"
                  y1="30"
                  x2="134"
                  y2="48"
                  stroke="#444444"
                  stroke-width="1.2"
                />

                <rect
                  x="304"
                  y="20"
                  width="44"
                  height="38"
                  rx="4"
                  fill="#bd0091"
                  stroke="#bd0091"
                />
                <text
                  x="326"
                  y="45"
                  fill="#ffffff"
                  font-size="15"
                  text-anchor="middle"
                >
                  Los
                </text>

                <path
                  d="M334 46V60L338 56.2L341 62.5L343.7 61.2L341 55.1H346.8Z"
                  fill="#f3f7f5"
                  stroke="#222222"
                  stroke-width="1.1"
                  stroke-linejoin="round"
                />
              </svg>
            </figure>
          `,
        },
        {
          type: 'text',
          text: 'Beginne damit, deinen Nutzernamen als Antwort einzugeben und schicke sie ab. Häufig wird deine Aufgabe erst sichtbar, wenn du den ersten Schritt getan hast.',
        },
      ],
    },
    {
      level: 2,
      title: 'Hinweis 2',
      blocks: [
        {
          type: 'html',
          html: `
            <figure class="bc-graphic">
              <svg
                viewBox="0 0 420 116"
                role="img"
                aria-labelledby="bc-g2-title bc-g2-desc"
              >
                <title id="bc-g2-title">Hinweis 2</title>
                <desc id="bc-g2-desc">
                  Ein Miniatur-Eingabefeld mit „anna42“ und einem Pfeil daneben,
                  darunter die rote Rückmeldung „'24anna' ist falsch“ neben einer
                  Denkblase mit Fragezeichen.
                </desc>

                <rect
                  x="28"
                  y="8"
                  width="364"
                  height="100"
                  rx="12"
                  fill="#22272d"
                  stroke="#76b4a2"
                  stroke-opacity="0.22"
                />

                <rect
                  x="46"
                  y="21"
                  width="50"
                  height="20"
                  rx="3"
                  fill="#ffffff"
                  stroke="#222222"
                />
                <text
                  x="51"
                  y="35"
                  fill="#444444"
                  font-size="11"
                  textLength="40"
                  lengthAdjust="spacing"
                >
                  anna42
                </text>
                <path
                  d="M102 31h12m-4-4 4 4-4 4"
                  fill="none"
                  stroke="#8fb8ad"
                  stroke-width="1.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
                <text
                  x="46"
                  y="78"
                  fill="#E74C3C"
                  font-size="16"
                  font-weight="700"
                >
                  '24anna' ist falsch
                </text>

                <rect
                  x="294"
                  y="22"
                  width="78"
                  height="44"
                  rx="22"
                  fill="#00bc8c"
                  fill-opacity="0.08"
                  stroke="#5fe0c0"
                  stroke-opacity="0.5"
                />
                <text
                  x="333"
                  y="53"
                  fill="#5fe0c0"
                  font-size="23"
                  font-weight="700"
                  text-anchor="middle"
                >
                  ?
                </text>
                <circle
                  cx="286"
                  cy="77"
                  r="4"
                  fill="#5fe0c0"
                  fill-opacity="0.45"
                />
                <circle
                  cx="276"
                  cy="86"
                  r="2.4"
                  fill="#5fe0c0"
                  fill-opacity="0.3"
                />
              </svg>
            </figure>
          `,
        },
        {
          type: 'text',
          text: 'Vergleiche doch mal: Was hast du eingegeben, was steht jetzt da und was wäre als Antwort erwartet? Achte dabei auf die Reihenfolge der Zeichen.',
        },
      ],
    },
    {
      level: 3,
      title: 'Hinweis 3',
      blocks: [
        {
          type: 'html',
          html: `
            <figure class="bc-graphic">
              <svg
                viewBox="0 0 420 116"
                role="img"
                aria-labelledby="bc-g3-title bc-g3-desc"
              >
                <title id="bc-g3-title">Hinweis 3</title>
                <desc id="bc-g3-desc">
                  Ein Miniatur-Eingabefeld mit „24anna“ und einem Pfeil daneben,
                  darunter die grüne Rückmeldung „'anna42' ist richtig“ neben
                  einem grünen Häkchen.
                </desc>

                <rect
                  x="28"
                  y="8"
                  width="364"
                  height="100"
                  rx="12"
                  fill="#22272d"
                  stroke="#76b4a2"
                  stroke-opacity="0.22"
                />

                <rect
                  x="46"
                  y="21"
                  width="50"
                  height="20"
                  rx="3"
                  fill="#ffffff"
                  stroke="#222222"
                />
                <text
                  x="51"
                  y="35"
                  fill="#444444"
                  font-size="11"
                  textLength="40"
                  lengthAdjust="spacing"
                >
                  24anna
                </text>
                <path
                  d="M102 31h12m-4-4 4 4-4 4"
                  fill="none"
                  stroke="#8fb8ad"
                  stroke-width="1.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
                <text
                  x="46"
                  y="78"
                  fill="#00bc8c"
                  font-size="16"
                  font-weight="700"
                >
                  'anna42' ist richtig
                </text>

                <circle
                  cx="350"
                  cy="58"
                  r="22"
                  fill="#00bc8c"
                  fill-opacity="0.1"
                  stroke="#00bc8c"
                  stroke-opacity="0.65"
                />
                <path
                  d="M340 58l7 7 13-14"
                  fill="none"
                  stroke="#00bc8c"
                  stroke-width="2.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
              </svg>
            </figure>
          `,
        },
        {
          type: 'text',
          text: 'Gib die umgekehrte Schreibweise deines Benutzernamens ein. Tipp: Wenn du deinen Namen schon abgeschickt hast, steht die richtige Eingabe bereits in der roten Rückmeldung. Achte auf die genaue Groß- und Kleinschreibung.',
        },
      ],
    },
  ],
}
