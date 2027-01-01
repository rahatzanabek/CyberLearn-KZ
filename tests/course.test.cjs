// Fast checks without network access. Real DOM and layout tests live in browser.py.
const test = require('node:test')
const assert = require('node:assert/strict')
const vm = require('node:vm')
const fs = require('node:fs')
const path = require('node:path')

const script = new vm.Script(['content.js', 'videos.js', 'academy.js', 'features.js', 'app.js'].map(file =>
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
      children: [], dataset: {}, classList: { toggle() {}, add() {}, remove() {} },
      setAttribute(k, v) { this[k] = v },
      append(...nodes) { this.children.push(...nodes) }, pause() {},
      replaceChildren() { this.children = [] },
      focus() {}, scrollIntoView() {}, select() {},
      showModal() { this.open = true },
      close() { this.open = false; this.onclose?.() },
      querySelectorAll() { return answers }
    }
  }
  const answers = Array.from({ length: 3 }, element)
  const nav = Array.from({ length: 6 }, element)
  const $ = selector => {
    if (!elements.has(selector)) elements.set(selector, element())
    return elements.get(selector)
  }
  const context = vm.createContext({
    AbortController, setTimeout, clearTimeout, URLSearchParams, localStorage: storage, location,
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

test('public URL, sitemap and initial course content agree with the app', () => {
  const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8')
  const sitemap = fs.readFileSync(path.join(__dirname, '..', 'sitemap.xml'), 'utf8')
  const { $, read } = boot({})
  assert.equal(read('site'), site)
  assert.ok(html.includes(`<link rel="canonical" href="${site}">`))
  assert.ok(sitemap.includes(`<loc>${site}</loc>`))
  assert.ok(html.includes(`<title>${read('document.title')}</title>`))
  assert.ok(html.includes(`<h1>${$('#intro h1').textContent}</h1>`))
  assert.ok(html.includes(`<p>${$('#intro p').textContent}</p>`))
  assert.ok(html.includes(`<small id="outline">${$('#outline').textContent}</small>`))
  for (const lang of [1, 2]) {
    const page = boot({ lang })
    assert.equal(page.read('document.title'), 'CyberLearn KZ — ' + page.$('#intro h1').textContent)
  }
})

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

const complete = Array.from({length: 12}, (_,i) => i)
test('topics, all 18 local movies, transcripts, links, quiz translations and saved viewing history', async () => {
  for (const [lang, code] of ['ru', 'kk', 'en'].entries()) {
    const home = boot({lang})
    assert.equal(home.read('tab'), 3)
    assert.equal(home.$('#cards').children.length, 6)
    const lines = home.read('[...videos.flat(), ...everyday, ...quiz.flat().filter(s=>typeof s==="string")]')
    for (const line of lines) {
      assert.equal(line.split('|').length,3)
      assert.ok(line.split('|').every(s => s.trim().length))
    }
    home.nav[4].onclick()
    assert.equal(home.$('#cards').children.length, 6)
    for (let i=1; i<=6; i++) {
      const name = 'media/' + i + '-' + code + '.mp4'
      const movie = fs.readFileSync(path.join(__dirname, '..', name))
      assert.equal(movie.toString('ascii',4,8),'ftyp')
      const { $, read, copied, state } = boot({lang}, '#video-' + i)
      assert.equal(read('dialog.open'),true)
      assert.ok($('article').innerHTML.includes(name))
      assert.equal(($('article').innerHTML.match(/<li>/g)||[]).length,4)
      await $('#copy-video').onclick()
      assert.equal(copied[0],site+'#video-'+i)
      $('video').onended()
      assert.deepEqual(state(),{lang,done:[],watched:[i-1]})
      $('#movie-lab').onclick()
      assert.equal(read('current.slug'),'ctf-'+i)
      assert.equal($('video').onplay,null)
    }
    const author = boot({lang}, '#author')
    assert.match(author.$('article').innerHTML, /@rahatzanabek/)
  }
})

test('only graduates unlock the quiz, mistakes map to topics and best score persists', () => {
  for (const lang of [0,1,2]) {
    const locked = boot({lang,done:complete.slice(1),best:6})
    locked.read('startQuiz()')
    assert.equal(locked.read('rankingDraft()'),null)
    assert.equal(locked.$('dialog').open,undefined)
    const run = (state, score) => {
      const s = boot(state)
      const {$,read} = s
      read('startQuiz()')
      for(let i=0;i<6;i++) {
        const expected = read('translate(quiz['+i+'][1+quiz['+i+'][4]])')
        const options = $('#answers').children.slice(-3)
        const chosen = options.find(b => (b.textContent === expected) === (i<score))
        chosen.onclick()
        chosen.onclick()
        assert.ok(options.every(b => b.disabled))
        assert.equal(options.filter(b => b.textContent.startsWith('✓')).length, 1)
        $('#advance').onclick()
      }
      assert.equal($('#revisit').children.length,6-score)
      assert.deepEqual(s.state().done,complete)
      assert.equal(s.opened.length,0)
      const url = new URL(read('rankingDraft()'))
      assert.equal(url.origin+url.pathname,'https://github.com/rahatzanabek/CyberLearn-KZ/issues/new')
      assert.equal(url.searchParams.get('title'),'[CyberLearn KZ] 12/12 · '+s.state().best+'/6')
      assert.ok(url.searchParams.get('body').includes('CyberLearn-KZ-Ranking-v1'))
      return s.state()
    }
    const a=run({lang,done:complete},0)
    assert.equal(a.best,0)
    const b=run(a,6)
    assert.equal(b.best,6)
    assert.equal(run(b,3).best,6)
  }
})

test('ranking requires explicit consent, one best score per login, shared ranks and no feedback/PRs', () => {
  const {read}=boot({lang:1,done:complete,best:5})
  const draft=new URL(read('rankingDraft()'))
  const issue={state:'open',number:1,title:draft.searchParams.get('title'),body:draft.searchParams.get('body')}
  const user=(login,n=5,options={})=>({...issue,title:issue.title.replace('5/6',n+'/6'),user:{type:'User',login},...options})
  const rows=[
    user('First',0),user('first',6,{number:2}),user('Ada',6),user('tester'),user('low',0),
    user('bad',7),user('bad2',2,{locked:true}),user('not-ok',2,{labels:[{name:'invalid'}]}),
    user('removed',5,{state:'closed'}),user('feedback',3,{title:'[RU] Отзыв — CTF / 01'}),
    user('unused',5,{body:'CyberLearn-KZ-Ranking-v1'}),user('oops',5,{body:''}),
    user('pr',6,{pull_request:{}}),user('<html>'),user('bot',5,{user:{type:'Bot',login:'robot'}})
  ]
  const result=read('standings('+JSON.stringify(rows)+')')
  assert.deepEqual(Array.from(result,x=>[x.login,x.score,x.rank,x.issue]),[
    ['Ada',6,1,1],['first',6,1,2],['tester',5,3,1],['low',0,4,1]
  ])
})

test('only ranking view fetches GitHub public data, supports pagination, failures and result removal', async () => {
  const {read,nav,$}=boot({})
  read(`let calls=0
    var fetch = async (url,options) => {
      calls++
      if(!url.startsWith('https://api.github.com/repos/rahatzanabek/CyberLearn-KZ/issues?') ||
        options.credentials!=='omit'||options.referrerPolicy!=='no-referrer') throw Error('Unexpected fetch')
      return {ok:true,json:async()=>url.endsWith('page=1')?Array(100).fill({}):[]}
    }`)
  nav[0].onclick()
  nav[3].onclick()
  nav[4].onclick()
  assert.equal(read('calls'),0)
  $('#board').isConnected=true
  nav[5].onclick()
  await new Promise(resolve=>setImmediate(resolve))
  assert.equal(read('calls'),2)
  assert.match($('#board').innerHTML,/Пока никто/)
  read('fetch=async()=>({ok:false,status:403})')
  await $('#reload').onclick()
  assert.match($('#board').textContent,/Не удалось/)
  assert.equal($('#reload').disabled,false)
  assert.equal(read('rankingDraft()'),null)
})
