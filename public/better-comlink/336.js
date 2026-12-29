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
                viewBox="0 0 420 100"
                role="img"
                aria-labelledby="bc-g1-title bc-g1-desc"
              >
                <title id="bc-g1-title">Hinweis 1</title>
                <desc id="bc-g1-desc">
                  Zwei Schreibweisen einer Block-ID am Beispiel von Stein:
                  die Zahl 1 und der Namespace minecraft:stone.
                </desc>

                <rect
                  x="88"
                  y="8"
                  width="244"
                  height="84"
                  rx="10"
                  fill="#22272d"
                  stroke="#76b4a2"
                  stroke-opacity="0.22"
                />

                <text
                  x="104"
                  y="29"
                  fill="#8fb8ad"
                  font-size="10.5"
                  font-weight="700"
                  letter-spacing="1.2"
                >
                  BLOCK-ID
                </text>

                <rect
                  x="104"
                  y="40"
                  width="72"
                  height="40"
                  rx="6"
                  fill="#2b323a"
                  stroke="#ffffff"
                  stroke-opacity="0.06"
                />
                <text
                  x="140"
                  y="52"
                  fill="#8fb8ad"
                  font-size="9.5"
                  text-anchor="middle"
                >
                  numerisch
                </text>
                <text
                  x="140"
                  y="70"
                  fill="#ffd166"
                  font-family="Consolas, monospace"
                  font-size="14"
                  font-weight="700"
                  text-anchor="middle"
                >
                  1
                </text>

                <rect
                  x="188"
                  y="40"
                  width="128"
                  height="40"
                  rx="6"
                  fill="#2b323a"
                  stroke="#ffffff"
                  stroke-opacity="0.06"
                />
                <text
                  x="252"
                  y="52"
                  fill="#8fb8ad"
                  font-size="9.5"
                  text-anchor="middle"
                >
                  mit Namespace
                </text>
                <text
                  x="252"
                  y="70"
                  fill="#ffd166"
                  font-family="Consolas, monospace"
                  font-size="11"
                  font-weight="700"
                  text-anchor="middle"
                >
                  minecraft:stone
                </text>
              </svg>
            </figure>
          `,
        },
        {
          type: 'html',
          html: '<p>Jeder Block in Minecraft hat eine eindeutige Block-ID. Sie wird als Zahl angegeben (z. B. 1 für Stein) oder mit Namespace (z. B. minecraft:stone). Wenn du einen Blocknamen kennst, kannst du die passende ID auf einer Block-Liste wie <a href="https://minecraftitemids.com/" target="_blank" rel="noopener">minecraftitemids.com</a> nachschlagen. Diese ID brauchst du beispielsweise, wenn du Erweiterungen für Minecraft programmierst.</p>',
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
                viewBox="0 0 420 148"
                role="img"
                aria-labelledby="bc-g2-title bc-g2-desc"
              >
                <title id="bc-g2-title">Hinweis 2</title>
                <desc id="bc-g2-desc">
                  Vier Minecraft-Blöcke als isometrische 3D-Blöcke mit
                  Pixeltextur und Beschriftung: Bruchstein, Granit,
                  Grundgestein und Kies. Welcher davon passt zur fleckigen
                  Textur auf dem Aufgabenbild?
                </desc>
                <defs>
                  <g id="bc-tex-cobble" shape-rendering="crispEdges">
                  <path fill="#888788" d="M10 0h1v1h-1zM12 0h1v1h-1zM15 0h1v1h-1zM3 1h2v1h-2zM9 1h2v1h-2zM13 1h1v1h-1zM15 1h1v1h-1zM2 2h1v1h-1zM7 2h2v1h-2zM14 2h1v1h-1zM2 3h1v1h-1zM6 3h1v1h-1zM8 3h1v1h-1zM11 3h1v1h-1zM13 3h1v1h-1zM3 4h1v1h-1zM7 4h1v1h-1zM14 4h1v1h-1zM4 5h2v1h-2zM9 5h2v1h-2zM13 5h1v1h-1zM15 5h1v1h-1zM1 6h1v1h-1zM3 6h1v1h-1zM5 6h2v1h-2zM12 6h1v1h-1zM0 7h2v1h-2zM4 7h2v1h-2zM8 7h1v1h-1zM13 7h1v1h-1zM15 7h1v1h-1zM7 8h1v1h-1zM9 8h3v1h-3zM3 9h1v1h-1zM5 9h1v1h-1zM8 9h2v1h-2zM13 9h1v1h-1zM0 10h1v1h-1zM2 10h1v1h-1zM4 10h1v1h-1zM0 11h1v1h-1zM6 11h1v1h-1zM12 11h1v1h-1zM15 11h1v1h-1zM1 12h1v1h-1zM8 12h1v1h-1zM12 12h2v1h-2zM15 12h1v1h-1zM3 13h2v1h-2zM7 13h1v1h-1zM9 13h2v1h-2zM14 13h1v1h-1zM2 14h1v1h-1zM4 14h1v1h-1zM8 14h2v1h-2zM13 14h1v1h-1zM1 15h1v1h-1zM5 15h1v1h-1zM11 15h1v1h-1zM14 15h1v1h-1z"/>
                  <path fill="#616161" d="M1 0h1v1h-1zM5 0h2v1h-2zM11 0h1v1h-1zM0 1h1v1h-1zM12 1h1v1h-1zM0 2h1v1h-1zM5 2h1v1h-1zM11 2h1v1h-1zM13 2h1v1h-1zM0 3h2v1h-2zM4 3h2v1h-2zM10 3h1v1h-1zM14 3h1v1h-1zM2 4h1v1h-1zM6 4h1v1h-1zM8 4h2v1h-2zM15 4h1v1h-1zM7 5h1v1h-1zM2 6h1v1h-1zM8 6h2v1h-2zM14 6h1v1h-1zM7 7h1v1h-1zM11 7h1v1h-1zM14 7h1v1h-1zM1 8h1v1h-1zM6 8h1v1h-1zM12 8h2v1h-2zM0 9h1v1h-1zM10 9h1v1h-1zM12 9h1v1h-1zM15 9h1v1h-1zM5 10h2v1h-2zM8 10h1v1h-1zM11 10h1v1h-1zM3 11h2v1h-2zM9 11h2v1h-2zM5 12h1v1h-1zM11 12h1v1h-1zM0 13h1v1h-1zM5 13h1v1h-1zM12 13h2v1h-2zM6 14h1v1h-1zM11 14h1v1h-1zM14 14h2v1h-2zM0 15h1v1h-1zM2 15h2v1h-2zM7 15h1v1h-1zM9 15h2v1h-2z"/>
                  <path fill="#6e6d6d" d="M0 0h1v1h-1zM14 1h1v1h-1zM4 2h1v1h-1zM10 2h1v1h-1zM15 2h1v1h-1zM3 3h1v1h-1zM7 3h1v1h-1zM9 3h1v1h-1zM1 4h1v1h-1zM1 5h1v1h-1zM6 5h1v1h-1zM14 5h1v1h-1zM7 6h1v1h-1zM10 6h1v1h-1zM13 6h1v1h-1zM2 7h2v1h-2zM6 7h1v1h-1zM12 7h1v1h-1zM0 8h1v1h-1zM4 8h2v1h-2zM15 8h1v1h-1zM4 9h1v1h-1zM6 9h2v1h-2zM11 9h1v1h-1zM1 10h1v1h-1zM3 10h1v1h-1zM9 10h2v1h-2zM1 11h2v1h-2zM5 11h1v1h-1zM0 12h1v1h-1zM4 12h1v1h-1zM10 12h1v1h-1zM14 12h1v1h-1zM8 13h1v1h-1zM11 13h1v1h-1zM15 13h1v1h-1zM3 14h1v1h-1zM5 14h1v1h-1zM7 14h1v1h-1zM10 14h1v1h-1zM4 15h1v1h-1zM6 15h1v1h-1zM8 15h1v1h-1zM15 15h1v1h-1z"/>
                  <path fill="#a6a6a6" d="M2 0h2v1h-2zM7 0h1v1h-1zM9 0h1v1h-1zM14 0h1v1h-1zM1 1h1v1h-1zM8 1h1v1h-1zM1 2h1v1h-1zM3 2h1v1h-1zM6 2h1v1h-1zM9 2h1v1h-1zM12 3h1v1h-1zM5 4h1v1h-1zM11 4h3v1h-3zM2 5h1v1h-1zM12 5h1v1h-1zM0 6h1v1h-1zM4 6h1v1h-1zM11 6h1v1h-1zM10 7h1v1h-1zM3 8h1v1h-1zM2 9h1v1h-1zM14 9h1v1h-1zM13 10h2v1h-2zM8 11h1v1h-1zM3 12h1v1h-1zM7 12h1v1h-1zM9 12h1v1h-1zM2 13h1v1h-1zM6 13h1v1h-1zM0 14h2v1h-2zM12 14h1v1h-1zM13 15h1v1h-1z"/>
                  <path fill="#b5b5b5" d="M8 0h1v1h-1zM13 0h1v1h-1zM2 1h1v1h-1zM6 1h2v1h-2zM4 4h1v1h-1zM10 4h1v1h-1zM0 5h1v1h-1zM3 5h1v1h-1zM11 5h1v1h-1zM15 6h1v1h-1zM9 7h1v1h-1zM2 8h1v1h-1zM8 8h1v1h-1zM1 9h1v1h-1zM15 10h1v1h-1zM7 11h1v1h-1zM13 11h2v1h-2zM2 12h1v1h-1zM6 12h1v1h-1zM1 13h1v1h-1zM12 15h1v1h-1z"/>
                  <path fill="#525252" d="M4 0h1v1h-1zM5 1h1v1h-1zM11 1h1v1h-1zM12 2h1v1h-1zM15 3h1v1h-1zM0 4h1v1h-1zM8 5h1v1h-1zM14 8h1v1h-1zM7 10h1v1h-1zM12 10h1v1h-1zM11 11h1v1h-1z"/>
                  </g>
                  <g id="bc-tex-granite" shape-rendering="crispEdges">
                  <path fill="#9f6b58" d="M1 0h1v1h-1zM3 0h1v1h-1zM5 0h2v1h-2zM8 0h2v1h-2zM11 0h1v1h-1zM13 0h2v1h-2zM0 1h1v1h-1zM4 1h1v1h-1zM7 1h2v1h-2zM11 1h2v1h-2zM0 2h1v1h-1zM2 2h3v1h-3zM9 2h1v1h-1zM12 2h1v1h-1zM14 2h1v1h-1zM0 3h1v1h-1zM2 3h1v1h-1zM4 3h2v1h-2zM8 3h1v1h-1zM14 3h2v1h-2zM2 4h1v1h-1zM11 4h1v1h-1zM14 4h1v1h-1zM0 5h2v1h-2zM6 5h1v1h-1zM9 5h1v1h-1zM12 5h1v1h-1zM15 5h1v1h-1zM1 6h2v1h-2zM6 6h3v1h-3zM0 7h1v1h-1zM2 7h2v1h-2zM5 7h1v1h-1zM13 7h1v1h-1zM0 8h1v1h-1zM3 8h2v1h-2zM12 8h2v1h-2zM15 8h1v1h-1zM5 9h1v1h-1zM10 9h1v1h-1zM12 9h1v1h-1zM14 9h1v1h-1zM5 10h1v1h-1zM7 10h1v1h-1zM10 10h2v1h-2zM2 11h1v1h-1zM5 11h2v1h-2zM10 11h2v1h-2zM5 12h3v1h-3zM9 12h1v1h-1zM12 12h2v1h-2zM0 13h1v1h-1zM5 13h1v1h-1zM13 13h3v1h-3zM0 14h1v1h-1zM8 14h1v1h-1zM12 14h1v1h-1zM15 14h1v1h-1zM2 15h2v1h-2zM9 15h1v1h-1zM11 15h3v1h-3z"/>
                  <path fill="#7f5646" d="M4 0h1v1h-1zM6 1h1v1h-1zM9 1h2v1h-2zM13 1h2v1h-2zM8 2h1v1h-1zM11 2h1v1h-1zM12 3h1v1h-1zM0 4h1v1h-1zM3 4h1v1h-1zM5 4h1v1h-1zM15 4h1v1h-1zM2 5h1v1h-1zM7 5h1v1h-1zM14 5h1v1h-1zM0 6h1v1h-1zM5 6h1v1h-1zM9 6h1v1h-1zM14 6h2v1h-2zM1 7h1v1h-1zM8 7h1v1h-1zM12 7h1v1h-1zM5 8h1v1h-1zM9 8h2v1h-2zM14 8h1v1h-1zM4 9h1v1h-1zM6 9h1v1h-1zM9 9h1v1h-1zM13 9h1v1h-1zM6 10h1v1h-1zM12 10h1v1h-1zM14 10h1v1h-1zM7 11h1v1h-1zM9 11h1v1h-1zM12 11h1v1h-1zM2 12h1v1h-1zM4 12h1v1h-1zM8 12h1v1h-1zM11 12h1v1h-1zM4 13h1v1h-1zM8 13h1v1h-1zM5 14h1v1h-1zM14 14h1v1h-1zM8 15h1v1h-1zM10 15h1v1h-1zM14 15h1v1h-1z"/>
                  <path fill="#a97764" d="M15 0h1v1h-1zM3 1h1v1h-1zM7 2h1v1h-1zM9 3h2v1h-2zM10 4h1v1h-1zM3 5h2v1h-2zM3 6h2v1h-2zM10 6h3v1h-3zM10 7h2v1h-2zM6 8h3v1h-3zM0 9h2v1h-2zM3 9h1v1h-1zM7 9h2v1h-2zM15 9h1v1h-1zM0 10h2v1h-2zM15 10h1v1h-1zM0 11h2v1h-2zM4 11h1v1h-1zM13 11h1v1h-1zM2 13h2v1h-2zM10 13h2v1h-2zM2 14h2v1h-2zM7 14h1v1h-1zM10 14h2v1h-2zM0 15h2v1h-2zM15 15h1v1h-1z"/>
                  <path fill="#926251" d="M2 0h1v1h-1zM7 0h1v1h-1zM1 1h1v1h-1zM15 1h1v1h-1zM5 2h2v1h-2zM3 3h1v1h-1zM11 3h1v1h-1zM13 3h1v1h-1zM1 4h1v1h-1zM4 4h1v1h-1zM8 4h1v1h-1zM12 4h2v1h-2zM5 5h1v1h-1zM10 5h2v1h-2zM13 6h1v1h-1zM6 7h1v1h-1zM14 7h2v1h-2zM2 8h1v1h-1zM11 8h1v1h-1zM2 9h1v1h-1zM3 10h1v1h-1zM8 10h1v1h-1zM15 11h1v1h-1zM1 12h1v1h-1zM3 12h1v1h-1zM10 12h1v1h-1zM14 12h1v1h-1zM1 13h1v1h-1zM6 13h1v1h-1zM9 13h1v1h-1zM12 13h1v1h-1zM4 14h1v1h-1zM9 14h1v1h-1zM5 15h3v1h-3z"/>
                  <path fill="#5f4034" d="M2 1h1v1h-1zM1 2h1v1h-1zM13 2h1v1h-1zM1 3h1v1h-1zM7 3h1v1h-1zM6 4h2v1h-2zM8 5h1v1h-1zM9 7h1v1h-1zM4 10h1v1h-1zM13 10h1v1h-1zM3 11h1v1h-1zM7 13h1v1h-1zM6 14h1v1h-1z"/>
                  <path fill="#b49b91" d="M0 0h1v1h-1zM9 4h1v1h-1zM13 5h1v1h-1zM4 7h1v1h-1zM2 10h1v1h-1zM13 14h1v1h-1zM4 15h1v1h-1z"/>
                  <path fill="#4d352c" d="M10 0h1v1h-1zM7 7h1v1h-1zM8 11h1v1h-1zM14 11h1v1h-1zM0 12h1v1h-1z"/>
                  <path fill="#b48877" d="M12 0h1v1h-1zM15 2h1v1h-1zM6 3h1v1h-1zM1 8h1v1h-1zM11 9h1v1h-1z"/>
                  <path fill="#c99781" d="M5 1h1v1h-1zM9 10h1v1h-1zM1 14h1v1h-1z"/>
                  <path fill="#e3c0af" d="M10 2h1v1h-1zM15 12h1v1h-1z"/>
                  </g>
                  <g id="bc-tex-bedrock" shape-rendering="crispEdges">
                  <path fill="#333333" d="M1 0h4v1h-4zM11 0h2v1h-2zM14 0h1v1h-1zM0 1h1v1h-1zM8 1h1v1h-1zM13 1h1v1h-1zM15 1h1v1h-1zM0 2h1v1h-1zM2 2h2v1h-2zM5 2h3v1h-3zM9 2h1v1h-1zM10 3h5v1h-5zM1 4h1v1h-1zM3 4h4v1h-4zM8 4h2v1h-2zM15 4h1v1h-1zM0 5h1v1h-1zM4 5h1v1h-1zM7 5h2v1h-2zM12 5h2v1h-2zM15 5h1v1h-1zM14 6h1v1h-1zM3 7h1v1h-1zM7 7h2v1h-2zM10 7h2v1h-2zM13 7h1v1h-1zM4 8h2v1h-2zM1 9h2v1h-2zM4 9h1v1h-1zM6 9h1v1h-1zM8 9h1v1h-1zM11 9h3v1h-3zM3 10h1v1h-1zM7 10h1v1h-1zM9 10h1v1h-1zM14 10h2v1h-2zM4 11h2v1h-2zM1 12h3v1h-3zM6 12h2v1h-2zM10 12h5v1h-5zM7 13h3v1h-3zM11 13h1v1h-1zM3 14h2v1h-2zM6 14h2v1h-2zM13 14h2v1h-2zM0 15h1v1h-1zM2 15h2v1h-2zM8 15h1v1h-1zM12 15h2v1h-2z"/>
                  <path fill="#575757" d="M5 0h1v1h-1zM8 0h1v1h-1zM10 0h1v1h-1zM13 0h1v1h-1zM15 0h1v1h-1zM14 1h1v1h-1zM10 2h3v1h-3zM14 2h1v1h-1zM0 3h1v1h-1zM4 3h1v1h-1zM6 3h1v1h-1zM8 3h2v1h-2zM15 3h1v1h-1zM7 4h1v1h-1zM1 5h3v1h-3zM5 5h2v1h-2zM10 5h2v1h-2zM3 6h1v1h-1zM8 6h1v1h-1zM0 7h3v1h-3zM4 7h3v1h-3zM12 7h1v1h-1zM15 7h1v1h-1zM3 8h1v1h-1zM6 8h2v1h-2zM0 9h1v1h-1zM5 9h1v1h-1zM7 9h1v1h-1zM10 9h1v1h-1zM1 11h3v1h-3zM6 11h1v1h-1zM10 11h1v1h-1zM0 12h1v1h-1zM5 12h1v1h-1zM15 12h1v1h-1zM4 13h1v1h-1zM6 13h1v1h-1zM12 13h1v1h-1zM2 14h1v1h-1zM5 14h1v1h-1zM8 14h1v1h-1zM12 14h1v1h-1zM15 14h1v1h-1zM9 15h1v1h-1zM14 15h1v1h-1z"/>
                  <path fill="#979797" d="M6 0h1v1h-1zM9 0h1v1h-1zM3 1h1v1h-1zM5 1h1v1h-1zM7 1h1v1h-1zM9 1h2v1h-2zM8 2h1v1h-1zM13 2h1v1h-1zM1 3h1v1h-1zM7 3h1v1h-1zM2 4h1v1h-1zM11 4h2v1h-2zM0 6h2v1h-2zM5 6h2v1h-2zM10 6h2v1h-2zM13 6h1v1h-1zM1 8h2v1h-2zM9 8h2v1h-2zM12 8h4v1h-4zM14 9h1v1h-1zM2 10h1v1h-1zM5 10h2v1h-2zM10 10h3v1h-3zM8 11h2v1h-2zM13 11h2v1h-2zM9 12h1v1h-1zM1 13h1v1h-1zM3 13h1v1h-1zM14 13h2v1h-2zM10 14h2v1h-2zM5 15h2v1h-2z"/>
                  <path fill="#636363" d="M0 0h1v1h-1zM7 0h1v1h-1zM1 1h2v1h-2zM4 1h1v1h-1zM6 1h1v1h-1zM11 1h1v1h-1zM15 2h1v1h-1zM2 3h2v1h-2zM10 4h1v1h-1zM13 4h2v1h-2zM2 6h1v1h-1zM4 6h1v1h-1zM7 6h1v1h-1zM9 6h1v1h-1zM12 6h1v1h-1zM14 7h1v1h-1zM0 8h1v1h-1zM8 8h1v1h-1zM11 8h1v1h-1zM9 9h1v1h-1zM15 9h1v1h-1zM0 10h2v1h-2zM4 10h1v1h-1zM13 10h1v1h-1zM7 11h1v1h-1zM11 11h2v1h-2zM4 12h1v1h-1zM8 12h1v1h-1zM0 13h1v1h-1zM2 13h1v1h-1zM13 13h1v1h-1zM0 14h2v1h-2zM9 14h1v1h-1zM7 15h1v1h-1zM10 15h1v1h-1zM15 15h1v1h-1z"/>
                  <path fill="#222222" d="M12 1h1v1h-1zM1 2h1v1h-1zM4 2h1v1h-1zM5 3h1v1h-1zM0 4h1v1h-1zM9 5h1v1h-1zM14 5h1v1h-1zM15 6h1v1h-1zM9 7h1v1h-1zM3 9h1v1h-1zM8 10h1v1h-1zM0 11h1v1h-1zM15 11h1v1h-1zM5 13h1v1h-1zM10 13h1v1h-1zM1 15h1v1h-1zM4 15h1v1h-1zM11 15h1v1h-1z"/>
                  </g>
                  <g id="bc-tex-gravel" shape-rendering="crispEdges">
                  <path fill="#817f7f" d="M6 0h1v1h-1zM9 0h1v1h-1zM11 0h2v1h-2zM14 0h1v1h-1zM1 1h2v1h-2zM4 1h2v1h-2zM8 1h1v1h-1zM11 1h1v1h-1zM0 2h2v1h-2zM9 2h2v1h-2zM0 3h2v1h-2zM3 3h1v1h-1zM5 3h1v1h-1zM8 3h2v1h-2zM12 3h1v1h-1zM14 3h2v1h-2zM2 4h1v1h-1zM7 4h3v1h-3zM12 4h1v1h-1zM15 4h1v1h-1zM1 5h1v1h-1zM9 5h1v1h-1zM13 5h2v1h-2zM4 6h2v1h-2zM14 6h2v1h-2zM3 7h1v1h-1zM7 7h2v1h-2zM12 7h2v1h-2zM3 8h1v1h-1zM5 8h2v1h-2zM11 8h1v1h-1zM15 8h1v1h-1zM0 9h1v1h-1zM6 9h1v1h-1zM9 9h1v1h-1zM11 9h2v1h-2zM15 9h1v1h-1zM1 10h1v1h-1zM8 10h1v1h-1zM10 10h1v1h-1zM13 10h1v1h-1zM0 11h2v1h-2zM7 11h1v1h-1zM11 11h2v1h-2zM14 11h1v1h-1zM0 12h1v1h-1zM3 12h4v1h-4zM14 12h1v1h-1zM4 13h1v1h-1zM6 13h1v1h-1zM8 13h1v1h-1zM10 13h3v1h-3zM15 13h1v1h-1zM3 14h1v1h-1zM8 14h1v1h-1zM1 15h1v1h-1zM5 15h3v1h-3zM9 15h1v1h-1zM11 15h1v1h-1zM13 15h1v1h-1zM15 15h1v1h-1z"/>
                  <path fill="#89817e" d="M1 0h1v1h-1zM6 1h1v1h-1zM12 1h3v1h-3zM4 2h1v1h-1zM6 2h2v1h-2zM11 2h1v1h-1zM14 2h1v1h-1zM2 3h1v1h-1zM4 3h1v1h-1zM13 3h1v1h-1zM1 4h1v1h-1zM14 4h1v1h-1zM6 5h2v1h-2zM0 6h1v1h-1zM11 6h1v1h-1zM2 7h1v1h-1zM5 7h1v1h-1zM9 7h1v1h-1zM15 7h1v1h-1zM1 8h1v1h-1zM7 8h2v1h-2zM1 9h1v1h-1zM10 9h1v1h-1zM14 9h1v1h-1zM2 10h1v1h-1zM5 10h1v1h-1zM12 10h1v1h-1zM3 11h2v1h-2zM10 11h1v1h-1zM2 12h1v1h-1zM8 12h1v1h-1zM0 13h2v1h-2zM7 13h1v1h-1zM0 14h1v1h-1zM2 14h1v1h-1zM4 14h2v1h-2zM10 14h2v1h-2zM14 14h1v1h-1zM8 15h1v1h-1zM10 15h1v1h-1z"/>
                  <path fill="#726b69" d="M3 0h2v1h-2zM8 0h1v1h-1zM10 0h1v1h-1zM15 0h1v1h-1zM3 1h1v1h-1zM7 1h1v1h-1zM9 1h1v1h-1zM2 2h1v1h-1zM5 2h1v1h-1zM13 2h1v1h-1zM6 3h1v1h-1zM11 3h1v1h-1zM0 4h1v1h-1zM5 4h2v1h-2zM10 4h1v1h-1zM2 5h1v1h-1zM5 5h1v1h-1zM15 5h1v1h-1zM1 6h1v1h-1zM8 6h1v1h-1zM13 6h1v1h-1zM10 7h2v1h-2zM4 8h1v1h-1zM9 8h1v1h-1zM14 8h1v1h-1zM2 9h2v1h-2zM7 9h1v1h-1zM13 9h1v1h-1zM0 10h1v1h-1zM6 10h1v1h-1zM11 10h1v1h-1zM8 11h2v1h-2zM15 11h1v1h-1zM1 12h1v1h-1zM11 12h1v1h-1zM2 13h1v1h-1zM13 13h1v1h-1zM6 14h2v1h-2zM12 14h1v1h-1zM0 15h1v1h-1zM4 15h1v1h-1zM12 15h1v1h-1zM14 15h1v1h-1z"/>
                  <path fill="#979797" d="M5 0h1v1h-1zM7 0h1v1h-1zM13 0h1v1h-1zM0 1h1v1h-1zM15 1h1v1h-1zM8 2h1v1h-1zM12 2h1v1h-1zM15 2h1v1h-1zM7 3h1v1h-1zM10 3h1v1h-1zM13 4h1v1h-1zM8 5h1v1h-1zM11 5h2v1h-2zM7 6h1v1h-1zM9 6h2v1h-2zM0 7h2v1h-2zM4 7h1v1h-1zM6 7h1v1h-1zM14 7h1v1h-1zM0 8h1v1h-1zM2 8h1v1h-1zM12 8h1v1h-1zM5 9h1v1h-1zM8 9h1v1h-1zM3 10h2v1h-2zM9 10h1v1h-1zM14 10h1v1h-1zM2 11h1v1h-1zM5 11h1v1h-1zM13 11h1v1h-1zM7 12h1v1h-1zM12 12h2v1h-2zM15 12h1v1h-1zM5 13h1v1h-1zM14 13h1v1h-1zM1 14h1v1h-1zM15 14h1v1h-1z"/>
                  <path fill="#645b5b" d="M0 0h1v1h-1zM10 1h1v1h-1zM3 2h1v1h-1zM11 4h1v1h-1zM0 5h1v1h-1zM4 5h1v1h-1zM2 6h1v1h-1zM12 6h1v1h-1zM10 8h1v1h-1zM7 10h1v1h-1zM15 10h1v1h-1zM3 13h1v1h-1zM13 14h1v1h-1z"/>
                  <path fill="#968e8e" d="M2 0h1v1h-1zM4 4h1v1h-1zM3 5h1v1h-1zM3 6h1v1h-1zM10 12h1v1h-1zM9 13h1v1h-1zM9 14h1v1h-1zM3 15h1v1h-1z"/>
                  <path fill="#b0aeae" d="M10 5h1v1h-1zM6 6h1v1h-1zM13 8h1v1h-1zM4 9h1v1h-1zM6 11h1v1h-1z"/>
                  <path fill="#b1a2a2" d="M3 4h1v1h-1zM9 12h1v1h-1zM2 15h1v1h-1z"/>
                  </g>
                </defs>

                <rect
                  x="20"
                  y="8"
                  width="380"
                  height="132"
                  rx="12"
                  fill="#22272d"
                  stroke="#76b4a2"
                  stroke-opacity="0.22"
                />

                <g>
                  <ellipse cx="72" cy="109" rx="31" ry="5" fill="#000" fill-opacity="0.28"/>
                  <polygon points="40,52 72,68 72,108 40,92" fill="#000" fill-opacity="0.05"/>
                  <use href="#bc-tex-cobble" transform="matrix(2 1 0 2.5 40 52)"/>
                  <use href="#bc-tex-cobble" transform="matrix(2 -1 0 2.5 72 68)"/>
                  <use href="#bc-tex-cobble" transform="matrix(2 -1 2 1 40 52)"/>
                  <polygon points="40,52 72,68 72,108 40,92" fill="#000" fill-opacity="0.12"/>
                  <polygon points="72,68 104,52 104,92 72,108" fill="#000" fill-opacity="0.28"/>
                  <polygon points="72,36 104,52 72,68 40,52" fill="#fff" fill-opacity="0.06"/>
                </g>

                <g>
                  <ellipse cx="164" cy="109" rx="31" ry="5" fill="#000" fill-opacity="0.28"/>
                  <polygon points="132,52 164,68 164,108 132,92" fill="#000" fill-opacity="0.05"/>
                  <use href="#bc-tex-granite" transform="matrix(2 1 0 2.5 132 52)"/>
                  <use href="#bc-tex-granite" transform="matrix(2 -1 0 2.5 164 68)"/>
                  <use href="#bc-tex-granite" transform="matrix(2 -1 2 1 132 52)"/>
                  <polygon points="132,52 164,68 164,108 132,92" fill="#000" fill-opacity="0.12"/>
                  <polygon points="164,68 196,52 196,92 164,108" fill="#000" fill-opacity="0.28"/>
                  <polygon points="164,36 196,52 164,68 132,52" fill="#fff" fill-opacity="0.06"/>
                </g>

                <g>
                  <ellipse cx="256" cy="109" rx="31" ry="5" fill="#000" fill-opacity="0.28"/>
                  <polygon points="224,52 256,68 256,108 224,92" fill="#000" fill-opacity="0.05"/>
                  <use href="#bc-tex-bedrock" transform="matrix(2 1 0 2.5 224 52)"/>
                  <use href="#bc-tex-bedrock" transform="matrix(2 -1 0 2.5 256 68)"/>
                  <use href="#bc-tex-bedrock" transform="matrix(2 -1 2 1 224 52)"/>
                  <polygon points="224,52 256,68 256,108 224,92" fill="#000" fill-opacity="0.12"/>
                  <polygon points="256,68 288,52 288,92 256,108" fill="#000" fill-opacity="0.28"/>
                  <polygon points="256,36 288,52 256,68 224,52" fill="#fff" fill-opacity="0.06"/>
                </g>

                <g>
                  <ellipse cx="348" cy="109" rx="31" ry="5" fill="#000" fill-opacity="0.28"/>
                  <polygon points="316,52 348,68 348,108 316,92" fill="#000" fill-opacity="0.05"/>
                  <use href="#bc-tex-gravel" transform="matrix(2 1 0 2.5 316 52)"/>
                  <use href="#bc-tex-gravel" transform="matrix(2 -1 0 2.5 348 68)"/>
                  <use href="#bc-tex-gravel" transform="matrix(2 -1 2 1 316 52)"/>
                  <polygon points="316,52 348,68 348,108 316,92" fill="#000" fill-opacity="0.12"/>
                  <polygon points="348,68 380,52 380,92 348,108" fill="#000" fill-opacity="0.28"/>
                  <polygon points="348,36 380,52 348,68 316,52" fill="#fff" fill-opacity="0.06"/>
                </g>

                <text
                  x="72"
                  y="128"
                  fill="#d9e2df"
                  font-size="10"
                  text-anchor="middle"
                >
                  Bruchstein
                </text>
                <text
                  x="164"
                  y="128"
                  fill="#d9e2df"
                  font-size="10"
                  text-anchor="middle"
                >
                  Granit
                </text>
                <text
                  x="256"
                  y="128"
                  fill="#d9e2df"
                  font-size="10"
                  text-anchor="middle"
                >
                  Grundgestein
                </text>
                <text
                  x="348"
                  y="128"
                  fill="#d9e2df"
                  font-size="10"
                  text-anchor="middle"
                >
                  Kies
                </text>
              </svg>
            </figure>
          `,
        },
        {
          type: 'text',
          text: 'Die Blöcke in Minecraft unterscheiden sich in ihrer einzigartigen Textur. Hier sind vier Beispiele dargestellt, darunter auch der gesuchte Block. Welche Textur passt zum Aufgabenbild?',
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
                viewBox="0 0 420 212"
                role="img"
                aria-labelledby="bc-g3-title bc-g3-desc"
              >
                <title id="bc-g3-title">Hinweis 3</title>
                <desc id="bc-g3-desc">
                  Eine Liste mit vier Blöcken und ihren IDs: Bruchstein 4,
                  minecraft:cobblestone; Granit 1:1, minecraft:granite;
                  Grundgestein 7, minecraft:bedrock; Kies 13,
                  minecraft:gravel.
                </desc>

                <rect
                  x="20"
                  y="8"
                  width="380"
                  height="196"
                  rx="12"
                  fill="#22272d"
                  stroke="#76b4a2"
                  stroke-opacity="0.22"
                />

                <text x="84" y="30" fill="#8fb8ad" font-size="9" font-weight="700" letter-spacing="0.8">BLOCK</text>
                <text x="194" y="30" fill="#8fb8ad" font-size="9" font-weight="700" letter-spacing="0.8">NUMERISCH</text>
                <text x="266" y="30" fill="#8fb8ad" font-size="9" font-weight="700" letter-spacing="0.8">MIT NAMESPACE</text>
                <line x1="34" y1="38" x2="386" y2="38" stroke="#76b4a2" stroke-opacity="0.22"/>

                <rect
                  x="32" y="46" width="356" height="34" rx="6"
                  fill="#2b323a" stroke="#ffffff" stroke-opacity="0.06"
                />
                <image href="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAABGdBTUEAALGPC/xhBQAAAAFzUkdCAK7OHOkAAADQSURBVDjLbZLRDYUwDAMzIxswAG+NxyTdgPlAqXTVYfFRUNzESVzX7zjufd/vMcY827bNGOy6rvk//+fE+m+snNhAnybp2IngkHTjF0EH/fdEFBpPkmJcgIyNQ8Y6TVb9cQJjE0MIzuGu+qIJUgePDGZNlgapsHf3SjQx3oTlZFhzb69FDndlNtTOYkitCdqVi1N5T0R3rzpFzKLsQqFF5SWWBk7wnt7dL4JLlwZOTk3SiRZ5WTk9byt/vczLynZWWver2L6ZIqZlv0jcNV/sAQPDfdDsTz2nAAAAAElFTkSuQmCC" x="42" y="47" width="32" height="32" preserveAspectRatio="none" image-rendering="optimizeSpeed" style="image-rendering:pixelated"/>
                <text x="84" y="67" fill="#f3f7f5" font-size="11.5">Bruchstein</text>
                <text x="194" y="67" fill="#ffd166" font-family="Consolas, monospace" font-size="11" font-weight="700">4</text>
                <text x="266" y="67" fill="#ffd166" font-family="Consolas, monospace" font-size="9">minecraft:cobblestone</text>

                <rect
                  x="32" y="84" width="356" height="34" rx="6"
                  fill="#2b323a" stroke="#ffffff" stroke-opacity="0.06"
                />
                <image href="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAABGdBTUEAALGPC/xhBQAAAAFzUkdCAK7OHOkAAAEGSURBVDjLdZMtDgIxEIV7ICR4FA6BITgSguMAKzc4LBgEAo3C7AGwnIODLHmTfM3bYRFN2zfTN29+Wrrbub8fNv1lt4q9XS9id0xrOZvE3p2aij2afV9w3M6nAej+vh4HRDqP3fUuCPQYI4RaIuTh5/WsZ/ylZkDgkmUEF5GW7ETGrzjAWbsea+muOpEe6vAvnpdHAnN14CIkneLFgcCxTO6pVAX+wNuq1qEik6OoUDAvTI7obXOfSMFleQQnAWOIuMcg4STpDJQ7CdNgeWT5EKASMA+ccaYOOT3hUQMOPgO5AyjJ/0TTWf/CWJWR6nYvZBSRz5N77Ok4wc8guQEjPXbZ/4brCy9aUcRxB+3vAAAAAElFTkSuQmCC" x="42" y="85" width="32" height="32" preserveAspectRatio="none" image-rendering="optimizeSpeed" style="image-rendering:pixelated"/>
                <text x="84" y="105" fill="#f3f7f5" font-size="11.5">Granit</text>
                <text x="194" y="105" fill="#ffd166" font-family="Consolas, monospace" font-size="11" font-weight="700">1:1</text>
                <text x="266" y="105" fill="#ffd166" font-family="Consolas, monospace" font-size="9">minecraft:granite</text>

                <rect
                  x="32" y="122" width="356" height="34" rx="6"
                  fill="#2b323a" stroke="#ffffff" stroke-opacity="0.06"
                />
                <image href="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAABGdBTUEAALGPC/xhBQAAAAFzUkdCAK7OHOkAAADASURBVDjLhZPbDcUgDEMzCyt0GAZgKMbtlZFcnVqp7kcUGsCPkNZa676u6xVzznvvfWvPa2XuO5cWOqjwJWbtK7s2xniBHAAXc+3LvuCwIgEW5VqyQHiQ8tNqmdFMecBrWyLZY4Hy+E1bXe0AENW+/tWsViD1xd6x0ZbBi+j51l/sjOqYqIZs+bznGTlE2W2CkpXTW+xwWkh7JFM8TaS0lEt17SDl7HMSeZj9oYriCHcT2Fl5Keh+pmyWQXIeVPsBQmH+agMUE5UAAAAASUVORK5CYII=" x="42" y="123" width="32" height="32" preserveAspectRatio="none" image-rendering="optimizeSpeed" style="image-rendering:pixelated"/>
                <text x="84" y="143" fill="#f3f7f5" font-size="11.5">Grundgestein</text>
                <text x="194" y="143" fill="#ffd166" font-family="Consolas, monospace" font-size="11" font-weight="700">7</text>
                <text x="266" y="143" fill="#ffd166" font-family="Consolas, monospace" font-size="9">minecraft:bedrock</text>

                <rect
                  x="32" y="160" width="356" height="34" rx="6"
                  fill="#2b323a" stroke="#ffffff" stroke-opacity="0.06"
                />
                <image href="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAABGdBTUEAALGPC/xhBQAAAAFzUkdCAK7OHOkAAADhSURBVDjLdZOxDsIwDET9n11ZEBsfQNWRpSPd+wEVfGHQRXrVcS1DlNjxnX12UpdhaM/p0V7z3O63a1/LsrRpHPsuW2d2/PgKI4NE6mAlws8SthxMNTp7kJNS1YFADt9dSsohRqtgk/FZ159eEJQyRAamcCpAYNlnEt7b1s/Zs0KzgCLgEgBSyEqCXYJfennZvJRFXCUgR+kVAlR1xFVmoPSchHfeG18+GpeTWRMon+4rNUGkSgA58PCUk9kXpP4+fJT9Jf5rlOv28WZvipL9KefYRJCJ9r9AkJfp2c7+iO9fL5mBBa8iorMAAAAASUVORK5CYII=" x="42" y="161" width="32" height="32" preserveAspectRatio="none" image-rendering="optimizeSpeed" style="image-rendering:pixelated"/>
                <text x="84" y="181" fill="#f3f7f5" font-size="11.5">Kies</text>
                <text x="194" y="181" fill="#ffd166" font-family="Consolas, monospace" font-size="11" font-weight="700">13</text>
                <text x="266" y="181" fill="#ffd166" font-family="Consolas, monospace" font-size="9">minecraft:gravel</text>

              </svg>
            </figure>
          `,
        },
        {
          type: 'text',
          text: 'In der Liste stehen vier Beispiele mit ihrer numerischen und ihrer Namespace-ID. Suche den Block heraus, den du auf dem Aufgabenbild erkannt hast, und lies seine ID ab. Du kannst eine der beiden Schreibweisen als Antwort eingeben.',
        },
      ],
    },
  ],
}
