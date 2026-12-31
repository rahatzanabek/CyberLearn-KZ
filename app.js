'use strict'

const $ = selector => document.querySelector(selector)
const dialog = $('dialog')
const tasks = [...lessons, ...labs]
const languages = ['ru', 'kk', 'en']
// Keep the order and storage key compatible with the first release.
const storageKey = 'cyberlearn-kz-v1'
const done = new Set()
let lang = 0
let saved = true

function readProgress() {
  try {
    const state = JSON.parse(localStorage.getItem(storageKey))
    if (state && [0, 1, 2].includes(state.lang)) lang = state.lang
    if (state && Array.isArray(state.done)) {
      for (const id of state.done) {
        if (Number.isInteger(id) && id >= 0 && id < tasks.length) done.add(id)
      }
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
const nextTask = () => tasks.findIndex((_, i) => !done.has(i))
const tabFor = id => id < 0 ? 2 : id < lessons.length ? 0 : 1
const number = n => String(n + 1).padStart(2, '0')
const sectionNames = ['lessons', 'practice', 'badges']

readProgress()
let tab = tabFor(nextTask())

function render() {
  const next = nextTask()
  document.documentElement.lang = languages[lang]
  $('select').selectedIndex = lang
  $('#intro h1').textContent = t('title')
  $('#intro p').textContent = t('summary')
  const action = next < 0 ? 'badges' : done.size ? 'resume' : 'start'
  $('#intro button').textContent = t(action) + '  →'
  document.querySelectorAll('nav button').forEach((button, i) => {
    button.textContent = t(sectionNames[i])
    button.setAttribute('aria-pressed', String(i === tab))
    button.classList.toggle('active', i === tab)
  })
  $('#score span').textContent = t(next < 0 ? 'complete' : 'completed') + ' · ' + done.size + ' / ' + tasks.length
  $('progress').max = tasks.length
  $('progress').value = done.size
  $('footer').textContent = t(saved ? 'saved' : 'session')
  renderCards(next)
}

function renderCards(next) {
  const badges = [
    ['first', done.size > 0],
    ['scholar', lessons.every((_, i) => done.has(i))],
    ['analyst', labs.every((_, i) => done.has(lessons.length + i))]
  ]
  const list = [lessons, labs, badges][tab]
  const badge = tab === 2
  const label = [t('lesson'), 'CTF', t('badge')][tab]
  $('#cards').replaceChildren()

  list.forEach((item, index) => {
    const id = tab === 1 ? lessons.length + index : index
    const finished = badge ? item[1] : done.has(id)
    const highlight = !badge && id === next
    const title = badge ? t(item[0]) : translate(item.rows[0])
    const summary = badge ? t(item[0] + 'Description') : translate(item.rows[1])
    const status = badge ? t(finished ? 'earned' : 'locked') : t(finished ? 'review' : 'open') + ' →'
    const card = document.createElement(badge ? 'div' : 'button')
    card.className = highlight ? 'card up-next' : 'card'
    card.innerHTML = `
      <span class="label">
        <small>${label} / ${number(index)}</small>
        ${highlight ? '<em>' + t('nextUp') + '</em>' : ''}
      </span>
      <h2>${title}</h2><p>${summary}</p>
      <span>${finished ? '✓ ' : ''}${status}</span>`
    if (!badge) {
      card.dataset.task = String(id)
      card.onclick = () => openTask(id)
    }
    $('#cards').append(card)
  })
}

function showBadges() {
  tab = 2
  render()
  $('nav').scrollIntoView({ block: 'nearest' })
  $('nav .active').focus()
}

function openTask(id) {
  const task = tasks[id]
  const rows = task.rows.map(translate)
  const isLab = id >= lessons.length
  const index = isLab ? id - lessons.length : id
  tab = tabFor(id)
  render()
  $('article').innerHTML = `
    <small>${isLab ? 'CTF' : t('lesson')} / ${number(index)}</small>
    <h2 id="task-title">${rows[0]}</h2>
    <p>${rows[2]}</p>
    <div id="exercise"></div>
    <output aria-live="polite"></output>`

  const area = $('#exercise')
  function check(correct) {
    if (!correct) {
      $('output').textContent = t('retry') + ' ' + (isLab ? rows[3] : rows[7])
      return
    }
    done.add(id)
    saveProgress()
    render()
    $('output').textContent = ''
    const explanation = isLab ? translate(solutions[index]) : rows[7]
    area.innerHTML = `
      <em>✓ ${t('correct')}</em><p>${explanation}</p>
      <button class="primary">${t(nextTask() < 0 ? 'badges' : 'next')} →</button>
      <button id="back">${t('back')}</button>`
    $('#back').onclick = () => dialog.close()
    $('#exercise .primary').onclick = () => {
      const next = nextTask()
      if (next >= 0) openTask(next)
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
        <input required autocomplete="off" aria-label="${t('flag')}" placeholder="KZ{...}">
        <button>${t('check')}</button>
      </form>`
    $('pre').textContent = task.data
    $('form').onsubmit = event => {
      event.preventDefault()
      const guess = $('input').value.trim().toUpperCase()
      check(guess === 'KZ{' + task.flag + '}')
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
  if (!dialog.open) dialog.showModal()
  dialog.scrollTop = 0
  $('#close').focus()
}

$('select').onchange = event => {
  lang = event.target.selectedIndex
  saveProgress()
  render()
}
$('#close').onclick = () => dialog.close()
$('#intro button').onclick = () => {
  const next = nextTask()
  if (next < 0) showBadges()
  else openTask(next)
}
document.querySelectorAll('nav button').forEach((button, i) => {
  button.onclick = () => {
    tab = i
    render()
  }
})
render()
