(function initialize(){
  const data=window.COMET, page=document.body.dataset.page;
  const has=k=>Object.hasOwn(data.names,k)
  function detect(lang){
    if(!lang)return
    let name=lang.replace(/_/g,'-')
    if(has(name))return name
    if(/^zh-(tw|hk|mo|hant)/i.test(name))return 'zh-Hant'
    if(/^zh/i.test(name))return 'zh-Hans'
    if(/^shi/i.test(name))return /^shi-Arab/i.test(name)?'shi-Arab':'shi-Latn'
    if(/^pt-(pt|ao|mz|cv|gw|tl)/i.test(name))return 'pt-PT'
    if(/^en-(au|nz|ie|gb)/i.test(name))return 'en-GB'
    const base=name.split('-')[0].toLowerCase()
    return has(base)?base:({tl:'fil',no:'nb',nn:'nb',iw:'he',in:'id'})[base]
  }
  const auto=()=>Array.from(navigator.languages||[navigator.language]).map(detect).find(Boolean)||'en'
  let query=new URL(location.href),fromQuery=query.searchParams.get('lang'),saved
  try{saved=localStorage.getItem('comet-language')}catch{}
  let locked=has(fromQuery)||has(saved),language=has(fromQuery)?fromQuery:has(saved)?saved:auto()
  let filter=['apps','games'].includes(query.searchParams.get('type'))?query.searchParams.get('type'):'all'
  const $=s=>document.querySelector(s),$$=s=>Array.from(document.querySelectorAll(s))
  function remember(){
    if(locked)query.searchParams.set('lang',language)
    else query.searchParams.delete('lang')
    if(filter!=='all')query.searchParams.set('type',filter)
    else query.searchParams.delete('type')
    query.hash=location.hash
    try{history.replaceState(null,'',query.href)}catch{}
    try{if(locked)localStorage.setItem('comet-language',language);else localStorage.removeItem('comet-language')}catch{}
  }
  function mount(){
    const r=render(data,page,language,locked,filter)
    document.documentElement.lang=r.locale
    document.documentElement.dir=r.rtl?'rtl':'ltr'
    document.title=r.pageTitle
    $('meta[name=description]').content=r.desc
    $('#app').innerHTML=r.markup
    const dialog=$('dialog'),input=$('dialog input')
    const close=()=>dialog.close()
    $('.lang').onclick=()=>{dialog.showModal();input.focus({preventScroll:true})}
    $('.close').onclick=close
    dialog.onclick=e=>{if(e.target===dialog){const b=dialog.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)close()}}
    let display
    try{display=new Intl.DisplayNames([r.locale],{type:'language'})}catch{}
    const fields=$$('[data-locale]').map(button=>{
      const code=button.dataset.locale
      let extra=''
      try{if(code!=='auto')extra=display.of(code)+' '+new Intl.DisplayNames(['en'],{type:'language'}).of(code)}catch{}
      return [button,code+' '+button.textContent+' '+extra]
    })
    const fold=s=>s.normalize('NFD').replace(/\p{Diacritic}/gu,'').toLowerCase().trim()
    input.oninput=()=>{
      const needle=fold(input.value)
      fields.forEach(([b,k])=>{b.hidden=!fold(k).includes(needle)})
      $('.empty').hidden=fields.some(([b])=>!b.hidden)
    }
    input.onkeydown=e=>{
      if(e.key==='Enter'){
        e.preventDefault()
        const choice=fields.find(([b])=>!b.hidden)
        if(choice)choice[0].click()
      }
    }
    fields.forEach(([b])=>b.onclick=()=>{
      locked=b.dataset.locale!=='auto'
      language=locked?b.dataset.locale:auto()
      close();remember();mount();$('.lang').focus({preventScroll:true})
    })
    $$('[data-filter]').forEach(b=>b.onclick=()=>{
      filter=b.dataset.filter
      $$('[data-filter]').forEach(o=>o.setAttribute('aria-pressed',String(o===b)))
      $$('.card').forEach(c=>c.hidden=filter!=='all'&&filter!==c.dataset.kind)
      remember()
    })
    $$('[data-doc]').forEach(b=>b.onclick=()=>{
      $$('[data-doc]').forEach(o=>o.setAttribute('aria-pressed',String(o===b)))
      $$('.reading section').forEach(s=>s.hidden=s.lang!==b.dataset.doc)
    })
  }
  mount()
  if(location.hash.length>1)document.getElementById(location.hash.slice(1))?.scrollIntoView()
  if(has(fromQuery))remember()
  window.addEventListener('languagechange',()=>{if(!locked){language=auto();mount()}})
})()
