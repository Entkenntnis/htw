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
                viewBox="0 0 420 126"
                role="img"
                aria-labelledby="bc-g1-title bc-g1-desc"
              >
                <title id="bc-g1-title">Hinweis 1</title>
                <desc id="bc-g1-desc">
                  Zwei Kästchen: links der Code 97, rechts das Zeichen a.
                  Dazwischen ein Pfeil. Darunter die Beschriftungen „Code“ und
                  „Zeichen“.
                </desc>

                <rect
                  x="28"
                  y="8"
                  width="364"
                  height="110"
                  rx="12"
                  fill="#22272d"
                  stroke="#76b4a2"
                  stroke-opacity="0.22"
                />

                <text
                  x="48"
                  y="28"
                  fill="#8fb8ad"
                  font-size="9"
                  font-weight="700"
                  letter-spacing="0.8"
                >
                  ASCII-TABELLE
                </text>

                <rect
                  x="100"
                  y="42"
                  width="88"
                  height="38"
                  rx="6"
                  fill="#2b323a"
                  stroke="#ffffff"
                  stroke-opacity="0.08"
                />
                <text
                  x="144"
                  y="67"
                  fill="#d9e2df"
                  font-family="Consolas, monospace"
                  font-size="15"
                  font-weight="700"
                  text-anchor="middle"
                >
                  97
                </text>
                <text
                  x="144"
                  y="100"
                  fill="#8fb8ad"
                  font-size="9.5"
                  text-anchor="middle"
                >
                  Code
                </text>

                <path
                  d="M198 61h26m-6-4 6 4-6 4"
                  fill="none"
                  stroke="#5fe0c0"
                  stroke-opacity="0.65"
                  stroke-width="1.4"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />

                <rect
                  x="232"
                  y="42"
                  width="88"
                  height="38"
                  rx="6"
                  fill="#ffd166"
                  fill-opacity="0.08"
                  stroke="#ffd166"
                  stroke-opacity="0.65"
                />
                <text
                  x="276"
                  y="68"
                  fill="#ffd166"
                  font-family="Consolas, monospace"
                  font-size="17"
                  font-weight="700"
                  text-anchor="middle"
                >
                  a
                </text>
                <text
                  x="276"
                  y="100"
                  fill="#8fb8ad"
                  font-size="9.5"
                  text-anchor="middle"
                >
                  Zeichen
                </text>
              </svg>
            </figure>
          `,
        },
        {
          type: 'text',
          text: 'Übersetze die Codes jeweils in die zugehörigen Zeichen. In der Tabelle findest du links den Code und rechts daneben das passende Zeichen.',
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
                viewBox="0 0 420 154"
                role="img"
                aria-labelledby="bc-g2-title bc-g2-desc"
              >
                <title id="bc-g2-title">Hinweis 2</title>
                <desc id="bc-g2-desc">
                  Eine kleine ASCII-Tabelle mit den Codes 33 bis 36. Die Zeile
                  mit 35 und dem Zeichen # ist hervorgehoben. Ein Pfeil führt
                  zum Ergebnis #.
                </desc>

                <rect
                  x="28"
                  y="8"
                  width="364"
                  height="138"
                  rx="12"
                  fill="#22272d"
                  stroke="#76b4a2"
                  stroke-opacity="0.22"
                />

                <text
                  x="48"
                  y="28"
                  fill="#8fb8ad"
                  font-size="9"
                  font-weight="700"
                  letter-spacing="0.8"
                >
                  ERSTE ZAHL: 35
                </text>

                <rect
                  x="48"
                  y="40"
                  width="184"
                  height="94"
                  rx="6"
                  fill="#1b2025"
                  stroke="#76b4a2"
                  stroke-opacity="0.22"
                />
                <text
                  x="92"
                  y="56"
                  fill="#8fb8ad"
                  font-size="8.5"
                  font-weight="700"
                  text-anchor="middle"
                >
                  CODE
                </text>
                <text
                  x="188"
                  y="56"
                  fill="#8fb8ad"
                  font-size="8.5"
                  font-weight="700"
                  text-anchor="middle"
                >
                  ZEICHEN
                </text>
                <line
                  x1="56"
                  y1="63"
                  x2="224"
                  y2="63"
                  stroke="#ffffff"
                  stroke-opacity="0.1"
                />

                <text x="92" y="78" fill="#8fb8ad" font-family="Consolas, monospace" font-size="10" text-anchor="middle">33</text>
                <text x="188" y="78" fill="#d9e2df" font-family="Consolas, monospace" font-size="10" text-anchor="middle">!</text>
                <text x="92" y="93" fill="#8fb8ad" font-family="Consolas, monospace" font-size="10" text-anchor="middle">34</text>
                <text x="188" y="93" fill="#d9e2df" font-family="Consolas, monospace" font-size="10" text-anchor="middle">"</text>

                <rect
                  x="56"
                  y="98"
                  width="168"
                  height="18"
                  rx="3"
                  fill="#ffd166"
                  fill-opacity="0.14"
                  stroke="#ffd166"
                  stroke-opacity="0.55"
                />
                <text x="92" y="111" fill="#ffd166" font-family="Consolas, monospace" font-size="10" font-weight="700" text-anchor="middle">35</text>
                <text x="188" y="111" fill="#ffd166" font-family="Consolas, monospace" font-size="10" font-weight="700" text-anchor="middle">#</text>

                <text x="92" y="126" fill="#8fb8ad" font-family="Consolas, monospace" font-size="10" text-anchor="middle">36</text>
                <text x="188" y="126" fill="#d9e2df" font-family="Consolas, monospace" font-size="10" text-anchor="middle">$</text>

                <path
                  d="M244 89h24m-6-4 6 4-6 4"
                  fill="none"
                  stroke="#5fe0c0"
                  stroke-opacity="0.65"
                  stroke-width="1.4"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />

                <rect
                  x="276"
                  y="68"
                  width="88"
                  height="42"
                  rx="6"
                  fill="#00bc8c"
                  fill-opacity="0.08"
                  stroke="#5fe0c0"
                  stroke-opacity="0.65"
                />
                <text
                  x="320"
                  y="97"
                  fill="#ffd166"
                  font-family="Consolas, monospace"
                  font-size="20"
                  font-weight="700"
                  text-anchor="middle"
                >
                  #
                </text>
              </svg>
            </figure>
          `,
        },
        {
          type: 'text',
          text: 'Nimm dir die erste Zahl vor: 35. Suche in der linken Spalte der Tabelle nach 35. In derselben Zeile rechts steht das Zeichen #. So machst du es auch mit den anderen vier Zahlen.',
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
                viewBox="0 0 420 80"
                role="img"
                aria-labelledby="bc-g3-title bc-g3-desc"
              >
                <title id="bc-g3-title">Hinweis 3</title>
                <desc id="bc-g3-desc">
                  Fünf Spalten mit den Codes 35, 97, 117, 114 und 97, jeweils
                  mit Pfeil nach unten zu den Zeichen #, a und drei
                  Fragezeichen.
                </desc>

                <text x="90" y="22" fill="#d9e2df" font-family="Consolas, monospace" font-size="11.5" font-weight="700" text-anchor="middle">35</text>
                <text x="150" y="22" fill="#d9e2df" font-family="Consolas, monospace" font-size="11.5" font-weight="700" text-anchor="middle">97</text>
                <text x="210" y="22" fill="#d9e2df" font-family="Consolas, monospace" font-size="11.5" font-weight="700" text-anchor="middle">117</text>
                <text x="270" y="22" fill="#d9e2df" font-family="Consolas, monospace" font-size="11.5" font-weight="700" text-anchor="middle">114</text>
                <text x="330" y="22" fill="#d9e2df" font-family="Consolas, monospace" font-size="11.5" font-weight="700" text-anchor="middle">97</text>

                <path d="M90 28v10m-3-3 3 3 3-3M150 28v10m-3-3 3 3 3-3M210 28v10m-3-3 3 3 3-3M270 28v10m-3-3 3 3 3-3M330 28v10m-3-3 3 3 3-3" fill="none" stroke="#5fe0c0" stroke-opacity="0.6" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/>

                <rect x="68" y="42" width="44" height="30" rx="5" fill="#2b323a" stroke="#ffffff" stroke-opacity="0.06"/>
                <rect x="128" y="42" width="44" height="30" rx="5" fill="#2b323a" stroke="#ffffff" stroke-opacity="0.06"/>
                <rect x="188" y="42" width="44" height="30" rx="5" fill="#2b323a" stroke="#ffffff" stroke-opacity="0.06"/>
                <rect x="248" y="42" width="44" height="30" rx="5" fill="#2b323a" stroke="#ffffff" stroke-opacity="0.06"/>
                <rect x="308" y="42" width="44" height="30" rx="5" fill="#2b323a" stroke="#ffffff" stroke-opacity="0.06"/>

                <text x="90" y="63" fill="#ffd166" font-family="Consolas, monospace" font-size="17" font-weight="700" text-anchor="middle">#</text>
                <text x="150" y="63" fill="#ffd166" font-family="Consolas, monospace" font-size="17" font-weight="700" text-anchor="middle">a</text>
                <text x="210" y="63" fill="#8fb8ad" font-family="Consolas, monospace" font-size="17" font-weight="700" text-anchor="middle">?</text>
                <text x="270" y="63" fill="#8fb8ad" font-family="Consolas, monospace" font-size="17" font-weight="700" text-anchor="middle">?</text>
                <text x="330" y="63" fill="#8fb8ad" font-family="Consolas, monospace" font-size="17" font-weight="700" text-anchor="middle">?</text>
              </svg>
            </figure>
          `,
        },
        {
          type: 'text',
          text: 'Entziffere der Reihe nach alle fünf Zahlen mit der Tabelle. Die ersten beiden Zeichen sind # und a. Finde die übrigen drei Zeichen selbst heraus und setze die fünf Zeichen in derselben Reihenfolge hintereinander. Das Wort ist deine Antwort.',
        },
      ],
    },
  ],
}
