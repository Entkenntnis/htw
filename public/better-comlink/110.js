const BETTER_COMLINK = {
  version: 1,
  hints: [
    {
      level: 1,
      title: 'Hinweis 1',
      blocks: [
        {
          type: 'text',
          text: 'Der Taschenrechner hat einen Defekt: Probiere aus, was passiert, wenn du die Ziffern des Startcodes 256 nacheinander eintippst.',
        },
      ],
    },
    {
      level: 2,
      title: 'Hinweis 2',
      blocks: [
        {
          type: 'text',
          text: 'Du kannst nur eine Ziffer auf einmal eingeben. Erzeuge mehrstellige Zahlen stattdessen mit einer Rechnung, zum Beispiel 5 + 5 = 10.',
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
                viewBox="0 0 420 128"
                role="img"
                aria-labelledby="bc-g3-title bc-g3-desc"
              >
                <title id="bc-g3-title">Hinweis 3</title>
                <desc id="bc-g3-desc">
                  Rechenweg mit Zwischenergebnissen als Kette nach unten:
                  2 × 2 = 4, 4 × 2 = 8, weitere Rechenschritte und
                  128 × 2 = 256. Ein Pfeil führt zum schematischen
                  Taschenrechner, dessen Anzeige „Antwort“ zeigt.
                </desc>

                <rect
                  x="54"
                  y="0"
                  width="200"
                  height="20"
                  rx="6"
                  fill="#22272d"
                  stroke="#76b4a2"
                  stroke-opacity="0.22"
                />
                <text
                  x="68"
                  y="14"
                  fill="#d9e2df"
                  font-family="Consolas, monospace"
                  font-size="11"
                >
                  2 × 2 = <tspan fill="#ffd166" font-weight="700">4</tspan>
                </text>

                <path
                  d="M154 22v5m-2.5-2.5 2.5 2.5 2.5-2.5"
                  fill="none"
                  stroke="#5fe0c0"
                  stroke-opacity="0.55"
                  stroke-width="1.3"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />

                <rect
                  x="54"
                  y="30"
                  width="200"
                  height="20"
                  rx="6"
                  fill="#22272d"
                  stroke="#76b4a2"
                  stroke-opacity="0.22"
                />
                <text
                  x="68"
                  y="44"
                  fill="#d9e2df"
                  font-family="Consolas, monospace"
                  font-size="11"
                >
                  4 × 2 = <tspan fill="#ffd166" font-weight="700">8</tspan>
                </text>

                <path
                  d="M154 52v5m-2.5-2.5 2.5 2.5 2.5-2.5"
                  fill="none"
                  stroke="#5fe0c0"
                  stroke-opacity="0.55"
                  stroke-width="1.3"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />

                <rect
                  x="54"
                  y="60"
                  width="200"
                  height="20"
                  rx="6"
                  fill="none"
                  stroke="#76b4a2"
                  stroke-opacity="0.3"
                  stroke-dasharray="3 3"
                />
                <text
                  x="68"
                  y="74"
                  fill="#8fb8ad"
                  font-family="Consolas, monospace"
                  font-size="11"
                >
                  … × 2 = …
                </text>

                <path
                  d="M154 82v5m-2.5-2.5 2.5 2.5 2.5-2.5"
                  fill="none"
                  stroke="#5fe0c0"
                  stroke-opacity="0.55"
                  stroke-width="1.3"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />

                <rect
                  x="54"
                  y="90"
                  width="200"
                  height="20"
                  rx="6"
                  fill="#00bc8c"
                  fill-opacity="0.08"
                  stroke="#5fe0c0"
                  stroke-opacity="0.65"
                />
                <text
                  x="68"
                  y="104"
                  fill="#d9e2df"
                  font-family="Consolas, monospace"
                  font-size="11"
                >
                  128 × 2 = <tspan fill="#ffd166" font-weight="700">256</tspan>
                </text>

                <line
                  x1="254"
                  y1="100"
                  x2="261"
                  y2="100"
                  stroke="#5fe0c0"
                  stroke-opacity="0.55"
                  stroke-width="1.3"
                  stroke-linecap="round"
                />
                <path
                  d="M260 95.5 267 100 260 104.5Z"
                  fill="#5fe0c0"
                  fill-opacity="0.7"
                />

                <rect
                  x="268"
                  y="4"
                  width="96"
                  height="104"
                  rx="9"
                  fill="#22272d"
                  stroke="#76b4a2"
                  stroke-opacity="0.25"
                />
                <rect
                  x="278"
                  y="17"
                  width="76"
                  height="28"
                  rx="4"
                  fill="#1b2025"
                  stroke="#ffd166"
                  stroke-opacity="0.65"
                  stroke-width="1.2"
                />
                <text
                  x="316"
                  y="35"
                  fill="#ffd166"
                  font-family="Consolas, monospace"
                  font-size="11"
                  font-weight="700"
                  text-anchor="middle"
                >
                  Antwort
                </text>

                <rect
                  x="278"
                  y="54"
                  width="16"
                  height="11"
                  rx="2.5"
                  fill="#2b323a"
                  stroke="#ffffff"
                  stroke-opacity="0.08"
                />
                <rect
                  x="298"
                  y="54"
                  width="16"
                  height="11"
                  rx="2.5"
                  fill="#2b323a"
                  stroke="#ffffff"
                  stroke-opacity="0.08"
                />
                <rect
                  x="318"
                  y="54"
                  width="16"
                  height="11"
                  rx="2.5"
                  fill="#2b323a"
                  stroke="#ffffff"
                  stroke-opacity="0.08"
                />
                <rect
                  x="338"
                  y="54"
                  width="16"
                  height="11"
                  rx="2.5"
                  fill="#2b323a"
                  stroke="#ffffff"
                  stroke-opacity="0.08"
                />

                <rect
                  x="278"
                  y="69"
                  width="16"
                  height="11"
                  rx="2.5"
                  fill="#2b323a"
                  stroke="#ffffff"
                  stroke-opacity="0.08"
                />
                <rect
                  x="298"
                  y="69"
                  width="16"
                  height="11"
                  rx="2.5"
                  fill="#2b323a"
                  stroke="#ffffff"
                  stroke-opacity="0.08"
                />
                <rect
                  x="318"
                  y="69"
                  width="16"
                  height="11"
                  rx="2.5"
                  fill="#2b323a"
                  stroke="#ffffff"
                  stroke-opacity="0.08"
                />
                <rect
                  x="338"
                  y="69"
                  width="16"
                  height="11"
                  rx="2.5"
                  fill="#2b323a"
                  stroke="#ffffff"
                  stroke-opacity="0.08"
                />

                <rect
                  x="278"
                  y="84"
                  width="16"
                  height="11"
                  rx="2.5"
                  fill="#2b323a"
                  stroke="#ffffff"
                  stroke-opacity="0.08"
                />
                <rect
                  x="298"
                  y="84"
                  width="16"
                  height="11"
                  rx="2.5"
                  fill="#2b323a"
                  stroke="#ffffff"
                  stroke-opacity="0.08"
                />
                <rect
                  x="318"
                  y="84"
                  width="16"
                  height="11"
                  rx="2.5"
                  fill="#2b323a"
                  stroke="#ffffff"
                  stroke-opacity="0.08"
                />
                <rect
                  x="338"
                  y="84"
                  width="16"
                  height="11"
                  rx="2.5"
                  fill="#2b323a"
                  stroke="#ffffff"
                  stroke-opacity="0.08"
                />
              </svg>
            </figure>
          `,
        },
        {
          type: 'text',
          text: 'Arbeite dich mit Zwischenergebnissen zu 256 hoch: 256 ist eine Zweierpotenz. Starte mit 2 × 2 = 4 und multipliziere das Ergebnis immer wieder mit 2, bis du bei 256 bist.',
        },
        {
          type: 'text',
          text: 'Sobald der Startcode das Ergebnis einer Rechnung ist, erscheint die Antwort im Taschenrechner.',
        },
      ],
    },
  ],
}
