'use strict'

const $ = selector => document.querySelector(selector)
const dialog = $('dialog')
const languages = ['ru', 'kk', 'en']
const storageKey = 'cyberlearn-kz-v1'
const site = 'https://rahatzanabek.github.io/CyberLearn-KZ/'
const repo = 'https://github.com/rahatzanabek/CyberLearn-KZ'
const sectionNames = ['lessons', 'practice', 'badges', 'categories', 'films', 'top', 'tracks', 'tasks']

// A course round has three lessons followed by three labs. IDs 0–5 are the
// original activities, including the original labs at IDs 3, 4 and 5.
const activities = [
  ...lessons.map((item, i) => ({ ...item, tab: 0, index: i, slug: 'lesson-' + (i + 1) })),
  ...labs.map((item, i) => ({ ...item, tab: 1, index: i, slug: 'ctf-' + (i + 1) }))
].sort((a, b) => a.id - b.id)
const byId = new Map(activities.map(item => [item.id, item]))
const done = new Set()
let lang = 0
let saved = true
let best = null
const watched = new Set()
let current = null
let opener = null

function readProgress() {
  try {
    const state = JSON.parse(localStorage.getItem(storageKey))
    if (Number.isInteger(state?.lang) && languages[state.lang]) lang = state.lang
    if (Array.isArray(state?.solved)) {
      for (const item of challenges) if (state.solved.includes(item.slug)) solved.add(item.slug)
    }
    if (Array.isArray(state?.watched)) {
      for (const i of state.watched) if (Number.isInteger(i) && videos[i]) watched.add(i)
    }
    if (Array.isArray(state?.done)) {
      for (const id of state.done) if (byId.has(id)) done.add(id)
    }
    if (done.size === activities.length && Number.isInteger(state?.best) && state.best >= 0 && state.best <= 6) {
      best = state.best
    }
  } catch {
    saved = false
  }
}

function saveProgress() {
  try {
    localStorage.setItem(storageKey, JSON.stringify({ lang, done: [...done], solved: solved.size ? [...solved] : undefined,
      best: best ?? undefined, watched: watched.size ? [...watched] : undefined }))
    saved = true
  } catch {
    saved = false
  }
}

const translate = line => line.split('|')[lang]
const t = key => translate(copy[key])
const nextTask = () => activities.find(item => !done.has(item.id))
const number = n => String(n + 1).padStart(2, '0')
const label = item => item.track ? translate(trackOf(item).name) + ' / ' + number(item.level - 1) : (item.tab ? 'CTF' : t('lesson')) + ' / ' + number(item.index)
const taskUrl = item => item ? site + '#' + item.slug : site

function achievements() {
  const cleared = (...ids) => ids.every(id => done.has(id))
  return [
    ['first', done.size > 0],
    ['scholar', cleared(0, 1, 2)],
    ['analyst', cleared(3, 4, 5)],
    ['guardian', cleared(6, 7, 8)],
    ['detective', cleared(9, 10, 11)],
    ['graduate', done.size === activities.length]
  ]
}

readProgress()
let tab = 6
const isArena = () => tab >= 5 || tab === 2
const afterArena = () => solved.size === challenges.length && tab !== 5 ? 5 : 6
const arenaNext = () => pending(listed())

function render() {
  const next = nextTask()
  const arena = isArena()
  const active = arena ? arenaNext() : next
  const title = t(arena ? 'arenaTitle' : 'title')
  document.documentElement.lang = languages[lang]
  document.title = 'CyberLearn KZ — ' + (activeTrack ? translate(activeTrack.name) + ' · ' : '') + title
  $('select').selectedIndex = lang
  $('#author').textContent = t('author')
  $('#outline').textContent = t(arena ? 'arenaOutline' : 'outline')
  $('#intro h1').textContent = title
  $('#intro p').textContent = t(arena ? 'arenaSummary' : 'summary')
  const action = arena
    ? active ? (solved.size ? 'resume' : 'play') : sectionNames[afterArena()]
    : !next ? 'badges' : done.size ? 'resume' : 'start'
  $('#start').textContent = t(action) + '  →'
  $('#share').textContent = t(arena ? 'shareCtf' : 'share')
  $('#share-status').textContent = ''
  document.querySelectorAll('nav button').forEach((button, index) => {
    const i = Number(button.dataset.tab ?? index)
    button.textContent = t(sectionNames[i])
    button.setAttribute('aria-pressed', String(i === tab))
    button.classList.toggle('active', i === tab)
  })
  $('#score span').textContent = arena ? solved.size + ' / ' + challenges.length + ' · ' + scoreFor(solved) + ' XP'
    : t(next ? 'completed' : 'complete') + ' · ' + done.size + ' / ' + activities.length
  $('progress').max = arena ? challenges.length : activities.length
  $('progress').value = arena ? solved.size : done.size
  $('#storage').textContent = t(saved ? 'saved' : 'session')
  $('#transfer').textContent = t('transferProgress')
  $('#transfer').onclick = showTransfer
  $('#source').textContent = t('credits') + ' ↗'
  $('#comment').textContent = t('general')
  const finish = $('#finish')
  finish.hidden = tab === 5 || (arena ? solved.size !== challenges.length : !!next)
  if (!finish.hidden) {
    finish.innerHTML = '<b>✓ ' + t(arena ? 'ctfDone' : 'complete') + '</b><button>' + t(arena ? 'top' : 'tracks') + ' →</button>'
    $('#finish button').onclick = () => navigate(arena ? 5 : 6)
  }
  renderCards(next)
}

function renderCards(next) {
  const cards = $('#cards')
  cards.replaceChildren()
  $('#track-bar').hidden = true
  $('#track-bar').replaceChildren()
  if (tab === 6 || tab === 7) return renderArena(cards)
  cards.className = ['','', '', 'topics', 'gallery', 'leaderboard'][tab]
  if (tab === 3 || tab === 4) return renderTopics(cards, tab === 4, next)
  if (tab === 5) return renderTop(cards)
  function addBadge(tag, title, summary, finished) {
    const card = document.createElement('div')
    card.className = 'card' + (finished ? ' finished' : '')
    card.innerHTML = `
      <small>${tag}</small>
      <h2>${title}</h2><p>${summary}</p>
      <span>${finished ? '✓ ' + t('earned') : t('locked')}</span>`
    cards.append(card)
  }
  tracks.forEach((track, i) => {
    const list = inTrack(track)
    const passed = list.filter(item => solved.has(item.slug))
    addBadge('CTF / ' + number(i), translate(track.name),
      passed.length + ' / ' + list.length + ' · ' + pointSum(passed) + ' / ' + pointSum(list) + ' XP',
      passed.length === list.length)
  })
  const heading = document.createElement('h2')
  heading.className = 'group-title'
  heading.textContent = t('categories') + ' · ' + done.size + ' / ' + activities.length
  cards.append(heading)
  achievements().forEach(([key, earned], index) => {
    addBadge(t('badge') + ' / ' + number(index), t(key), t(key + 'Description'), earned)
  })
}

function showBadges() {
  navigate(2)
  $('nav').scrollIntoView({ block: 'nearest' })
  $('nav .active').focus()
}

// Copy only on a button press. Offline browsers may block the Clipboard API.
async function copyText(value, output, confirmation) {
  output.textContent = ''
  try {
    await navigator.clipboard.writeText(value)
    output.textContent = t(confirmation)
  } catch {
    const fallback = document.createElement('textarea')
    fallback.readOnly = true
    fallback.value = value
    fallback.setAttribute('aria-label', t('manual'))
    output.textContent = t('manual')
    output.append(fallback)
    fallback.focus()
    fallback.select()
  }
}

function setFeedbackOpen(show) {
  $('#feedback').hidden = !show
  $('#feedback-toggle').setAttribute('aria-expanded', String(show))
  if (show) {
    $('#comment-text').focus()
    $('#feedback').scrollIntoView({ block: 'nearest' })
  }
}

function prepareDialog(item, general = false) {
  if (!dialog.open) opener = document.activeElement
  current = item
  $('#comment-text').value = ''
  $('#response').textContent = ''
  $('#link-status').textContent = ''
  $('.tools').hidden = !item
  $('#feedback-toggle').textContent = t('feedback')
  $('#share-task').textContent = t('link')
  $('label[for="comment-text"]').textContent = t('question')
  $('#privacy').textContent = t('privacy')
  $('#copy-feedback').textContent = t('chat')
  $('#draft').textContent = t('draft')
  if (!dialog.open) dialog.showModal()
  dialog.scrollTop = 0
  $('#close').focus()
  setFeedbackOpen(general)
}

function feedbackDraft() {
  const text = $('#comment-text').value.trim()
  if (!text) {
    $('#response').textContent = t('required')
    $('#comment-text').focus()
    return null
  }
  const context = current ? label(current) + ' · ' + translate(current.rows[0]) : 'CyberLearn KZ'
  const title = '[' + languages[lang].toUpperCase() + '] ' + t('comment') + ' — ' + context
  const body = text + '\n\n' + taskUrl(current)
  return { title, body }
}

$('#feedback-toggle').onclick = () => setFeedbackOpen($('#feedback').hidden)
$('#author').onclick = showAuthor
$('#comment').onclick = () => {
  $('article').innerHTML = '<small>CyberLearn KZ</small><h2 id="task-title">' + t('general') + '</h2>'
  prepareDialog(null, true)
}
$('#copy-feedback').onclick = () => {
  const draft = feedbackDraft()
  if (draft) copyText(draft.title + '\n' + draft.body, $('#response'), 'ready')
}
$('#draft').onclick = () => {
  const draft = feedbackDraft()
  if (!draft) return
  const url = repo + '/issues/new?' + new URLSearchParams(draft)
  if (url.length > 1950) {
    $('#response').textContent = t('long')
    return
  }
  // A prefilled issue only. The author reviews and submits it on GitHub.
  window.open(url, '_blank', 'noopener,noreferrer')
}

function openTask(task) {
  stopMovie()
  const rows = task.rows.map(translate)
  const isLab = task.tab === 1
  if (tab !== 3) navigate(3)
  $('article').innerHTML = `
    <small>${label(task)}</small>
    <h2 id="task-title">${rows[0]}</h2>
    <p>${rows[2]}</p>
    <div id="exercise"></div>
    <output id="result" aria-live="polite"></output>`
  const area = $('#exercise')
  function check(correct) {
    if (!correct) {
      $('#result').textContent = t('retry') + ' ' + (isLab ? rows[3] : rows[7])
      return
    }
    done.add(task.id)
    saveProgress()
    render()
    $('#result').textContent = ''
    const explanation = isLab ? translate(task.solution) : rows[7]
    area.innerHTML = `
      <em>✓ ${t('correct')}</em><p>${explanation}</p>
      <button class="primary">${t(nextTask() ? 'next' : 'badges')} →</button>
      <button id="back">${t('back')}</button>`
    $('#back').onclick = () => dialog.close()
    $('#exercise .primary').onclick = () => {
      const next = nextTask()
      if (next) openTask(next)
      else {
        dialog.close()
        showBadges()
      }
    }
    $('#exercise .primary').focus()
  }

  if (isLab) {
    area.innerHTML = `
      <pre></pre>
      <details><summary>${t('hint')}</summary>${rows[3]}</details>
      <form>
        <input required autocomplete="off" spellcheck="false" aria-label="${t('flag')}" placeholder="KZ{...}">
        <button>${t('check')}</button>
      </form>`
    $('pre').textContent = task.data
    $('form').onsubmit = event => {
      event.preventDefault()
      check($('#exercise input').value.trim().toUpperCase() === 'KZ{' + task.flag + '}')
    }
  } else {
    area.innerHTML = '<b>' + rows[3] + '</b>' +
      rows.slice(4, 7).map(option => '<button>' + option + '</button>').join('')
    area.querySelectorAll('button').forEach((button, i) => {
      button.onclick = () => {
        if (i !== task.answer) button.classList.add('incorrect')
        check(i === task.answer)
      }
    })
  }
  if (!isLab) {
    const watch = document.createElement('button')
    watch.className = 'text-action watch'
    watch.textContent = '▶  ' + t('watch') + '  ·  0:28'
    watch.onclick = () => openMovie(task.index)
    $('article').append(watch)
  }
  prepareDialog(task)
}

$('select').onchange = event => {
  lang = event.target.selectedIndex
  saveProgress()
  render()
}
$('#close').onclick = () => dialog.close()
dialog.onclose = () => {
  if (dialog.open) return
  stopMovie()
  $('#comment-text').value = ''
  $('#response').textContent = ''
  if (tab !== 2) {
    const target = opener?.isConnected ? opener : current?.track
      ? $('[data-challenge="' + current.slug + '"]') || $('nav .active')
      : $('[data-task="' + current?.id + '"]')
    target?.focus()
  }
  current = null
}
$('#start').onclick = () => {
  if (isArena()) {
    const item = arenaNext()
    if (!item) return navigate(afterArena())
    if (!activeTrack && tab !== 7) navigate(6, trackOf(item))
    return openChallenge(item)
  }
  const next = nextTask()
  if (next) openTask(next)
  else showBadges()
}
$('#share').onclick = () => copyText(site + (tab === 6 && !activeTrack ? '' : sectionHash(tab, activeTrack)), $('#share-status'), 'linkCopied')
$('#share-task').onclick = () => copyText(taskUrl(current), $('#link-status'), 'linkCopied')
document.querySelectorAll('nav button').forEach((button, i) => {
  button.onclick = () => navigate(Number(button.dataset.tab ?? i))
})

const routes = { tracks: 6, tasks: 7, videos: 4, topics: 3, badges: 2, top: 5 }
const sectionHash = (index, track) => '#' + (track?.key || Object.keys(routes).find(key => routes[key] === index))
function switchTab(index, track = null) {
  tab = index
  activeTrack = track
  levelFilter = 0
  onlyNew = false
  render()
}

function navigate(index, track = null) {
  const hash = sectionHash(index, track)
  switchTab(index, track)
  if (location.hash !== hash && history.pushState) history.pushState(null, '', hash)
  $('nav').scrollIntoView({ block: 'start' })
}

function followLink() {
  const route = location.hash.slice(1)
  const track = tracks.find(item => item.key === route)
  const shared = challenges.find(item => item.slug === route)
  const item = activities.find(task => task.slug === route)
  const movie = /^video-([1-6])$/.exec(route)
  if (track || Object.hasOwn(routes, route) || !route) {
    if (dialog.open) dialog.close()
    switchTab(track || !route ? 6 : routes[route], track)
    if (route) $('nav').scrollIntoView({ block: 'start' })
    return
  }
  if (shared) {
    switchTab(6, trackOf(shared))
    openChallenge(shared)
  } else if (item) {
    switchTab(3)
    openTask(item)
  } else if (movie) {
    switchTab(4)
    openMovie(Number(movie[1]) - 1)
  } else if (route === 'author') showAuthor()
  else return
  if (['https:', 'http:', 'file:'].includes(location.protocol)) {
    const parent = shared ? '#' + shared.track : item ? '#topics' : movie ? '#videos' : ''
    history.replaceState(null, '', parent || '#tracks')
  }
}

render()
if (location.hash) followLink()
window.addEventListener('hashchange', followLink)
