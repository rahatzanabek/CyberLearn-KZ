'use strict'

const $ = selector => document.querySelector(selector)
const dialog = $('dialog')
const languages = ['ru', 'kk', 'en']
const storageKey = 'cyberlearn-kz-v1'
const site = 'https://rahatzanabek.github.io/CyberLearn-KZ/'
const repo = 'https://github.com/rahatzanabek/CyberLearn-KZ'
const sectionNames = ['lessons', 'practice', 'badges']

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
let current = null
let opener = null

function readProgress() {
  try {
    const state = JSON.parse(localStorage.getItem(storageKey))
    if (Number.isInteger(state?.lang) && languages[state.lang]) lang = state.lang
    if (Array.isArray(state?.done)) {
      for (const id of state.done) if (byId.has(id)) done.add(id)
    }
  } catch {
    saved = false
  }
}

function saveProgress() {
  try {
    localStorage.setItem(storageKey, JSON.stringify({ lang, done: [...done] }))
    saved = true
  } catch {
    saved = false
  }
}

const translate = line => line.split('|')[lang]
const t = key => translate(copy[key])
const nextTask = () => activities.find(item => !done.has(item.id))
const number = n => String(n + 1).padStart(2, '0')
const label = item => (item.tab ? 'CTF' : t('lesson')) + ' / ' + number(item.index)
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
let tab = nextTask()?.tab ?? 2

function render() {
  const next = nextTask()
  document.documentElement.lang = languages[lang]
  $('select').selectedIndex = lang
  $('#outline').textContent = t('outline')
  $('#intro h1').textContent = t('title')
  $('#intro p').textContent = t('summary')
  $('#start').textContent = t(!next ? 'badges' : done.size ? 'resume' : 'start') + '  →'
  $('#share').textContent = t('share')
  $('#share-status').textContent = ''
  document.querySelectorAll('nav button').forEach((button, i) => {
    button.textContent = t(sectionNames[i])
    button.setAttribute('aria-pressed', String(i === tab))
    button.classList.toggle('active', i === tab)
  })
  $('#score span').textContent = t(next ? 'completed' : 'complete') + ' · ' + done.size + ' / ' + activities.length
  $('progress').max = activities.length
  $('progress').value = done.size
  $('#storage').textContent = t(saved ? 'saved' : 'session')
  $('#source').textContent = t('credits') + ' ↗'
  $('#comment').textContent = t('general')
  renderCards(next)
}

function renderCards(next) {
  const isBadge = tab === 2
  const list = isBadge ? achievements() : activities.filter(item => item.tab === tab)
  const cards = $('#cards')
  cards.replaceChildren()
  list.forEach((item, index) => {
    const finished = isBadge ? item[1] : done.has(item.id)
    const highlight = !isBadge && item === next
    const title = isBadge ? t(item[0]) : translate(item.rows[0])
    const summary = isBadge ? t(item[0] + 'Description') : translate(item.rows[1])
    const status = isBadge ? t(finished ? 'earned' : 'locked') : t(finished ? 'review' : 'open') + ' →'
    const tag = isBadge ? t('badge') + ' / ' + number(index) : label(item)
    const card = document.createElement(isBadge ? 'div' : 'button')
    card.className = 'card' + (highlight ? ' up-next' : '') + (finished ? ' finished' : '')
    card.innerHTML = `
      <span class="label">
        <small>${tag}</small>
        ${highlight ? '<em>' + t('nextUp') + '</em>' : ''}
      </span>
      <h2>${title}</h2><p>${summary}</p>
      <span>${finished ? '✓ ' : ''}${status}</span>`
    if (!isBadge) {
      card.dataset.task = String(item.id)
      card.onclick = () => openTask(item)
    }
    cards.append(card)
  })
}

function showBadges() {
  tab = 2
  render()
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

function prepareDialog(item) {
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
  setFeedbackOpen(!item)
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
$('#comment').onclick = () => {
  $('article').innerHTML = '<small>CyberLearn KZ</small><h2 id="task-title">' + t('general') + '</h2>'
  prepareDialog(null)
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
  const rows = task.rows.map(translate)
  const isLab = task.tab === 1
  if (tab !== task.tab) {
    tab = task.tab
    render()
  }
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
      check($('input').value.trim().toUpperCase() === 'KZ{' + task.flag + '}')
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
  prepareDialog(task)
}

$('select').onchange = event => {
  lang = event.target.selectedIndex
  saveProgress()
  render()
}
$('#close').onclick = () => dialog.close()
dialog.onclose = () => {
  $('#comment-text').value = ''
  $('#response').textContent = ''
  if (tab !== 2) {
    const target = opener?.isConnected ? opener : $('[data-task="' + current?.id + '"]')
    target?.focus()
  }
  current = null
}
$('#start').onclick = () => {
  const next = nextTask()
  if (next) openTask(next)
  else showBadges()
}
$('#share').onclick = () => copyText(site, $('#share-status'), 'linkCopied')
$('#share-task').onclick = () => copyText(taskUrl(current), $('#link-status'), 'linkCopied')
document.querySelectorAll('nav button').forEach((button, i) => {
  button.onclick = () => {
    tab = i
    render()
  }
})

function followLink() {
  const item = activities.find(task => '#' + task.slug === location.hash)
  if (!item) return
  openTask(item)
  // Consume a shared link once so that a later reload can resume the course.
  if (location.protocol === 'https:' || location.protocol === 'http:') {
    history.replaceState(null, '', location.pathname + location.search)
  }
}

render()
followLink()
window.addEventListener('hashchange', followLink)
