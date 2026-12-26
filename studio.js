function render(D,slug,language,locked,filter) {
  const {names,products,copy,aliases,english,legal,company,titles,stores,more={}}=D
  const key=aliases[language]||language, t=key==='en-GB'?english:copy[key], n=company[key]||company.en, home=slug==='index', missing=slug==='404', id=products.findIndex(p=>p[2]===slug)
  const rtl=['he','ar','fa','ur'].includes(key)
  const title=i=>{const n=titles[products[i][0]];return n[key]||n.en}
  const own=i=>more[products[i][0]], at=i=>products.slice(0,i).filter(p=>!more[p[0]]).length, said=(i,j)=>{const q=own(i);return q?(q.textos[key]||q.textos.en)[j]:t[(j?34:17)+at(i)]}
  const isLaw=Object.hasOwn(legal,slug), isAbout=slug==='sobre', isSupport=slug==='suporte'
  const icons={
    globe:'<circle cx="12" cy="12" r="9.4"/><ellipse cx="12" cy="12" rx="4.1" ry="9.4"/><path d="M3 12h18"/>',
    chevron:'<path d="m6 9 6 6 6-6"/>',
    grid:'<rect x="3" y="3" width="7" height="7" rx="1.8"/><rect x="14" y="3" width="7" height="7" rx="1.8"/><rect x="3" y="14" width="7" height="7" rx="1.8"/><rect x="14" y="14" width="7" height="7" rx="1.8"/>',
    phone:'<rect x="5.5" y="2" width="13" height="20" rx="3"/><path d="M11 18h2"/>',
    game:'<path d="M8 5h8c3 0 4 2 5 7l1 5c.4 3-2.5 4-4.4 2L15 16H9l-2.6 3C4 21 1.6 20 2 17l1-5q1-7 5-7Z"/><path d="M6 10.5h4m-2-2v4m7-1h.1m2-2h.1"/>',
    mail:'<rect x="2" y="5" width="20" height="14" rx="3"/><path d="m3 6 9 7 9-7"/>',
    call:'<path d="m7 3 3 5-2 3q1.5 4 5 5l3-2 5 3-1 4C11 22 2 13 3 4Z"/>',
    search:'<circle cx="10.5" cy="10.5" r="7"/><path d="m16 16 5 5"/>',
    close:'<path d="m6 6 12 12M6 18 18 6"/>',
    check:'<path d="m4 12 5 5L20 6"/>',
    get:'<path d="M12 3v12m-5-5 5 5 5-5M4 20h16"/>',
    hand:'<path d="M9 11V5a2 2 0 0 1 4 0v5l5 1a2 2 0 0 1 1.6 2.3L18.5 19a3 3 0 0 1-3 2.500H12a4 4 0 0 1-3.2-1.600L5 15a1.7 1.7 0 0 1 2.6-2.100Z"/>',
    shield:'<path d="M12 2.5 4.5 5.500v6c0 5 3.2 8.5 7.5 10 4.3-1.5 7.5-5 7.5-10v-6Z"/><path d="m8.5 12 2.5 2.5 4.5-5"/>',
    screens:'<rect x="2.5" y="4" width="14" height="10.5" rx="2"/><path d="M6 19h6"/><rect x="15.5" y="9" width="6.5" height="11.5" rx="1.7" fill="#111b33"/>'
  }
  const svg=(type)=>`<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round">${icons[type]}</svg>`
  const url=(s,hash='')=>`${s==='index'?'./':s+'.html'}${locked?'?lang='+language:''}${hash}`
  const link=(s,text,cls='')=>`<a class="${cls}" href="${url(s)}">${text}</a>`
  const mark=`<a class="brand" href="${url('index')}" dir="ltr"><img src="cometa.svg" alt="" width="46" height="43"><span>CometYard <b>Studio</b></span></a>`
  const controls=`<button type="button" class="lang" aria-haspopup="dialog" aria-label="${t[11]} · ${names[language]}" title="${names[language]}">${svg('globe')}<span>${names[language].split(' (')[0]}</span><span class="code">${language.split('-')[0].toUpperCase()}</span>${svg('chevron')}</button>`
  const heading=isAbout?t[1]:isSupport?t[2]:isLaw?(slug==='termos'?t[14]:t[13]):home?t[3]:missing?'404':title(id)
  const pageTitle=home?`CometYard Studio — ${heading}`:`${heading} — CometYard Studio`
  const nav=`<header><div class="wrap top">${mark}<nav><a href="${home?'':url('index')}#produtos">${t[0]}</a>${link('sobre',t[1],isAbout?'active':'')}${link('suporte',t[2],isSupport?'active':'')}</nav>${controls}</div></header>`
  const email=`<a class="contact" dir="ltr" href="mailto:contact@cometyardstudio.com${id<0?'':'?subject='+encodeURIComponent(title(id))}">${svg('mail')}contact@cometyardstudio.com</a>`
  const phone=`<a class="contact" dir="ltr" href="tel:+5555996095500">${svg('call')}+55 55 99609-5500</a>`
  const address=`<address dir="ltr">COMETYARD STUDIO LTDA · CNPJ 70.419.709/0001-01<br>Rua Tenente Lira, 683, Centro<br>Frederico Westphalen – RS, 98400-000, Brasil</address>`
  const foot=`<footer><div class="wrap"><div class="info"><div>${mark}<p>${t[15]}</p></div><div><h2>${link('sobre',t[1])}</h2>${address}</div><div><h2>${link('suporte',t[2])}</h2>${email}${phone}</div></div><div class="bottom"><span dir="ltr">© 2026 CometYard Studio Ltda.</span><div>${link('privacidade',t[13])}${link('termos',t[14])}</div></div></div></footer>`
  const panel=`<dialog id="languages" aria-labelledby="lang-heading"><div class="dlg-header"><div><h2 id="lang-heading">${t[11]}</h2><button class="close" aria-label="${t[12]}">${svg('close')}</button></div><label>${svg('search')}<input type="search" aria-label="${t[11]}" placeholder="${t[11]}" autocomplete="off" spellcheck="false" /></label></div><div class="language-list"><button data-locale="auto" dir="ltr">${svg('globe')} Auto ${locked?'':svg('check')}</button>${Object.keys(names).sort((a,b)=>names[a].localeCompare(names[b],'en')).map(k=>`<button dir="auto" data-locale="${k}" lang="${aliases[k]||k}" ${language===k?'class="selected" aria-current="true"':''}>${names[k]}${language===k?svg('check'):''}</button>`).join('')}<div class="empty" hidden>0</div></div></dialog>`
  const art=i=>own(i)?`<div class="art"><div class="picture" style="background-image:url(${own(i).arte})" aria-hidden="true"></div></div>`:i===0?'<div class="art exact"><img src="app-01.png" width="192" height="192" alt="'+title(0)+'"></div>':`<div class="art"><div class="picture pos${at(i)%4} set${Math.floor(at(i)/4)}" aria-hidden="true"></div></div>`
  const icon=i=>`<img class="icon" width="60" height="60" src="app-${products[i][0]}.${i===3?'webp':'png'}" alt="">`
  const state=i=>`<span class="state ${i===0?'live':''}">${i===0?t[9]:t[10]}</span>`
  // Loja sem link publico confirmado fica como "Em breve", sem botao (nunca um link que da erro)
  const store=(label,href)=>href?`<a href="${href}" target="_blank" rel="noopener noreferrer">${svg('get')}<bdi>${label}</bdi></a>`:`<span class="soon"><bdi>${label}</bdi> · ${t[10]}</span>`
  const shops=`<div class="stores">${store('App Store',stores.apple)}${store('Google Play',stores.google)}</div>`
  const card=i=>`<article class="card" data-kind="${i<3?'apps':'games'}"${filter==='apps'&&i>=3||filter==='games'&&i<3?' hidden':''}><a href="${url(products[i][2])}">${art(i)}<div class="copy"><div class="row">${state(i)}</div><h3 dir="auto">${title(i)}</h3><p>${said(i,0)}</p></div></a></article>`
  const gallery=(ids)=>`<div class="gallery">${ids.map(card).join('')}</div>`
  const all=products.map((_,i)=>i)
  const catalogue=`<section class="wrap catalogue" id="produtos" aria-labelledby="cat"><div class="bar"><h2 id="cat">${t[0]}</h2><div class="filters" role="group" aria-label="${t[0]}">${['all','apps','games'].map((f,i)=>`<button aria-pressed="${f===filter}" data-filter="${f}">${i===0?'':svg(i===1?'phone':'game')}${t[6+i]}</button>`).join('')}</div></div>${gallery(all)}</section>`
  const others=(items,head=t[31])=>`<section class="wrap more"><h2>${head}</h2>${gallery(items)}</section>`
  const back=`<a class="back" href="${url('index','#produtos')}">${svg('grid')}${t[0]}</a>`
  let content
  if(home) {
    const breaks={'vi':2,'fil':2,'sw':1,'mg':1,'ny':1,'ee':1}
    const parts=heading.split(' '),cut=breaks[key]||1
    const title=parts.length<2?heading:`${parts.slice(0,cut).join(' ')} <span>${parts.slice(cut).join(' ')}</span>`
    content=`<section class="hero"><div class="wrap"><div class="intro"><h1>${title}</h1><p>${t[4]}</p><a class="primary" href="#produtos">${svg('grid')}${t[5]}</a></div></div></section>${catalogue}<section class="wrap strip" aria-labelledby="studio"><div><h2 id="studio">CometYard Studio</h2><p>${n[0]}</p><p>${n[6]}</p></div><div class="ask">${link('sobre',t[1])}${link('suporte',t[2])}</div></section>`
  } else if(id>=0) {
    const ids=all.filter(i=>i!==id&&((i<3)===(id<3)))
    content=`<div class="wrap">${back}<section class="feature"><div>${art(id)}</div><div class="details"><div class="line">${id===0?"":icon(id)}${state(id)}</div><h1 dir="auto">${heading}</h1><p>${said(id,0)}</p><p>${said(id,1)}</p>${id===0?shops:''}<div class="ask">${link('suporte',t[2])}${link('privacidade',t[13])}</div></div></section>${own(id)?`<section class="shots" dir="ltr">${own(id).fotos.map((f,q)=>`<img src="${f}" width="960" height="432" loading="lazy" alt="${title(id)} · ${q+1}">`).join('')}</section>`:''}</div>${others(ids.slice(ids.filter(i=>i<id).length).concat(ids.filter(i=>i<id)).slice(0,3))}`
  } else if(isLaw) {
    const lang=key.startsWith('pt')?'pt':'en'
    const doc=legal[slug]
    content=`<article class="wrap reading">${back}<h1>${heading}</h1><p>${t[32]}</p><div class="filters" role="group" aria-label="${t[11]}"><button data-doc="pt" lang="pt" aria-pressed="${lang==='pt'}">Português</button><button data-doc="en" lang="en" aria-pressed="${lang==='en'}">English</button></div>${['pt','en'].map(l=>`<section dir="ltr" lang="${l}" ${lang===l?'':'hidden'}><p class="date">${slug==='privacidade'?(l==='pt'?'Última atualização: 24 de dezembro de 2026':'Last updated: 24 December 2026'):(l==='pt'?'Última atualização: 15 de dezembro de 2026':'Last updated: 15 December 2026')}</p>${doc[l]}</section>`).join('')}</article>`
  } else if(missing) {
    content=`<section class="wrap lost"><h1>404</h1><a class="primary" href="${url('index','#produtos')}">${svg('grid')}${t[5]}</a></section>`
  } else if(isAbout) {
    const way=(icon,head,text)=>`<div class="way">${svg(icon)}<h3>${head}</h3><p>${text}</p></div>`
    const fact=(label,value)=>`<div><dt>${label}</dt><dd>${value}</dd></div>`
    const ltr=x=>`<bdi dir="ltr">${x}</bdi>`
    content=`<div class="wrap">${back}<section class="company"><div><p class="eyebrow">${t[1]}</p><h1><bdi dir="ltr">CometYard Studio</bdi></h1><p>${t[15]}</p><p>${n[0]}</p><p>${t[4]}</p></div><div class="observatory" aria-hidden="true"></div></section>
<section class="ways"><h2>${n[1]}</h2><div class="way-grid">${way('hand',n[2],n[3])}${way('globe',n[4],n[5])}${way('shield',t[13],n[6])}${way('screens','<bdi dir="ltr">Android, iPhone, Windows</bdi>',n[7])}</div></section>
<section class="facts"><h2>${n[8]}</h2><dl>${fact(n[9],ltr('COMETYARD STUDIO LTDA'))}${fact(n[10],ltr('70.419.709/0001-01'))}${fact(n[11],ltr('Rua Tenente Lira, 683, Centro<br>Frederico Westphalen – RS, 98400-000, Brasil'))}${fact(n[12],`<a dir="ltr" href="tel:+5555996095500">+55 55 99609-5500</a>`)}${fact(n[13],`<a dir="ltr" href="mailto:contact@cometyardstudio.com">contact@cometyardstudio.com</a>`)}</dl></section></div>${others([0,3,products.findIndex(p=>p[0]==='14')],t[0])}`
  } else {
    content=`<div class="wrap">${back}<section class="company"><div><h1>${heading}</h1><p>${t[16]}</p><p>${t[29]}</p><p>${t[30]}</p><div class="reach">${email}${phone}</div></div><div class="observatory" aria-hidden="true"></div></section></div>`
  }
  return {pageTitle,desc:home?t[4]:id>=0?said(id,0):isLaw?t[32]:isAbout?t[15]+' '+n[0]:t[16],markup:nav+`<main>${content}</main>`+foot+panel,rtl,locale:['lu','shi-Latn','shi-Arab'].includes(language)?key:language==='pt'?'pt-BR':language}
}
