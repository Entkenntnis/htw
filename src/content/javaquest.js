import { renderPage } from '../helper/render-page.js'

/**
 * @param {import("../data/types.js").App} App
 */
export function setupJavaquest(App) {
  App.express.post('/javaquest/progress', async (req, res) => {
    if (!req.user) {
      return res.status(403).json({ error: 'forbidden' })
    }

    if (
      App.config.editors.includes(req.user.name) ||
      App.config.demos.includes(req.user.name)
    ) {
      return res.json({ ok: true })
    }

    if (!App.csrf.verify(req, req.body?.csrf)) {
      return res.status(403).json({ error: 'invalid csrf token' })
    }

    const id = req.body?.id
    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({ error: 'invalid id' })
    }

    await App.mapMeta.addJavaquestCompleted(req.user.id, id)

    res.json({ ok: true })
  })

  App.express.get('/javaquest', async (req, res) => {
    const solved = req.user
      ? (await App.mapMeta.get(req.user.id)).javaquestCompleted
      : []

    const csrf = App.csrf.create(req)
    const bootstrap = JSON.stringify({ solved, csrf }).replaceAll(
      '<',
      '\\u003c'
    )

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
          <iframe id="javaquest-frame" aria-label="JavaQuest"></iframe>
        </div>

        <script>
          window.JAVAQUEST_BOOTSTRAP = ${bootstrap}
        </script>

        <script>
          (() => {
            const frame = document.getElementById('javaquest-frame')
            const { solved, csrf } = window.JAVAQUEST_BOOTSTRAP

            function sendInit() {
              frame.contentWindow?.postMessage(
                { type: 'htw:init', version: 1, solved },
                 '*'
              )
            }

            window.addEventListener('message', async (event) => {
              console.log('message received', event)
              if (event.source !== frame.contentWindow) return

              const data = event.data
              if (!data || data.version !== 1) return

              if (data.type === 'javaquest:ready') {
                console.log("sending init")
                sendInit()
                return
              }

              if (data.type === 'javaquest:solved') {
                const id = data.id
                if (!Number.isInteger(id) || id <= 0) return

                const response = await fetch('/javaquest/progress', {
                  method: 'POST',
                  headers: { 'Content-Type': 'application/json' },
                  body: JSON.stringify({ csrf, id }),
                })
              }
            })

            // Fallback, falls JavaQuest kein ready sendet
            frame.addEventListener('load', sendInit)

            // src erst setzen, nachdem die Listener registriert sind
            frame.src =  'https://java.arrrg.de/htw'
          })()
        </script>
      `,
    })
  })
}
