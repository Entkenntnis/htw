import bodyParser from 'body-parser'
import escapeHTML from 'escape-html'
import { Sequelize, Op } from 'sequelize'
import { capitalizeFirstLetter, generateToken } from '../helper/helper.js'
import { renderPage } from '../helper/render-page.js'
import {
  isWallAt,
  loadLevel,
  maxLevel,
  packedToBoardStr,
} from './mortal-coil-store.js'
/**
 * @param {import('../data/types.js').App} App
 */
export function setupMortalCoil(App) {
  /**
   * @param {import('express').Request} req
   * @param {import('express').Response} res
   */
  async function handleMortalCoilSubmit(req, res) {
    try {
      const level = parseInt(req.query.level?.toString() ?? '-1')
      const token = typeof req.query.token === 'string' ? req.query.token : ''

      if (!token) {
        return res.send('token is missing')
      }
      if (isNaN(level)) {
        return res.send('level is missing')
      }
      if (level < 0) {
        return res.send('there are no negative levels')
      }
      if (level >= maxLevel) {
        return res.send('level not available')
      }
      const userid = parseInt(token.split('-')[0])
      if (isNaN(userid) || userid < 0) {
        return res.send('malformed token')
      }
      const expectedToken = generateToken(userid)
      if (token !== expectedToken) {
        return res.send('invalid token')
      }

      const canWriteProgress = !(
        req.user &&
        (App.config.editors.includes(req.user.name) ||
          App.config.demos.includes(req.user.name))
      )

      const storageKey = `mortalcoil_${userid}`
      const fromDB = parseInt((await App.storage.getItem(storageKey)) ?? 'xxx')
      const playerLevel = canWriteProgress
        ? isNaN(fromDB)
          ? 0
          : Math.min(maxLevel - 1, fromDB)
        : maxLevel - 1

      if (level > playerLevel) {
        return res.send('cannot submit to this level')
      }

      const path =
        typeof req.body === 'string'
          ? req.body
          : (req.query.path?.toString() ?? '')

      const levelData = await loadLevel(level)
      let isCorrect = verifyLevel(
        levelData,
        parseInt(req.query.x?.toString() ?? '-1'),
        parseInt(req.query.y?.toString() ?? '-1'),
        path
      )

      if (isCorrect) {
        const unlockedLevel = level + 1
        if (canWriteProgress && unlockedLevel > playerLevel) {
          const storageKey = `mortalcoil_${userid}`
          await App.storage.setItem(storageKey, (playerLevel + 1).toString())
        }
        return res.send('ok')
      }
      res.send('answer not correct')
    } catch (e) {
      return res.send('internal error')
    }
  }

  App.express.get('/mortal-coil/submit', handleMortalCoilSubmit)
  App.express.post(
    '/mortal-coil/submit',
    bodyParser.text({ type: 'text/plain', limit: '4mb' }),
    handleMortalCoilSubmit
  )

  App.express.get('/mortal-coil/get', async (req, res) => {
    try {
      const level = parseInt(req.query.level?.toString() ?? '')
      const token = typeof req.query.token === 'string' ? req.query.token : ''

      if (!token) {
        return res.status(400).json({ error: 'token is missing' })
      }
      if (isNaN(level)) {
        return res.status(400).json({ error: 'level is missing' })
      }
      if (level < 0) {
        return res.status(400).json({ error: 'there are no negative levels' })
      }
      if (level >= maxLevel) {
        return res.status(400).json({ error: 'level not available' })
      }
      const userid = parseInt(token.split('-')[0])
      if (isNaN(userid) || userid < 0) {
        return res.status(400).json({ error: 'malformed token' })
      }
      const expectedToken = generateToken(userid)
      if (token !== expectedToken) {
        return res.status(403).json({ error: 'invalid token' })
      }

      const storageKey = `mortalcoil_${userid}`
      const fromDB = parseInt((await App.storage.getItem(storageKey)) ?? 'xxx')
      const playerLevel = isNaN(fromDB) ? 0 : Math.min(maxLevel - 1, fromDB)

      if (level > playerLevel) {
        return res.status(403).json({ error: 'level not unlocked yet' })
      }

      const levelData = await loadLevel(level)
      const board = packedToBoardStr(
        levelData.packed,
        levelData.width,
        levelData.height
      )

      res.set('Cache-Control', 'no-store')
      res.json({
        level,
        width: levelData.width,
        height: levelData.height,
        board,
      })
    } catch (e) {
      return res.status(500).json({ error: 'internal error' })
    }
  })

  App.express.get('/mortal-coil', async (req, res) => {
    const user = req.user && req.user.id ? req.user : null
    const queryLevel = parseInt(req.query.level?.toString() ?? '-1')

    let playerLevel = 0
    let level = 0
    let token = ''
    let hasAllLevels = false

    if (user) {
      hasAllLevels =
        App.config.editors.includes(user.name) ||
        App.config.demos.includes(user.name)
      const storageKey = `mortalcoil_${user.id}`
      const storedLevel = await App.storage.getItem(storageKey)
      const fromDB = storedLevel ? parseInt(storedLevel) : NaN
      playerLevel = hasAllLevels
        ? maxLevel - 1
        : isNaN(fromDB)
          ? 0
          : Math.min(maxLevel - 1, fromDB)
      level = hasAllLevels ? 0 : playerLevel
      token = generateToken(user.id)
    } else {
      if (req.query.level === undefined) {
        App.event.create('mortalcoil-guest', -1)
      }
      playerLevel = maxLevel - 1
      level = 0
    }

    const hasRequestedLevel =
      !isNaN(queryLevel) &&
      queryLevel.toString() === req.query.level &&
      queryLevel >= 0 &&
      queryLevel <= playerLevel

    if (!user && !hasRequestedLevel && req.query.level === undefined) {
      const lastLevel = req.session.mortalCoilLastLevel
      if (
        typeof lastLevel === 'number' &&
        Number.isInteger(lastLevel) &&
        lastLevel >= 0 &&
        lastLevel <= playerLevel
      ) {
        level = lastLevel
      }
    }

    if (hasRequestedLevel) {
      level = queryLevel
    }

    if (!user) {
      req.session.mortalCoilLastLevel = level
    }

    const stringsDe = {
      back: 'zurück',
      statistics: 'Statistik',
      jump: 'springe zu Level',
      restart: 'Neustart',
      undo: 'Rückgängig',
      nextLevel: 'Zum nächsten Level',
      autocomplete: 'Vorschläge',
      tutorial: 'Tutorial',
    }

    const stringsEn = {
      back: 'back',
      statistics: 'Statistics',
      jump: 'jump to level',
      restart: 'Restart',
      undo: 'Undo',
      nextLevel: 'Go to next level',
      autocomplete: 'Suggestions',
      tutorial: 'Tutorial',
    }

    const strings = req.lng == 'de' ? stringsDe : stringsEn

    const levelData = await loadLevel(level)

    renderPage(App, req, res, {
      page: 'mortal-coil',
      heading: 'Mortal Coil - Level ' + level,
      backButton: false,
      content: `
        <p><a href="/map" onclick="historyBack(event)">${strings.back}</a> <span style="display: inline-block; margin-left:8px; margin-right: 8px; color: #313131">•</span> <a href="/mortal-coil/stats">${
          strings.statistics
        }</a> <span style="display: inline-block; margin-left:8px; margin-right: 8px; color: #313131">•</span> <span style="cursor:pointer;color:gray;" id="jump">${
          strings.jump
        } ...</span>${
          level == 0
            ? ` <button type="button" class="mc-tut-cta" id="coil-tutorial-open">▶ ${strings.tutorial}</button>`
            : ''
        }</p>

        <!--
          Bot access:
          GET /mortal-coil/get?level=<level>&token=<token>
            -> {"level":N,"width":W,"height":H,"board":"X..X..."}
            board is row-major; 'X' = wall, '.' = empty.
          Solve, then POST /mortal-coil/submit?level=<level>&x=<startX>&y=<startY>&token=<token>
            with moves as the text body (U/D/L/R). Each move slides until it hits a wall.
        -->

        <script>var maxLevel = ${maxLevel};var token = "${token}"; var level = ${level}; var levelExplicit = ${hasRequestedLevel}; var disableTutorialAutoOpen = ${hasAllLevels}; var width = ${
          levelData.width
        }; var height = ${levelData.height}; var boardPacked = "${levelData.packed.toString(
          'base64'
        )}"; var lng = "${req.lng}"</script>

        <div id="coilframe">
            <button id="coilrestart" class="btn btn-sm btn-primary">
              ${strings.restart}
            </button>
            <button id="coilundo" class="btn btn-sm btn-secondary">
              ${strings.undo}
            </button>
            <div id="coilgame" style="overflow: hidden;">
              <canvas id="coilcanvas"></canvas>
            </div>
            <button id="coilcontinue"
              class="btn btn-success">
              ${strings.nextLevel}
            </button>

            ${
              level >= 30
                ? `<div id="zoom-controls" style="position: absolute; right: 12px; top: 13px" class="btn-group btn-group-sm">
              <button id="zoom-in" class="btn btn-secondary">+</button>
              <button id="zoom-out" class="btn btn-secondary">-</button>
              <button id="toggle-fullscreen" class="btn btn-secondary">&#x26F6;</button>
            </div>`
                : ''
            }

            <div style="bottom:4px;left:36px;position:absolute;color:lightgray;">
              Status: <span id="status_message"></span>
            </div>
            <div style="position:absolute; right:24px; bottom: 4px; color: lightgray">
              ${
                level >= 30
                  ? `<span id="coord_display" style="margin-right: 15px; font-family: monospace;"></span>`
                  : ''
              }
              <span style="display:none;">${
                strings.autocomplete
              }: <strong id="autocomplete_toggle" style="cursor:pointer;user-select:none;text-decoration:underline;"></strong></span>
            </div>
        </div>

        <p style="color:gray;margin-left:44px;line-height:1"><small>Puzzle concept by Erich Friedman. Art by Omar Aria. JS version by AdarkTheCoder. Adapted from hacker.org.</small></p>

        <div style="height:200px;"></div>


        <script>
          document.getElementById('jump').addEventListener('click', (e) => {
            const level = prompt('${capitalizeFirstLetter(
              strings.jump
            )} (0-' + ${playerLevel} + ')')
            if (typeof level === 'string' && level.length > 0)
            window.location.href = window.location.href.split('?')[0] + '?level=' + level
          })
          if (levelExplicit) {
            window.addEventListener(
              'load',
              () => {
                const heading = document.querySelector('h2')
                if (heading) heading.scrollIntoView({ block: 'start' })
              },
              { once: true }
            )
          }
        </script>

        <link rel="stylesheet" href="/mortal-coil/coil.css?v=10" />
        <script src="/mortal-coil/coil.js?v=8"></script>
        <script src="/mortal-coil/tutorial.js?v=15"></script>
      `,
    })
  })

  App.express.get_async_fix('/mortal-coil/stats', async (req, res) => {
    const cutoff = '2024-02-09'

    const allUsers = await App.db.models.KVPair.findAll({
      where: {
        key: { [Op.like]: 'mortalcoil_%' },
        updatedAt: { [Op.gte]: new Date(cutoff) },
      },
      raw: true,
    })

    const levels = allUsers
      .map((entry) => parseInt(entry.value) - 1)
      .filter((level) => !isNaN(level) && level >= 0 && level < maxLevel)

    /** @type {{[key: number]: number}} */
    const count = {}

    for (let i = 0; i < maxLevel; i++) {
      count[i] = 0
    }

    levels.forEach((level) => count[level]++)

    const entries = Object.entries(count)

    const lastActive =
      /** @type {(import('../data/types.js').KVPairModel & {id?: number, solvedLevel?: number})[]} */ (
        (
          await App.db.models.KVPair.findAll({
            where: { key: { [Op.like]: 'mortalcoil_%' } },
            order: [['updatedAt', 'DESC']],
            limit: 20,
            raw: true,
          })
        )
          .map((entry) => ({
            ...entry,
            id: parseInt(entry.key.split('_')[1]),
            solvedLevel: parseInt(entry.value) - 1,
          }))
          .filter(
            (entry) =>
              !isNaN(entry.id ?? NaN) &&
              !isNaN(entry.solvedLevel ?? NaN) &&
              (entry.solvedLevel ?? -1) >= 0
          )
          .slice(0, 10)
      )

    /** @type {number[]} */
    const userIds = []

    lastActive.forEach((entry) => {
      if (entry.id !== undefined) {
        userIds.push(entry.id)
      }
    })

    const userNames = await App.db.models.User.findAll({
      where: { id: userIds },
      raw: true,
    })

    const userNameIndex = userNames.reduce((res, obj) => {
      res[obj.id] = obj.name
      return res
    }, /** @type {{[key: number]: string}} */ ({}))

    const leaderboardCandidates =
      /** @type {import('../data/types.js').KVPairModel[]} */ (
        await App.db.models.KVPair.findAll({
          where: { key: { [Op.like]: 'mortalcoil_%' } },
          raw: true,
        })
      )
        .map((entry) => ({
          userId: parseInt(entry.key.split('_')[1]),
          level: parseInt(entry.value) - 1,
          updatedAt: new Date(entry.updatedAt).getTime(),
        }))
        .filter((entry) => !isNaN(entry.userId) && entry.level >= 0)
        .sort((a, b) => b.level - a.level || a.updatedAt - b.updatedAt)
        .slice(0, 50)

    const leaderboardUserNames = await App.db.models.User.findAll({
      where: { id: leaderboardCandidates.map((entry) => entry.userId) },
      raw: true,
    })

    const leaderboardNameIndex = leaderboardUserNames.reduce((res, obj) => {
      res[obj.id] = obj.name
      return res
    }, /** @type {{[key: number]: string}} */ ({}))

    const leaderboard = leaderboardCandidates
      .filter((entry) => leaderboardNameIndex[entry.userId])
      .slice(0, 15)

    const stringsDe = {
      statistics: 'Statistik',
      back: 'zurück',
      label: 'Anzahl',
      dataRange: 'Daten ab',
      lastSolved: 'Zuletzt gelöst',
      by: 'von',
      leaderboard: 'Bestenliste',
      level: 'Level',
    }

    const stringsEn = {
      statistics: 'Statistics',
      back: 'back',
      label: 'Count',
      dataRange: 'Data from',
      lastSolved: 'Last solved',
      by: 'by',
      leaderboard: 'Leaderboard',
      level: 'Level',
    }

    const strings = req.lng == 'de' ? stringsDe : stringsEn

    renderPage(App, req, res, {
      page: 'decode-me-stats',
      heading: 'Mortal Coil - ' + strings.statistics,
      backButton: false,
      content: `
        <p><a href="/mortal-coil" onclick="historyBack(event, this.href)">${strings.back}</a></p>

        <h4>${strings.lastSolved}</h4>

        <ul>
          ${lastActive
            .map((entry) => {
              return `<li>Level ${entry.solvedLevel} ${strings.by} ${
                userNameIndex[entry.id ?? 0]
              } ${App.moment(new Date(entry.updatedAt))
                .locale(req.lng)
                .fromNow()}</li>`
            })
            .join(' ')}
        </ul>

        <div style="height:32px"></div>

        <h4>${strings.leaderboard}</h4>

        <ol>
          ${leaderboard
            .map((entry) => {
              return `<li>${escapeHTML(
                leaderboardNameIndex[entry.userId]
              )} (${strings.level} ${entry.level})</li>`
            })
            .join('')}
        </ol>

        <div style="height:32px"></div>

        <h4>Verteilung</h4>

        <canvas id="myChart"></canvas>
        <div style="height:32px"></div>

        <p style="text-align:right"><small style="color:gray;">${
          strings.dataRange
        } ${cutoff}</small></p>

        <div style="height:32px"></div>

        <script src="/lib/hammer.min.js"></script>
        <script src="/lib/chart.js"></script>
        <script src="/lib/chartjs-plugin-zoom.min.js"></script>


        <script>
          const ctx = document.getElementById('myChart');
          new Chart(ctx, {
            type: 'bar',
            data: {
              labels: ${JSON.stringify(entries.map((e) => e[0]))},
              datasets: [{
                label: '${strings.label}',
                data: ${JSON.stringify(entries.map((e) => e[1]))}
              }]
            },
            options: {
              scales: {
                y: {
                  beginAtZero: true
                }
              },
              plugins: {
                legend: {
                  display: false
                },
                zoom: {
                  limits: {
                    x: {
                      minRange: 50
                    }
                  },
                  pan: {
                    enabled: true,
                    mode: 'x'
                  },
                  zoom: {
                    wheel: {
                      enabled: true
                    },
                    pinch: {
                      enabled: true
                    },
                    mode: 'x'
                  }
                }
              }
            }
          });
        </script>
      `,
    })
  })
}

/**
 * @param {import('../data/types.js').MortalCoilLevelData} levelData
 * @param {number} x
 * @param {number} y
 * @param {string} path
 */
function verifyLevel(levelData, x, y, path) {
  const { width, height, packed } = levelData
  const cells = width * height
  const visited = new Uint8Array(cells)

  if (isNaN(x) || isNaN(y) || x < 0 || y < 0 || x >= width || y >= height) {
    return false
  }

  const start = y * width + x
  if (isWallAt(packed, start)) {
    return false
  }
  visited[start] = 1

  const cur = { x, y }
  for (let p = 0; p < path.length; p++) {
    const char = path[p]
    if (char == 'U') {
      move(0, -1)
    } else if (char == 'D') {
      move(0, 1)
    } else if (char == 'L') {
      move(-1, 0)
    } else if (char == 'R') {
      move(1, 0)
    } else {
      return false // invalid char
    }
  }

  /**
   * @param {number} dx
   * @param {number} dy
   */
  function move(dx, dy) {
    let x = cur.x + dx
    let y = cur.y + dy

    while (x >= 0 && x < width && y >= 0 && y < height) {
      const i = y * width + x
      if (visited[i] || isWallAt(packed, i)) {
        break
      }
      cur.x = x
      cur.y = y
      visited[i] = 1
      x += dx
      y += dy
    }
  }

  for (let i = 0; i < cells; i++) {
    if (!visited[i] && !isWallAt(packed, i)) {
      return false
    }
  }
  return true
}
