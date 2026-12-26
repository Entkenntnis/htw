;(function () {
  const de = (typeof lng !== 'undefined' ? lng : 'de') == 'de'

  const W = 3
  const H = 3
  const WALLS = new Set([0, 8])
  const TOTAL_FREE = W * H - WALLS.size
  const START_CELL = 1
  const SECOND_CELL = 2

  const DIRS = {
    U: { dx: 0, dy: -1 },
    D: { dx: 0, dy: 1 },
    L: { dx: -1, dy: 0 },
    R: { dx: 1, dy: 0 },
  }

  const texts = de
    ? {
        welcomeTitle: 'Willkommen bei Mortal Coil!',
        welcome:
          'Lerne die Regeln dieses Rätseln in drei einfachen Schritten kennen.',
        start: 'Tutorial starten',
        step1Title: '1. Startpunkt wählen',
        step1:
          'Beispiel: Klicke auf das pulsierende Feld. In den Leveln wählst du den Startpunkt selbst. Jedes freie Feld ist möglich.',
        step1Wrong: 'Klicke zuerst auf das markierte Startfeld.',
        step2Title: '2. Gleiten bis zum Hindernis',
        step2:
          'Klicke rechts in dieselbe Zeile. Dein Faden gleitet, bis er anstößt.',
        step2Wrong:
          'Klicke auf das markierte Feld rechts neben deinem Faden.',
        step3Title: '3. Alle Felder besuchen',
        step3:
          'Jetzt du: Klicke in dieselbe Zeile oder Spalte und besuche alle freien Felder.',
        lineWrong: 'Klicke in dieselbe Zeile oder Spalte wie dein Faden.',
        blocked:
          'In diese Richtung ist kein Platz mehr – probier eine andere.',
        stuck: 'Festgefahren! Schließe das Tutorial und öffne es erneut.',
        counter: (visited, total) =>
          `${visited} von ${total} Feldern besucht`,
        doneTitle: 'Geschafft!',
        done: 'Du kennst jetzt die Regeln: Startpunkt wählen, in eine Richtung gleiten lassen und alle freien Felder besuchen.',
        skip: 'Überspringen',
        play: 'Jetzt Level 0 spielen',
        wall: 'Wand',
        empty: 'frei',
        visited: 'besucht',
        current: 'dein Faden',
        target: 'markiertes Feld',
        hint: 'mögliches Ziel',
        boardLabel: 'Tutorial-Spielfeld',
      }
    : {
        welcomeTitle: 'Welcome to Mortal Coil',
        welcome:
          'Learn the rules of this puzzle in three simple steps.',
        start: 'Start tutorial',
        step1Title: '1. Choose a start',
        step1:
          'Example: click the pulsing cell. In the levels you choose the start yourself. Any free cell works.',
        step1Wrong: 'First click the marked start cell.',
        step2Title: '2. Glide until you hit something',
        step2:
          'Click to the right in the same row. Your coil glides until it hits a wall or itself.',
        step2Wrong: 'Click the marked cell to the right of your coil.',
        step3Title: '3. Visit every cell',
        step3:
          'Your turn: click in the same row or column and visit all free cells.',
        lineWrong: 'Click in the same row or column as your coil.',
        blocked:
          'There is no space left in that direction – try another one.',
        stuck:
          'Stuck! Close the tutorial and open it again to try once more.',
        counter: (visited, total) => `${visited} of ${total} cells visited`,
        doneTitle: 'Nice!',
        done: 'You know the rules now: choose a start, glide in a direction and visit every free cell.',
        skip: 'Skip',
        play: 'Play level 0 now',
        wall: 'wall',
        empty: 'free',
        visited: 'visited',
        current: 'your coil',
        target: 'marked cell',
        hint: 'possible target',
        boardLabel: 'Tutorial board',
      }

  let visited = new Set()
  let cur = -1
  let step = 1
  let feedback = ''

  let overlay = null
  let card = null
  let cells = []
  let titleEl = null
  let instructionEl = null
  let feedbackEl = null
  let counterEl = null
  let skipBtn = null
  let playBtn = null
  let lastFocus = null
  let previousOverflow = ''

  function cellX(i) {
    return i % W
  }

  function cellY(i) {
    return Math.floor(i / W)
  }

  function pathFor(dir) {
    if (cur < 0) return []
    const d = DIRS[dir]
    let x = cellX(cur) + d.dx
    let y = cellY(cur) + d.dy
    const path = []
    while (x >= 0 && x < W && y >= 0 && y < H) {
      const i = y * W + x
      if (WALLS.has(i) || visited.has(i)) break
      path.push(i)
      x += d.dx
      y += d.dy
    }
    return path
  }

  function slide(dir) {
    const path = pathFor(dir)
    if (path.length === 0) return false
    for (const i of path) visited.add(i)
    cur = path[path.length - 1]
    return true
  }

  function directionTo(index) {
    if (cur < 0 || index === cur) return null
    const x = cellX(index)
    const y = cellY(index)
    const cx = cellX(cur)
    const cy = cellY(cur)
    if (x === cx && y !== cy) return y < cy ? 'U' : 'D'
    if (y === cy && x !== cx) return x < cx ? 'L' : 'R'
    return null
  }

  function getHints() {
    const hints = new Set()
    if (step === 1) {
      hints.add(START_CELL)
    } else if (step === 2) {
      hints.add(SECOND_CELL)
    } else if (step === 3) {
      for (const dir of Object.keys(DIRS)) {
        for (const i of pathFor(dir)) hints.add(i)
      }
    }
    return hints
  }

  function hasAnyMove() {
    return Object.keys(DIRS).some((dir) => pathFor(dir).length > 0)
  }

  function cellLabel(i, hints) {
    if (WALLS.has(i)) return texts.wall
    if (i === cur) return texts.current
    if (visited.has(i)) return texts.visited
    if (hints.has(i)) {
      return step === 3 ? texts.hint : texts.target
    }
    return texts.empty
  }

  function render() {
    if (!overlay) return

    const hints = getHints()

    const isWelcome = step === 0

    if (isWelcome) {
      titleEl.textContent = texts.welcomeTitle
      instructionEl.textContent = texts.welcome
      counterEl.textContent = ''
    } else if (step === 4) {
      titleEl.textContent = texts.doneTitle
      instructionEl.textContent = texts.done
      counterEl.textContent = ''
    } else {
      titleEl.textContent =
        step === 1
          ? texts.step1Title
          : step === 2
            ? texts.step2Title
            : texts.step3Title
      instructionEl.textContent =
        step === 1 ? texts.step1 : step === 2 ? texts.step2 : texts.step3
      counterEl.textContent =
        step === 1 ? '' : texts.counter(visited.size, TOTAL_FREE)
    }

    feedbackEl.textContent = feedback

    overlay.querySelector('.mc-tut-main').classList.toggle(
      'mc-tut-welcome',
      isWelcome
    )
    overlay.querySelector('#mc-tut-board').style.display = isWelcome
      ? 'none'
      : ''
    playBtn.textContent = isWelcome ? texts.start : texts.play
    skipBtn.style.display = step === 4 ? 'none' : ''
    playBtn.style.display = isWelcome || step === 4 ? '' : 'none'

    for (let i = 0; i < cells.length; i++) {
      const cell = cells[i]
      const isWall = WALLS.has(i)
      const isVisited = visited.has(i)
      const isCurrent = i === cur
      const isHint = hints.has(i) && !isWall && !isVisited

      cell.classList.toggle('mc-tut-wall', isWall)
      cell.classList.toggle('mc-tut-visited', isVisited && !isWall)
      cell.classList.toggle('mc-tut-current', isCurrent)
      cell.classList.toggle(
        'mc-tut-target',
        isHint && (step === 1 || step === 2)
      )
      cell.classList.toggle('mc-tut-hint', isHint && step === 3)
      cell.setAttribute('aria-label', cellLabel(i, hints))
      if (step === 4) {
        cell.setAttribute('aria-disabled', 'true')
      } else {
        cell.removeAttribute('aria-disabled')
      }
    }
  }

  function onCellClick(index) {
    if (step === 0 || step === 4) return

    if (step === 1) {
      if (index === START_CELL) {
        visited = new Set([START_CELL])
        cur = START_CELL
        step = 2
        feedback = ''
      } else {
        feedback = texts.step1Wrong
      }
      render()
      return
    }

    if (step === 2) {
      if (index === SECOND_CELL && slide('R')) {
        step = 3
        feedback = ''
      } else {
        feedback = texts.step2Wrong
      }
      render()
      return
    }

    if (step === 3) {
      const dir = directionTo(index)
      if (!dir) {
        feedback = texts.lineWrong
        render()
        return
      }
      if (!slide(dir)) {
        feedback = texts.blocked
        render()
        return
      }
      feedback = ''
      if (visited.size === TOTAL_FREE) {
        step = 4
      } else if (!hasAnyMove()) {
        feedback = texts.stuck
      }
      render()
    }
  }

  function trapFocus(event) {
    if (!overlay) return
    const focusable = [...overlay.querySelectorAll('button')].filter(
      (el) => el.offsetParent !== null && !el.disabled
    )
    if (focusable.length === 0) return
    const first = focusable[0]
    const last = focusable[focusable.length - 1]
    const active = document.activeElement
    if (event.shiftKey && (active === first || !overlay.contains(active))) {
      event.preventDefault()
      last.focus()
    } else if (!event.shiftKey && (active === last || !overlay.contains(active))) {
      event.preventDefault()
      first.focus()
    }
  }

  function onOverlayKeyDown(event) {
    if (event.key === 'Escape') {
      event.preventDefault()
      closeTutorial()
      return
    }
    if (event.key === 'Tab') {
      trapFocus(event)
    }
    if (
      ['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(
        event.key
      ) ||
      ['Backspace', 'z', 'w', 'a', 's', 'd'].includes(event.key)
    ) {
      event.preventDefault()
    }
    event.stopPropagation()
  }

  function closeTutorial() {
    if (!overlay) return
    overlay.remove()
    overlay = null
    document.body.style.overflow = previousOverflow
    if (lastFocus && typeof lastFocus.focus === 'function') {
      lastFocus.focus()
    }
    lastFocus = null
  }

  function openTutorial() {
    if (overlay) return
    if (typeof level !== 'undefined' && Number(level) !== 0) return

    lastFocus = document.activeElement
    previousOverflow = document.body.style.overflow
    visited = new Set()
    cur = -1
    step = 0
    feedback = ''

    overlay = document.createElement('div')
    overlay.id = 'coil-tutorial-overlay'
    overlay.className = 'mc-tut-overlay'
    overlay.innerHTML = `
      <div class="mc-tut-card" role="dialog" aria-modal="true" aria-labelledby="mc-tut-title" tabindex="-1">
        <h3 id="mc-tut-title" class="mc-tut-title"></h3>
        <div class="mc-tut-main">
          <div class="mc-tut-board" id="mc-tut-board" role="group" aria-label="${texts.boardLabel}"></div>
          <div class="mc-tut-side">
            <p class="mc-tut-instruction" id="mc-tut-instruction"></p>
            <p class="mc-tut-feedback" id="mc-tut-feedback" aria-live="polite"></p>
            <p class="mc-tut-counter" id="mc-tut-counter"></p>
          </div>
        </div>
        <div class="mc-tut-footer">
          <button type="button" class="btn btn-sm btn-outline-light" id="mc-tut-skip"></button>
          <button type="button" class="btn btn-sm btn-success" id="mc-tut-play"></button>
        </div>
      </div>`

    card = overlay.querySelector('.mc-tut-card')
    titleEl = overlay.querySelector('#mc-tut-title')
    instructionEl = overlay.querySelector('#mc-tut-instruction')
    feedbackEl = overlay.querySelector('#mc-tut-feedback')
    counterEl = overlay.querySelector('#mc-tut-counter')
    skipBtn = overlay.querySelector('#mc-tut-skip')
    playBtn = overlay.querySelector('#mc-tut-play')

    skipBtn.textContent = texts.skip
    playBtn.textContent = texts.play

    const board = overlay.querySelector('#mc-tut-board')
    cells = []
    for (let i = 0; i < W * H; i++) {
      const cell = document.createElement('button')
      cell.type = 'button'
      cell.className = 'mc-tut-cell'
      cell.addEventListener('click', () => onCellClick(i))
      board.appendChild(cell)
      cells.push(cell)
    }

    skipBtn.addEventListener('click', closeTutorial)
    playBtn.addEventListener('click', () => {
      if (step === 0) {
        step = 1
        render()
        const focusable = overlay.querySelector('.mc-tut-target') || card
        focusable.focus()
        return
      }
      closeTutorial()
    })
    overlay.addEventListener('keydown', onOverlayKeyDown)

    document.body.appendChild(overlay)
    document.body.style.overflow = 'hidden'
    render()

    const focusable = overlay.querySelector('.mc-tut-target') || playBtn
    focusable.focus()
  }

  function init() {
    const help = document.getElementById('coil-tutorial-open')
    if (help) {
      help.addEventListener('click', (event) => {
        event.preventDefault()
        openTutorial()
      })
    }

    const currentLevel = typeof level !== 'undefined' ? Number(level) : -1
    const explicitLevel =
      typeof levelExplicit !== 'undefined' && Boolean(levelExplicit)
    const autoOpenDisabled =
      typeof disableTutorialAutoOpen !== 'undefined' &&
      Boolean(disableTutorialAutoOpen)
    if (currentLevel === 0 && !explicitLevel && !autoOpenDisabled) {
      openTutorial()
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init)
  } else {
    init()
  }
})()
