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
                viewBox="0 0 420 132"
                role="img"
                aria-labelledby="bc-g1-title bc-g1-desc"
              >
                <title id="bc-g1-title">Hinweis 1</title>
                <desc id="bc-g1-desc">
                  Links die sichtbare Seite mit markiertem Text, rechts ein
                  Ausschnitt aus dem Quelltext mit einem HTML-Kommentar und
                  Fragezeichen. Ein Pfeil führt von der Seite zum Quelltext.
                </desc>

                <rect
                  x="28"
                  y="8"
                  width="364"
                  height="116"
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
                  SEITE
                </text>

                <rect
                  x="44"
                  y="36"
                  width="148"
                  height="76"
                  rx="6"
                  fill="#2b323a"
                  stroke="#ffffff"
                  stroke-opacity="0.06"
                />

                <rect x="54" y="47" width="96" height="5" rx="2.5" fill="#4b5b5b" />
                <rect x="54" y="58" width="76" height="5" rx="2.5" fill="#394747" />
                <rect
                  x="54"
                  y="67"
                  width="106"
                  height="10"
                  rx="2"
                  fill="#5fe0c0"
                  fill-opacity="0.22"
                />
                <rect x="54" y="70" width="106" height="5" rx="2.5" fill="#8fb8ad" />
                <g stroke="#f3f7f5" stroke-width="1.3" stroke-linecap="round">
                  <line x1="166" y1="64" x2="166" y2="80" />
                  <line x1="162" y1="64" x2="170" y2="64" />
                  <line x1="162" y1="80" x2="170" y2="80" />
                </g>
                <rect x="54" y="86" width="84" height="5" rx="2.5" fill="#394747" />
                <rect x="54" y="97" width="64" height="5" rx="2.5" fill="#394747" />

                <path
                  d="M200 74h20m-5-4 5 4-5 4"
                  fill="none"
                  stroke="#76b4a2"
                  stroke-opacity="0.65"
                  stroke-width="1.3"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />

                <text
                  x="236"
                  y="28"
                  fill="#8fb8ad"
                  font-size="9"
                  font-weight="700"
                  letter-spacing="0.8"
                >
                  QUELLTEXT
                </text>

                <rect
                  x="232"
                  y="36"
                  width="144"
                  height="76"
                  rx="6"
                  fill="#1b2025"
                  stroke="#ffd166"
                  stroke-opacity="0.45"
                />
                <text
                  x="244"
                  y="58"
                  fill="#8fb8ad"
                  font-family="Consolas, monospace"
                  font-size="11"
                >
                  &lt;!--
                </text>
                <text
                  x="252"
                  y="76"
                  fill="#ffd166"
                  font-family="Consolas, monospace"
                  font-size="11"
                  font-weight="700"
                >
                  ...
                </text>
                <text
                  x="244"
                  y="94"
                  fill="#8fb8ad"
                  font-family="Consolas, monospace"
                  font-size="11"
                >
                  --&gt;
                </text>
              </svg>
            </figure>
          `,
        },
        {
          type: 'text',
          text: 'Die Antwort ist im Quellcode versteckt. Auf der Seite selbst ist sie nicht verfügbar, auch nicht, wenn du den Text markierst oder kopierst. Du musst dir den Quelltext ansehen.',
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
                viewBox="0 0 420 112"
                role="img"
                aria-labelledby="bc-g2-title bc-g2-desc"
              >
                <title id="bc-g2-title">Hinweis 2</title>
                <desc id="bc-g2-desc">
                  Eine Aufgaben-Seite mit Textzeilen und dem hervorgehobenen
                  Button „Quelltext anzeigen“. Ein Mauszeiger klickt auf den
                  Button.
                </desc>

                <rect
                  x="28"
                  y="8"
                  width="364"
                  height="96"
                  rx="12"
                  fill="#22272d"
                  stroke="#76b4a2"
                  stroke-opacity="0.22"
                />

                <rect x="48" y="24" width="168" height="6" rx="3" fill="#4b5b5b" />
                <rect x="48" y="36" width="124" height="5" rx="2.5" fill="#394747" />
                <rect x="48" y="47" width="148" height="5" rx="2.5" fill="#394747" />

                <rect
                  x="48"
                  y="64"
                  width="156"
                  height="28"
                  rx="4"
                  fill="#00bc8c"
                  fill-opacity="0.14"
                  stroke="#5fe0c0"
                  stroke-opacity="0.8"
                  stroke-width="1.2"
                />
                <text
                  x="126"
                  y="82"
                  fill="#d9e2df"
                  font-size="11"
                  font-weight="600"
                  text-anchor="middle"
                >
                  Quelltext anzeigen
                </text>

                <g
                  fill="none"
                  stroke="#ffd166"
                  stroke-width="1.1"
                  stroke-opacity="0.5"
                  stroke-linecap="round"
                >
                  <path d="M187 68l-4-4" />
                  <path d="M194 66v-5" />
                  <path d="M201 68l4-4" />
                </g>

                <path
                  d="M194 77V89L198 85.2L201 91.5L203.7 90.2L201 84.1H206.8Z"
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
          text: 'Klicke unter der Aufgabe auf den Button „Quelltext anzeigen“, um unter die Oberfläche zu blicken.',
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
                viewBox="0 0 420 152"
                role="img"
                aria-labelledby="bc-g3-title bc-g3-desc"
              >
                <title id="bc-g3-title">Hinweis 3</title>
                <desc id="bc-g3-desc">
                  Eine Quelltext-Ansicht mit Scrollbalken unten und einem gelb
                  hervorgehobenen Kasten aus Unterstrichen und senkrechten
                  Strichen. Darin steht ein Kommentar mit der Antwort.
                </desc>

                <rect
                  x="28"
                  y="8"
                  width="364"
                  height="136"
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
                  IM QUELLTEXT
                </text>

                <rect x="48" y="40" width="180" height="5" rx="2.5" fill="#4b5b5b" />
                <rect x="48" y="51" width="218" height="5" rx="2.5" fill="#394747" />
                <rect x="48" y="62" width="148" height="5" rx="2.5" fill="#394747" />

                <rect
                  x="46"
                  y="76"
                  width="292"
                  height="56"
                  rx="4"
                  fill="#1b2025"
                  stroke="#ffd166"
                  stroke-opacity="0.65"
                  stroke-width="1.2"
                />

                <text
                  x="58"
                  y="91"
                  fill="#8fb8ad"
                  font-family="Consolas, monospace"
                  font-size="9"
                  textLength="240"
                  lengthAdjust="spacing"
                >
                  __________________________________________
                </text>
                <text
                  x="58"
                  y="105"
                  fill="#d9e2df"
                  font-family="Consolas, monospace"
                  font-size="9"
                  textLength="240"
                  lengthAdjust="spacing"
                  xml:space="preserve"
                >|&lt;!-- Die Antwort lautet ... . --&gt;       |</text>
                <text
                  x="58"
                  y="119"
                  fill="#8fb8ad"
                  font-family="Consolas, monospace"
                  font-size="9"
                  textLength="240"
                  lengthAdjust="spacing"
                >
                  |________________________________________|
                </text>

                <circle
                  cx="338"
                  cy="78"
                  r="6"
                  fill="none"
                  stroke="#ffd166"
                  stroke-opacity="0.7"
                  stroke-width="1.3"
                />
                <line
                  x1="342.5"
                  y1="82.5"
                  x2="350"
                  y2="90"
                  stroke="#ffd166"
                  stroke-opacity="0.7"
                  stroke-width="1.3"
                  stroke-linecap="round"
                />

                <rect
                  x="374"
                  y="20"
                  width="5"
                  height="112"
                  rx="2.5"
                  fill="#1b2025"
                />
                <rect
                  x="374"
                  y="84"
                  width="5"
                  height="38"
                  rx="2.5"
                  fill="#5fe0c0"
                  fill-opacity="0.55"
                />
              </svg>
            </figure>
          `,
        },
        {
          type: 'text',
          text: 'Im Quelltext wird die Seite als Code dargestellt. Scroll nach unten und suche den Kasten aus Unterstrichen und senkrechten Strichen. In diesem Kasten steht die Antwort als Kommentar.',
        },
      ],
    },
  ],
}
