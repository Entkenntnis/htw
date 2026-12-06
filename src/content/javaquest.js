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

    const added = await App.mapMeta.addJavaquestCompleted(req.user.id, id)

    if (added) {
      App.event.create('jq-solve-' + id, req.user.id)
    }

    res.json({ ok: true })
  })

  App.express.get('/javaquest', async (req, res) => {
    if (req.user) {
      App.event.create('visit-javaquest', req.user.id)
    }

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
      props: {
        bootstrap,
      },
    })
  })
}
