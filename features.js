'use strict'

// The six themes connect the same numbered video, lesson and lab.
const glyphs = [
  '<rect x="3" y="6" width="26" height="20" rx="4"/><path d="m4 8 12 9 12-9M4 24l7-8m17 8-7-8"/>',
  '<rect x="5" y="13" width="22" height="16" rx="4"/><path d="M9 13V9a7 7 0 0 1 14 0v4m-7 7v3"/><circle cx="16" cy="20" r="1"/>',
  '<circle cx="16" cy="16" r="13"/><ellipse cx="16" cy="16" rx="6" ry="13"/><path d="M4 11h24M4 21h24"/>',
  '<path d="M5 3h12l6 6v4M5 3v24a2 2 0 0 0 2 2h13M17 3v7h6M9 15h6M9 20h4"/><circle cx="24" cy="19" r="3.5"/><path d="M17 29a7 6 0 0 1 14 0"/>',
  '<path d="M4 12A13 13 0 1 1 6 24M3 5v8h8m5-5v9l6 3"/>',
  '<rect x="3" y="5" width="26" height="22" rx="4"/><circle cx="21" cy="12" r="3"/><path d="m4 24 8-10 10 13M18 22l5-4 6 6"/>'
]

function renderTopics(root, gallery, next) {
  videos.forEach((movie, i) => {
    const lesson = byId.get(lessons[i].id)
    const lab = byId.get(labs[i].id)
    const progress = Number(done.has(lesson.id)) + Number(done.has(lab.id))
    const active = !gallery && next?.index === i
    const block = document.createElement(gallery ? 'button' : 'div')
    block.className = 'subject' + (active ? ' up-next' : '')
    if (active) block.dataset.task = String(next.id)
    const icon = `<svg viewBox="0 0 32 32" aria-hidden="true">${glyphs[i]}</svg>`
    block.innerHTML = `
      <div class="preview">
        <small>${number(i)} <i></i> ${gallery ? '0:28' : progress + ' / 2'}</small>
        ${icon}
        <span>${gallery ? (watched.has(i) ? '✓ ' + t('videoDone') : '▶') : active ? t('nextUp') : progress === 2 ? '✓' : ''}</span>
      </div>
      <div class="details">
        <h2>${translate(movie[0])}</h2>
        <p>${gallery ? translate(movie[1]) : translate(lesson.rows[1])}</p>
      </div>`
    if (gallery) {
      block.onclick = () => openMovie(i)
    } else {
      const actions = document.createElement('div')
      actions.className = 'choices'
      const add = (label, callback, completed) => {
        const button = document.createElement('button')
        button.textContent = (completed ? '✓ ' : '') + label
        button.onclick = callback
        button.setAttribute('aria-label', button.textContent + ' · ' + translate(movie[0]))
        actions.append(button)
      }
      add('▶ ' + t('video'), () => openMovie(i), watched.has(i))
      add(t('lesson'), () => openTask(lesson), done.has(lesson.id))
      add('CTF', () => openTask(lab), done.has(lab.id))
      block.append(actions)
    }
    root.append(block)
  })
}

function showAuthor() {
  stopMovie()
  $('article').innerHTML = `
    <small>CYBERLEARN KZ</small>
    <h2 id="task-title">${t('author')}</h2>
    <div class="byline"><b>MR</b><div>${t('authorLine')}<br>
    <a href="https://github.com/rahatzanabek" rel="noopener noreferrer" target="_blank">Mainrock · @rahatzanabek ↗</a></div></div>
    <p>${t('aboutProject')}</p>
    <a href="${repo}" rel="noopener noreferrer" target="_blank">${t('credits')} ↗</a>`
  prepareDialog(null)
}

let endPlayback
function stopMovie() {
  if (endPlayback) endPlayback()
  endPlayback = null
  dialog.classList.remove('cinema')
}

function openMovie(i) {
  stopMovie()
  const [title, ...lines] = videos[i].map(translate)
  const movieUrl = site + '#video-' + (i + 1)
  dialog.classList.add('cinema')
  $('article').innerHTML = `
    <small>${t('video')} / ${number(i)} · 0:28</small>
    <h2 id="task-title">${title}</h2>
    <video controls playsinline preload="metadata" aria-label="${title}" src="media/${i + 1}-${languages[lang]}.mp4?v=14"></video>
    <p id="media-error" hidden>${t('videoFallback')}</p>
    <label id="voice" hidden><input type="checkbox">${t('voice')}</label>
    <details class="script"><summary>${t('transcript')}</summary><ol>${lines.map(s => '<li>' + s + '</li>').join('')}</ol></details>
    <aside><b>${t('tip')}</b><p>${translate(everyday[i])}</p></aside>
    <div class="movie-actions">
      <button id="movie-lesson" class="primary">${t('lesson')} →</button>
      <button id="movie-lab">CTF →</button>
      <button class="text-action" id="copy-video">${t('linkVideo')}</button>
    </div><output id="video-status" aria-live="polite"></output>`
  prepareDialog(null)
  const player = $('video')
  const talk = $('#voice input')
  const speech = window.speechSynthesis
  let voice, previous = -1
  function voices() {
    // Restrict narration to a device voice in the selected language.
    voice = speech?.getVoices().find(v => v.localService && v.lang.split(/[-_]/)[0] === languages[lang])
    $('#voice').hidden = !voice
  }
  function quiet() {
    if (previous !== -1) speech?.cancel()
    previous = -1
  }
  function speak() {
    const step = Math.floor(player.currentTime / 7)
    if (player.paused || !talk.checked || !voice || step === previous || !lines[step]) return
    quiet()
    previous = step
    const utterance = new SpeechSynthesisUtterance(lines[step])
    utterance.lang = voice.lang
    utterance.voice = voice
    utterance.rate = Math.min(2, player.playbackRate * 1.1)
    speech.speak(utterance)
  }
  voices()
  speech?.addEventListener('voiceschanged', voices)
  talk.onchange = () => talk.checked ? speak() : quiet()
  player.ontimeupdate = player.onplay = speak
  player.onpause = player.onseeking = quiet
  player.onerror = () => {
    $('#media-error').hidden = false
    $('.script').open = true
  }
  player.onended = () => {
    quiet()
    watched.add(i)
    saveProgress()
    if (tab !== 5) render()
  }
  endPlayback = () => {
    quiet()
    speech?.removeEventListener('voiceschanged', voices)
    player.pause()
    player.onended = player.onerror = player.onplay = player.ontimeupdate = null
  }
  $('#movie-lesson').onclick = () => openTask(byId.get(lessons[i].id))
  $('#movie-lab').onclick = () => openTask(byId.get(labs[i].id))
  $('#copy-video').onclick = () => copyText(movieUrl, $('#video-status'), 'linkCopied')
}

// A draft includes the solved IDs and automatic total, never the flags.
function rankingDraft() {
  if (!solved.size) return null
  const ids = challenges.filter(task => solved.has(task.slug)).map(task => task.slug)
  return repo + '/issues/new?' + new URLSearchParams({
    title: '[CyberLearn CTF] ' + scoreFor(solved) + ' XP',
    body: t('ctfConsent') + '\n\nCyberLearn-KZ-CTF-v2\n' + ids.join(', ')
  })
}

function postedScore(issue, archive) {
  if (typeof issue.body !== 'string' || typeof issue.title !== 'string') return null
  const body = issue.body.replace(/\r/g, '').trim()
  if (archive) {
    const match = /^\[CyberLearn KZ\] 12\/12 · ([0-6])\/6$/.exec(issue.title)
    return match && copy.postText.split('|').some(s => body === s + '\n\nCyberLearn-KZ-Ranking-v1')
      ? Number(match[1]) : null
  }
  const lines = body.split('\n')
  if (lines.length !== 4 || !copy.ctfConsent.split('|').includes(lines[0]) ||
      lines[1] || lines[2] !== 'CyberLearn-KZ-CTF-v2') return null
  const ids = lines[3].split(', ')
  const valid = new Set(challenges.map(item => item.slug))
  if (ids.length > valid.size || new Set(ids).size !== ids.length || ids.some(id => !valid.has(id))) return null
  const points = scoreFor(new Set(ids))
  return issue.title === '[CyberLearn CTF] ' + points + ' XP' ? points : null
}

function standings(issues, archive = false) {
  const people = new Map()
  for (const issue of issues) {
    if (issue.state !== 'open' || issue.pull_request || issue.user?.type !== 'User') continue
    if (!Number.isSafeInteger(issue.number) || issue.number < 1 || issue.locked) continue
    if (issue.labels?.some(entry => entry.name === 'invalid')) continue
    const login = issue.user.login
    if (typeof login !== 'string' || !/^[a-zA-Z0-9-]{1,39}$/.test(login)) continue
    const score = postedScore(issue, archive)
    if (score === null) continue
    const id = login.toLowerCase()
    if (!people.has(id) || score > people.get(id).score) {
      people.set(id, { login, score, issue: issue.number })
    }
  }
  const sorted = [...people.values()].sort((a, b) => b.score - a.score || a.login.localeCompare(b.login))
  sorted.forEach((person, i) => {
    const prev = sorted[i - 1]
    person.rank = prev?.score === person.score ? prev.rank : i + 1
  })
  return sorted
}

async function fetchRankings(signal) {
  const items = []
  for (let page = 1; page <= 5; page++) {
    const url = 'https://api.github.com/repos/rahatzanabek/CyberLearn-KZ/issues?state=open&per_page=100&sort=created&direction=desc&page=' + page
    const res = await fetch(url, { signal, credentials: 'omit', referrerPolicy: 'no-referrer', cache: 'no-store' })
    if (!res.ok) throw Error('GitHub ' + res.status)
    const results = await res.json()
    if (!Array.isArray(results)) throw Error('Unexpected GitHub response')
    items.push(...results)
    if (results.length < 100) break
  }
  return { people: standings(items), archive: standings(items, true), partial: items.length >= 500 }
}

function rankFor(people, points) {
  return 1 + people.filter(person => person.score > points).length
}

function renderTop(root) {
  const points = scoreFor(solved)
  const draft = rankingDraft()
  root.innerHTML = `
    <div class="panel personal-score">
      <small>${t('own')} · ${solved.size} / ${challenges.length}</small>
      <h2>${points} / ${maxScore} XP</h2>
      <b id="my-rank"></b>
      <p>${t('rules')}</p><p>${t('localOnly')}</p>
      <button class="primary" id="go-ctf">${t('tracks')} →</button>
      ${draft ? `<details class="publish"><summary>${t('publish')}</summary>
        <p>${t('consent')}</p><a id="rank-draft" target="_blank" rel="noopener noreferrer">${t('post')}</a>
        <p>${t('publishHelp')}</p></details>` : ''}
    </div>
    <div class="panel rankings">
      <div class="board-heading"><h2>${t('board')}</h2><button id="reload" class="text-action">↻ ${t('refresh')}</button></div>
      <p>${t('boardNote')}</p>
      <div id="board" aria-live="polite"></div>
      <details id="legacy" hidden><summary>${t('legacy')}</summary><ul></ul></details>
    </div>`
  $('#go-ctf').onclick = () => navigate(6)
  if (draft) $('#rank-draft').href = draft
  const board = $('#board')
  const refresh = $('#reload')
  const myRank = $('#my-rank')
  const legacy = $('#legacy')
  const previous = $('#legacy ul')
  async function reload() {
    refresh.disabled = true
    myRank.textContent = ''
    legacy.hidden = true
    board.textContent = t('loading')
    const controller = new AbortController()
    const timer = setTimeout(() => controller.abort(), 12000)
    try {
      const {people, archive, partial} = await fetchRankings(controller.signal)
      if (!board.isConnected) return
      // A private comparison never creates a public row or submits learner data.
      if (points && people.length && !partial) myRank.textContent = t('estimate') + ' · #' + rankFor(people, points)
      previous.replaceChildren()
      legacy.hidden = !archive.length
      for (const entry of archive) {
        const row = document.createElement('li')
        row.textContent = '@' + entry.login + ' · ' + entry.score + ' / 6'
        previous.append(row)
      }
      if (!people.length) {
        board.innerHTML = '<div class="empty">' + t('noScores') + '</div>'
      } else {
        board.innerHTML = `<table><thead><tr><th>${t('ranks')}</th><th>${t('player')}</th><th>${t('points')}</th></tr></thead><tbody></tbody></table>`
        const rows = board.querySelector('tbody')
        const add = entry => {
          const row = document.createElement('tr')
          const rank = document.createElement('td')
          const name = document.createElement('td')
          const anchor = document.createElement('a')
          const points = document.createElement('td')
          rank.textContent = entry.rank
          if (entry.rank <= 3) rank.className = 'rank-' + entry.rank
          anchor.href = repo + '/issues/' + entry.issue
          anchor.target = '_blank'
          anchor.rel = 'noopener noreferrer'
          anchor.textContent = '@' + entry.login
          name.append(anchor)
          points.textContent = entry.score + ' XP'
          row.append(rank, name, points)
          rows.append(row)
        }
        people.slice(0,10).forEach(add)
        if (people.length > 10) {
          const more = document.createElement('button')
          more.textContent = t('showAll') + ' · ' + people.length
          more.onclick = () => {
            people.slice(10).forEach(add)
            more.remove()
          }
          board.append(more)
        }
      }
      if (partial) board.append(t('partial'))
    } catch {
      board.textContent = t('unavailable')
    } finally {
      clearTimeout(timer)
      refresh.disabled = false
    }
  }
  refresh.onclick = reload
  reload()
}
