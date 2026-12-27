;(() => {
  const DATA = typeof BETTER_COMLINK === 'undefined' ? null : BETTER_COMLINK
  if (
    !DATA ||
    !Array.isArray(DATA.hints) ||
    DATA.hints.length === 0 ||
    document.getElementById('better-comlink')
  ) {
    return
  }

  // Do not show help on the post-solve screen
  if (document.getElementById('continue-button')) {
    return
  }

  const url = new URL(window.location.href)
  const pathParts = url.pathname.split('/').filter(Boolean)
  const challengeId = parseInt(pathParts[pathParts.length - 1])
  const STORE_KEY = Number.isFinite(challengeId)
    ? `better_comlink_${challengeId}`
    : 'better_comlink'
  const EVENT_CHALLENGE_KEY = Number.isFinite(challengeId)
    ? challengeId
    : 'unknown'

  let maxOpened = loadMaxOpened()
  let overlay = null
  let openedLevel = null
  let previousBodyOverflow = ''

  inject()
  const container = document.getElementById('better-comlink')
  const header = document.getElementById('better-comlink-header')
  const body = document.getElementById('better-comlink-body')
  const characterEl = document.getElementById('better-comlink-character')
  const buttonsEl = document.getElementById('better-comlink-buttons')

  characterEl.textContent = 'Hinweise'
  renderButtons()

  function inject() {
    const root = document.createElement('div')
    root.id = 'better-comlink-root'
    root.innerHTML = `
      <section id="better-comlink" aria-label="COM-LINK">
        <button
          type="button"
          id="better-comlink-header"
          class="bc-header"
          aria-expanded="false"
          aria-controls="better-comlink-body"
          aria-label="COM-LINK umschalten"
        >
          <span class="bc-led" aria-hidden="true"></span>
          <span class="bc-title">
            COM-LINK&nbsp;&nbsp;<span id="better-comlink-character" class="bc-character"></span>
          </span>
          <svg class="bc-toggle" aria-hidden="true" viewBox="0 0 24 24" focusable="false">
            <line x1="12" y1="5" x2="12" y2="19" stroke-linecap="round" stroke="currentColor" />
            <line x1="5" y1="12" x2="19" y2="12" stroke-linecap="round" stroke="currentColor" />
          </svg>
        </button>

        <div
          id="better-comlink-body"
          class="bc-body"
          role="region"
          aria-label="Hinweise"
          aria-hidden="true"
          inert
        >
          <div
            class="bc-buttons"
            id="better-comlink-buttons"
            role="group"
            aria-label="Hinweise"
          ></div>
        </div>
      </section>
    `
    document.body.appendChild(root)
  }

  function renderButtons() {
    buttonsEl.textContent = ''

    DATA.hints.forEach((hint) => {
      const level = hint.level
      const unlocked = level <= maxOpened + 1

      const btn = document.createElement('button')
      btn.type = 'button'
      btn.className = 'bc-btn'
      btn.dataset.level = String(level)
      btn.disabled = !unlocked
      btn.textContent = String(level)
      btn.setAttribute('aria-label', hint.title || `Hinweis ${level}`)
      btn.addEventListener('click', () => openHint(hint))
      buttonsEl.appendChild(btn)
    })
  }

  function openHint(hint) {
    if (overlay || hint.level > maxOpened + 1) {
      return
    }

    trackEvent(`hint_open_${hint.level}`)
    openModal(hint)
  }

  function trackEvent(action) {
    fetch(
      `/api/event?key=${encodeURIComponent(
        `better_comlink_${EVENT_CHALLENGE_KEY}_${action}`
      )}`
    ).catch(() => {})
  }

  function openModal(hint) {
    openedLevel = hint.level
    previousBodyOverflow = document.body.style.overflow

    overlay = document.createElement('div')
    overlay.id = 'better-comlink-overlay'
    overlay.innerHTML = `
      <div
        class="bc-modal-card"
        role="dialog"
        aria-modal="true"
        aria-labelledby="bc-modal-title"
        tabindex="-1"
      >
        <h3 id="bc-modal-title" class="bc-modal-title"></h3>
        <div id="bc-modal-body" class="bc-modal-body"></div>
        <div class="bc-modal-footer">
          <button type="button" class="bc-action-btn">OK</button>
        </div>
      </div>
    `
    document.body.appendChild(overlay)
    document.body.style.overflow = 'hidden'

    const card = overlay.querySelector('.bc-modal-card')
    const titleEl = overlay.querySelector('.bc-modal-title')
    const bodyEl = overlay.querySelector('.bc-modal-body')
    const okBtn = overlay.querySelector('.bc-action-btn')

    titleEl.textContent = hint.title || ''
    renderBlocks(bodyEl, hint.blocks || [])

    okBtn.addEventListener('click', closeModal)
    document.addEventListener('keydown', onModalKeyDown)

    card.focus()
  }

  function onModalKeyDown(event) {
    if (event.key === 'Escape') {
      event.preventDefault()
      closeModal()
    }
  }

  function renderBlocks(containerEl, blocks) {
    blocks.forEach((block) => {
      if (block.type === 'text') {
        const p = document.createElement('p')
        p.textContent = block.text
        containerEl.appendChild(p)
      } else if (block.type === 'html') {
        const div = document.createElement('div')
        div.className = 'bc-modal-html'
        div.innerHTML = block.html
        containerEl.appendChild(div)
      }
    })
  }

  function closeModal() {
    if (!overlay) {
      return
    }

    overlay.remove()
    overlay = null
    document.removeEventListener('keydown', onModalKeyDown)
    document.body.style.overflow = previousBodyOverflow
    previousBodyOverflow = ''

    const level = openedLevel
    openedLevel = null

    if (level !== null && level > maxOpened) {
      maxOpened = level
      saveProgress()
      renderButtons()
    }

    const trigger =
      level !== null
        ? buttonsEl.querySelector(`.bc-btn[data-level="${level}"]`)
        : null
    if (trigger && typeof trigger.focus === 'function') {
      trigger.focus()
    } else if (typeof header.focus === 'function') {
      header.focus()
    }
  }

  function loadMaxOpened() {
    try {
      const raw = sessionStorage.getItem(STORE_KEY)
      if (!raw) {
        return 0
      }

      const saved = JSON.parse(raw)
      const value = Number(saved?.maxOpened)
      if (!Number.isInteger(value) || value < 0) {
        return 0
      }

      return Math.min(value, DATA.hints.length)
    } catch (e) {
      return 0
    }
  }

  function saveProgress() {
    try {
      sessionStorage.setItem(STORE_KEY, JSON.stringify({ maxOpened }))
    } catch (e) {
      // ignore quota / access errors
    }
  }

  function setExpanded(expanded) {
    container.classList.toggle('expanded', expanded)
    header.setAttribute('aria-expanded', String(expanded))
    body.setAttribute('aria-hidden', String(!expanded))

    if (expanded) {
      body.removeAttribute('inert')
    } else {
      body.setAttribute('inert', '')
    }
  }

  header.addEventListener('click', () => {
    const isExpanded = header.getAttribute('aria-expanded') === 'true'
    setExpanded(!isExpanded)

    if (!isExpanded) {
      trackEvent('panel_open')
    }
  })
})()
