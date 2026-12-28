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
                viewBox="0 0 420 96"
                role="img"
                aria-labelledby="bc-g1-title bc-g1-desc"
              >
                <title id="bc-g1-title">Hinweis 1</title>
                <desc id="bc-g1-desc">
                  Eine Adressleiste mit dem Link zur Datei
                  „hack.arrrg.de/wihtige_notiz.txt“. Der Mauszeiger zeigt auf
                  den Link.
                </desc>

                <rect
                  x="28"
                  y="8"
                  width="364"
                  height="80"
                  rx="12"
                  fill="#22272d"
                  stroke="#76b4a2"
                  stroke-opacity="0.22"
                />

                <rect
                  x="46"
                  y="26"
                  width="328"
                  height="36"
                  rx="8"
                  fill="#2b323a"
                  stroke="#ffffff"
                  stroke-opacity="0.08"
                />
                <circle
                  cx="64"
                  cy="44"
                  r="6.5"
                  fill="none"
                  stroke="#8fb8ad"
                  stroke-width="1.4"
                />
                <ellipse
                  cx="64"
                  cy="44"
                  rx="2.8"
                  ry="6.5"
                  fill="none"
                  stroke="#8fb8ad"
                  stroke-width="1.1"
                />
                <line
                  x1="57.5"
                  y1="44"
                  x2="70.5"
                  y2="44"
                  stroke="#8fb8ad"
                  stroke-width="1.1"
                />
                <text
                  x="79"
                  y="48"
                  fill="#d9e2df"
                  font-family="Consolas, monospace"
                  font-size="11.5"
                  textLength="250"
                  lengthAdjust="spacing"
                >
                  https://hack.arrrg.de/wihtige_notiz.txt
                </text>
                <path
                  d="M334 39V54L338 50.2L341 56.5L343.7 55.2L341 49.1H346.8Z"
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
          text: 'Öffne den Link aus der Aufgabe und lies, was in der Datei steht. Die Antwort steht dort nicht, aber der Text verrät dir, was du am Link ändern musst.',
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
                viewBox="0 0 420 128"
                role="img"
                aria-labelledby="bc-g2-title bc-g2-desc"
              >
                <title id="bc-g2-title">Hinweis 2</title>
                <desc id="bc-g2-desc">
                  Der falsche Dateiname „wihtige_notiz.txt“ in Rot und der
                  richtige Dateiname „wichtige_notiz.txt“ in Grün. Beim
                  richtigen Namen ist das eingefügte „c“ gelb markiert, daneben
                  eine Lupe mit Fragezeichen.
                </desc>

                <rect
                  x="28"
                  y="8"
                  width="364"
                  height="112"
                  rx="12"
                  fill="#22272d"
                  stroke="#76b4a2"
                  stroke-opacity="0.22"
                />

                <circle
                  cx="56"
                  cy="43"
                  r="7.5"
                  fill="#E74C3C"
                  fill-opacity="0.12"
                  stroke="#E74C3C"
                  stroke-width="1.5"
                />
                <path
                  d="m53 40 6 6m0-6-6 6"
                  fill="none"
                  stroke="#E74C3C"
                  stroke-width="1.5"
                  stroke-linecap="round"
                />

                <text
                  x="74"
                  y="48"
                  fill="#E74C3C"
                  font-family="Consolas, monospace"
                  font-size="16"
                  font-weight="700"
                  textLength="20"
                  lengthAdjust="spacing"
                >
                  wi
                </text>
                <rect
                  x="94"
                  y="33"
                  width="10"
                  height="20"
                  rx="2"
                  fill="#E74C3C"
                  fill-opacity="0.08"
                  stroke="#E74C3C"
                  stroke-opacity="0.65"
                  stroke-dasharray="2 2"
                />
                <text
                  x="104"
                  y="48"
                  fill="#E74C3C"
                  font-family="Consolas, monospace"
                  font-size="16"
                  font-weight="700"
                  textLength="140"
                  lengthAdjust="spacing"
                >
                  htige_notiz.txt
                </text>

                <circle
                  cx="56"
                  cy="87"
                  r="7.5"
                  fill="#00bc8c"
                  fill-opacity="0.12"
                  stroke="#00bc8c"
                  stroke-width="1.5"
                />
                <path
                  d="m52.5 87 2.5 2.5 4.5-5"
                  fill="none"
                  stroke="#00bc8c"
                  stroke-width="1.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />

                <text
                  x="74"
                  y="92"
                  fill="#00bc8c"
                  font-family="Consolas, monospace"
                  font-size="16"
                  font-weight="700"
                  textLength="20"
                  lengthAdjust="spacing"
                >
                  wi
                </text>
                <rect
                  x="94"
                  y="77"
                  width="10"
                  height="20"
                  rx="2"
                  fill="#ffd166"
                  fill-opacity="0.18"
                  stroke="#ffd166"
                  stroke-opacity="0.7"
                />
                <text
                  x="99"
                  y="92"
                  fill="#ffd166"
                  font-family="Consolas, monospace"
                  font-size="16"
                  font-weight="700"
                  text-anchor="middle"
                >
                  c
                </text>
                <text
                  x="104"
                  y="92"
                  fill="#00bc8c"
                  font-family="Consolas, monospace"
                  font-size="16"
                  font-weight="700"
                  textLength="140"
                  lengthAdjust="spacing"
                >
                  htige_notiz.txt
                </text>

                <circle
                  cx="344"
                  cy="48"
                  r="20"
                  fill="#00bc8c"
                  fill-opacity="0.08"
                  stroke="#5fe0c0"
                  stroke-opacity="0.5"
                />
                <line
                  x1="359"
                  y1="63"
                  x2="373"
                  y2="78"
                  stroke="#5fe0c0"
                  stroke-opacity="0.7"
                  stroke-width="3.5"
                  stroke-linecap="round"
                />
                <text
                  x="344"
                  y="56"
                  fill="#5fe0c0"
                  font-size="20"
                  font-weight="700"
                  text-anchor="middle"
                >
                  ?
                </text>
              </svg>
            </figure>
          `,
        },
        {
          type: 'text',
          text: 'Vergleiche die beiden Dateinamen Zeichen für Zeichen. Im oberen Namen fehlt an einer Stelle ein Buchstabe. Welcher ist es?',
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
                viewBox="0 0 420 136"
                role="img"
                aria-labelledby="bc-g3-title bc-g3-desc"
              >
                <title id="bc-g3-title">Hinweis 3</title>
                <desc id="bc-g3-desc">
                  Die korrigierte Adresse
                  „hack.arrrg.de/wichtige_notiz.txt“, bei der das eingefügte
                  „c“ gelb markiert ist. Darunter die geöffnete Datei mit der
                  Zeile „Die Antwort lautet …“ und ein grünes Häkchen.
                </desc>

                <rect
                  x="28"
                  y="8"
                  width="364"
                  height="120"
                  rx="12"
                  fill="#22272d"
                  stroke="#76b4a2"
                  stroke-opacity="0.22"
                />

                <rect
                  x="46"
                  y="20"
                  width="328"
                  height="34"
                  rx="8"
                  fill="#2b323a"
                  stroke="#ffffff"
                  stroke-opacity="0.08"
                />
                <circle
                  cx="62"
                  cy="37"
                  r="6"
                  fill="none"
                  stroke="#8fb8ad"
                  stroke-width="1.4"
                />
                <ellipse
                  cx="62"
                  cy="37"
                  rx="2.6"
                  ry="6"
                  fill="none"
                  stroke="#8fb8ad"
                  stroke-width="1.1"
                />
                <line
                  x1="56"
                  y1="37"
                  x2="68"
                  y2="37"
                  stroke="#8fb8ad"
                  stroke-width="1.1"
                />
                <text
                  x="78"
                  y="41"
                  fill="#d9e2df"
                  font-family="Consolas, monospace"
                  font-size="12"
                  textLength="112"
                  lengthAdjust="spacing"
                >
                  hack.arrrg.de/wi
                </text>
                <rect
                  x="190"
                  y="29"
                  width="7"
                  height="16"
                  rx="2"
                  fill="#ffd166"
                  fill-opacity="0.18"
                  stroke="#ffd166"
                  stroke-opacity="0.7"
                />
                <text
                  x="193.5"
                  y="41"
                  fill="#ffd166"
                  font-family="Consolas, monospace"
                  font-size="12"
                  font-weight="700"
                  text-anchor="middle"
                >
                  c
                </text>
                <text
                  x="197"
                  y="41"
                  fill="#d9e2df"
                  font-family="Consolas, monospace"
                  font-size="12"
                  textLength="98"
                  lengthAdjust="spacing"
                >
                  htige_notiz.txt
                </text>

                <path
                  d="M62 61v14m-4-4 4 4 4-4"
                  fill="none"
                  stroke="#8fb8ad"
                  stroke-width="1.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />

                <rect
                  x="46"
                  y="80"
                  width="248"
                  height="38"
                  rx="6"
                  fill="#2b323a"
                  stroke="#76b4a2"
                  stroke-opacity="0.22"
                />
                <path
                  d="M60 88h10l5 5v17H60Z"
                  fill="none"
                  stroke="#8fb8ad"
                  stroke-width="1.4"
                  stroke-linejoin="round"
                />
                <path
                  d="M70 88v5h5"
                  fill="none"
                  stroke="#8fb8ad"
                  stroke-width="1.4"
                  stroke-linejoin="round"
                />
                <text
                  x="86"
                  y="104"
                  fill="#ffd166"
                  font-family="Consolas, monospace"
                  font-size="12"
                  font-weight="700"
                >
                  Die Antwort lautet …
                </text>

                <circle
                  cx="350"
                  cy="84"
                  r="22"
                  fill="#00bc8c"
                  fill-opacity="0.1"
                  stroke="#00bc8c"
                  stroke-opacity="0.65"
                />
                <path
                  d="M340 84l7 7 13-14"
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
          text: 'Korrigiere den Dateinamen im Link: Setze ein „c“ ein, sodass aus „wihtige_notiz.txt“ die Adresse „wichtige_notiz.txt“ wird. Öffne den korrigierten Link, indem du den Link anklickst und den Namen in der Adressleiste änderst oder den Link kopierst, in einem neuen Tab einfügst und dort anpasst. In der geöffneten Datei steht die Antwort.',
        },
      ],
    },
  ],
}
