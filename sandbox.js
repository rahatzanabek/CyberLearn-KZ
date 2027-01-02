'use strict'

// A bounded workbench for the course samples. Inputs are data only.
// No eval, shell, remote lookups or arbitrary file access.
Object.assign(copy,{
  sandbox:'Песочница|Зертхана|Sandbox',
  localLab:'Измени данные и запусти опыт. Изменения видны только тебе и не влияют на проверку ответа.|Деректерді өзгертіп, тәжірибені іске қос. Өзгерістер тек өзіңе көрінеді және жауапты тексеруге әсер етпейді.|Edit the sample and run it. Changes stay here and do not change the graded question.',
  sample:'Рабочая копия|Жұмыс көшірмесі|Working copy',
  runLab:'Запустить|Іске қосу|Run',
  restore:'Сбросить|Қалпына келтіру|Reset',
  badData:'Проверь формат данных и параметры или нажми «Сбросить».|Деректер пішімі мен баптауларды тексер немесе қалпына келтір.|Check the data format and parameters, or reset the sample.',
  noMatch:'Нет совпадений|Сәйкестік жоқ|No matches',
  noCrypto:'Для изменённого примера нужен Web Crypto.|Өзгертілген үлгі үшін Web Crypto қажет.|Web Crypto is required for edited samples.',
  terms:'Оставить строки со всеми словами|Барлық сөзі бар жолдар|Keep rows with every word',
  columnLab:'Символ от левого края|Сол жақтан таңба нөмірі|Character from the left',
  mode:'Порядок байтов|Байт реті|Byte order',
  stepsLab:'Число шагов|Қадам саны|Number of steps',
  bytesLab:'Сравнить байтов|Салыстырылатын байт саны|Bytes to compare',
  offsetLab:'Поправка часов ноутбука в минутах|Ноутбук уақытына түзету, минут|Laptop correction in minutes',
  redirects:'Начальный путь|Бастапқы жол|Starting path',
  cutoff:'День июня|Маусым күні|June day',
  coordinate:'Клетка на карте|Картадағы тор|Map square',
  alignLab:'Выравнивание записи|Жазбаны туралау|Record alignment',
  working:'Вычисляем…|Есептелуде…|Running…',
  labResult:'Результат|Нәтиже|Output'
})

const labControls = {
  'crypto-envelope':['terms','PRESS'],
  'web-redirect':['redirects','/go'],
  'web-cache':['terms','private'],
  'pwn-bytes':['mode','LE',['LE','BE']],
  'pwn-stack':['stepsLab','1'],
  'pwn-layout':['alignLab','4',['1','2','4','8']],
  'stego-lines':['columnLab','1'],
  'forensics-magic':['bytesLab','4'],
  'forensics-trace':['terms','S4 report'],
  'forensics-clock':['offsetLab','0'],
  'osint-poster':['terms','TEAM'],
  'osint-map':['coordinate','B1'],
  'osint-archive':['cutoff','10']
}

function ensure(ok) { if (!ok) throw Error('format') }
async function runSample(task, data, param='') {
  ensure(data && data.length<=2048 && param.length<=64)
  const lines = data.trim().split(/\r?\n/).map(l=>l.trim()).filter(Boolean)
  ensure(lines.length && lines.length<=60)
  const rows = lines.map(l=>l.split(/\s+/))
  const n = Number(param)
  const range = (v,a,b)=> ensure(Number.isInteger(v) && v>=a && v<=b)
  const filtered = () => {
    const words = param.toLowerCase().replaceAll(',',' ').trim().split(/\s+/)
    return lines.filter(line=>words.every(w=>line.toLowerCase().includes(w)))
  }
  switch (task.slug) {
    case 'crypto-signature':
    case 'crypto-digest':
    case 'stego-grid': {
      if (task.tool==='mask') {
        ensure(lines.every(row=>{const [s,m]=row.split('    ');return m && s.split(' ').length===m.split(' ').length && /^[○· ]+$/.test(m)}))
      } else if (task.tool==='digest') {
        ensure(data.split('\n').length>=4 && data.split('\n').slice(3).every(l=>l.includes('   ')))
      } else ensure(lines.length===4 && data.split('\n').length===4)
      const result = await inspectSample({...task,data}, data===task.data)
      return result
    }
    case 'crypto-envelope':
    case 'web-cache':
    case 'osint-poster':
      return filtered().sort().join('\n')
    case 'forensics-trace':
      return filtered().sort((a,b)=>a.split(/\s+/)[1]?.localeCompare(b.split(/\s+/)[1])).join('\n')
    case 'web-redirect': {
      // Resolve only against the supplied trace, even if a learner enters a URL.
      const map = new Map(rows.map(r=>[r[0],r]))
      let path=param
      const trace=[], seen=new Set()
      while (map.has(path)) {
        if(seen.has(path)) return trace.concat('↻ '+path).join('\n')
        seen.add(path)
        const row=map.get(path)
        trace.push(row.join('  '))
        if (!row[2]?.startsWith('Location=')) break
        path=row[2].slice(9)
      }
      return trace.join('\n')
    }
    case 'web-path': {
      const link = new URL(lines[1],lines[0])
      ensure(['https:','http:'].includes(link.protocol))
      return link.pathname
    }
    case 'pwn-bytes': {
      ensure(rows.length===2 && rows[1].length>=3 && rows[0].length===rows[1].length)
      const bytes=rows[1].slice(1)
      ensure(bytes.every(v=>/^[0-9a-f]{2}$/i.test(v)))
      return bytes.slice(1).map((b,i)=>rows[0][i+1]+'   0x'+(param==='LE'?b+bytes[i]:bytes[i]+b)).join('\n')
    }
    case 'pwn-stack': {
      range(n,1,rows.length)
      const stack=[], reg=new Map(), trace=[]
      for (const [id,op,arg] of rows.slice(0,n)) {
        if (op==='PUSH') { range(Number(arg),-65535,65535); stack.push(Number(arg)) }
        else { ensure(op==='POP' && stack.length && /^[A-Z]$/.test(arg)); reg.set(arg,stack.pop()) }
        trace.push(id+'  ['+stack.join(', ')+']  '+[...reg].map(([k,v])=>k+'='+v).join('  '))
      }
      return trace.join('\n')
    }
    case 'pwn-layout': {
      range(n,1,16)
      const trace=[]
      let end=0
      for (const [field,size,align] of rows.slice(1)) {
        range(Number(align),1,64); range(Number(size),1,1024)
        const start=Math.ceil(end/align)*align
        trace.push(field+'   +'+(start-end)+'   ['+start+'…'+(start+Number(size)-1)+']')
        end=start+Number(size)
      }
      return trace.concat('Σ  '+Math.ceil(end/n)*n+' B').join('\n')
    }
    case 'stego-lines':
      range(n,1,128)
      return lines.map(l=>Array.from(l)[n-1] || '·').join(' ')
    case 'stego-pixels':
      return rows.filter(row=>row.length===8).map(row=>{
        const bits=row.map(v=>{ range(Number(v),0,255);return Number(v)%2 }).join('')
        const value=parseInt(bits,2)
        return bits+'   '+value+'   '+(value>=32 && value<=126 ? String.fromCharCode(value):'·')
      }).join('\n')
    case 'forensics-magic':
      range(n,1,rows[0].length-1)
      return rows.slice(1).map(([id,...bytes])=>{
        ensure(bytes.length>=n)
        return id+'  '+bytes.slice(0,n).map((b,i)=>b.toUpperCase()===rows[0][i+1].toUpperCase()?'✓':'×').join(' ')
      }).join('\n')
    case 'forensics-clock': {
      range(n,-1440,1440); ensure(rows.length===2)
      const times=rows.map(([,zone,day,month,clock],i)=>{
        ensure(month==='JAN' && /^UTC[+-]\d\d$/.test(zone) && /^\d\d:\d\d$/.test(clock))
        const [h,m]=clock.split(':').map(Number)
        range(h,0,23);range(m,0,59);range(Number(day),1,31)
        return (Number(day)-1)*1440+(h-Number(zone.slice(3)))*60+m+(i===0?n:0)
      })
      return times.map((v,i)=>rows[i][0]+'   '+new Date(Date.UTC(2026,0,1,0,v)).toISOString().slice(5,16).replace('T',' ')+' UTC')
        .concat('Δ  '+(times[1]-times[0])+' min').join('\n')
    }
    case 'osint-map': {
      const [col,row] = param.toUpperCase()
      ensure(/^[A-Z][0-9]$/i.test(param))
      const i=rows[0].indexOf(col), j=rows.findIndex(r=>r[0]===row)
      ensure(i>=0 && j>0 && rows[j][i+1])
      const cell=(y,x)=>x>=0 && y>0 && rows[y]?.[x+1] || '·'
      return ['↑ '+cell(j-1,i),'← '+cell(j,i-1)+'    ['+cell(j,i)+']    '+cell(j,i+1)+' →','↓ '+cell(j+1,i)].join('\n')
    }
    case 'osint-archive':
      range(n,1,30)
      return lines.filter(s=>!/^\d/.test(s)||Number(s.slice(0,2))<=n).join('\n')
    default: throw Error('sample')
  }
}

function mountSandbox(task) {
  const box = $('#workbench')
  const control = labControls[task.slug]
  const parameter = control ? (control[2]
    ? '<select id="lab-param">'+control[2].map(s=>'<option>'+s+'</option>').join('')+'</select>'
    : '<input id="lab-param" maxlength="64" autocomplete="off" spellcheck="false">') : ''
  box.innerHTML = `<summary>${t('sandbox')}</summary>
    <p>${t('localLab')}</p>
    <label for="lab-data">${t('sample')}</label>
    <textarea id="lab-data" autocomplete="off" spellcheck="false" maxlength="2048" rows="${Math.min(8,task.data.split('\n').length+1)}"></textarea>
    ${control ? '<label class="lab-setting" for="lab-param">'+t(control[0])+parameter+'</label>' : ''}
    <div class="actions"><button type="button" class="primary" id="lab-run">${t('runLab')}</button>
    <button type="button" id="lab-reset">${t('restore')}</button></div>
    <pre id="lab-out" aria-live="polite" aria-label="${t('labResult')}" hidden></pre>`
  const area = $('#lab-data'), arg=$('#lab-param'), out=$('#lab-out')
  let version=0
  const clear=()=>{version++;out.hidden=true;out.textContent=''}
  const reset=()=>{
    area.value=task.data
    if(control) arg.value=control[1]
    clear()
  }
  reset()
  area.oninput=clear
  if(control) arg.oninput=clear
  $('#lab-reset').onclick=reset
  $('#lab-run').onclick=async()=>{
    const id=++version
    out.hidden=false
    out.textContent=t('working')
    try {
      const result=await runSample(task,area.value,control?arg.value.trim():'')
      if (version===id) out.textContent=result || t('noMatch')
    } catch {
      if (version===id) out.textContent=t('badData')
    }
  }
}
