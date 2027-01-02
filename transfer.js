'use strict'

// Optional manual transfer between origins. No names, answers, or permissions.
Object.assign(copy,{
  transferProgress:'Перенести прогресс|Нәтижелерді көшіру|Transfer progress',
  transferNote:'Скопируй код и вставь его в свой профиль на другом устройстве. В коде только номера занятий, задач и видео. Для зачёта XP в общем рейтинге нужно подтвердить решения после входа.|Кодты көшіріп, басқа құрылғыдағы профиліңе қой. Кодта тек сабақ, есеп пен видео нөмірлері бар. XP рейтингке қосылуы үшін кіріп, жауаптарды раста.|Copy this code into your profile on the other device. It includes only lesson, challenge and video IDs. Verify CTF answers after signing in for leaderboard XP.',
  copyTransfer:'Скопировать код|Кодты көшіру|Copy code',
  transferReady:'Код скопирован|Код көшірілді|Code copied',
  transferEmpty:'Пока нет пройденных заданий или видео.|Әзірше аяқталған тапсырма немесе видео жоқ.|No completed exercises or videos yet.'
})
function transferCode(){
  const keys=[...solved,...Array.from(done,i=>'basic-'+i),...Array.from(watched,i=>'video-'+i)]
  return keys.length ? 'KZ1:'+keys.join(',') : ''
}
function showTransfer(){
  stopMovie()
  const code=transferCode()
  $('article').innerHTML='<small>CYBERLEARN KZ</small><h2 id="task-title">'+t('transferProgress')+'</h2><p>'+t(code?'transferNote':'transferEmpty')+'</p>'
  if(code) {
    const output=document.createElement('textarea')
    output.readOnly=true
    output.rows=3
    output.setAttribute('aria-label',t('transferProgress'))
    output.value=code
    const button=document.createElement('button')
    const status=document.createElement('output')
    status.setAttribute('aria-live','polite')
    button.className='primary'
    button.textContent=t('copyTransfer')
    button.onclick=()=>copyText(code,status,'transferReady')
    $('article').append(output,button,status)
  }
  prepareDialog(null)
}
