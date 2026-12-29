// Enhance the rendered supervisor view without reading session or network data.
const paths = {
  info: 'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0 M12 11v5 M12 7.5v.2',
  grid: 'M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z',
  list: 'M3 6h1 M8 6h13 M3 12h1 M8 12h13 M3 18h1 M8 18h13',
  map: 'M3 5l6-2 6 3 6-2v15l-6 2-6-3-6 2z M9 3v15 M15 6v15',
}

function iconButton(icon, label) {
  const button = document.createElement('button')
  button.type = 'button'
  button.title = label
  button.setAttribute('aria-label', label)
  const ns = 'http://www.w3.org/2000/svg'
  const svg = document.createElementNS(ns, 'svg')
  const path = document.createElementNS(ns, 'path')
  svg.setAttribute('viewBox', '0 0 24 24')
  svg.setAttribute('aria-hidden', 'true')
  path.setAttribute('d', paths[icon])
  svg.append(path)
  button.append(svg)
  return button
}

function updateForecast(main) {
  const sub = main.querySelector(':scope > .sv-heading .sv-sub')
  if (!sub) return
  // Preserve error notices, including failed refreshes on historical dates.
  const notice = [...main.querySelectorAll(':scope > .sv-notice:not([role])')]
    .find(el => el.textContent.startsWith('A previsão usa a escala semanal atual.'))
  const previous = sub.querySelector('.op-info')
  if (!notice) {
    previous?.remove()
    return
  }
  if (previous && notice.classList.contains('op-forecast')) return
  previous?.remove()
  const button = iconButton('info', 'Sobre a previsão de visitas')
  button.className = 'op-info'
  notice.id ||= 'op-forecast'
  notice.classList.add('op-forecast')
  button.setAttribute('aria-controls', notice.id)
  const expand = open => {
    notice.hidden = !open
    button.setAttribute('aria-expanded', String(open))
  }
  button.addEventListener('click', () => expand(notice.hidden))
  button.addEventListener('keydown', event => {
    if (event.key === 'Escape') expand(false)
  })
  sub.append(button)
  expand(false)
}

function updateCoverage(metrics) {
  const card = metrics.querySelector('.sv-covered')
  const note = card?.querySelector('small')
  if (!note) return
  const planned = Number(metrics.querySelector('.sv-stores > strong')?.textContent.trim() || NaN)
  const completed = Number(card.querySelector(':scope > strong')?.textContent.trim() || NaN)
  const pending = note.textContent.split('·')[1]?.trim()
  // With no plan or an unfamiliar format, keep the original summary intact.
  if (!Number.isSafeInteger(planned) || planned < 1 ||
      !Number.isSafeInteger(completed) || completed < 0 || !pending) {
    card.classList.remove('op-coverage')
    card.querySelectorAll('.op-percent, .op-track, .op-pending').forEach(el => el.remove())
    return
  }
  let track = card.querySelector('.op-track')
  if (!track) {
    for (const cls of ['op-percent', 'op-track', 'op-pending']) {
      const field = document.createElement(cls === 'op-track' ? 'progress' : 'span')
      field.className = cls
      // The original note already announces both the percent and the pending count.
      field.setAttribute('aria-hidden', 'true')
      card.append(field)
    }
    track = card.querySelector('.op-track')
  }
  const percent = card.querySelector('.op-percent')
  const remaining = card.querySelector('.op-pending')
  const ratio = Math.round(100 * completed / planned) + '%'
  if (track.max !== planned) track.max = planned
  if (track.getAttribute('value') !== String(completed)) track.value = completed
  if (percent.textContent !== ratio) percent.textContent = ratio
  if (remaining.textContent !== pending) remaining.textContent = pending
  if (!card.classList.contains('op-coverage')) card.classList.add('op-coverage')
}

const preposition = /^(de|do|da|das|dos|e)$/i
function normalizeRegion(element) {
  const text = element?.firstChild
  if (text?.nodeType !== Node.TEXT_NODE) return
  const label = text.data.replace(/\p{L}+/gu, (word, offset) => {
    if (offset && preposition.test(word)) return word.toLowerCase()
    if (word.length <= 2 && word === word.toUpperCase()) return word
    return word[0].toUpperCase() + word.slice(1).toLowerCase()
  })
  if (label !== text.data) text.data = label
}

function updatePeople(grid) {
  for (const head of grid.querySelectorAll('.sv-person-head')) {
    const name = head.querySelector('strong')?.textContent.trim()
    if (!name) continue
    let avatar = head.querySelector('.op-avatar')
    if (!avatar) {
      avatar = document.createElement('span')
      avatar.className = 'op-avatar'
      avatar.setAttribute('aria-hidden', 'true')
      head.prepend(avatar)
    }
    const initials = name.split(/\s+/).filter((word, i) => !i || !preposition.test(word))
      .slice(0, 2).map(word => Array.from(word)[0]).join('').toUpperCase()
    if (avatar.textContent !== initials) avatar.textContent = initials
    normalizeRegion(head.querySelector('small'))
  }
  // The existing storefront SVG stays visible. Keep the label in the accessible name.
  for (const label of grid.querySelectorAll('.sv-location > span')) {
    label.classList.toggle('op-sr', label.textContent.trim() === 'A conferir' &&
      !!label.nextElementSibling?.querySelector('svg'))
  }
}

let preferredView = 'grid'
function installViews(team) {
  const bar = team.querySelector(':scope > .sv-spread')
  if (!bar || bar.querySelector('.op-views')) return
  const views = document.createElement('div')
  views.className = 'op-views'
  views.setAttribute('role', 'group')
  views.setAttribute('aria-label', 'Visualização dos roteiros')
  const grid = iconButton('grid', 'Grade')
  const list = iconButton('list', 'Lista')
  const map = iconButton('map', 'Mapa')
  const choose = next => {
    team.dataset.opView = next
    grid.setAttribute('aria-pressed', String(next === 'grid'))
    list.setAttribute('aria-pressed', String(next === 'list'))
    map.setAttribute('aria-pressed', String(next === 'map'))
  }
  choose(preferredView)

  const reason = document.createElement('span')
  reason.id = 'op-map-note'
  reason.setAttribute('role', 'tooltip')
  const description = 'Mapa por regional, sem localização em tempo real.'
  reason.textContent = description
  reason.hidden = true
  map.setAttribute('aria-describedby', reason.id)
  map.removeAttribute('title')
  const explain = () => { reason.hidden = false }
  const dismiss = () => { reason.hidden = true }
  map.addEventListener('focus', explain)
  map.addEventListener('blur', dismiss)
  map.addEventListener('mouseenter', explain)
  views.addEventListener('mouseleave', () => { if (document.activeElement !== map) dismiss() })
  views.addEventListener('keydown', event => { if (event.key === 'Escape') dismiss() })
  views.append(grid, list, map, reason)
  bar.append(views)

  // Only load local municipal boundaries on demand. A later selection, date
  // change or unmount invalidates the outstanding import.
  let revision = 0
  let cleanup
  const closeMap = () => {
    revision++
    map.removeAttribute('aria-busy')
    dismiss()
    choose(preferredView)
    cleanup?.()
    cleanup = undefined
  }
  grid.addEventListener('click', () => { preferredView = 'grid'; closeMap() })
  list.addEventListener('click', () => { preferredView = 'list'; closeMap() })
  map.addEventListener('click', async () => {
    dismiss()
    if (cleanup || map.hasAttribute('aria-busy')) return
    const request = ++revision
    map.setAttribute('aria-busy', 'true')
    try {
      const { mountRegionMap } = await import('./regions.js')
      if (request !== revision || !team.isConnected) return
      cleanup = mountRegionMap(team)
      if (typeof cleanup !== 'function') throw new Error('Mapa indisponível')
      choose('map')
      reason.textContent = description
    } catch {
      if (request !== revision || !team.isConnected) return
      cleanup = undefined
      choose(preferredView)
      reason.textContent = 'Mapa indisponível. Continue em Grade ou Lista.'
      explain()
    } finally {
      if (request === revision) map.removeAttribute('aria-busy')
    }
  })
  return closeMap
}

// Only observe direct mounts at the app root. Subtree observation is limited to
// operation data and suspended during our own writes, including React refreshes.
function attach(root) {
  let main
  let mountedTeam
  let leaveTeam
  const data = new MutationObserver(render)
  const page = new MutationObserver(render)
  const live = { childList: true, characterData: true, subtree: true }
  function render() {
    data.disconnect()
    const team = main?.querySelector(':scope > .sv-team')
    if (team !== mountedTeam) {
      leaveTeam?.()
      mountedTeam = team
      leaveTeam = team && installViews(team)
    }
    if (!main?.querySelector(':scope > .sv-heading .sv-date-tools')) return
    updateForecast(main)
    const metrics = main.querySelector(':scope > .sv-metrics')
    if (metrics) {
      updateCoverage(metrics)
      data.observe(metrics, live)
    }
    if (!team) return
    const select = team.querySelector('select[aria-label="Região do promotor"]')
    if (select) {
      for (const option of select.options) {
        // Only change display text when the filter has an explicit value.
        if (option.getAttribute('value')) normalizeRegion(option)
      }
      data.observe(select, live)
    }
    const grid = team.querySelector('.sv-team-grid')
    if (grid) {
      updatePeople(grid)
      data.observe(grid, live)
    }
  }
  function mount() {
    page.disconnect()
    main = root.querySelector(':scope > .portal > .portal-main')
    if (main) page.observe(main, { childList: true })
    else preferredView = 'grid'
    render()
  }
  new MutationObserver(mount).observe(root, { childList: true })
  mount()
}

const root = document.getElementById('root')
if (root && typeof MutationObserver !== 'undefined') attach(root)
