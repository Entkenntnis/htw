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
                viewBox="0 0 420 140"
                role="img"
                aria-labelledby="bc-g1-title bc-g1-desc"
              >
                <title id="bc-g1-title">Hinweis 1</title>
                <desc id="bc-g1-desc">
                  Ein schlichtes Blatt mit Start- und Endmarkierung und einem
                  Fragezeichen. Daneben ein geschlossenes Auge als Hinweis,
                  dass die Antwort bereits da ist und nur sichtbar gemacht
                  werden muss.
                </desc>

                <rect
                  x="28"
                  y="10"
                  width="276"
                  height="120"
                  rx="8"
                  fill="#22272d"
                  stroke="#76b4a2"
                  stroke-opacity="0.22"
                />
                <text
                  x="44"
                  y="31"
                  fill="#8fb8ad"
                  font-family="Consolas, monospace"
                  font-size="9.5"
                >
                  --- Hier fängt das Blatt an ---
                </text>

                <text
                  x="166"
                  y="90"
                  fill="#4b5b5b"
                  font-family="Consolas, monospace"
                  font-size="34"
                  font-weight="700"
                  text-anchor="middle"
                >
                  ?
                </text>

                <text
                  x="44"
                  y="118"
                  fill="#8fb8ad"
                  font-family="Consolas, monospace"
                  font-size="9.5"
                >
                  --- Hier endet das Blatt ---
                </text>

                <g transform="translate(356 68)">
                  <path
                    d="M-27 -2Q0 21 27 -2"
                    fill="none"
                    stroke="#5fe0c0"
                    stroke-width="2.2"
                    stroke-linecap="round"
                  />
                  <g
                    stroke="#5fe0c0"
                    stroke-width="1.8"
                    stroke-linecap="round"
                  >
                    <line x1="-15" y1="8" x2="-19" y2="18" />
                    <line x1="-5" y1="11" x2="-7" y2="21" />
                    <line x1="5" y1="11" x2="7" y2="21" />
                    <line x1="15" y1="8" x2="19" y2="18" />
                  </g>
                </g>
              </svg>
            </figure>
          `,
        },
        {
          type: 'text',
          text: 'Die Antwort ist bereits da. Sie steht zwischen „Hier fängt das Blatt an“ und „Hier endet das Blatt“. Du musst sie nicht erraten, sondern nur noch sichtbar machen.',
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
                viewBox="0 0 420 114"
                role="img"
                aria-labelledby="bc-g2-title bc-g2-desc"
              >
                <title id="bc-g2-title">Hinweis 2</title>
                <desc id="bc-g2-desc">
                  Ein Absatz Fließtext. Ein kleiner Teil einer Zeile ist mit
                  dem Textcursor markiert und dadurch farbig hervorgehoben.
                </desc>

                <defs>
                  <filter
                    id="bc-g2-blur"
                    x="-10%"
                    y="-10%"
                    width="120%"
                    height="120%"
                  >
                    <feGaussianBlur stdDeviation="0.35" />
                  </filter>
                </defs>

                <text
                  x="42"
                  y="28"
                  fill="#b8c4c1"
                  font-family="Consolas, monospace"
                  font-size="11"
                  filter="url(#bc-g2-blur)"
                >
                  Der Morgen beginnt mit einem Blick aus dem Fenster.
                </text>

                <rect
                  x="41"
                  y="36"
                  width="68"
                  height="20"
                  rx="0"
                  fill="#5fe0c0"
                  fill-opacity="0.65"
                />
                <text
                  x="42"
                  y="50"
                  fill="#b8c4c1"
                  font-family="Consolas, monospace"
                  font-size="11"
                  textLength="321"
                  lengthAdjust="spacing"
                  filter="url(#bc-g2-blur)"
                >
                  Die Straßen sind noch ruhig und der Himmel färbt sich
                </text>
                <text
                  x="42"
                  y="50"
                  fill="#22272d"
                  font-family="Consolas, monospace"
                  font-size="11"
                  textLength="67"
                  lengthAdjust="spacing"
                >
                  Die Straßen
                </text>
                <g
                  stroke="#f3f7f5"
                  stroke-width="1.6"
                  stroke-linecap="round"
                >
                  <line x1="110" y1="36" x2="110" y2="56" />
                  <line x1="106" y1="36" x2="114" y2="36" />
                  <line x1="106" y1="56" x2="114" y2="56" />
                </g>

                <text
                  x="42"
                  y="78"
                  fill="#b8c4c1"
                  font-family="Consolas, monospace"
                  font-size="11"
                  filter="url(#bc-g2-blur)"
                >
                  langsam hell. Nach dem Frühstück geht es los in den Tag.
                </text>
                <text
                  x="42"
                  y="98"
                  fill="#b8c4c1"
                  font-family="Consolas, monospace"
                  font-size="11"
                  filter="url(#bc-g2-blur)"
                >
                  Draußen wartet schon ein neues Abenteuer.
                </text>
              </svg>
            </figure>
          `,
        },
        {
          type: 'text',
          text: 'Markierst du Text, wird er hervorgehoben und ändert seine Farbe. Diesen Trick machst du dir hier zunutze.',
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
                viewBox="0 0 420 140"
                role="img"
                aria-labelledby="bc-g3-title bc-g3-desc"
              >
                <title id="bc-g3-title">Hinweis 3</title>
                <desc id="bc-g3-desc">
                  Ein Blatt mit Start- und Endmarkierung. Der Text ist von der
                  Mitte der Startmarkierung bis zur Mitte der Endmarkierung
                  markiert. Die Antwortzeile ist hervorgehoben. Daneben steht
                  ein offenes Auge.
                </desc>

                <rect
                  x="28"
                  y="10"
                  width="276"
                  height="120"
                  rx="8"
                  fill="#22272d"
                  stroke="#76b4a2"
                  stroke-opacity="0.22"
                />

                <text
                  x="44"
                  y="31"
                  fill="#8fb8ad"
                  font-family="Consolas, monospace"
                  font-size="9.5"
                  textLength="160"
                  lengthAdjust="spacing"
                >
                  --- Hier fängt das Blatt an ---
                </text>
                <text
                  x="44"
                  y="118"
                  fill="#8fb8ad"
                  font-family="Consolas, monospace"
                  font-size="9.5"
                  textLength="160"
                  lengthAdjust="spacing"
                >
                  --- Hier endet das Blatt ---
                </text>

                <path
                  d="M124 21H204V35H290V104H124V126H42V35H124Z"
                  fill="#5fe0c0"
                  fill-opacity="0.24"
                />

                <text
                  x="54"
                  y="82"
                  fill="#ffd166"
                  font-family="Consolas, monospace"
                  font-size="11.5"
                  font-weight="700"
                >
                  Die Antwort lautet: …
                </text>

                <g transform="translate(356 72)">
                  <path
                    d="M-27 0c10-13 18-18 27-18s17 5 27 18c-10 13-18 18-27 18s-17-5-27-18Z"
                    fill="none"
                    stroke="#5fe0c0"
                    stroke-width="2.2"
                  />
                  <circle
                    r="7"
                    fill="#5fe0c0"
                    fill-opacity="0.16"
                    stroke="#5fe0c0"
                    stroke-width="2.2"
                  />
                  <circle r="2.5" fill="#5fe0c0" />
                </g>
              </svg>
            </figure>
          `,
        },
        {
          type: 'text',
          text: 'Markiere den Text von der Mitte von „--- Hier fängt das Blatt an ---“ bis zur Mitte von „--- Hier endet das Blatt ---“.',
        },
        {
          type: 'text',
          text: 'Computer: mit gedrückter Maustaste ziehen. Smartphone/Tablet: lange auf ein Wort drücken und die Auswahlgriffe ziehen. Tastatur: Strg+A bzw. Cmd+A.',
        },
      ],
    },
  ],
}
