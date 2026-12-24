import { Op } from 'sequelize'
import { renderPage } from '../../helper/render-page.js'
import { resolveFromDate } from '../../helper/date-range.js'
import escapeHTML from 'escape-html'
import { experimentDefs } from '../../data/experiments.js'
import {
  javaquestLevelsById,
  javaquestOrderedIds,
} from '../../data/javaquest-chapters.js'

/**
 * @param {import("../../data/types.js").App} App
 */
export function setupLiveAnalyze(App) {
  App.express.get('/mapflow', async (req, res) => {
    if (!req.user || !App.config.editors.includes(req.user.name))
      return res.send('Zugriff nur für Editor')

    const { fromDateStr, fromDateUTC } = resolveFromDate(req.query?.from, 7)

    // Only fetch what we need: active users since fromDate and their solutions
    const users = await App.db.models.User.findAll({
      where: {
        createdAt: { [Op.gte]: fromDateUTC },
        score: { [Op.gt]: 0 },
      },
      // include timestamps to compute active time like in /dashboard
      attributes: ['id', 'createdAt', 'updatedAt'],
      raw: true,
    })
    const userIds = users.map((u) => u.id)
    // Compute median active time (minutes) for users in range, same as /dashboard
    const activeTimes = users
      .map((u) =>
        App.moment(u.updatedAt).diff(App.moment(u.createdAt), 'minutes')
      )
      .sort((a, b) => a - b)
    let medianMinutes = 0
    if (activeTimes.length > 0) {
      const n = activeTimes.length
      if (n % 2 === 1) {
        medianMinutes = activeTimes[(n - 1) / 2]
      } else {
        medianMinutes = Math.floor(
          (activeTimes[n / 2 - 1] + activeTimes[n / 2]) / 2
        )
      }
    }
    const solutions = await App.db.models.Solution.findAll({
      where: { UserId: { [Op.in]: userIds } },
      attributes: ['UserId', 'cid'],
      raw: true,
    })

    // Total solution counts since fromDate (regardless of active users)
    const allSolutionsSince = await App.db.models.Solution.findAll({
      where: { createdAt: { [Op.gte]: fromDateUTC } },
      attributes: ['cid'],
      raw: true,
    })
    /** @type {Map<number, number>} */
    const totalSolvedByCount = new Map()
    for (const s of allSolutionsSince) {
      totalSolvedByCount.set(s.cid, (totalSolvedByCount.get(s.cid) || 0) + 1)
    }

    // Group once: per-user set of solved challenge ids
    /** @type {Map<number, Set<number>>} */
    const perUserSolved = new Map()
    // And global counts per challenge (solvedBy)
    /** @type {Map<number, number>} */
    const solvedByCount = new Map()
    for (const s of solutions) {
      let set = perUserSolved.get(s.UserId)
      if (!set) {
        set = new Set()
        perUserSolved.set(s.UserId, set)
      }
      set.add(s.cid)
      solvedByCount.set(s.cid, (solvedByCount.get(s.cid) || 0) + 1)
    }

    const svgStart =
      '<svg xmlns="http://www.w3.org/2000/svg" version="1.1" xmlns:xlink="http://www.w3.org/1999/xlink" xmlns:svgjs="http://svgjs.com/svgjs" width="100%" height="100%">'
    const svgEnd = '</svg>'
    /**
     * @type {string[]}
     */
    const svgLines = []
    const svgCircles = []

    /**
     * @type {{ id: number; pos: { x: number; y: number; }; title: string; solvedBy: number; seenBy: number; totalSolvedBy: number; }[]}
     */
    const points = []

    const challenges = App.challenges.data
    /** @type {Map<number, any>} */
    const challengeById = new Map(challenges.map((c) => [c.id, c]))

    // Draw all dependency lines (structure), no need to check solved state here
    for (const challenge of challenges) {
      for (const dep of challenge.deps || []) {
        const previous = challengeById.get(dep)
        if (!previous) continue
        if (challenge.hideLink) continue
        svgLines.push(
          `<line x1="${previous.pos.x}" y1="${previous.pos.y}" x2="${challenge.pos.x}" y2="${challenge.pos.y}" stroke="lightgray" stroke-width="10" stroke-linecap="round"></line>`
        )
      }
    }

    // Compute per-challenge seenBy (users who solved any dependency)
    for (const challenge of challenges) {
      const deps = new Set(challenge.deps || [])
      let seenBy = 0
      if (deps.size === 0) {
        // With no deps, consider it "seen" by everyone in scope
        seenBy = perUserSolved.size
      } else {
        // Count users whose solved set intersects deps
        for (const set of perUserSolved.values()) {
          for (const d of deps) {
            if (set.has(d)) {
              seenBy++
              break
            }
          }
        }
      }
      const solvedBy = solvedByCount.get(challenge.id) || 0
      const totalSolvedBy = totalSolvedByCount.get(challenge.id) || 0
      points.push({
        id: challenge.id,
        pos: challenge.pos,
        title: App.challenges.getTitle(challenge.id, req),
        seenBy,
        solvedBy,
        totalSolvedBy,
      })
    }

    // Draw points after connections to show above
    for (const point of points) {
      const pct =
        point.seenBy > 0 ? Math.round((100 * point.solvedBy) / point.seenBy) : 0
      const subtext = `${point.solvedBy} / ${pct}% [${point.totalSolvedBy}]`
      svgCircles.push(
        `<a href="${
          '/challenge/' + point.id
        }" class="no-underline"><g><circle r="9" cx="${point.pos.x}" cy="${
          point.pos.y
        }" fill="${
          App.config.styles.pointColor_solved
        }"></circle><text font-family="inherit" fill="black" font-weight="normal" x="${point.pos.x}" y="${point.pos.y - 17}" text-anchor="middle">${escapeHTML(
          point.title
        )}</text><text font-family="inherit" fill="black" font-weight="normal" x="${point.pos.x}" y="${
          point.pos.y + 23
        }" text-anchor="middle">${subtext}</text></g></a>`
      )
    }

    renderPage(App, req, res, {
      page: 'map',
      props: {
        map:
          svgStart +
          svgLines.join('') +
          svgCircles.join('') +
          `<text x="4" y="16" text-anchor="start">Daten ab: ${fromDateStr} • Median Aktivzeit: ${medianMinutes} min • <a href="/" style="fill: #00bc8c">zurück</a></text>` +
          svgEnd +
          '<style>.drawing{background-color:white!important}</style>',
      },
      outsideOfContainer: true,
      backButton: false,
      title: 'Karte mit Statistiken',
    })
  })

  // List all events (editor only), human-readable with grouping and stats
  // AI generated
  // This function is hunted, somehow typescript always complains, I tried to upgrade/fix/reload
  // Nothing works, this is the only code affected
  // very strange
  App.express.get_async_fix('/events', async (req, res) => {
    if (!req.user || !App.config.editors.includes(req.user.name)) {
      res.send('Zugriff nur für Editor')
      return
    }
    const { fromDateStr, fromDateUTC } = resolveFromDate(req.query?.from, 7)

    // Fetch only needed fields in the time window
    const rows = await App.db.models.Event.findAll({
      where: { createdAt: { [Op.gte]: fromDateUTC } },
      attributes: ['key', 'userId'],
      order: [['createdAt', 'ASC']],
      raw: true,
    })

    /** @type {Map<string, { total: number; users: Set<number>; perUser: Map<number, number> }>} */
    const byKey = new Map()

    /** @type {{userid: number, color: string}[]} */
    const mainColorData = []

    /** @type {{[key: number]: string[]}} */
    const userSetDifficultyHistory = {}
    for (const r of rows) {
      let key = r.key
      if (key.startsWith('ex_')) {
        key = 'ex_*'
      }
      if (key.startsWith('quiz-')) {
        key = 'quiz-*'
      }
      const uid = r.userId
      if (uid == 74754) {
        continue // temporary: Skip ipad user events
      }
      if (key.startsWith('set-maincolor-') && uid) {
        mainColorData.push({ userid: uid, color: key.substring(14) })
        continue
      }
      if (key.startsWith('set-difficulty-') && uid) {
        if (!userSetDifficultyHistory[uid]) {
          userSetDifficultyHistory[uid] = []
        }
        userSetDifficultyHistory[uid].push(key.substring(15))
        continue
      }
      let agg = byKey.get(key)
      if (!agg) {
        agg = { total: 0, users: new Set(), perUser: new Map() }
        byKey.set(key, agg)
      }
      agg.total += 1
      if (uid != null) {
        agg.users.add(uid)
        agg.perUser.set(uid, (agg.perUser.get(uid) || 0) + 1)
      }
    }

    // remove wwwm_correct_* events and put into separate group
    /**
     * @type {(NonNullable<ReturnType<(typeof byKey)['get']>> & {'key': string})[]}
     */
    const wwwmData = []

    // remove enough_page_<index> events and put into separate group
    /**
     * @type {(NonNullable<ReturnType<(typeof byKey)['get']>> & {'key': string})[]}
     */
    const enoughPageData = []

    /**
     * @type {(NonNullable<ReturnType<(typeof byKey)['get']>> & {'key': string})[]}
     */
    const filterData = []

    /**
     * @type {(NonNullable<ReturnType<(typeof byKey)['get']>> & {'key': string})[]}
     */
    const renameData = []

    /**
     * @type {(NonNullable<ReturnType<(typeof byKey)['get']>> & {'key': string})[]}
     */
    const solversData = []

    /**
     * @type {(NonNullable<ReturnType<(typeof byKey)['get']>> & {'key': string})[]}
     */
    const feedbackData = []

    /**
     * @type {(NonNullable<ReturnType<(typeof byKey)['get']>> & {'key': string})[]}
     */
    const hardModeChallengesSolves = []

    /**
     * @type {(NonNullable<ReturnType<(typeof byKey)['get']>> & {'key': string})[]}
     */
    const javaquestData = []

    const javaquestAttemptData = new Map()

    byKey.forEach((agg, key) => {
      if (key.startsWith('wwwm_correct_')) {
        wwwmData.push({ key, ...agg })
        byKey.delete(key)
      }
      if (key.startsWith('enough_page_')) {
        enoughPageData.push({ key, ...agg })
        byKey.delete(key)
      }
      if (key.startsWith('set-community-filter-')) {
        filterData.push({ key, ...agg })
        byKey.delete(key)
      }
      if (key.startsWith('rename')) {
        renameData.push({ key, ...agg })
        byKey.delete(key)
      }
      if (key.startsWith('solvers_')) {
        solversData.push({ key, ...agg })
        byKey.delete(key)
      }
      if (key.startsWith('feedback_')) {
        feedbackData.push({ key, ...agg })
        byKey.delete(key)
      }
      if (key.startsWith('challenge_solved_hard_')) {
        hardModeChallengesSolves.push({ key, ...agg })
        byKey.delete(key)
      }
      if (key.startsWith('jq-solve-')) {
        javaquestData.push({ key, ...agg })
        byKey.delete(key)
      }
      if (key.startsWith('jq-attempt-')) {
        const id = parseInt(key.substring('jq-attempt-'.length))
        javaquestAttemptData.set(id, agg)
        byKey.delete(key)
      }
    })

    /**
     * @type {typeof byKey}
     */
    const storyData = new Map()

    byKey.forEach((agg, key) => {
      if (key.startsWith('story-')) {
        storyData.set(key, agg)
        byKey.delete(key)
      }
    })

    /** @param {string} c @returns {string} */
    function sanitizeColor(c) {
      // only allow hex colors like #rgb, #rgba, #rrggbb, #rrggbbaa
      return /^#([0-9a-fA-F]{3}|[0-9a-fA-F]{4}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})$/.test(
        c
      )
        ? c
        : 'transparent'
    }

    // Invert mainColorData to per-user color sets and fetch names
    /** @type {Map<number, string[]>} */
    const userColorMap = new Map()
    for (const r of mainColorData) {
      let set = userColorMap.get(r.userid)
      if (!set) {
        set = []
        userColorMap.set(r.userid, set)
      }
      set.push(r.color)
    }

    /** @type {Map<number,string>} */
    const userNames = new Map()
    if (userColorMap.size > 0) {
      const userRows = await App.db.models.User.findAll({
        where: { id: { [Op.in]: [...userColorMap.keys()] } },
        attributes: ['id', 'name'],
        raw: true,
      })
      for (const u of userRows) userNames.set(u.id, u.name)
    }

    const userColorLines = [...userColorMap.entries()]
      .toReversed()
      .map(([uid, colors]) => ({
        uid,
        name: userNames.get(uid) || '(unbekannt)',
        colors: [...colors],
      }))
      // .sort(
      //   (a, b) =>
      //     b.colors.length - a.colors.length || a.name.localeCompare(b.name)
      // )
      .map((u) => {
        const colorSwatches = u.colors
          // .sort((a, b) => a.localeCompare(b))
          .map((c) => {
            const safeColor = sanitizeColor(c)
            return `<span title="${escapeHTML(c)}" style="display:inline-block; width:14px; height:14px; border:1px solid #333; background:${safeColor}; vertical-align:middle; margin-right:4px; border-radius:2px;"></span>`
          })
          .join('')
        return `<span class="mono">${escapeHTML(u.name)}</span>: ${u.colors.length} Farben ${colorSwatches}`
      })
      .join('<br>')

    // Build a small HTML page
    // Prepare compact lines for wwwmData instead of a table
    const wwwmLines = wwwmData
      .map((r) => {
        const users = r.users.size
        return `${escapeHTML(r.key)}: ${r.total} mal gelöst von ${users} Spielern (Ø ${(
          r.total / users
        ).toLocaleString('de-DE', {
          minimumFractionDigits: 2,
          maximumFractionDigits: 2,
        })})`
      })
      .join('<br>')

    // Build lines for enough_page_<label> events
    const enoughPageLines = enoughPageData
      .map((r) => {
        const users = r.users.size
        return `${escapeHTML(r.key)}: ${r.total} Aufrufe von ${users} Spielern (Ø ${(
          r.total / users
        ).toLocaleString('de-DE', {
          minimumFractionDigits: 2,
          maximumFractionDigits: 2,
        })})`
      })
      .join('<br>')

    const solveById = new Map(
      javaquestData.map((entry) => [
        parseInt(entry.key.substring('jq-solve-'.length)),
        entry,
      ])
    )

    const javaquestOrder = new Map(
      javaquestOrderedIds.map((id, index) => [id, index])
    )

    const javaquestIds = [
      ...new Set([...solveById.keys(), ...javaquestAttemptData.keys()]),
    ].sort((a, b) => {
      const posA = javaquestOrder.get(a) ?? Number.MAX_SAFE_INTEGER
      const posB = javaquestOrder.get(b) ?? Number.MAX_SAFE_INTEGER
      return posA - posB || a - b
    })

    const javaquestLines =
      javaquestIds.length > 0
        ? javaquestIds
            .map((id) => {
              const meta = javaquestLevelsById.get(id)
              const solved = solveById.get(id)
              const solvedUsers = solved?.users ?? new Set()
              const attemptUsers =
                javaquestAttemptData.get(id)?.users ?? new Set()
              const participants = new Set([...solvedUsers, ...attemptUsers])
              const successRate =
                participants.size > 0
                  ? Math.round((solvedUsers.size / participants.size) * 100)
                  : 100

              const label = meta
                ? `${meta.chapter}.${meta.position} ${meta.title} (${participants.size})`
                : `Aufgabe ${id}`

              return `<span title="${
                meta
                  ? `Kapitel ${meta.chapter} – ${escapeHTML(meta.chapterTitle)}`
                  : ''
              }" style="width:350px; display:inline-block;">${escapeHTML(
                label
              )}</span> ${solved?.total ?? 0} mal gelöst · ${successRate}% Erfolgsquote`
            })
            .join('<br>')
        : 'Noch keine Lösungen'

    // now do the same with comlink_<id>_<label>, but group by id
    /**
     * Group comlink_<id>_<label> events by id while preserving per-label stats.
     * Structure:
     * comlinkMap: id -> { id, total, users:Set, perLabel: Map<label,{ total, users:Set }> }
     */
    const comlinkMap = new Map()
    byKey.forEach((agg, key) => {
      if (!key.startsWith('comlink_')) return
      const parts = key.split('_')
      if (parts.length < 3) return // malformed, ignore
      const id = parts[1]
      const label = parts.slice(2).join('_') || '(leer)'
      let entry = comlinkMap.get(id)
      if (!entry) {
        entry = { id, total: 0, users: new Set(), perLabel: new Map() }
        comlinkMap.set(id, entry)
      }
      entry.total += agg.total
      // merge users
      for (const u of agg.users) entry.users.add(u)
      let labelData = entry.perLabel.get(label)
      if (!labelData) {
        labelData = { total: 0, users: new Set() }
        entry.perLabel.set(label, labelData)
      }
      labelData.total += agg.total
      for (const u of agg.users) labelData.users.add(u)
      // remove from main list so it does not appear in generic table
      byKey.delete(key)
    })

    const comlinkLines = [...comlinkMap.values()]
      .sort((a, b) => {
        // sort by total
        return b.total - a.total
      })
      .map((g) => {
        const userCount = g.users.size
        const avg = userCount > 0 ? g.total / userCount : 0
        const perLabel = [...g.perLabel.entries()]
          .sort((a, b) => b[1].total - a[1].total)
          .map(([label, data]) => {
            const lc = data.users.size
            const lavg = lc > 0 ? data.total / lc : 0
            return `<span style="width: 200px; display: inline-block; margin-left: 24px;">${escapeHTML(label)}</span>${lc} Spieler (${data.total} Hits, Ø ${lavg.toLocaleString(
              'de-DE',
              {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
              }
            )})`
          })
          .join('<br>')
        return `${escapeHTML(App.challenges.getTitle(g.id, req))} [${escapeHTML(g.id)}]: ${userCount} Spieler<br>${perLabel}<br>`
      })
      .join('<br>')

    // Prepare sorted rows by total desc
    const tableRows = [...byKey.entries()]
      .map(([key, agg]) => {
        const onlyGuest = agg.users.size === 1 && agg.users.has(-1)
        const userCount = onlyGuest ? '--' : agg.users.size
        const avg = onlyGuest
          ? '--'
          : (agg.users.size > 0 ? agg.total / agg.users.size : 0).toLocaleString(
              'de-DE',
              {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
              }
            )
        return { key, userCount, avg, total: agg.total }
      })
      .sort((a, b) => b.total - a.total)

    const html = `
    <script>
    function applyFrom() {
      var v = document.getElementById('from').value;
      var url = new URL(window.location.href);
      if (v) url.searchParams.set('from', v); else url.searchParams.delete('from');
      window.location.href = url.toString();
    }

    function reset() {
      var url = new URL(window.location.href);
      url.searchParams.delete('from');
      window.location.href = url.toString();
    }
  </script>
  <div class="meta">Zeitraum ab: <span class="mono">${fromDateStr}</span> • Einträge: ${rows.length}</div>
  <div class="controls" style="margin-bottom: 64px; margin-top: 12px;">
    <label>From: <input id="from" type="date" value="${fromDateStr}" /></label>
    <button onclick="applyFrom()">Filter</button>
    <button onclick="reset()" style="margin-left: 12px;"> Filter zurücksetzen</button>
  </div>
  <table class="table table-hover" style="background-color: #333; margin-bottom: 48px;">
    <thead>
      <tr>
        <th>Key</th>
        <th style="text-align: right">Summe</th>
        <th style="text-align: right">Nutzer</th>
        <th style="text-align: right">Ø je Nutzer</th>
      </tr>
    </thead>
    <tbody>
      ${tableRows
        .map(
          (r) => `
        <tr>
          <td class="mono" style="padding: 3px 9px"><code>${escapeHTML(r.key)}<code></td>
          <td style="text-align: right; padding: 3px 9px">${r.total}</td>
          <td style="text-align: right; padding: 3px 9px">${r.userCount}</td>
          <td style="text-align: right; padding: 3px 9px">${r.avg}</td>
        </tr>`
        )
        .join('')}
    </tbody>
  </table>
  <h2>Story</h2>
  <p>${(() => {
    /**
     * @param {string} type
     * @param {number} id
     */
    function get(type, id) {
      const key = `story-${type}-${id}`
      return storyData.get(key)?.users ?? new Set()
    }
    return [1, 2, 3, 4, 5, 6, 7, 8]
      .map((id) => {
        const triggeredUsers = get('triggered', id)
        const viewUsers = get('view', id)
        const completeUsers = get('complete', id)
        const skipUsers = get('skip', id)

        const viewInChain = new Set(
          [...viewUsers].filter((u) => triggeredUsers.has(u))
        )
        const completeInChain = new Set(
          [...completeUsers].filter((u) => viewInChain.has(u))
        )
        const skipInChain = new Set(
          [...skipUsers].filter((u) => viewInChain.has(u))
        )

        const skipOnly = new Set(
          [...skipUsers].filter((u) => !completeUsers.has(u))
        )

        const additionalView = viewUsers.size - viewInChain.size

        return `<span>
          Story ${id} | triggered ${triggeredUsers.size} -> view ${viewInChain.size} -> complete ${completeInChain.size} <span style="color: gray;">(${Math.round((completeInChain.size / triggeredUsers.size) * 100)}%)</span> / skip ${skipInChain.size} {no complete ${skipOnly.size}} | additional views ${additionalView}
        </span>`
      })
      .join('<br>')
  })()}</p>
  <h2>Wer wird Wort-Millionär</h2>
  <p>${wwwmLines}</p>
  <h2>Enough Pages</h2>
  <p>${enoughPageLines}</p>
  <h2>JavaQuest</h2>
  <p>${javaquestLines}</p>
  <h2>Schwierigkeitsstufen</h2>
  <p>${(() => {
    let countUsersOnlyEasy = 0
    let countUsersOnlyHard = 0
    let mixed = []
    for (const [uid, diffs] of Object.entries(userSetDifficultyHistory)) {
      if (uid == '983') continue
      const onlyEasy = diffs.every((d) => d === 'easy')
      const onlyHard = diffs.every((d) => d === 'hard')
      if (onlyEasy) countUsersOnlyEasy++
      if (onlyHard) countUsersOnlyHard++
      if (!onlyEasy && !onlyHard) {
        mixed.push({ uid: parseInt(uid), diffs })
      }
    }
    mixed.sort((a, b) =>
      a.diffs.length == b.diffs.length
        ? a.diffs.join(', ').localeCompare(b.diffs.join(', '))
        : a.diffs.length - b.diffs.length
    )
    const total = countUsersOnlyEasy + countUsersOnlyHard + mixed.length
    return `Nur "Einsteiger" gewählt: ${countUsersOnlyEasy} NutzerInnen (${Math.round(
      (100 * countUsersOnlyEasy) / total
    )}%)<br>Nur "Fortgeschritten" gewählt: ${countUsersOnlyHard} NutzerInnen (${Math.round(
      (100 * countUsersOnlyHard) / total
    )}%)<br>Gemischt: ${mixed.length} NutzerInnen (${Math.round(
      (100 * mixed.length) / total
    )}%)<br><details><summary style="cursor: pointer; margin-bottom: 20px;">Gemischte Verläufe anzeigen</summary>${mixed
      .map((u) => `User ${u.uid}: ${u.diffs.join(' → ')}`)
      .join('<br>')}</details>`
  })()}</p>
  <h5>Hardmode Challenges gelöst</h5>
  <p>${hardModeChallengesSolves
    .map((entry) => {
      const id = parseInt(entry.key.substring(22))
      const title = App.challenges.dataMap[id]?.title || '(unbekannt)'
      return `<span style="width:250px; display: inline-block;">${title.de} [${id}]</span> ${entry.users.size} mal gelöst`
    })
    .join('<br>')}</p>
  <h2>Farbe</h2>
  <p>${userColorLines}</p>
  <h2>Community Filter</h2>
  <p>${(() => {
    filterData.sort((a, b) => b.total - a.total)
    return filterData
      .map((entry) => {
        return `<span>${entry.key.substring(21) || '∅'}: ${entry.total} von ${entry.users.size} SpielerInnen</span>`
      })
      .join('<br>')
  })()}</p>
  <h2>Renames</h2>
  <details>
    <summary style="cursor: pointer; margin-bottom: 20px;">anzeigen (${renameData.length})</summary>
    <p>${renameData
      .map((el) => {
        const parts = el.key.split('²')
        return `<span>${escapeHTML(parts[1] || '')} → ${escapeHTML(parts[2] || '')}</span>`
      })
      .join('<br>')}</p>
  </details>
  <h2>Verlauf</h2>
  <details>
    <summary style="cursor: pointer; margin-bottom: 20px;">anzeigen (${
      solversData.length
    })</summary>
    <p>${(() => {
      solversData.sort((a, b) => b.total - a.total)
      return solversData
        .map((entry) => {
          const id = parseInt(entry.key.substring(8))
          const title = App.challenges.dataMap[id]?.title || '(unbekannt)'
          return `<span style="width:250px; display: inline-block;">${title.de} [${id}]</span> ${entry.total} mal von ${entry.users.size} SpielerInnen`
        })
        .join('<br>')
    })()}</p>
  </details>
  <h2>Comlink</h2>
  <details>
    <summary style="cursor: pointer; margin-bottom: 20px;">anzeigen</summary>
    <p>${comlinkLines}</p>
  </details>
  <h2 style="color: gray; display: none;">Challenge-Feedback</h2>
  <details style="display: none;">
    <summary style="cursor: pointer; margin-bottom: 20px;">anzeigen (${feedbackData.length})</summary>
    <p>${(() => {
      feedbackData.sort((a, b) => a.key.localeCompare(b.key))
      return feedbackData
        .map((entry) => {
          return `<span>${escapeHTML(entry.key)}, ${entry.users.size}</span>`
        })
        .join('<br>')
    })()}</p>
  </details>
      `
    // res.send(html)
    renderPage(App, req, res, {
      page: 'events',
      content: html,
      heading: 'Events',
    })
  })

  App.express.get('/experiments', async (req, res) => {
    if (!req.user || !App.config.editors.includes(req.user.name))
      return res.send('Zugriff nur für Editor')

    let content = ''
    const now = Date.now()

    const entries = experimentDefs.slice().sort((a, b) => {
      const nowTs = now
      // New top group: completed without results
      const aCompleted = nowTs > a.endTs
      const bCompleted = nowTs > b.endTs
      const aNoResults = aCompleted && (!a.results || !a.learning)
      const bNoResults = bCompleted && (!b.results || !b.learning)
      if (aNoResults !== bNoResults) return aNoResults ? -1 : 1

      // Status rank among the remaining: planned (0), active (1), completed with results (2)
      const ra = nowTs < a.startTs ? 0 : nowTs <= a.endTs ? 1 : 2
      const rb = nowTs < b.startTs ? 0 : nowTs <= b.endTs ? 1 : 2
      if (ra !== rb) return ra - rb

      // Within-group ordering
      if (aNoResults && bNoResults) {
        // both are completed without results: sort by time since completion DESC (longer ago higher)
        const da = nowTs - a.endTs
        const db = nowTs - b.endTs
        if (db !== da) return db - da
      } else if (ra === 0) {
        // planned: sort by time until start DESC (longer waits higher)
        const da = a.startTs - nowTs
        const db = b.startTs - nowTs
        if (db !== da) return db - da
      } else if (ra === 1) {
        // active: sort by time remaining ASC (shorter remaining higher)
        const ta = a.endTs - nowTs
        const tb = b.endTs - nowTs
        if (ta !== tb) return ta - tb
      } else {
        // completed with results: sort by endTs DESC (older further down)
        if (b.endTs !== a.endTs) return b.endTs - a.endTs
      }

      // tie-breaker: id desc (previous behavior)
      return b.id - a.id
    })

    // fetch data and preprocess
    let fromTs = Infinity
    let toTs = 0
    for (const exp of experimentDefs) {
      if (exp.results) continue
      if (exp.startTs < fromTs) fromTs = exp.startTs
      if (exp.endTs > toTs) toTs = exp.endTs
    }

    const events = await App.db.models.Event.findAll({
      where: {
        key: {
          [Op.like]: 'ex_%',
          [Op.not]: 'export_data', // really unlucky thing I learned too late that underscore is a wildcard in LIKE
        },
        createdAt: {
          [Op.between]: [new Date(fromTs - 1000), new Date(toTs + 10000)],
        },
      },
      raw: true,
    })

    content +=
      '<p style="margin-top: -24px; margin-bottom: 48px; color: gray;">Gefundene Events: ' +
      events.length +
      '</p>'

    /** @type {Map<number, typeof events>} */
    const eventsByExperiment = new Map()
    for (const ev of events) {
      const exp = parseInt(ev.key.match(/^ex_(\d+)_/)?.[1] || 'NaN')
      if (isNaN(exp)) continue
      let list = eventsByExperiment.get(exp)
      if (!list) {
        list = []
        eventsByExperiment.set(exp, list)
      }
      list.push(ev)
    }

    let stillActive = true

    for (const exp of entries) {
      if (exp.results && exp.learning && stillActive) {
        stillActive = false
        content += `<div style="text-align: center; font-size: 100px; margin-top: 300px; margin-bottom: 300px;">(❁´◡\`❁)</div>`
      }

      /** @returns {import('../../data/types.js').ExperimentResult} */
      function buildRs() {
        if (exp.results) {
          return exp.results
        }
        const __expEvents = (eventsByExperiment.get(exp.id) || []).filter(
          (
            e // check time bounds
          ) =>
            new Date(e.createdAt).getTime() >= exp.startTs &&
            new Date(e.createdAt).getTime() <= exp.endTs
        )

        const usersWhoSaw_base = /** @type {Set<number>} */ (new Set())
        const usersWhoVisit_base = /** @type {Set<number>} */ (new Set())
        const usersWhoSolve_base = /** @type {Set<number>} */ (new Set())

        const usersWhoSaw_trial = /** @type {Set<number>} */ (new Set())
        const usersWhoVisit_trial = /** @type {Set<number>} */ (new Set())
        const usersWhoSolve_trial = /** @type {Set<number>} */ (new Set())

        for (const ev of __expEvents) {
          const parts = ev.key.split('_')
          if (parts.length < 4) continue
          const variant = parts[2] // base | trial
          const action = parts[3] // show | visit | solve
          const uid = ev.userId
          if (uid == null) continue
          if (variant === 'base') {
            if (action === 'show') usersWhoSaw_base.add(uid)
            else if (action === 'visit') usersWhoVisit_base.add(uid)
            else if (action === 'solve') usersWhoSolve_base.add(uid)
          } else if (variant === 'trial') {
            if (action === 'show') usersWhoSaw_trial.add(uid)
            else if (action === 'visit') usersWhoVisit_trial.add(uid)
            else if (action === 'solve') usersWhoSolve_trial.add(uid)
          }
        }
        // only count visitors who also saw the challenge
        const visitors_base = new Set(
          [...usersWhoVisit_base].filter((uid) => usersWhoSaw_base.has(uid))
        )
        const visitors_trial = new Set(
          [...usersWhoVisit_trial].filter((uid) => usersWhoSaw_trial.has(uid))
        )

        // only include solves of users who also visited
        const solvers_base = new Set(
          [...usersWhoSolve_base].filter((uid) => usersWhoVisit_base.has(uid))
        )

        const solvers_trial = new Set(
          [...usersWhoSolve_trial].filter((uid) => usersWhoVisit_trial.has(uid))
        )

        return {
          numEvents: __expEvents.length,
          nShowBase: usersWhoSaw_base.size,
          nShowTrial: usersWhoSaw_trial.size,
          nVisitorsBase: visitors_base.size,
          nVisitorsTrial: visitors_trial.size,
          nSolversBase: solvers_base.size,
          nSolversTrial: solvers_trial.size,
        }
      }

      const rs = buildRs()

      content += `
        <h2>#${exp.id} ${
          now < exp.startTs
            ? '<span style="color: pink">(geplant)</span>'
            : now > exp.endTs
              ? `<span style="color: ${exp.results && exp.learning ? 'gray' : 'red'}">(abgeschlossen)</span>`
              : '<span style="color: yellow">(aktiv)</span>'
        }</h2>
        <p><strong>${escapeHTML(exp.description)}</strong></p>
        <p>${
          now < exp.endTs
            ? `<a href="/challenge/${exp.challenge}" target="_blank">base</a><a href="/challenge/${exp.challenge}?trial=1" target="_blank" style="margin-left: 32px;">trial</a>`
            : exp.baseImg && exp.trialImg
              ? `<a href="${exp.baseImg}" target="_blank">base</a><a href="${exp.trialImg}" target="_blank" style="margin-left: 32px;">trial</a>`
              : `<i style="background-color: darkred">keine Vorschau</i> (<a href="/challenge/${exp.challenge}" target="_blank">base</a>, <a href="/challenge/${exp.challenge}?trial=1" target="_blank">trial</a>)`
        }</p>
        <p style="color: #cacacaff">${App.moment(exp.startTs)
          .locale('de')
          .format('LLLL')} — ${App.moment(exp.endTs)
          .locale('de')
          .format('LLLL')}</p>
        `

      if (now > exp.endTs && !exp.results) {
        content += `<p style="background-color: darkred;">Bitte Ergebnis übertragen:<br><textarea style="width: 100%; height: 50px; margin-top: 12px;">${JSON.stringify(rs)}</textarea></p>`
      }

      // Gate directional color by experiment runtime (require ≥ 6 full days)
      const elapsedDays = Math.floor(
        (Math.min(now, exp.endTs) - exp.startTs) / (24 * 60 * 60 * 1000)
      )
      const allowDirColor = elapsedDays >= 6

      /**
       * Render an A/B block with base/trial lines and change line.
       *
       * @param {string} title Section header
       * @param {string} denomLabel Label after total (e.g., 'mal auf Karte angezeigt' or 'Besucher')
       * @param {string} numerLabel Label after arrow for successes (e.g., 'Besucher' or 'Löser')
       * @param {number} baseTotal Denominator for Base
       * @param {number} baseSuccess Numerator for Base
       * @param {number} trialTotal Denominator for Trial
       * @param {number} trialSuccess Numerator for Trial
       * @returns {string}
       */
      function renderABSection(
        title,
        denomLabel,
        numerLabel,
        baseTotal,
        baseSuccess,
        trialTotal,
        trialSuccess
      ) {
        const pctBase =
          baseTotal > 0 ? Math.round((100 * baseSuccess) / baseTotal) : 0
        const pctTrial =
          trialTotal > 0 ? Math.round((100 * trialSuccess) / trialTotal) : 0
        const baseRate = baseTotal > 0 ? baseSuccess / baseTotal : 0
        const trialRate = trialTotal > 0 ? trialSuccess / trialTotal : 0
        // Directional color (green if trial > base, else red) used when significance justifies color
        const dirColor =
          baseRate === 0
            ? '#ffffff'
            : trialRate > baseRate
              ? '#66bb6a'
              : '#ef5350'
        const delta = (() => {
          if (baseRate === 0) return '-'
          const change = 100 * (trialRate / baseRate - 1)
          const sign = change > 0 ? '+' : ''
          return `${sign}${change.toFixed(1)}%`
        })()
        // two-sided significance test between base and trial rates
        /** @param {number} x */
        const erf = (x) => {
          const sign = x >= 0 ? 1 : -1
          const ax = Math.abs(x)
          const a1 = 0.254829592,
            a2 = -0.284496736,
            a3 = 1.421413741,
            a4 = -1.453152027,
            a5 = 1.061405429,
            p = 0.3275911
          const t = 1 / (1 + p * ax)
          const y =
            1 -
            ((((a5 * t + a4) * t + a3) * t + a2) * t + a1) *
              t *
              Math.exp(-ax * ax)
          return sign * y
        }
        /** @param {number} x */
        const normalCdf = (x) => 0.5 * (1 + erf(x / Math.SQRT2))
        /** Inverse standard normal CDF via binary search */
        /** @param {number} p */
        const normalInv = (p) => {
          // clamp to avoid infinities
          const eps = 1e-12
          if (p <= 0) return -Infinity
          if (p >= 1) return Infinity
          let lo = -8,
            hi = 8
          for (let i = 0; i < 80; i++) {
            const mid = (lo + hi) / 2
            const c = normalCdf(mid)
            if (c < p - eps) lo = mid
            else if (c > p + eps) hi = mid
            else return mid
          }
          return (lo + hi) / 2
        }
        // Compute two-sided p-value
        let pTwoSidedStr = '-'
        /** @type {number | null} */
        let pTwoSided = null
        if (baseTotal > 0 && trialTotal > 0) {
          const n1 = baseTotal,
            n2 = trialTotal
          const x1 = baseSuccess,
            x2 = trialSuccess
          const pPool = (x1 + x2) / (n1 + n2)
          const se0 = Math.sqrt(pPool * (1 - pPool) * (1 / n1 + 1 / n2))
          if (se0 > 0) {
            const z = (trialRate - baseRate) / se0
            const p2s = 2 * (1 - normalCdf(Math.abs(z))) // two-sided p-value
            pTwoSided = p2s
            pTwoSidedStr = p2s < 0.0001 ? '< 0.0001' : p2s.toFixed(4)
          }
        }
        // Style for uplift depending on p-value; only use directional color after ≥ 6 days
        let upliftColor = 'gray'
        let upliftWeight = 'normal'
        if (pTwoSided != null && allowDirColor) {
          if (pTwoSided <= 0.05) {
            upliftColor = dirColor
            upliftWeight = 'bold'
          } else if (pTwoSided <= 0.15) {
            upliftColor = dirColor
            upliftWeight = 'normal'
          } else {
            upliftColor = 'gray'
            upliftWeight = 'normal'
          }
        } else {
          // No p-value available: show neutral gray, non-bold
          upliftColor = 'gray'
          upliftWeight = 'normal'
        }
        return `
          <div style="flex: 1 1;">
            <p style="margin-top: 12px;"><strong>${escapeHTML(title)}</strong> (${baseTotal + trialTotal})</p>
            <p>Base: ${baseTotal} ${escapeHTML(denomLabel)} ----> ${baseSuccess} ${escapeHTML(numerLabel)}, ${pctBase}%</p>
            <p>Trial: ${trialTotal} ${escapeHTML(denomLabel)} ----> ${trialSuccess} ${escapeHTML(numerLabel)}, ${pctTrial}%</p>
            <p>Uplift: <span style="font-weight: ${upliftWeight}; color: ${upliftColor}; font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;">${delta}</span></p>
            <p style="color: gray; margin-top: -12px;"><small>Signifikanz (zweiseitig): p = ${pTwoSidedStr}</small></p>
          </div>
        `
      }

      if (rs.numEvents === 0) {
        content += '<p><i>Noch keine Daten für dieses Experiment.</i></p>'
      } else {
        // SRM check (Sample Ratio Mismatch) on exposure ("show") counts, expected 50/50
        let srmPStr = '-'
        if (rs.nShowBase + rs.nShowTrial > 0) {
          const total = rs.nShowBase + rs.nShowTrial
          const expEach = total / 2
          const chi2 =
            expEach > 0
              ? (rs.nShowBase - expEach) ** 2 / expEach +
                (rs.nShowTrial - expEach) ** 2 / expEach
              : 0
          // For chi-square with df=1: CDF(x) = 2*Phi(sqrt(x)) - 1; p = 1 - CDF
          // Implement quick Phi via erf
          /** @param {number} x */
          const erf_local = (x) => {
            const sign = x >= 0 ? 1 : -1
            const ax = Math.abs(x)
            const a1 = 0.254829592,
              a2 = -0.284496736,
              a3 = 1.421413741,
              a4 = -1.453152027,
              a5 = 1.061405429,
              p = 0.3275911
            const t = 1 / (1 + p * ax)
            const y =
              1 -
              ((((a5 * t + a4) * t + a3) * t + a2) * t + a1) *
                t *
                Math.exp(-ax * ax)
            return sign * y
          }
          /** @param {number} x */
          const normalCdf_local = (x) => 0.5 * (1 + erf_local(x / Math.SQRT2))
          /** @param {number} x */
          const cdfChi2df1 = (x) =>
            x <= 0 ? 0 : 2 * normalCdf_local(Math.sqrt(x)) - 1
          const pSRM = 1 - cdfChi2df1(chi2)
          srmPStr = pSRM < 0.0001 ? '< 0.0001' : pSRM.toFixed(4)
        }
        content += `<p style="color: gray; margin-top: -8px;">${rs.numEvents} Events</span> / <small>SRM-Check base=${rs.nShowBase}, trial=${rs.nShowTrial}, p = ${srmPStr}</small></p>`

        content +=
          '<div style="display: flex; gap: 32px; flex-wrap: wrap; width: 100%;">'
        content += renderABSection(
          'CTR-Analyse',
          'mal auf Karte angezeigt',
          'Besucher',
          rs.nShowBase,
          rs.nVisitorsBase,
          rs.nShowTrial,
          rs.nVisitorsTrial
        )

        content += renderABSection(
          'Lösungs-Analyse',
          'Besucher',
          'Löser',
          rs.nVisitorsBase,
          rs.nSolversBase,
          rs.nVisitorsTrial,
          rs.nSolversTrial
        )
        content += '</div>'
      }

      if (exp.learning) {
        content += `
          <p><strong>Learning:</strong> ${escapeHTML(exp.learning)}</p>
        `
      } else if (now > exp.endTs && exp.results) {
        content += `
          <p style="background-color: darkred">Bitte Learning eintragen!</p>
        `
      }

      content += '<hr style="margin-bottom: 64px; margin-top: 52px;">'
    }

    renderPage(App, req, res, {
      page: 'experiments',
      heading: 'Experimente',
      content,
    })
  })

  const KPI_WINDOW_DAYS = 28
  const KPI_MAU_POINTS = 365 * 3 - 30

  /** @type {Map<string, number>} */
  const completedMau = new Map()

  /**
   * @param {Date} date
   */
  function kpiToDayKey(date) {
    return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`
  }

  /**
   * @param {Date} date
   * @param {number} days
   */
  function kpiAddDays(date, days) {
    return new Date(date.getFullYear(), date.getMonth(), date.getDate() + days)
  }

  /**
   * @param {Date} date
   */
  function kpiStartOfLocalDay(date) {
    return new Date(date.getFullYear(), date.getMonth(), date.getDate())
  }

  App.express.get('/kpi', async (req, res) => {
    if (!req.user || !App.config.editors.includes(req.user.name))
      return res.send('Zugriff nur für Editor')

    const today = kpiStartOfLocalDay(new Date())
    const todayKey = kpiToDayKey(today)

    /** @type {Date | null} */
    let firstMissingDay = null
    for (let offset = KPI_MAU_POINTS - 1; offset >= 1; offset--) {
      const day = kpiAddDays(today, -offset)
      if (!completedMau.has(kpiToDayKey(day))) {
        firstMissingDay = day
        break
      }
    }

    const firstTargetDay = firstMissingDay ?? today

    // Load raw rows for the needed window. One extra day on each side
    // avoids issues around timezone and day boundaries.
    const fromDate = kpiAddDays(firstTargetDay, -KPI_WINDOW_DAYS)
    const toDate = kpiAddDays(today, 2)

    const solutions = await App.db.models.Solution.findAll({
      where: {
        createdAt: {
          [Op.gte]: fromDate,
          [Op.lt]: toDate,
        },
      },
      attributes: ['createdAt', 'UserId'],
      raw: true,
    })

    /** @type {Map<string, Set<number>>} */
    const usersByDay = new Map()

    for (const obj of solutions) {
      const key = kpiToDayKey(new Date(obj.createdAt))
      let users = usersByDay.get(key)
      if (!users) {
        users = new Set()
        usersByDay.set(key, users)
      }
      users.add(obj.UserId)
    }

    /** @type {Map<number, number>} */
    const freqMap = new Map()

    /** @param {Date} date */
    function addDayUsers(date) {
      const users = usersByDay.get(kpiToDayKey(date))
      if (!users) return
      for (const userId of users) {
        freqMap.set(userId, (freqMap.get(userId) || 0) + 1)
      }
    }

    /** @param {Date} date */
    function removeDayUsers(date) {
      const users = usersByDay.get(kpiToDayKey(date))
      if (!users) return
      for (const userId of users) {
        const count = freqMap.get(userId)
        if (count === 1) {
          freqMap.delete(userId)
        } else if (count !== undefined) {
          freqMap.set(userId, count - 1)
        }
      }
    }

    // Initialize the window for firstTargetDay.
    for (let d = -(KPI_WINDOW_DAYS - 1); d <= 0; d++) {
      addDayUsers(kpiAddDays(firstTargetDay, d))
    }

    let todayMau = 0
    let currentDay = firstTargetDay
    while (true) {
      const currentDayKey = kpiToDayKey(currentDay)
      if (currentDayKey === todayKey) {
        todayMau = freqMap.size
        break
      }
      completedMau.set(currentDayKey, freqMap.size)

      const nextDay = kpiAddDays(currentDay, 1)
      removeDayUsers(kpiAddDays(currentDay, -(KPI_WINDOW_DAYS - 1)))
      addDayUsers(nextDay)
      currentDay = nextDay
    }

    /** @type {number[]} */
    const MAUs = []
    for (let offset = 0; offset < KPI_MAU_POINTS; offset++) {
      if (offset === 0) {
        MAUs.push(todayMau)
      } else {
        const value = completedMau.get(
          kpiToDayKey(kpiAddDays(today, -offset))
        )
        MAUs.push(value ?? 0)
      }
    }

    // Get the last 365 values for this year
    const thisYear = MAUs.slice(0, 365 - 30)
    thisYear.reverse()

    // Get the last 365 values for the previous year
    const previousYear = MAUs.slice(365 - 30, 365 * 2 - 30)
    previousYear.reverse()

    // Get the last 365 values for the previous previous year
    const previousPreviousYear = MAUs.slice(365 * 2 - 30, 365 * 3 - 30)
    previousPreviousYear.reverse()

    const labels = []
    let startTs = Date.now() + 30 * 86400000
    for (let i = 0; i < 365; i++) {
      labels.push(
        new Date(startTs).toLocaleDateString('de-DE', {
          day: 'numeric',
          month: 'short',
        })
      )
      startTs -= 86400000
    }
    labels.reverse()

    res.send(`
        <head>
          <title>
            Hack The Web - KPI Dashboard
          </title>
        </head>
        <div>
          <canvas id="myChart"></canvas>
        </div>
  
        <script src="/lib/chart.js"></script>
  
        <script>
          const ctx = document.getElementById('myChart');
          new Chart(ctx, {
            type: 'line',
            data: {
              labels: ${JSON.stringify(labels)},
              datasets: [{
                label: 'Dieses Jahr',
                data: ${JSON.stringify(thisYear)},
                borderWidth: 1
              },{
                label: 'Letztes Jahr',
                data: ${JSON.stringify(previousYear)},
                borderWidth: 1
              },{
                label: 'Vorletztes Jahr',
                data: ${JSON.stringify(previousPreviousYear)},
                borderWidth: 1
              }]
            },
            options: {
              plugins: {
                title: {
                  display: true,
                  text: 'KPI: Monatlich aktive NutzerInnen',
                  font: {
                    size: 32,
                  }
                } 
              },
              scales: {
                y: {
                  beginAtZero: true
                }
              }
            }
          });
        </script>
      
      `)
  })
}
