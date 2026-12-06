import { renderPage } from '../helper/render-page.js'

/**
 * @param {import("../data/types.js").App} App
 */
export function setupJavaquest(App) {
  App.express.get('/javaquest', (req, res) => {
    renderPage(App, req, res, {
      page: 'javaquest',
      title: 'JavaQuest',
      backButton: false,
      outsideOfContainer: true,
      content: `
        <style>
          html, body { margin: 0; height: 100%; background: #fff; }
          .page-header, .container hr, .container .status { display: none; }
          #javaquest { position: fixed; inset: 0; display: flex; flex-direction: column; background: #fff; }
          #javaquest .topbar { padding: 8px 12px; background: #222; border-bottom: 1px solid #444; }
          #javaquest .topbar a { color: var(--main-color); text-decoration: none; font-size: 0.95rem; }
          #javaquest iframe { flex: 1; width: 100%; border: 0; background: #fff; }
        </style>
        <div id="javaquest">
          <div class="topbar"><a href="/map">← zurück zu Hack The Web</a></div>
          <iframe src="https://java.arrrg.de/" aria-label="JavaQuest"></iframe>
        </div>
      `,
    })
  })
}
