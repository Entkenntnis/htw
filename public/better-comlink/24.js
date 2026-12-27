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
                viewBox="0 0 420 200"
                role="img"
                aria-labelledby="bc-g1-title bc-g1-desc"
              >
                <title id="bc-g1-title">Hinweis 1</title>
                <desc id="bc-g1-desc">
                  Browserfenster mit der Aufgabe „Nicht blinzeln“. Ein kurzer
                  Text erscheint nur für einen Moment.
                </desc>

                <rect
                  x="40"
                  y="8"
                  width="340"
                  height="184"
                  rx="10"
                  fill="#22272d"
                  stroke="#76b4a2"
                  stroke-opacity="0.22"
                />
                <path
                  d="M50 8h320a10 10 0 0 1 10 10v30H40V18a10 10 0 0 1 10-10Z"
                  fill="#2b323a"
                />
                <line
                  x1="40"
                  y1="48"
                  x2="380"
                  y2="48"
                  stroke="#ffffff"
                  stroke-opacity="0.08"
                />

                <rect
                  x="54"
                  y="16"
                  width="132"
                  height="26"
                  rx="6"
                  fill="#22272d"
                  stroke="#76b4a2"
                  stroke-opacity="0.2"
                />
                <circle cx="66" cy="29" r="3" fill="#5fe0c0" fill-opacity="0.75" />
                <text x="75" y="33" fill="#d9e2df" font-size="10.5">
                  Nicht blinzeln
                </text>
                <path
                  d="M198 29h10M203 24v10"
                  fill="none"
                  stroke="#8fb8ad"
                  stroke-opacity="0.8"
                  stroke-width="1.5"
                  stroke-linecap="round"
                />

                <circle cx="322" cy="24" r="8" fill="#ffffff" fill-opacity="0.06" />
                <line
                  x1="318"
                  y1="24"
                  x2="326"
                  y2="24"
                  stroke="#b8c4c1"
                  stroke-width="1.4"
                  stroke-linecap="round"
                />
                <circle cx="342" cy="24" r="8" fill="#ffffff" fill-opacity="0.06" />
                <rect
                  x="338"
                  y="20"
                  width="8"
                  height="8"
                  rx="1"
                  fill="none"
                  stroke="#b8c4c1"
                  stroke-width="1.4"
                />
                <circle cx="362" cy="24" r="8" fill="#ffffff" fill-opacity="0.06" />
                <path
                  d="m359 21 6 6m0-6-6 6"
                  fill="none"
                  stroke="#b8c4c1"
                  stroke-width="1.4"
                  stroke-linecap="round"
                />

                <text
                  x="62"
                  y="82"
                  fill="#f3f7f5"
                  font-size="18"
                  font-weight="700"
                >
                  Nicht blinzeln
                </text>

                <rect
                  x="62"
                  y="98"
                  width="186"
                  height="44"
                  rx="10"
                  fill="#ffd166"
                  fill-opacity="0.1"
                  stroke="#ffd166"
                  stroke-opacity="0.55"
                  stroke-width="1.2"
                />
                <text
                  class="bc-flash-dots"
                  x="155"
                  y="126"
                  fill="#ffd166"
                  font-family="Consolas, monospace"
                  font-size="18"
                  font-weight="700"
                  text-anchor="middle"
                >
                  &#8226; &#8226; &#8226; &#8226; &#8226;
                </text>

                <rect
                  x="266"
                  y="107"
                  width="92"
                  height="26"
                  rx="13"
                  fill="#ffd166"
                  fill-opacity="0.12"
                />
                <text
                  x="312"
                  y="124"
                  fill="#ffd166"
                  font-size="10.5"
                  font-weight="700"
                  text-anchor="middle"
                >
                  kurz sichtbar
                </text>

                <rect x="62" y="158" width="112" height="6" rx="3" fill="#4b5b5b" />
                <rect x="184" y="158" width="58" height="6" rx="3" fill="#394747" />
              </svg>
            </figure>
          `,
        },
        {
          type: 'text',
          text: 'Lade die Aufgabe neu und achte auf den Text, der kurz danach nur für einen Moment erscheint. Dort ist die Antwort zu sehen.',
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
                  Drei Methoden: fokussiert schauen, mit dem Handy filmen oder
                  ein Bildschirmfoto machen.
                </desc>

                <rect
                  x="16"
                  y="8"
                  width="388"
                  height="112"
                  rx="12"
                  fill="#22272d"
                  stroke="#76b4a2"
                  stroke-opacity="0.22"
                />
                <line
                  x1="145"
                  y1="24"
                  x2="145"
                  y2="104"
                  stroke="#ffffff"
                  stroke-opacity="0.1"
                />
                <line
                  x1="275"
                  y1="24"
                  x2="275"
                  y2="104"
                  stroke="#ffffff"
                  stroke-opacity="0.1"
                />

                <g transform="translate(81 48)">
                  <path
                    d="M-23 0C-14-14 14-14 23 0C14 14-14 14-23 0Z"
                    fill="none"
                    stroke="#5fe0c0"
                    stroke-width="1.8"
                  />
                  <circle
                    cx="0"
                    cy="0"
                    r="7"
                    fill="#5fe0c0"
                    fill-opacity="0.2"
                    stroke="#5fe0c0"
                    stroke-width="1.8"
                  />
                  <circle cx="0" cy="0" r="2.5" fill="#5fe0c0" />
                </g>
                <text
                  x="81"
                  y="89"
                  fill="#f3f7f5"
                  font-size="11.5"
                  font-weight="600"
                  text-anchor="middle"
                >
                  Fokussiert schauen
                </text>

                <g transform="translate(210 48)">
                  <rect
                    x="-12"
                    y="-22"
                    width="24"
                    height="44"
                    rx="5"
                    fill="none"
                    stroke="#5fe0c0"
                    stroke-width="1.8"
                  />
                  <line
                    x1="-4"
                    y1="-15"
                    x2="4"
                    y2="-15"
                    stroke="#5fe0c0"
                    stroke-width="1.5"
                    stroke-linecap="round"
                  />
                  <circle cx="0" cy="13" r="2.2" fill="#5fe0c0" />
                  <circle cx="13" cy="-12" r="4" fill="#ff9c9c" />
                </g>
                <text
                  x="210"
                  y="89"
                  fill="#f3f7f5"
                  font-size="11.5"
                  font-weight="600"
                  text-anchor="middle"
                >
                  Mit Handy filmen
                </text>

                <g transform="translate(340 48)">
                  <rect
                    x="-22"
                    y="-16"
                    width="44"
                    height="31"
                    rx="4"
                    fill="none"
                    stroke="#5fe0c0"
                    stroke-width="1.8"
                  />
                  <line
                    x1="-8"
                    y1="20"
                    x2="8"
                    y2="20"
                    stroke="#5fe0c0"
                    stroke-width="1.8"
                    stroke-linecap="round"
                  />
                  <rect
                    x="-10"
                    y="-7"
                    width="20"
                    height="14"
                    rx="2.5"
                    fill="none"
                    stroke="#5fe0c0"
                    stroke-width="1.6"
                  />
                  <circle
                    cx="0"
                    cy="0"
                    r="4"
                    fill="#5fe0c0"
                    fill-opacity="0.2"
                    stroke="#5fe0c0"
                    stroke-width="1.5"
                  />
                  <path
                    d="M-4 -7l1.5 -3h5L4 -7"
                    fill="none"
                    stroke="#5fe0c0"
                    stroke-width="1.5"
                    stroke-linejoin="round"
                  />
                </g>
                <text
                  x="340"
                  y="89"
                  fill="#f3f7f5"
                  font-size="11.5"
                  font-weight="600"
                  text-anchor="middle"
                >
                  Bildschirmfoto
                </text>
              </svg>
            </figure>
          `,
        },
        {
          type: 'text',
          text: 'Es gibt viele Lösungswege – zum Beispiel fokussiert schauen, den Monitor mit dem Handy filmen oder ein Bildschirmfoto im richtigen Moment machen. So ist es oft beim Hacken, du kannst deinen eigenen Weg gehen.',
        },
      ],
    },
    {
      level: 3,
      title: 'Hinweis 3',
      blocks: [
        {
          type: 'text',
          text: 'Hier ist eine ganz konkrete Anleitung:',
        },
        {
          type: 'html',
          html: `
            <figure class="bc-graphic">
              <svg
                viewBox="0 0 420 230"
                role="img"
                aria-labelledby="bc-g3-title bc-g3-desc"
              >
                <title id="bc-g3-title">Hinweis 3</title>
                <desc id="bc-g3-desc">
                  Fünf Schritte: Monitor in Zeitlupe filmen, Seite neu laden
                  und kurz warten, Aufnahme beenden und anschauen, Video im
                  richtigen Moment pausieren, Wort lesen und eintragen.
                </desc>

                <rect
                  x="20"
                  y="8"
                  width="380"
                  height="214"
                  rx="12"
                  fill="#22272d"
                  stroke="#76b4a2"
                  stroke-opacity="0.22"
                />

                <line
                  x1="48"
                  y1="52"
                  x2="48"
                  y2="62"
                  stroke="#76b4a2"
                  stroke-opacity="0.35"
                  stroke-width="1.5"
                  stroke-dasharray="3 4"
                />
                <line
                  x1="48"
                  y1="94"
                  x2="48"
                  y2="104"
                  stroke="#76b4a2"
                  stroke-opacity="0.35"
                  stroke-width="1.5"
                  stroke-dasharray="3 4"
                />
                <line
                  x1="48"
                  y1="136"
                  x2="48"
                  y2="146"
                  stroke="#76b4a2"
                  stroke-opacity="0.35"
                  stroke-width="1.5"
                  stroke-dasharray="3 4"
                />
                <line
                  x1="48"
                  y1="178"
                  x2="48"
                  y2="188"
                  stroke="#76b4a2"
                  stroke-opacity="0.35"
                  stroke-width="1.5"
                  stroke-dasharray="3 4"
                />

                <circle
                  cx="48"
                  cy="36"
                  r="14"
                  fill="#ff9c9c"
                  fill-opacity="0.12"
                />
                <circle cx="48" cy="36" r="5" fill="#ff9c9c" />

                <circle
                  cx="48"
                  cy="78"
                  r="14"
                  fill="#00bc8c"
                  fill-opacity="0.12"
                />
                <path
                  d="M54.3 79.7A6.5 6.5 0 1 1 52.6 73.4"
                  fill="none"
                  stroke="#5fe0c0"
                  stroke-width="1.8"
                  stroke-linecap="round"
                />
                <path
                  d="M54.2 71.8 55.2 76 51 75"
                  fill="#5fe0c0"
                  stroke="#5fe0c0"
                  stroke-width="0.8"
                  stroke-linejoin="round"
                />

                <circle
                  cx="48"
                  cy="120"
                  r="14"
                  fill="#ff9c9c"
                  fill-opacity="0.12"
                />
                <rect
                  x="43.5"
                  y="115"
                  width="9"
                  height="10"
                  rx="1.5"
                  fill="#ff9c9c"
                />

                <circle
                  cx="48"
                  cy="162"
                  r="14"
                  fill="#ffd166"
                  fill-opacity="0.12"
                />
                <rect x="43.5" y="157" width="3" height="10" rx="1" fill="#ffd166" />
                <rect x="49.5" y="157" width="3" height="10" rx="1" fill="#ffd166" />

                <circle
                  cx="48"
                  cy="204"
                  r="14"
                  fill="#00bc8c"
                  fill-opacity="0.12"
                />
                <path
                  d="m42 204 4 4 8-9"
                  fill="none"
                  stroke="#5fe0c0"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />

                <text x="76" y="41" fill="#f3f7f5" font-size="14">
                  Monitor in Zeitlupe filmen
                </text>
                <text x="76" y="83" fill="#f3f7f5" font-size="14">
                  Seite neu laden und kurz warten
                </text>
                <text x="76" y="125" fill="#f3f7f5" font-size="14">
                  Aufnahme beenden und anschauen
                </text>
                <text x="76" y="167" fill="#f3f7f5" font-size="14">
                  Video im richtigen Moment pausieren
                </text>
                <text x="76" y="209" fill="#f3f7f5" font-size="14">
                  Wort lesen und eintragen
                </text>
              </svg>
            </figure>
          `,
        },
        {
          type: 'text',
          text: 'Filme den Monitor mit dem Handy im Zeitlupen-Modus, bevor du die Seite neu lädst. Wenn „Das ging schnell“ erscheint, beende die Aufnahme und schau sie dir an. Halte das Video an der Stelle an, an der der Text erscheint, lies das Wort und trage es als Antwort ein.',
        },
      ],
    },
  ],
}
