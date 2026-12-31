// Fast checks without network access. Real DOM and layout tests live in browser.py.
const test = require('node:test')
const assert = require('node:assert/strict')
const vm = require('node:vm')
const fs = require('node:fs')
const path = require('node:path')

const script = new vm.Script(['content.js', 'app.js'].map(file =>
  fs.readFileSync(path.join(__dirname, '..', file), 'utf8')).join('\n;'))
const key = 'cyberlearn-kz-v1'
const site = 'https://rahatzanabek.github.io/CyberLearn-KZ/'
function boot(state, hash = '', blocked = false) {
  let raw = JSON.stringify(state)
  const storage = {
    getItem(k) {
      assert.equal(k, key)
      if (blocked) throw Error('storage disabled')
      return raw
    },
    setItem(k, data) {
      assert.equal(k, key)
      if (blocked) throw Error('storage disabled')
      raw = data
    }
  }
  const elements = new Map()
  const opened = []
  const copied = []
  const location = { hash, protocol: 'https:', pathname: '/CyberLearn-KZ/', search: '' }
  function element() {
    return {
      children: [], dataset: {}, classList: { toggle() {}, add() {} },
      setAttribute(k, v) { this[k] = v },
      append(node) { this.children.push(node) },
      replaceChildren() { this.children = [] },
      focus() {}, scrollIntoView() {}, select() {},
      showModal() { this.open = true },
      close() { this.open = false; this.onclose?.() },
      querySelectorAll() { return answers }
    }
  }
  const answers = Array.from({ length: 3 }, element)
  const nav = Array.from({ length: 3 }, element)
  const $ = selector => {
    if (!elements.has(selector)) elements.set(selector, element())
    return elements.get(selector)
  }
  const context = vm.createContext({
    URLSearchParams, localStorage: storage, location,
    history: { replaceState(_state, _title, path) {
      assert.equal(path, '/CyberLearn-KZ/')
      location.hash = ''
    } },
    document: { querySelector: $, querySelectorAll: () => nav, createElement: element, documentElement: {} },
    navigator: { clipboard: { writeText: async s => { copied.push(s) } } },
    window: { addEventListener() {}, open(url) { opened.push(url) } }
  })
  script.runInContext(context)
  return {
    $, nav, answers, copied, opened, state: () => JSON.parse(raw),
    read: code => vm.runInContext(code, context)
  }
}

test('12 stable IDs, unique links and complete RU/KK/EN strings', () => {
  const { read } = boot({})
  const tasks = read('activities')
  assert.deepEqual(Array.from(tasks, t => t.id), Array.from({length: 12}, (_, i) => i))
  assert.equal(new Set(tasks.map(t => t.slug)).size, 12)
  const texts = Object.values(read('copy'))
  for (const task of tasks) {
    assert.equal(task.rows.length, task.tab ? 4 : 8)
    texts.push(...task.rows)
    if (task.tab) texts.push(task.solution)
  }
  for (const s of texts) {
    assert.equal(s.split('|').length, 3, s)
    assert.ok(s.split('|').every(v => v.trim()), s)
  }
})

test('all 64 legacy progress sets for each language keep the previous badges and next activity', () => {
  for (const lang of [0, 1, 2]) {
    for (let mask = 0; mask < 64; mask++) {
      const done = [0,1,2,3,4,5].filter(i => mask & (1 << i))
      const { $, read } = boot({ lang, done })
      assert.equal($('select').selectedIndex, lang)
      assert.equal($('progress').value, done.length)
      assert.equal($('progress').max, 12)
      const earned = Array.from(read('achievements()'), a => a[1])
      assert.deepEqual(earned, [!!mask, (mask & 7) === 7, (mask & 56) === 56, false, false, false])
      const next = [0,1,2,3,4,5,6].find(i => !done.includes(i))
      assert.equal(read('nextTask().id'), next)
      assert.equal($('#cards').children.find(c => c.className.includes('up-next')).dataset.task, String(next))
    }
  }
})

for (const lang of [0, 1, 2]) {
  test('complete course with mistakes and reloads, language ' + lang, () => {
    let state = { lang, done: [] }
    const expected = [1,2,0,'B','104','NOTE',1,2,0,'A2','R4','24']
    for (let id = 0; id < expected.length; id++) {
      const a = expected[id]
      const { $, read, answers, state: saved } = boot(state)
      $('#start').onclick()
      assert.equal(read('current.id'), id)
      const attempt = ok => {
        if (typeof a === 'number') answers[ok ? a : (a + 1) % 3].onclick()
        else {
          $('input').value = ok ? ' kz{' + a.toLowerCase() + '} ' : 'bad'
          $('form').onsubmit({ preventDefault() {} })
        }
      }
      attempt(false)
      assert.ok($('#result').textContent)
      assert.equal($('progress').value, id)
      attempt(true)
      assert.equal($('progress').value, id + 1)
      assert.doesNotMatch($('#exercise').innerHTML, /undefined/)
      state = saved()
      $('#exercise .primary').onclick()
      if (id < 11) assert.equal(read('current.id'), id + 1)
      else assert.equal(read('tab'), 2)
    }
    const { $, nav, answers } = boot(state)
    assert.equal($('#cards').children.filter(c => c.innerHTML.includes('✓')).length, 6)
    nav[0].onclick()
    $('#cards').children[0].onclick()
    answers[1].onclick()
    assert.equal($('progress').value, 12)
  })
}

test('links, private copy and explicit GitHub draft never change course progress', async () => {
  const state = { lang: 1, done: [0,1] }
  const { $, read, copied, opened, state: saved } = boot(state, '#ctf-5')
  assert.equal(read('current.id'), 10)
  assert.equal(read('location.hash'), '')
  await $('#share-task').onclick()
  assert.equal(copied[0], site + '#ctf-5')
  $('#feedback-toggle').onclick()
  $('#draft').onclick()
  assert.equal(opened.length, 0)
  $('#comment-text').value = 'Түсінікті & 10% + #? <example>'
  $('#copy-feedback').onclick()
  assert.ok(copied[1].includes($('#comment-text').value))
  assert.ok(copied[1].includes(site + '#ctf-5'))
  assert.equal(opened.length, 0)
  $('#draft').onclick()
  const url = new URL(opened[0])
  assert.equal(url.origin + url.pathname, 'https://github.com/rahatzanabek/CyberLearn-KZ/issues/new')
  assert.ok(url.searchParams.get('body').includes($('#comment-text').value))
  assert.match(url.searchParams.get('title'), /KK.*CTF \/ 05/)
  assert.deepEqual(saved(), state)
  $('#close').onclick()
  assert.equal($('#comment-text').value, '')
  $('#comment').onclick()
  assert.equal($('#feedback').hidden, false)
  assert.equal($('.tools').hidden, true)
  const bad = boot(state, '#not-an-activity')
  assert.equal(bad.read('current'), null)
  bad.read('navigator.clipboard = undefined')
  await bad.$('#share').onclick()
  assert.equal(bad.$('#share-status').children[0].value, site)
})

test('invalid progress and disabled storage', () => {
  const a = boot({ lang: 42, done: [2, 2, 19, '5', -1] })
  assert.equal(a.$('progress').value, 1)
  assert.equal(a.$('select').selectedIndex, 0)
  const b = boot({}, '#lesson-4', true)
  b.answers[1].onclick()
  assert.equal(b.$('progress').value, 1)
  assert.match(b.$('#storage').textContent, /перезагрузки/)
})
