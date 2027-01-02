'use strict'

const levels = ['novice', 'normal', 'advanced']
const solved = new Set()
const pointSum = list => list.reduce((sum, item) => sum + item.points, 0)
const scoreFor = ids => pointSum(challenges.filter(item => ids.has(item.slug)))
const maxScore = pointSum(challenges)
const inTrack = track => challenges.filter(task => !track || task.track === track.key)
const trackOf = task => tracks.find(track => track.key === task.track)
const pending = list => list.find(item => !solved.has(item.slug))
let activeTrack = null
let levelFilter = 0
let onlyNew = false

function listed() {
  return inTrack(activeTrack).filter(task =>
    (!levelFilter || task.level === levelFilter) && (!onlyNew || !solved.has(task.slug)))
}

function renderArena(root) {
  const bar = $('#track-bar')
  if (tab === 6 && !activeTrack) {
    root.className = 'topics disciplines'
    for (const track of tracks) {
      const list = inTrack(track)
      const passed = list.filter(task => solved.has(task.slug))
      const entry = document.createElement('button')
      entry.className = 'subject discipline'
      entry.dataset.track = track.key
      entry.innerHTML = `
        <div class="preview">
          <small>${track.key.toUpperCase()}</small>
          <svg viewBox="0 0 32 32" aria-hidden="true">${track.icon}</svg>
          <span>${passed.length === list.length ? '✓ ' : ''}${passed.length} / ${list.length}</span>
        </div>
        <div class="details"><h2>${translate(track.name)}</h2><p>${translate(track.description)}</p></div>
        <div class="track-foot">
          <div class="segments">${list.map(task => `<i class="${solved.has(task.slug) ? 'lit' : ''}"></i>`).join('')}</div>
          <span>${pointSum(passed)} / ${pointSum(list)} XP</span>
          <b>${t('enter')} →</b>
        </div>`
      entry.onclick = () => navigate(6, track)
      root.append(entry)
    }
    return
  }
  root.className = 'challenge-grid'
  const pool = inTrack(activeTrack)
  const passed = pool.filter(c => solved.has(c.slug))
  bar.hidden = false
  bar.innerHTML = `
    <button id="all-tracks" class="text-action">← ${t('tracks')}</button>
    <div class="track-title"><h2>${activeTrack ? translate(activeTrack.name) : t('tasks')}</h2>
      <em>${passed.length} / ${pool.length} · ${pointSum(passed)} XP</em></div>
    <div class="filters">
      <select id="level" aria-label="${t('allLevels')}">${['allLevels', ...levels].map((key,i) => `<option value="${i}">${t(key)}</option>`).join('')}</select>
      <label><input id="only-new" type="checkbox"> ${t('unsolved')}</label>
    </div>`
  $('#all-tracks').onclick = () => navigate(6)
  $('#level').selectedIndex = levelFilter
  $('#only-new').checked = onlyNew
  $('#level').onchange = event => {
    levelFilter = event.target.selectedIndex
    render()
    $('#level').focus()
  }
  $('#only-new').onchange = event => {
    onlyNew = event.target.checked
    render()
    $('#only-new').focus()
  }
  const list = listed()
  if (!list.length) root.innerHTML = '<p class="empty">' + t('noTasks') + '</p>'
  for (const task of list) {
    const ok = solved.has(task.slug)
    const entry = document.createElement('button')
    entry.className = 'card challenge' + (ok ? ' finished' : '')
    entry.dataset.challenge = task.slug
    entry.innerHTML = `
      <span class="label"><small>${translate(trackOf(task).name)} / ${number(task.level - 1)}</small><em>${task.points} XP</em></span>
      <h2>${translate(task.rows[0])}</h2>
      <p>${task.rows[1]}</p>
      <span class="difficulty"><i class="bars bars-${task.level}" aria-hidden="true"><i></i><i></i><i></i></i>
        ${t(levels[task.level - 1])}<b>${ok ? '✓ ' + t('solved') : t('open') + ' →'}</b></span>`
    entry.onclick = () => openChallenge(task)
    root.append(entry)
  }
}

const matchesFlag = (task, value) => {
  const input = value.trim().toUpperCase()
  return input === task.flag || input === 'KZ{' + task.flag + '}'
}

function walkthrough(task) {
  return `<ol>${task.steps.map(step => '<li>' + translate(step) + '</li>').join('')}</ol><code>KZ{${task.flag}}</code>`
}

function openChallenge(task) {
  stopMovie()
  if (tab !== 7 && (tab !== 6 || !activeTrack || activeTrack.key !== task.track)) {
    switchTab(6, trackOf(task))
  }
  const passed = solved.has(task.slug)
  $('article').innerHTML = `
    <small>${label(task)} · ${task.points} XP</small>
    <h2 id="task-title">${translate(task.rows[0])}</h2>
    <p>${translate(task.rows[2])}</p>
    <pre class="${task.tool === 'digest' ? 'digest' : ''}"></pre>
    ${task.tool ? `<button id="inspect">${t(task.tool)}</button><pre id="evidence" hidden></pre>` : ''}
    <details id="workbench"></details>
    <div id="exercise">
      <details><summary>${t('hint')}</summary><p>${translate(task.rows[3])}</p></details>
      <details class="steps" ${passed ? 'open' : ''}><summary>${t(passed ? 'how' : 'howBefore')}</summary>${walkthrough(task)}</details>
      <form><label for="flag">${t('tryFlag')}</label>
        <div class="flag-row"><input id="flag" maxlength="64" required autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="KZ{...}">
        <button class="primary">${t('check')}</button></div>
      </form>
    </div><output id="result" aria-live="polite"></output>`
  $('pre').textContent = task.data
  mountSandbox(task)
  if (task.tool) {
    const button = $('#inspect'), output = $('#evidence')
    button.onclick = async () => {
      button.disabled = true
      output.textContent = await inspectSample(task)
      output.hidden = false
      button.disabled = false
    }
  }
  $('form').onsubmit = event => {
    event.preventDefault()
    if (!matchesFlag(task, $('#flag').value)) {
      $('#result').textContent = t('wrongFlag')
      $('#flag').focus()
      return
    }
    const fresh = !solved.has(task.slug)
    solved.add(task.slug)
    saveProgress()
    render()
    const next = pending(listed())
    const complete = !pending(inTrack(trackOf(task)))
    const summary = solved.size === challenges.length ? t('ctfDone') : complete ? t('trackDone') : t('correct')
    $('#result').textContent = ''
    $('#exercise').innerHTML = `
      <aside class="steps"><b>✓ ${summary} · ${fresh ? '+' + task.points + ' XP' : t('duplicate')}</b>
      <p>${t('own')} · ${scoreFor(solved)} / ${maxScore} XP</p></aside>
      <h3>${t('how')}</h3>${walkthrough(task)}
      <button class="primary">${t(next ? 'next' : 'tracks')} →</button>
      <button id="to-top">${t('top')} · ${scoreFor(solved)} XP</button>
      <button id="back">${t('back')}</button>`
    $('#exercise .primary').onclick = () => {
      if (next) openChallenge(next)
      else {
        dialog.close()
        navigate(6)
      }
    }
    $('#to-top').onclick = () => { dialog.close(); navigate(5) }
    $('#back').onclick = () => dialog.close()
    $('#exercise .primary').focus({ preventScroll: true })
    $('#exercise').scrollIntoView({ block: 'nearest' })
  }
  prepareDialog(task)
}

// The trusted key and signatures come from the course. Edited text stays in memory.
async function inspectSample(task, allowReference = true) {
  const lines = task.data.split('\n')
  if (task.tool === 'mask') {
    return lines.map(row => {
      const [letters, mask] = row.split('    ')
      return mask.split(' ').map((v,i) => v === '○' ? letters.split(' ')[i] : '·').join('  ')
    }).join('\n')
  }
  const decode = value => Uint8Array.from(atob(value), ch => ch.charCodeAt(0))
  const format = values => values.map((v,i) => names[i] + '   ' + v).join('\n')
  const rows = task.tool === 'digest' ? lines.slice(3) : lines
  const names = rows.map(line => line.split(' ')[0])
  try {
    const encoder = new TextEncoder()
    if (task.tool === 'digest') {
      return format(await Promise.all(rows.map(async line => {
        const bytes = encoder.encode(line.slice(line.indexOf('   ') + 3))
        const digest = await crypto.subtle.digest('SHA-256', bytes)
        return Array.from(new Uint8Array(digest), x => x.toString(16).padStart(2,'0')).join('')
      })))
    }
    const key = await crypto.subtle.importKey('spki', decode(samples.key), { name: 'ECDSA', namedCurve: 'P-256' }, false, ['verify'])
    return format(await Promise.all(rows.map(async (line, i) => {
      const ok = await crypto.subtle.verify({ name: 'ECDSA', hash: 'SHA-256' }, key, decode(samples.signatures[i]), encoder.encode(line))
      return ok ? 'OK' : 'FAIL'
    })))
  } catch {
    if (!allowReference) return t('noCrypto')
    // Some offline browsers disable SubtleCrypto for local files.
    return t('sampleResult') + '\n' + format(task.tool === 'digest' ? samples.digests : ['FAIL','OK','OK','OK'])
  }
}
