// Vorschlag für das neue Datenformat:
// - version: erlaubt spätere Migrationen
// - hints: die drei Hinweise; jeder öffnet ein Modal
// - blocks: Inhalt des Modals; aktuell 'text' und 'html' möglich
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
                viewBox="0 68 360 126"
                role="img"
                aria-labelledby="bc-g1-title bc-g1-desc"
              >
                <title id="bc-g1-title">Hinweis 1</title>
                <desc id="bc-g1-desc">
                  Kiwis Nachricht mit einer Lupe auf einer hervorgehobenen
                  Stelle.
                </desc>

                <g transform="translate(60 0)">
                  <rect
                    x="30"
                    y="80"
                    width="180"
                    height="102"
                    rx="12"
                    fill="#22272d"
                    stroke="#76b4a2"
                    stroke-opacity="0.22"
                  />
                  <circle
                    cx="50"
                    cy="102"
                    r="9"
                    fill="#00bc8c"
                    fill-opacity="0.22"
                    stroke="#00bc8c"
                    stroke-width="1.2"
                  />
                  <text
                    x="66"
                    y="106"
                    fill="#8fb8ad"
                    font-size="10"
                    font-weight="700"
                    letter-spacing="1.2"
                  >
                    KIWI
                  </text>
                  <rect x="46" y="118" width="82" height="5" rx="2.5" fill="#4b5b5b" />
                  <rect
                    x="46"
                    y="130"
                    width="112"
                    height="7"
                    rx="3.5"
                    fill="#00bc8c"
                    fill-opacity="0.32"
                    stroke="#00bc8c"
                    stroke-opacity="0.65"
                    stroke-width="0.8"
                  />
                  <rect x="46" y="145" width="66" height="5" rx="2.5" fill="#4b5b5b" />
                  <rect x="46" y="156" width="96" height="5" rx="2.5" fill="#394747" />
                  <circle
                    cx="142"
                    cy="135"
                    r="23"
                    fill="#ffd166"
                    fill-opacity="0.1"
                    stroke="#ffd166"
                    stroke-width="2.2"
                  />
                  <line
                    x1="159"
                    y1="152"
                    x2="174"
                    y2="167"
                    stroke="#ffd166"
                    stroke-width="4"
                    stroke-linecap="round"
                  />
                </g>
              </svg>
            </figure>
          `,
        },
        {
          type: 'text',
          text: 'Die Info, die dich weiterbringt, steckt in Kiwis Nachricht. Schaue erst, welche Informationen du hast. Viele Hacker fangen so an. Was erfährst du dort?',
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
                viewBox="0 0 420 192"
                role="img"
                aria-labelledby="bc-g2-title bc-g2-desc"
              >
                <title id="bc-g2-title">Hinweis 2</title>
                <desc id="bc-g2-desc">
                  Bei 3 + 2 · 4 ist der Weg (3 + 2) · 4 = 20 falsch. Richtig
                  ist 3 + (2 · 4) = 11, weil die Punktrechnung zuerst gerechnet
                  wird.
                </desc>

                <rect
                  x="112"
                  y="8"
                  width="196"
                  height="40"
                  rx="10"
                  fill="#ffffff"
                  fill-opacity="0.08"
                  stroke="#ffffff"
                  stroke-opacity="0.14"
                />
                <text
                  x="210"
                  y="38"
                  fill="#f3f7f5"
                  font-family="Consolas, monospace"
                  font-size="30"
                  font-weight="700"
                  text-anchor="middle"
                >
                  3 + 2 · 4
                </text>

                <path
                  d="M210 56 105 78M210 56 315 78"
                  fill="none"
                  stroke="#76b4a2"
                  stroke-opacity="0.45"
                  stroke-width="1.5"
                  stroke-linecap="round"
                />
                <line
                  x1="210"
                  y1="90"
                  x2="210"
                  y2="176"
                  stroke="#ffffff"
                  stroke-opacity="0.16"
                  stroke-width="1"
                />

                <rect
                  x="76"
                  y="84"
                  width="58"
                  height="22"
                  rx="6"
                  fill="#ff9c9c"
                  fill-opacity="0.14"
                />
                <text
                  x="105"
                  y="100"
                  fill="#ff9c9c"
                  font-size="13"
                  font-weight="700"
                  text-anchor="middle"
                >
                  falsch
                </text>
                <text
                  x="56"
                  y="128"
                  fill="#d9d9e0"
                  font-family="Consolas, monospace"
                  font-size="15"
                >
                  (3 + 2) · 4
                </text>
                <text
                  x="39.5"
                  y="148"
                  fill="#d9d9e0"
                  font-family="Consolas, monospace"
                  font-size="15"
                >
                  =
                </text>
                <text
                  x="56"
                  y="148"
                  fill="#d9d9e0"
                  font-family="Consolas, monospace"
                  font-size="15"
                >
                  &#160;&#160;&#160;5&#160;&#160;&#160;&#160;·&#160;4
                </text>
                <text
                  x="39.5"
                  y="168"
                  fill="#d9d9e0"
                  font-family="Consolas, monospace"
                  font-size="15"
                >
                  =
                </text>
                <text
                  x="56"
                  y="168"
                  fill="#d9d9e0"
                  font-family="Consolas, monospace"
                  font-size="15"
                >
                  20
                </text>
                <path
                  d="M84 160 92 168M92 160 84 168"
                  fill="none"
                  stroke="#ff9c9c"
                  stroke-width="1.8"
                  stroke-linecap="round"
                />

                <rect
                  x="281"
                  y="84"
                  width="68"
                  height="22"
                  rx="6"
                  fill="#5fe0c0"
                  fill-opacity="0.14"
                />
                <text
                  x="315"
                  y="100"
                  fill="#5fe0c0"
                  font-size="13"
                  font-weight="700"
                  text-anchor="middle"
                >
                  richtig
                </text>
                <text
                  x="266"
                  y="128"
                  fill="#f3f7f5"
                  font-family="Consolas, monospace"
                  font-size="15"
                >
                  3 + (2 · 4)
                </text>
                <text
                  y="148"
                  fill="#f3f7f5"
                  font-family="Consolas, monospace"
                  font-size="15"
                >
                  <tspan x="249.5">=</tspan
                  ><tspan x="266">3 +&#160;&#160;&#160;&#160;8</tspan>
                </text>
                <text
                  y="168"
                  fill="#f3f7f5"
                  font-family="Consolas, monospace"
                  font-size="15"
                >
                  <tspan x="249.5">=</tspan><tspan x="266">11</tspan>
                </text>
                <path
                  d="m293 162 4 4 7-8"
                  fill="none"
                  stroke="#5fe0c0"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
              </svg>
            </figure>
          `,
        },
        {
          type: 'text',
          text: 'Mit Punkt-vor-Strich kommst du hier auf das richtige Ergebnis. Beim Hacken geht es oft darum, genau zu verstehen, wie etwas funktioniert und welche Regeln dahinterstecken.',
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
                viewBox="0 0 420 214"
                role="img"
                aria-labelledby="bc-g3-title bc-g3-desc"
              >
                <title id="bc-g3-title">Hinweis 3</title>
                <desc id="bc-g3-desc">
                  Gleichungskette: 6 + 4 · 9 = 6 + 36 = 42. Trage 42 in das
                  Antwortfeld ein und klicke auf Los.
                </desc>

                <rect
                  x="130"
                  y="8"
                  width="160"
                  height="42"
                  rx="10"
                  fill="#ffffff"
                  fill-opacity="0.08"
                  stroke="#ffffff"
                  stroke-opacity="0.14"
                />
                <text
                  x="145"
                  y="38"
                  fill="#f3f7f5"
                  font-family="Consolas, monospace"
                  font-size="24"
                  font-weight="700"
                >
                  6 + 4 · 9
                </text>
                <text
                  y="80"
                  fill="#f3f7f5"
                  font-family="Consolas, monospace"
                  font-size="24"
                >
                  <tspan x="116">=</tspan><tspan x="145">6 + 36</tspan>
                </text>
                <text
                  y="112"
                  fill="#f3f7f5"
                  font-family="Consolas, monospace"
                  font-size="24"
                >
                  <tspan x="116">=</tspan
                  ><tspan x="145" fill="#5fe0c0" font-weight="700">42</tspan>
                </text>

                <path
                  d="M210 128v16m-5-5 5 5 5-5"
                  fill="none"
                  stroke="#76b4a2"
                  stroke-opacity="0.55"
                  stroke-width="1.6"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />

                <rect
                  x="72"
                  y="160"
                  width="222"
                  height="38"
                  rx="4"
                  fill="#ffffff"
                  stroke="#222222"
                />
                <text x="84" y="185" fill="#444444" font-size="16">42</text>
                <line
                  x1="104"
                  y1="170"
                  x2="104"
                  y2="188"
                  stroke="#444444"
                  stroke-width="1.2"
                />
                <rect
                  x="304"
                  y="160"
                  width="44"
                  height="38"
                  rx="4"
                  fill="#bd0091"
                  stroke="#bd0091"
                />
                <text
                  x="326"
                  y="185"
                  fill="#ffffff"
                  font-size="15"
                  text-anchor="middle"
                >
                  Los
                </text>
              </svg>
            </figure>
          `,
        },
        {
          type: 'text',
          text: 'Trage das Ergebnis 42 unten in das Antwortfeld ein und schicke die Antwort ab, um die Aufgabe zu lösen und die nächsten Aufgaben freizuschalten.',
        },
      ],
    },
  ],
}
