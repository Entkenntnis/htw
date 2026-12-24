;(function () {
  const W = width
  const H = height
  const N = W * H
  const de = lng == 'de'
  const zoomable = level >= 30
  const STEP = { U: -W, D: W, L: -1, R: 1 }
  const DX = { U: 0, D: 0, L: -1, R: 1 }
  const DY = { U: -1, D: 1, L: 0, R: 0 }
  const SUGGESTION_CELL_BUDGET = 2000000

  const wall = new Uint8Array(N)
  {
    const bin = atob(boardPacked)
    for (let i = 0; i < N; i++) {
      if (bin.charCodeAt(i >> 3) & (0x80 >> (i & 7))) wall[i] = 1
    }
  }

  const blk = new Uint8Array(N)
  const deg = new Uint8Array(N)
  const deg1 = new Set()
  const previewMark = new Uint8Array(N)
  const floodMark = new Uint32Array(N)
  const floodStack = new Int32Array(N)
  const cellHistory = new Map()
  let floodGen = 0
  let previewCells = []
  let previewPath = ''
  let unvisited = 0
  let startIdx = -1
  let cur = -1
  let path = ''
  let ops = []
  let won = false

  function adjust(j, delta) {
    if (blk[j]) return
    deg[j] += delta
    if (deg[j] === 1) deg1.add(j)
    else deg1.delete(j)
  }

  function block(i) {
    blk[i] = 1
    deg1.delete(i)
    const x = i % W
    if (i >= W) adjust(i - W, -1)
    if (i < N - W) adjust(i + W, -1)
    if (x > 0) adjust(i - 1, -1)
    if (x < W - 1) adjust(i + 1, -1)
  }

  function unblock(i) {
    blk[i] = 0
    const x = i % W
    let d = 0
    if (i >= W && !blk[i - W]) {
      d++
      adjust(i - W, 1)
    }
    if (i < N - W && !blk[i + W]) {
      d++
      adjust(i + W, 1)
    }
    if (x > 0 && !blk[i - 1]) {
      d++
      adjust(i - 1, 1)
    }
    if (x < W - 1 && !blk[i + 1]) {
      d++
      adjust(i + 1, 1)
    }
    deg[i] = d
    if (d === 1) deg1.add(i)
    else deg1.delete(i)
  }

  function openNeighbors(i) {
    const res = []
    const x = i % W
    if (i >= W && !blk[i - W]) res.push(i - W)
    if (x < W - 1 && !blk[i + 1]) res.push(i + 1)
    if (i < N - W && !blk[i + W]) res.push(i + W)
    if (x > 0 && !blk[i - 1]) res.push(i - 1)
    return res
  }

  function openDirs(i) {
    const res = []
    const x = i % W
    if (i >= W && !blk[i - W]) res.push('U')
    if (x < W - 1 && !blk[i + 1]) res.push('R')
    if (i < N - W && !blk[i + W]) res.push('D')
    if (x > 0 && !blk[i - 1]) res.push('L')
    return res
  }

  function slideLength(from, dir) {
    const dx = DX[dir]
    const dy = DY[dir]
    let x = (from % W) + dx
    let y = ((from / W) | 0) + dy
    let n = 0
    while (x >= 0 && x < W && y >= 0 && y < H && !blk[y * W + x]) {
      n++
      x += dx
      y += dy
    }
    return n
  }

  function deadEnds(pos) {
    const adj = openNeighbors(pos)
    let count = deg1.size
    let at = -1
    for (const j of adj) {
      if (deg[j] === 1) count--
      else if (deg[j] === 0) {
        count++
        at = j
      }
    }
    if (count === 1 && at < 0) {
      for (const j of deg1) {
        if (!adj.includes(j)) {
          at = j
          break
        }
      }
    }
    return { count, at }
  }

  function floodCount(from) {
    floodGen++
    let sp = 0
    let count = 0
    floodStack[sp++] = from
    floodMark[from] = floodGen
    while (sp > 0) {
      const i = floodStack[--sp]
      count++
      const x = i % W
      let j = i - W
      if (i >= W && !blk[j] && floodMark[j] !== floodGen) {
        floodMark[j] = floodGen
        floodStack[sp++] = j
      }
      j = i + W
      if (i < N - W && !blk[j] && floodMark[j] !== floodGen) {
        floodMark[j] = floodGen
        floodStack[sp++] = j
      }
      j = i - 1
      if (x > 0 && !blk[j] && floodMark[j] !== floodGen) {
        floodMark[j] = floodGen
        floodStack[sp++] = j
      }
      j = i + 1
      if (x < W - 1 && !blk[j] && floodMark[j] !== floodGen) {
        floodMark[j] = floodGen
        floodStack[sp++] = j
      }
    }
    return count
  }

  const frame = document.getElementById('coilgame')
  const canvas = document.getElementById('coilcanvas')
  const ctx = canvas.getContext('2d')
  const overview = document.createElement('canvas')
  overview.width = W
  overview.height = H
  const octx = overview.getContext('2d')
  const overviewImg = octx.createImageData(W, H)
  const px = new Uint32Array(overviewImg.data.buffer)
  let dirtyX0 = 0
  let dirtyY0 = 0
  let dirtyX1 = W - 1
  let dirtyY1 = H - 1

  function rgb(r, g, b) {
    return ((255 << 24) | (b << 16) | (g << 8) | r) >>> 0
  }
  const COLOR_EMPTY = rgb(207, 207, 207)
  const COLOR_WALL = rgb(31, 154, 26)
  const COLOR_VISITED = rgb(158, 219, 170)
  const COLOR_PREVIEW = rgb(218, 182, 206)
  const COLOR_PREVIEW_NH = rgb(218, 212, 182)

  function cellColor(i) {
    if (wall[i]) return COLOR_WALL
    if (blk[i]) return COLOR_VISITED
    if (previewMark[i] === 1) return COLOR_PREVIEW
    if (previewMark[i] === 2) return COLOR_PREVIEW_NH
    return COLOR_EMPTY
  }

  const TILE = 32
  const TEXTURE_MIN_CELL = 1
  const DIRECT_MIN_DEVICE_CELL = 24
  const TILE_SIZES = [3, 4, 5, 6, 7, 8, 10, 12, 14, 16, 20, 24]
  const TILE_PIXEL_BUDGET = 8000000
  const TILE_FRAME_BUDGET_MS = 10
  const tilesX = Math.ceil(W / TILE)
  const tilesY = Math.ceil(H / TILE)
  const tileVersion = new Uint32Array(tilesX * tilesY)
  const tileCache = new Map()
  let tileEpoch = 0
  let tilePixels = 0

  function paint(i) {
    px[i] = cellColor(i)
    const x = i % W
    const y = (i / W) | 0
    tileVersion[((y / TILE) | 0) * tilesX + ((x / TILE) | 0)]++
    if (dirtyX0 > dirtyX1) {
      dirtyX0 = dirtyX1 = x
      dirtyY0 = dirtyY1 = y
    } else {
      if (x < dirtyX0) dirtyX0 = x
      if (x > dirtyX1) dirtyX1 = x
      if (y < dirtyY0) dirtyY0 = y
      if (y > dirtyY1) dirtyY1 = y
    }
    requestDraw()
  }

  function paintAll() {
    for (let i = 0; i < N; i++) px[i] = cellColor(i)
    tileEpoch++
    dirtyX0 = 0
    dirtyY0 = 0
    dirtyX1 = W - 1
    dirtyY1 = H - 1
    requestDraw()
  }

  function flushOverview() {
    if (dirtyX0 > dirtyX1) return
    octx.putImageData(
      overviewImg,
      0,
      0,
      dirtyX0,
      dirtyY0,
      dirtyX1 - dirtyX0 + 1,
      dirtyY1 - dirtyY0 + 1
    )
    dirtyX0 = W
    dirtyX1 = -1
  }

  const spriteNames = [
    'empty',
    'blocked',
    'visited',
    'preview',
    'preview-not-history',
    'player',
  ]
  const spriteImgs = {}
  let spritesLoaded = 0
  for (const name of spriteNames) {
    const img = new Image()
    img.onload = () => {
      spritesLoaded++
      requestDraw()
    }
    img.src = '/mortal-coil/' + name + '.svg'
    spriteImgs[name] = img
  }
  const spriteCache = new Map()

  function sprites(size) {
    const cached = spriteCache.get(size)
    if (cached) return cached
    function make(layers) {
      const c = document.createElement('canvas')
      c.width = c.height = size
      const g = c.getContext('2d')
      for (const name of layers) g.drawImage(spriteImgs[name], 0, 0, size, size)
      return c
    }
    const player = make(['empty', 'visited'])
    const p = size * 0.6
    player
      .getContext('2d')
      .drawImage(spriteImgs.player, (size - p) / 2, (size - p) / 2, p, p)
    const set = {
      empty: make(['empty']),
      blocked: make(['blocked']),
      visited: make(['empty', 'visited']),
      preview: make(['empty', 'preview']),
      previewNH: make(['empty', 'preview-not-history']),
      player,
    }
    if (spriteCache.size >= 4)
      spriteCache.delete(spriteCache.keys().next().value)
    spriteCache.set(size, set)
    return set
  }

  function cellSprite(s, i) {
    if (wall[i]) return s.blocked
    if (blk[i]) return s.visited
    if (previewMark[i] === 1) return s.preview
    if (previewMark[i] === 2) return s.previewNH
    return s.empty
  }

  let cw = 0
  let ch = 0
  let dpr = 1
  let fit = 0
  let cell = 0
  let offX = 0
  let offY = 0
  let resetZoom = true

  function maxCell() {
    return zoomable ? Math.max(fit * 10, 40) : fit
  }

  function clampView() {
    if (cell < fit) cell = fit
    if (cell > maxCell()) cell = maxCell()
    const bw = W * cell
    const bh = H * cell
    if (bw <= cw) offX = (cw - bw) / 2
    else offX = Math.min(0, Math.max(cw - bw, offX))
    if (bh <= ch) offY = (ch - bh) / 2
    else offY = Math.min(0, Math.max(ch - bh, offY))
  }

  function resize() {
    cw = frame.clientWidth
    ch = frame.clientHeight
    if (!cw || !ch) return
    dpr = window.devicePixelRatio || 1
    canvas.width = Math.round(cw * dpr)
    canvas.height = Math.round(ch * dpr)
    canvas.style.width = cw + 'px'
    canvas.style.height = ch + 'px'
    const centerX = fit ? (cw / 2 - offX) / cell : W / 2
    const centerY = fit ? (ch / 2 - offY) / cell : H / 2
    const rel = resetZoom || !fit ? 1 : cell / fit
    resetZoom = false
    fit = Math.min(cw / W, ch / H)
    cell = fit * rel
    offX = cw / 2 - centerX * cell
    offY = ch / 2 - centerY * cell
    clampView()
    requestDraw()
  }

  function zoomAt(mx, my, factor) {
    const old = cell
    cell = Math.min(maxCell(), Math.max(fit, cell * factor))
    offX = mx - (mx - offX) * (cell / old)
    offY = my - (my - offY) * (cell / old)
    clampView()
    requestDraw()
  }

  function followPlayer() {
    if (cur < 0) return
    const x = ((cur % W) + 0.5) * cell + offX
    const y = (((cur / W) | 0) + 0.5) * cell + offY
    const margin = Math.min(cell * 2, cw / 4, ch / 4)
    if (x < margin || x > cw - margin || y < margin || y > ch - margin) {
      offX = cw / 2 - ((cur % W) + 0.5) * cell
      offY = ch / 2 - (((cur / W) | 0) + 0.5) * cell
      clampView()
      requestDraw()
    }
  }

  let drawPending = false
  function requestDraw() {
    if (drawPending) return
    drawPending = true
    requestAnimationFrame(draw)
  }

  function draw() {
    drawPending = false
    if (!cw || !ch) return
    flushOverview()
    ctx.setTransform(1, 0, 0, 1, 0, 0)
    ctx.fillStyle = '#666666'
    ctx.fillRect(0, 0, canvas.width, canvas.height)
    const textured =
      cell >= TEXTURE_MIN_CELL && spritesLoaded === spriteNames.length
    if (!textured) drawOverview()
    else if (cell * dpr >= DIRECT_MIN_DEVICE_CELL) drawCells()
    else drawTiles()
  }

  function drawCells() {
    ctx.imageSmoothingEnabled = true
    const s = sprites(Math.ceil(cell * dpr))
    const c0 = Math.max(0, Math.floor(-offX / cell))
    const c1 = Math.min(W - 1, Math.floor((cw - offX) / cell))
    const r0 = Math.max(0, Math.floor(-offY / cell))
    const r1 = Math.min(H - 1, Math.floor((ch - offY) / cell))
    for (let r = r0; r <= r1; r++) {
      const y0 = Math.round((offY + r * cell) * dpr)
      const y1 = Math.round((offY + (r + 1) * cell) * dpr)
      for (let c = c0; c <= c1; c++) {
        const i = r * W + c
        const sprite = i === cur ? s.player : cellSprite(s, i)
        const x0 = Math.round((offX + c * cell) * dpr)
        const x1 = Math.round((offX + (c + 1) * cell) * dpr)
        ctx.drawImage(sprite, x0, y0, x1 - x0, y1 - y0)
      }
    }
  }

  function renderTile(tx, ty, size, old) {
    const cols = Math.min(TILE, W - tx * TILE)
    const rows = Math.min(TILE, H - ty * TILE)
    let c = old
    if (!c || c.width !== cols * size || c.height !== rows * size) {
      c = document.createElement('canvas')
      c.width = cols * size
      c.height = rows * size
    }
    const g = c.getContext('2d')
    if (c === old) g.clearRect(0, 0, c.width, c.height)
    const s = sprites(size)
    for (let r = 0; r < rows; r++) {
      const base = (ty * TILE + r) * W + tx * TILE
      for (let col = 0; col < cols; col++) {
        g.drawImage(cellSprite(s, base + col), col * size, r * size)
      }
    }
    return c
  }

  function tileKey(size, t) {
    return size * tilesX * tilesY + t
  }

  function storeTile(key, entry) {
    const prev = tileCache.get(key)
    if (prev) {
      tileCache.delete(key)
      tilePixels -= prev.canvas.width * prev.canvas.height
    }
    tileCache.set(key, entry)
    tilePixels += entry.canvas.width * entry.canvas.height
    while (tilePixels > TILE_PIXEL_BUDGET && tileCache.size > 1) {
      const [oldKey, oldEntry] = tileCache.entries().next().value
      tileCache.delete(oldKey)
      tilePixels -= oldEntry.canvas.width * oldEntry.canvas.height
    }
  }

  function drawTiles() {
    const devCell = cell * dpr
    const size =
      TILE_SIZES.find((v) => v >= devCell) ?? TILE_SIZES[TILE_SIZES.length - 1]
    const span = TILE * cell
    const tx0 = Math.max(0, Math.floor(-offX / span))
    const tx1 = Math.min(tilesX - 1, Math.floor((cw - offX) / span))
    const ty0 = Math.max(0, Math.floor(-offY / span))
    const ty1 = Math.min(tilesY - 1, Math.floor((ch - offY) / span))
    const deadline = performance.now() + TILE_FRAME_BUDGET_MS
    let incomplete = false
    ctx.imageSmoothingEnabled = true
    for (let ty = ty0; ty <= ty1; ty++) {
      const rows = Math.min(TILE, H - ty * TILE)
      const y0 = Math.round((offY + ty * span) * dpr)
      const y1 = Math.round((offY + (ty * TILE + rows) * cell) * dpr)
      for (let tx = tx0; tx <= tx1; tx++) {
        const cols = Math.min(TILE, W - tx * TILE)
        const x0 = Math.round((offX + tx * span) * dpr)
        const x1 = Math.round((offX + (tx * TILE + cols) * cell) * dpr)
        const t = ty * tilesX + tx
        const key = tileKey(size, t)
        let entry = tileCache.get(key)
        const fresh =
          entry && entry.version === tileVersion[t] && entry.epoch === tileEpoch
        if (!fresh) {
          if (performance.now() < deadline) {
            entry = {
              canvas: renderTile(tx, ty, size, entry && entry.canvas),
              version: tileVersion[t],
              epoch: tileEpoch,
            }
            storeTile(key, entry)
          } else {
            incomplete = true
            entry = fallbackTile(t, size)
          }
        } else {
          tileCache.delete(key)
          tileCache.set(key, entry)
        }
        if (entry) {
          ctx.drawImage(entry.canvas, x0, y0, x1 - x0, y1 - y0)
        } else {
          ctx.imageSmoothingEnabled = false
          ctx.drawImage(
            overview,
            tx * TILE,
            ty * TILE,
            cols,
            rows,
            x0,
            y0,
            x1 - x0,
            y1 - y0
          )
          ctx.imageSmoothingEnabled = true
        }
      }
    }
    if (cur >= 0) {
      const c = cur % W
      const r = (cur / W) | 0
      const x0 = Math.round((offX + c * cell) * dpr)
      const x1 = Math.round((offX + (c + 1) * cell) * dpr)
      const y0 = Math.round((offY + r * cell) * dpr)
      const y1 = Math.round((offY + (r + 1) * cell) * dpr)
      ctx.drawImage(sprites(size).player, x0, y0, x1 - x0, y1 - y0)
    }
    if (incomplete) requestDraw()
  }

  function fallbackTile(t, size) {
    for (const other of TILE_SIZES) {
      if (other === size) continue
      const entry = tileCache.get(tileKey(other, t))
      if (
        entry &&
        entry.version === tileVersion[t] &&
        entry.epoch === tileEpoch
      ) {
        return entry
      }
    }
    return null
  }

  function drawOverview() {
    ctx.imageSmoothingEnabled = cell * dpr < 1
    ctx.drawImage(
      overview,
      offX * dpr,
      offY * dpr,
      W * cell * dpr,
      H * cell * dpr
    )
    if (cur < 0) return
    const x = (offX + ((cur % W) + 0.5) * cell) * dpr
    const y = (offY + (((cur / W) | 0) + 0.5) * cell) * dpr
    const r = Math.max(cell * 0.3, 4) * dpr
    ctx.beginPath()
    ctx.arc(x, y, r, 0, Math.PI * 2)
    ctx.fillStyle = '#ffffff'
    ctx.fill()
    ctx.lineWidth = Math.max(1, dpr * 1.5)
    ctx.strokeStyle = '#d6336c'
    ctx.stroke()
  }

  const statusMessage = document.getElementById('status_message')
  const continueBtn = document.getElementById('coilcontinue')
  const zoomControls = document.getElementById('zoom-controls')

  function setStatus(text) {
    statusMessage.textContent = text
  }

  function updateStatus() {
    if (unvisited === 0) {
      setStatus(de ? 'gelöst' : 'solved')
      return
    }
    if (startIdx < 0) {
      setStatus(de ? 'Wähle Startpunkt' : 'Choose start')
      return
    }
    const dirs = openNeighbors(cur)
    if (dirs.length === 0) {
      setStatus(
        de
          ? 'UNLÖSBAR, keine Bewegung mehr möglich'
          : 'UNSOLVABLE, no movement possible'
      )
      return
    }
    if (floodCount(dirs[0]) < unvisited) {
      setStatus(
        de
          ? 'UNLÖSBAR, nicht mehr zusammenhängend'
          : 'UNSOLVABLE, board is split'
      )
      return
    }
    const { count, at } = deadEnds(cur)
    if (count === 1) {
      const c = at % W
      const r = (at / W) | 0
      setStatus(
        de ? `Ende muss bei (${c}|${r}) sein` : `End must be at (${c}|${r})`
      )
      return
    }
    if (count > 1) {
      setStatus(
        de
          ? `UNLÖSBAR, es gibt ${count} Sackgassen`
          : `UNSOLVABLE, there are ${count} deadens`
      )
      return
    }
    setStatus(unvisited + (de ? ' unbesucht' : ' unvisited'))
  }

  function clearPreview() {
    for (const j of previewCells) {
      previewMark[j] = 0
      paint(j)
    }
    previewCells = []
    previewPath = ''
  }

  function optionsAt(pos) {
    const hist = cellHistory.get(pos)
    const opts = hist
      ? hist.map((h) => ({ dir: h.dir, steps: h.steps, fromHistory: true }))
      : []
    const dirs = openDirs(pos)
    if (dirs.length === 1 && !opts.some((o) => o.dir === dirs[0])) {
      opts.push({ dir: dirs[0], steps: -1, fromHistory: false })
    }
    return opts
  }

  function updateSuggestions(skip) {
    clearPreview()
    if (startIdx < 0 || !autocomplete || skip) return

    const baseline = deadEnds(cur).count
    const marks = []
    const flags = []
    const dirStack = []
    let best = -1
    let bestLen = 0
    let bestDepth = 0
    let bestLive = false
    let bestCells = []
    let bestFlags = []
    let bestPath = ''
    let budget = SUGGESTION_CELL_BUDGET

    function leaf(steps) {
      if (steps <= best) return
      best = steps
      bestLen = marks.length
      bestDepth = dirStack.length
      bestLive = true
    }

    function truncate(len, depth) {
      if (bestLive && len < bestLen) {
        bestCells = marks.slice(0, bestLen)
        bestFlags = flags.slice(0, bestLen)
        bestPath = dirStack.slice(0, bestDepth).join('')
        bestLive = false
      }
      marks.length = len
      flags.length = len
      dirStack.length = depth
    }

    const frames = [
      { pos: cur, from: -1, dir: '', n: 0, steps: 0, opts: null, idx: 0 },
    ]
    while (frames.length > 0) {
      const f = frames[frames.length - 1]
      if (!f.opts) f.opts = optionsAt(f.pos)
      if (f.idx < f.opts.length && budget > 0) {
        const o = f.opts[f.idx++]
        const n = slideLength(f.pos, o.dir)
        if (n === 0 || (o.steps > 0 && o.steps !== n)) {
          leaf(f.steps)
          continue
        }
        const s = STEP[o.dir]
        for (let k = 1; k <= n; k++) block(f.pos + k * s)
        const target = f.pos + n * s
        if (deadEnds(target).count > baseline) {
          for (let k = n; k >= 1; k--) unblock(f.pos + k * s)
          leaf(f.steps)
          continue
        }
        budget -= n
        for (let k = 1; k <= n; k++) {
          marks.push(f.pos + k * s)
          flags.push(o.fromHistory ? 1 : 2)
        }
        dirStack.push(o.dir)
        frames.push({
          pos: target,
          from: f.pos,
          dir: o.dir,
          n,
          steps: f.steps + n,
          opts: null,
          idx: 0,
        })
      } else {
        if (f.opts.length === 0 || f.idx < f.opts.length) leaf(f.steps)
        frames.pop()
        if (f.n > 0) {
          const s = STEP[f.dir]
          for (let k = f.n; k >= 1; k--) unblock(f.from + k * s)
          truncate(marks.length - f.n, dirStack.length - 1)
        }
      }
    }
    truncate(0, 0)

    for (let k = 0; k < bestCells.length; k++) {
      previewMark[bestCells[k]] = bestFlags[k]
      paint(bestCells[k])
    }
    previewCells = bestCells
    previewPath = bestPath
  }

  function move(dir) {
    const n = slideLength(cur, dir)
    if (n === 0) return false
    const s = STEP[dir]
    const from = cur
    for (let k = 1; k <= n; k++) {
      const j = from + k * s
      block(j)
      unvisited--
      paint(j)
    }
    cur = from + n * s
    let hist = cellHistory.get(from)
    if (!hist) {
      hist = []
      cellHistory.set(from, hist)
    }
    if (!hist.some((h) => h.dir === dir && h.steps === n)) {
      hist.push({ dir, steps: n })
    }
    path += dir
    ops.push({ from, dir, n })
    return true
  }

  function setWon(value) {
    won = value
    continueBtn.style.display = value ? 'inline-block' : 'none'
    if (zoomControls) zoomControls.style.display = value ? 'none' : ''
  }

  function afterInput() {
    updateStatus()
    if (unvisited === 0) {
      updateSuggestions(true)
      setWon(true)
    } else {
      updateSuggestions()
    }
    requestDraw()
  }

  function clicked(x, y) {
    if (won) return
    const i = y * W + x
    if (startIdx < 0) {
      if (!wall[i]) {
        startIdx = i
        cur = i
        block(i)
        unvisited--
        paint(i)
      }
    } else {
      const cx = cur % W
      const cy = (cur / W) | 0
      let moved = false
      if (cx === x) {
        if (y < cy) moved = move('U')
        else if (y > cy) moved = move('D')
      } else if (cy === y) {
        if (x < cx) moved = move('L')
        else if (x > cx) moved = move('R')
      }
      if (!moved && previewMark[i] && previewPath) {
        for (const d of previewPath) move(d)
      }
    }
    afterInput()
  }

  function restart() {
    setWon(false)
    startIdx = -1
    cur = -1
    path = ''
    ops = []
    previewCells = []
    previewPath = ''
    previewMark.fill(0)
    deg1.clear()
    unvisited = 0
    for (let i = 0; i < N; i++) {
      blk[i] = wall[i]
      if (!wall[i]) unvisited++
    }
    for (let i = 0; i < N; i++) {
      if (blk[i]) continue
      const x = i % W
      let d = 0
      if (i >= W && !blk[i - W]) d++
      if (i < N - W && !blk[i + W]) d++
      if (x > 0 && !blk[i - 1]) d++
      if (x < W - 1 && !blk[i + 1]) d++
      deg[i] = d
      if (d === 1) deg1.add(i)
    }
    paintAll()
    updateStatus()
    updateSuggestions()
  }

  function undo() {
    if (ops.length === 0) {
      restart()
      return
    }
    const op = ops.pop()
    const s = STEP[op.dir]
    for (let k = op.n; k >= 1; k--) {
      const j = op.from + k * s
      unblock(j)
      unvisited++
      paint(j)
    }
    cur = op.from
    path = path.slice(0, -1)
    setWon(false)
    updateStatus()
    updateSuggestions(true)
    requestDraw()
  }

  document.getElementById('coilrestart').addEventListener('click', restart)
  document.getElementById('coilundo').addEventListener('click', undo)

  function goToNextLevel() {
    if (level >= maxLevel - 1) {
      alert(
        de
          ? 'Du hast alle Level abgeschlossen.'
          : 'You have completed all levels.'
      )
    } else {
      window.location.href =
        window.location.href.split('?')[0] + '?level=' + (level + 1)
    }
  }

  continueBtn.addEventListener('click', async function () {
    // guests can play all levels without saving progress
    if (typeof HTW_GUEST !== 'undefined' && HTW_GUEST) {
      goToNextLevel()
      return
    }
    try {
      const res = await fetch(
        `/mortal-coil/submit?level=${level}&x=${startIdx % W}&y=${Math.floor(
          startIdx / W
        )}&token=${token}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'text/plain' },
          body: path,
        }
      )
      const text = await res.text()
      if (text == 'ok') {
        goToNextLevel()
      } else {
        throw new Error('bad')
      }
    } catch (e) {
      alert(
        de
          ? 'Fehler bei der Überprüfung der Antwort.'
          : 'There was an error while submitting your solution.'
      )
    }
  })

  let autocomplete = !!parseInt(
    sessionStorage.getItem('htw_mortalcoil_autocomplete_enabled')
  )
  const autocompleteToggle = document.getElementById('autocomplete_toggle')

  function updateAutocompleteUI() {
    if (autocomplete) {
      autocompleteToggle.textContent = de ? 'AN' : 'ON'
    } else {
      autocompleteToggle.textContent = de ? 'AUS' : 'OFF'
    }
    sessionStorage.setItem(
      'htw_mortalcoil_autocomplete_enabled',
      autocomplete ? '1' : '0'
    )
  }

  autocompleteToggle.addEventListener('click', () => {
    autocomplete = !autocomplete
    updateAutocompleteUI()
    if (!won) updateSuggestions()
  })

  function cellAt(e) {
    const rect = canvas.getBoundingClientRect()
    const x = Math.floor((e.clientX - rect.left - offX) / cell)
    const y = Math.floor((e.clientY - rect.top - offY) / cell)
    if (x < 0 || y < 0 || x >= W || y >= H) return null
    return { x, y }
  }

  const coordDisplay = document.getElementById('coord_display')
  let dragging = false
  let panning = false
  let suppressClick = false
  let dragStartX = 0
  let dragStartY = 0
  let startOffX = 0
  let startOffY = 0

  canvas.addEventListener('pointerdown', (e) => {
    suppressClick = false
    if (!zoomable || e.button !== 0) return
    dragging = true
    panning = false
    dragStartX = e.clientX
    dragStartY = e.clientY
    startOffX = offX
    startOffY = offY
    canvas.setPointerCapture(e.pointerId)
  })

  canvas.addEventListener('pointermove', (e) => {
    const c = cellAt(e)
    coordDisplay.textContent = c ? `(${c.x}, ${c.y})` : ''
    if (!dragging) return
    const dx = e.clientX - dragStartX
    const dy = e.clientY - dragStartY
    if (!panning && (Math.abs(dx) > 5 || Math.abs(dy) > 5)) panning = true
    if (panning) {
      offX = startOffX + dx
      offY = startOffY + dy
      clampView()
      requestDraw()
      canvas.style.cursor = 'grabbing'
    }
  })

  function endDrag() {
    if (!dragging) return
    dragging = false
    if (panning) suppressClick = true
    panning = false
    canvas.style.cursor = ''
  }
  canvas.addEventListener('pointerup', endDrag)
  canvas.addEventListener('pointercancel', endDrag)
  canvas.addEventListener('pointerleave', () => {
    if (!dragging) coordDisplay.textContent = ''
  })

  canvas.addEventListener('click', (e) => {
    if (suppressClick || e.shiftKey) {
      suppressClick = false
      return
    }
    const c = cellAt(e)
    if (c) clicked(c.x, c.y)
  })

  canvas.addEventListener(
    'wheel',
    (e) => {
      if (!zoomable) return
      e.preventDefault()
      const delta = e.deltaMode === 1 ? e.deltaY * 16 : e.deltaY
      const rect = canvas.getBoundingClientRect()
      zoomAt(
        e.clientX - rect.left,
        e.clientY - rect.top,
        Math.exp(-delta * 0.002)
      )
    },
    { passive: false }
  )

  const KEYS = {
    ArrowUp: 'U',
    ArrowDown: 'D',
    ArrowLeft: 'L',
    ArrowRight: 'R',
    w: 'U',
    s: 'D',
    a: 'L',
    d: 'R',
  }
  document.addEventListener('keydown', (e) => {
    if (e.ctrlKey || e.metaKey || e.altKey) return
    const t = e.target
    if (
      t &&
      (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.isContentEditable)
    )
      return
    if (e.key === 'Backspace' || e.key === 'z') {
      e.preventDefault()
      undo()
      followPlayer()
      return
    }
    const dir = KEYS[e.key]
    if (!dir || won || startIdx < 0) return
    e.preventDefault()
    if (move(dir)) {
      afterInput()
      followPlayer()
    }
  })

  if (zoomControls) {
    document
      .getElementById('zoom-in')
      .addEventListener('click', () => zoomAt(cw / 2, ch / 2, 1.5))
    document
      .getElementById('zoom-out')
      .addEventListener('click', () => zoomAt(cw / 2, ch / 2, 1 / 1.5))
    document
      .getElementById('toggle-fullscreen')
      .addEventListener('click', () => {
        const elem = document.getElementById('coilframe')
        if (!document.fullscreenElement) {
          elem.requestFullscreen().catch((err) => {
            alert(
              `Error attempting to enable full-screen mode: ${err.message} (${err.name})`
            )
          })
        } else {
          document.exitFullscreen()
        }
      })
  }

  document.addEventListener('fullscreenchange', () => {
    if (document.fullscreenElement) {
      Object.assign(frame.style, {
        width: '100%',
        height: 'calc(100% - 90px)',
        left: '0px',
        bottom: '30px',
      })
    } else {
      Object.assign(frame.style, {
        width: '',
        height: '',
        left: '',
        bottom: '',
      })
    }
    resetZoom = true
    resize()
  })

  new ResizeObserver(() => resize()).observe(frame)

  updateAutocompleteUI()
  restart()
  resize()
})()
