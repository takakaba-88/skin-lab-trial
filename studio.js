// The purchase notebook and the fictional skin simulator are separate views.
// Only a confirmed comparison can temporarily replace the simulator's ingredients.
// Address of the feedback form. tools/trial-build.cjs fills it in for the trial;
// while it is empty no feedback link appears.
const FEEDBACK='https://docs.google.com/forms/d/e/1FAIpQLSccLPKuZqym0SMWQ5rBjvBOsCzQ-99FfQYdrhBzpXB0K-WX7A/viewform'
// The address this app has moved to. Only the trial is given one, when the public version is out.
const MOVED=''
// Who made it, as shown to visitors. tools/public-build.cjs puts the operator's name here.
const MAKER='BASI Q WORKS'
function startStudio24() {
  const dict=routineDict24, book=LabNotebook, lib=book.make(dict)
  const {bottle,mark,swatches}=LabGlass
  const storeKey=book.key
  const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
  // 週1回, 約3か月 and 7〜10日 stay on one line, as do two words that phrase breaking cuts
  // in half. Attributes and the text being typed are left as they are.
  // The four kinds drawn on the face, and the two that are only registered.
  const kindName=k=>[...labels,'洗顔料','日焼け止め'][k]
  const joined=html=>html.replace(/([週約〜](?=\d)|\dか(?=[月所])|手が(?=かり)|ぬる(?=ま湯)|は(?=っきり|ね返)|分の(?=\d)|\+(?=\+)|UV-(?=[AB])|塗る(?=もの)|[ぁ-ん](?=[ぁ-ん]。<))(?![^<]*(?:>|<\/textarea))/g,'$1\u2060')
  // Nothing about the visitor's answers goes into this link.
  const voice=lead=>FEEDBACK&&!counter?`<div class="voice30"><p>${lead}</p><a class="minor" href="${esc(FEEDBACK)}" target="_blank" rel="noopener noreferrer">感想を送る（1〜2分・匿名）</a></div>`:''
  const cash=x=>x===null?'未入力':Math.round(x).toLocaleString('ja-JP')+'円'
  const shortCost=x=>x===null?'費用未入力':cash(x)+' / 30日'
  const costChange=x=>x===null?'差額は未計算':Math.abs(x)<1e-8?'同額':Math.abs(x)<.5?'ほぼ同額':cash(Math.abs(x))+(x<0?'安い':'高い')
  const date=t=>new Date(t).toLocaleDateString('ja-JP',{year:'numeric',month:'short',day:'numeric'})
  const icon=(k,size=20)=>{
    const paths={
      camera:'M3 7h4l2-3h6l2 3h4v13H3ZM16 13a4 4 0 1 1-8 0 4 4 0 1 1 8 0',
      image:'M3 4H21V20H3ZM3 17l6-6 5 5 3-3 4 4M17 8h.1',
      plus:'M12 4v16M4 12h16',close:'M5 5l14 14M19 5 5 19',back:'M15 5l-7 7 7 7',
      swap:'M3 9h17l-4-4M21 15H4l4 4',save:'M5 3H19V21L12 16 5 21Z',
      lab:'M8 3h8M10 3v7l-6 9q-1 2 2 2h12q3 0 2-2l-6-9V3M7 15h10',
      pen:'M4 20l4-1 12-12-3-3L5 16ZM14 7l3 3',check:'M4 12l5 5L20 6',
      compare:'M4 4h6v16H4zM14 4h6v16h-6z',
      shelf:'M4 18V9h5v9M5.5 9V6h2v3M13 18V6h6v12M14 6V3h4v3M2 21h20',
      drop:'M12 2C9 6 4.7 11 4.7 15a7.3 7.3 0 0 0 14.6 0C19.3 11 15 6 12 2ZM8.4 15a3.5 3.5 0 0 0 3.5 3.5',
      note:'M6 3h14v18H6ZM3 7h6M3 12h6M3 17h6M12 8h5M12 12h5',
      star:'M12 3l2.9 6 6.6.8-4.8 4.6 1.1 6.6L12 18l-5.8 3 1.1-6.6-4.8-4.6 6.6-.8Z',
      download:'M12 3v12M7 10l5 5 5-5M4 16v5h16v-5',
      gear:'M3 6h7M15 6h6M3 17h13M20 17h1M10 3h5v6h-5ZM16 14h4v6h-4Z',
      rotate:'M19 11a8 8 0 1 1-9-7l5 1M11 1l4 4-4 4',
      print:'M7 8V3h10v5M7 17H3V8h18v9h-4M7 14h10v7H7Z'
    }
    return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${paths[k]}"/></svg>`
  }
  const btn=(action,html,css='',value='',access='')=>`<button type="button" class="${css}" data-do="${action}" data-value="${esc(value)}" ${access}>${html}</button>`
  const tag=(key,text,css='')=>btn('info',esc(text),'chip '+css,key)
  const allTags=(keys,css='')=>keys.map(k=>tag(k,k,css+(state.stars.includes(k)?' pinned':''))).join('')
  let state=book.fresh(),persisted=false,storageWarning=''
  // Set while the device is a shared tablet at a clinic or a salon.
  let counter=null,draft={mode:'sheet',no:''}
  try{
    const raw=localStorage.getItem(storeKey)
    if(raw!==null){
      const parsed=JSON.parse(raw)
      if(!lib.validState(parsed))throw Error()
      state=parsed
      persisted=true
    }
  }catch{storageWarning='保存内容を開けませんでした。このページでの比較はできます。'}
  let isDemo=!state.items.length, samplePlan=lib.exampleBoard()
  // Which browser this is decides how long a record lasts and where it can be seen.
  const here=SkinPlace.look({ua:navigator.userAgent,alone:navigator.standalone===true||matchMedia('(display-mode:standalone)').matches,touch:navigator.maxTouchPoints||0,search:location.search})
  const homeUrl=location.origin+location.pathname.replace(/index\.html$/,'')
  let carried=new URLSearchParams(location.search).has(SkinPlace.mark),warned=false
  let screen='result',activeList='added',from='cover',snapshot=null,gameBackup=null,guideTrial=null
  let scrollStack=[],editor=null
  const board=()=>isDemo?samplePlan:state.board
  const pool=()=>isDemo?lib.examples:state.items
  const resolve=()=>snapshot||lib.resolve(board(),pool())
  const pop=document.createElement('dialog')
  pop.id='studio24'
  pop.setAttribute('aria-labelledby','s24title')
  pop.innerHTML=`<div class="spire"><div id="s24top"></div><div id="s24body"></div><div id="s24tabs"></div>
    <div id="s24toast" role="status" hidden></div></div>`
  document.body.append(pop)
  const body=el('s24body')
  const sheet=document.createElement('dialog')
  sheet.id='s24sheet'
  sheet.setAttribute('aria-labelledby','s24sheetTitle')
  document.body.append(sheet)
  // Free use stops at a few entries. What is already stored always stays usable.
  const plus=LabPlus.create({onChange:()=>{
    updateLaunch()
    if(pop.open&&['shelf','history'].includes(screen))refresh()
  }})
  function full(list,message){
    if(list.length<plus.capacity())return false
    if(plus.limited())openPlus(list===state.items?'無料で登録できるのは'+LabPlus.FREE+'本までです。':'無料で残せる記録は'+LabPlus.FREE+'件までです。')
    else toast(message)
    return true
  }
  function openPlus(reason=''){
    if(plus.active()){
      openSheet('購入済みです',`<p>コスメと記録を、それぞれ${LabPlus.FULL}件まで残せます。</p>
        ${plus.remembered()?'':'<p class="pending25">この端末に購入コードを保存できませんでした。下のコードを必ず控えてください。</p>'}
        <label for="s24code">購入コード</label><textarea id="s24code" rows="4" readonly>${esc(plus.code())}</textarea>
        <p class="meta">機種変更のあとや、ブラウザのデータを消したあとに必要です。大切に保管し、他の人には渡さないでください。</p>
        ${btn('copyCode','購入コードをコピー','main24 full')}<p id="plusMsg27" class="meta" role="status"></p>`)
      return
    }
    const row=(name,a,b)=>'<tr><th scope="row">'+name+'</th><td>'+a+'</td><td>'+b+'</td></tr>'
    openSheet('買い切り版',`${reason?'<p><b>'+reason+'</b></p>':''}
      <table class="plus27"><thead><tr><td></td><th scope="col">無料</th><th scope="col">買い切り</th></tr></thead><tbody>
        ${row('肌の相談・肌の記録・90日の変化','○','○')}${row('コスメの登録',LabPlus.FREE+'本',LabPlus.FULL+'本')}${row('比較の記録',LabPlus.FREE+'件',LabPlus.FULL+'件')}
        ${row('肌悩みガイド・成分の確認','○','○')}${row('シミュレーター','○','○')}</tbody></table>
      <p class="price27" id="plusPrice27">価格を確認しています…</p>
      <p class="meta">1回だけの支払いで、自動更新はありません。${hasNotes()&&!persisted?'今の答えと記録が消えないように、この端末に保存してから決済画面へ進みます。':''}</p>
      ${btn('buy','決済画面へ進む','main24 full','','id="plusBuy27" disabled')}
      <p id="plusMsg27" role="status"></p>
      ${plus.hasPending()?btn('settle','支払いが済んだ方はこちら','minor full'):''}
      <details><summary>購入コードをお持ちの方</summary><label for="s24code">購入コード</label>
        <textarea id="s24code" rows="3" autocomplete="off" spellcheck="false"></textarea>${btn('useCode','購入を復元する','minor full')}</details>
      <p class="meta"><a href="tokushoho.html" target="_blank" rel="noopener">特定商取引法に基づく表示</a>　<a href="terms.html" target="_blank" rel="noopener">利用規約</a></p>`)
    const price=el('plusPrice27')
    plus.offer().then(o=>{
      if(!price.isConnected)return
      price.textContent=o?cash(o.amount)+'（税込）':'ただいま購入の受付を止めています。'
      el('plusBuy27').disabled=!o
    }).catch(()=>{if(price.isConnected)price.textContent='価格を確認できません。通信環境を確かめて、開き直してください。'})
  }
  const plusSay=t=>{if(el('plusMsg27'))el('plusMsg27').textContent=t}
  async function buy(key){
    if(hasNotes()&&!persisted){
      persisted=true;storageWarning='';persist()
      if(!persisted){plusSay('この端末に保存できないため中止しました。先に「控えを保存」をお使いください。');return}
    }
    key.disabled=true;plusSay('決済画面を開いています…')
    try{location.assign(await plus.checkout())}
    catch{key.disabled=false;plusSay('決済画面を開けませんでした。支払いは発生していません。少し待ってからお試しください。')}
  }
  async function settlePlus(ask){
    const result=await plus.settle()
    if(result==='done'){openPlus();return}
    if(!ask)return
    const text={waiting:'まだ支払いを確認できません。決済が終わっている場合は、少し待ってからもう一度お試しください。',
      retry:'購入の確認に失敗しました。支払いの情報は残っています。通信環境を確かめて、もう一度お試しください。',
      none:'確認できる購入が見つかりませんでした。購入コードをお持ちの場合は、下の欄からご利用ください。'}[result]
    if(!sheet.open||!el('plusMsg27'))openPlus()
    plusSay(text)
  }
  async function startPlus(){
    if(!plus.selling)return
    const url=new URL(location.href),id=url.searchParams.get('purchase')
    if(id){plus.watch(id);url.searchParams.delete('purchase');history.replaceState(null,'',url)}
    await plus.start()
    if(plus.hasPending())await settlePlus(!!id)
  }
  let timer24=0
  function toast(message){
    const t=el('s24toast')
    clearTimeout(timer24);t.textContent=message;t.hidden=false
    timer24=setTimeout(()=>t.hidden=true,3200)
  }
  function persist(){
    if(!persisted||counter)return
    try{
      if(!lib.validState(state))throw Error()
      localStorage.setItem(storeKey,JSON.stringify(state))
    }catch{
      persisted=false
      storageWarning='この端末に保存できません。変更分はページを閉じると消えます。'
      toast(storageWarning)
    }
  }
  function storagePanel(){
    if(counter)return ''
    const more=SkinPlace.keep(here)
    return `<div class="saveBox">
      <label><input id="s24remember" type="checkbox" ${persisted?'checked':''}>この端末に記録を残す</label>
      <p class="meta">${storageWarning|| (persisted?more?more.note:'同じブラウザで次回も使えます。端末のデータを消すと失われます。':'今はこのページでのみ有効です。更新や終了で消えます。')}</p>
      ${persisted&&more?.later?btn('move35',more.later,'minor full'):''}
      <details><summary>保存するもの</summary>
        <p>愛称、容器、照合した成分、未照合数、価格、日数、比較の記録とメモ、注目成分、肌の相談の回答（いまの症状、妊娠・授乳、通院、年代、施術や診察の前に伝えることを含みます）、答え合わせの結果、肌の記録、使ってみた評価を保存します。写真と読み取り原文は残しません。シミュレーターの棚・アルバムとは別の設定です。</p>
      </details>
      <details><summary>控えの保存と復元（機種変更など）</summary>
        <p>相談の答えと記録をファイルに書き出しておくと、別の端末や、データを消したあとでも元に戻せます。コスメの呼び名やメモも含まれるので、保管場所にご注意ください。</p>
        <div class="hPair">${btn('backup',icon('download',18)+'控えを保存','minor','',hasNotes()?'':'disabled')}
        <label class="minor file24">${icon('note',18)}控えから復元<input type="file" id="s24restoreFile" accept=".json,application/json"></label></div>
        <p>同じ端末の、別のブラウザやホーム画面へは、コピーでも移せます。</p>
        <div class="hPair">${btn('move35','続きを移す','minor','',hasNotes()?'':'disabled')}${btn('paste35','続きを貼り付ける','minor')}</div>
        <p class="meta">シミュレーターの棚とアルバムは控えに含みません。</p>
      </details></div>`
  }
  const hasNotes=()=>!!(state.items.length||state.notes.length||state.stars.length||state.skin&&(Object.keys(state.skin.answers).length||state.skin.ng.length))
  const countText=s=>[s.skin&&Object.keys(s.skin.answers).length?'相談の答え':'',s.skin?.plan?'肌の記録':'',s.items.length?'コスメ '+s.items.length+'本':'',s.notes.length?'比較の記録 '+s.notes.length+'件':''].filter(Boolean).join('、')||'中身なし'
  // By the share sheet of a phone. Gives back whether the visitor has answered it.
  async function handOut(file){
    try{if(!navigator.canShare?.({files:[file]}))return '';await navigator.share({files:[file]});return 'done'}
    catch(error){return error?.name==='AbortError'?'left':''}
  }
  async function backup(){
    const now=new Date(),two=n=>String(n).padStart(2,'0')
    const name='skincare-backup-'+now.getFullYear()+two(now.getMonth()+1)+two(now.getDate())+'.json'
    const file=new File([lib.pack(state,now.getTime())],name,{type:'application/json'})
    // Phones offer their own save sheet. Everything else gets a normal download.
    const way=here.sealed||matchMedia('(pointer:coarse)').matches?await handOut(file):''
    if(way==='done')toast('控えを書き出しました。')
    if(way)return
    if(here.sealed){openMove();return}
    const url=URL.createObjectURL(file),a=document.createElement('a')
    a.href=url;a.download=name
    document.body.append(a);a.click();a.remove()
    setTimeout(()=>URL.revokeObjectURL(url),30000)
    toast('控えの保存を始めました。ダウンロード先をご確認ください。')
  }
  async function restoreFrom(input){
    const file=input.files[0]
    input.value=''
    if(!file)return
    if(file.size>5*1024*1024){toast('ファイルが大きすぎます。SKIN LAB の控えを選んでください。');return}
    let text
    try{text=await file.text()}catch{toast('ファイルを開けませんでした。');return}
    if(!pop.open||screen==='editor')return
    const got=lib.unpack(text)
    if(got.error){openSheet('復元できませんでした',`<p>${got.error}</p><p class="meta">今の答えと記録は、そのまま残っています。</p>${btn('dismiss','戻る','main24 full')}`);return}
    confirmSheet('控えから復元しますか？',(got.when?date(got.when)+'の控え':'控え')+'（'+countText(got.state)+'）に置き換えます。'+
      (hasNotes()?'今の内容（'+countText(state)+'）は消えます。必要なら先に控えを保存してください。':''),'置き換える',()=>{
      state=got.state
      isDemo=false;snapshot=null;filterText='';activeList='added'
      persist();updateLaunch();go('shelf')
      toast(storageWarning||(persisted?'復元して、この端末に保存しました。':'復元しました。残すには端末への保存をオンにしてください。'))
    })
  }
  // ---- To another browser, the home screen or a new address, by way of the clipboard.
  async function copyText(text){
    try{await navigator.clipboard.writeText(text);return true}catch{}
    // Browsers inside other apps often know only the older way.
    const box=document.createElement('textarea');let done=false
    box.value=text;box.readOnly=true;box.style.cssText='position:fixed;top:0;opacity:0';(sheet.open?sheet:document.body).append(box)
    try{box.select();box.setSelectionRange(0,text.length);done=document.execCommand('copy')}catch{}
    box.remove();return done
  }
  function openMove(title='',print=false){const m=SkinPlace.move(here,{btn,esc,has:hasNotes(),home:homeUrl,moved:MOVED,print});openSheet(title||m.title,m.html)}
  // LINE opens a marked address in the phone's own browser. With nothing to carry, that is all there is to do.
  function leaveApp(){if(here.app==='LINE'&&!here.stuck&&!MOVED&&!hasNotes())location.assign('./?openExternalBrowser=1');else openMove()}
  // Inside another app a file or a print window may silently stay away; on an iPhone's home screen, the
  // print window. Said once, then the press counts.
  function blocked(print=false){
    if(warned||!here.app&&!(here.sealed&&print))return false
    warned=true
    if(counter)openSheet('印刷できないことがあります',SkinPlace.shop+btn('dismiss','閉じる','main24 full'))
    else openMove(here.app?'ここでは、できないことがあります':'',print)
    return true
  }
  async function copyOut(what){
    if(counter)return
    const done=await copyText(what==='addr35'?homeUrl:SkinPlace.wrap(lib.pack(state,Date.now())))
    if(done&&what==='copy35'&&here.app){const url=new URL(location.href);url.searchParams.set(SkinPlace.mark,'1');history.replaceState(history.state,'',url)}
    if(el('copied35'))el('copied35').textContent=done?SkinPlace.copied(what):'コピーできませんでした。「控えを保存」のファイルをお使いください。'
  }
  const openTake=()=>openSheet('続きを貼り付ける',SkinPlace.take(here,{btn}))
  async function takeIn(){
    const hand=el('hand35'),box=el('text35');let text=box.value,read=false
    if(!text.trim())try{text=await navigator.clipboard.readText();read=true}catch{}
    if(!hand.isConnected)return
    const got=lib.unpack(SkinPlace.unwrap(text))
    if(got.error){hand.hidden=false;hand.firstElementChild.textContent=SkinPlace.missed(text);box.value='';box.focus();return}
    const take=()=>{adopt(got.state);if(read)navigator.clipboard.writeText('').catch(()=>{})}
    if(hasNotes())confirmSheet('続きに置き換えますか？','この画面の内容（'+countText(state)+'）は消え、コピーした続きに替わります。','置き換える',take)
    else take()
  }
  function adopt(next){
    state=next;isDemo=false;snapshot=null;filterText='';activeList='added'
    storageWarning='';persisted=true;persist();navigator.storage?.persist?.().catch(()=>{})
    if(carried){carried=false;const url=new URL(location.href);url.searchParams.delete(SkinPlace.mark);history.replaceState(history.state,'',url)}
    karte.sync();diary.forget();updateLaunch()
    if(pop.open){dismiss();go('shelf');toast(storageWarning||'続きを受け取り、この端末に残しました。');return}
    openSheet('続きを受け取りました',`<p>${storageWarning||'この端末に残しました。ここから続きを使えます。'}</p>${karte.done()?btn('result35','相談の結果を見る','main24 full'):''}${btn('dismiss','閉じる',karte.done()?'link24 full':'main24 full')}`)
  }
  // Another tab saved the notebook. Adopt it instead of overwriting it later.
  function followOtherTab(e){
    if(counter||e.key!==storeKey&&e.key!==null)return
    if(!persisted&&e.newValue!==null)return
    if(e.newValue===null){
      persisted=false
      storageWarning='別の画面で端末保存がオフになりました。今の内容はこのページでのみ有効です。'
    }else{
      let next
      try{next=JSON.parse(e.newValue)}catch{return}
      if(!lib.validState(next))return
      state=next
    }
    updateLaunch()
    if(!pop.open||screen==='editor'||snapshot||isDemo)return
    // Open sheets may point at a row that has moved or gone.
    dismiss()
    if(['pick','details'].includes(screen))go('result')
    else if(['result','shelf','history','goals','karte','change','learn','diary','shop'].includes(screen))refresh()
    else if(screen==='check'){if(state.skin?.plan)refresh();else{diary.forget();go('diary')}}
    else if(screen==='ask'){karte.sync();refresh()}
    else return
    toast(storageWarning||'別の画面での変更を反映しました。')
  }
  function openSheet(title,content,stay=false){
    stay=stay&&sheet.open
    draw(sheet,joined(`<div class="sheetHead"><h2 tabindex="-1" id="s24sheetTitle">${esc(title)}</h2>${btn('dismiss',icon('close'),'plain square','','aria-label="閉じる"')}</div><div class="sheetContents">${content}</div>`),stay)
    if(stay)return
    if(!sheet.open)sheet.showModal()
    sheet.scrollTop=0
    el('s24sheetTitle').focus({preventScroll:true})
  }
  function dismiss(){if(sheet.open)sheet.close()}
  function confirmSheet(title,info,label,action){
    openSheet(title,`<p>${esc(info)}</p><div class="hPair">${btn('dismiss','戻る','minor')}${btn('confirm',label,'main24')}</div>`)
    sheet.querySelector('[data-do="confirm"]').onclick=()=>{dismiss();action()}
  }
  const readingList=()=>`<p class="meta">気になる成分を開くと、どんな人に何を試したか、どこまでわかったかを読めます。比較表からも成分名を押して確認できます。</p>
       <h3>相談と提案に使った論文　${Object.keys(SkinProof.papers).length}件</h3><p class="meta">2026年12月23日から26日に、PubMedで要旨を確認しました。撤回された論文は入れていません。</p><p class="meta">${SkinProof.legend}</p><p class="meta">米国皮膚科学会・英国NHS・米国FDAなど、海外のページは英語です。</p><details class="fold28"><summary>論文を一覧で見る</summary>${SkinProof.all()}</details><h3>成分ごとの読み方</h3>
       <div class="reading25">${[...papers25].map(([k,[,topic]])=>`<details name="research25"><summary><b>${k}</b><span>${topic}</span></summary>${evidencePanel(k,dict.idByName.get(k),true)}</details>`).join('')}</div>`
  function initLanding(){
    const cover=el('cover'), hero=el('hero'),begin=el('begin'),trouble=el('trouble')
    cover.classList.add('landing')
    const strip=SkinPlace.strip(here,MOVED)
    cover.innerHTML=`<div class="stage31" data-tone="dry">
      ${strip?`<button type="button" id="inside35"><span>${strip[0]}</span><b>${strip[1]}</b></button>`:''}<div class="logo24">${mark(34)}<span>SKIN LAB</span><button id="help24">使い方</button></div>
      <div class="hero31"><div class="who31"><button type="button" id="poke31" aria-label="ほかの悩みを見る"><div data-drop="dry" data-smile="1"></div></button><p class="worry31" id="worry31"></p></div>
      <div class="invite24"><h1>その肌の「なぜ<em>」</em>、<br>いっしょに解こう。</h1>
        <p>絵を選びながら、肌タイプから確かめます。1つ直して、別の悩みを増やさないために。</p>
        <button class="launchPrimary" id="needs26"><i></i><span aria-hidden="true">→</span></button>
        <small class="privacy24"></small><button type="button" id="carry35" hidden></button></div></div></div>
      <div class="below31"><div class="tiles31">
        <button id="shop29"><b>買う前チェック</b><small>成分表を撮ると、あなたの答えと照らし合わせます</small><img src="t-cream.webp" width="300" height="300" alt="" loading="lazy"></button>
        <button id="diary28"><b>肌の記録</b><small>30・60・90日で見比べる</small><img src="t-gel.webp" width="300" height="300" alt="" loading="lazy"></button>
        <button id="learn28"><b>合わない成分</b><small>合わなかったものから絞り込む</small><img src="t-serum.webp" width="300" height="300" alt="" loading="lazy"></button>
        <button id="counter31"><b>クリニック・サロンの方へ</b><small>待ち時間に答えてもらい、1枚のシートに</small></button></div>
        <div class="proof31"><b>${Object.keys(SkinProof.papers).length}<small>本</small></b><p>提案ごとに、もとになった研究や学会の案内を添えています。論文のページまで、その場で開けます。</p><button id="read24">論文の一覧を見る</button></div>
        <details class="tools28"><summary>ほかの道具（コスメの比較・成分シミュレーター）</summary>
          <div class="compareRoute26"><button id="my24"><span></span></button><button id="example24">見本で試す</button></div>
          <div class="route24"></div></details><div id="status24"></div>
        <nav class="legal26" aria-label="規約など">${plus.selling?'<button type="button" id="plus27">買い切り版</button><a href="tokushoho.html" target="_blank" rel="noopener">特商法の表示</a>':''}<a href="terms.html" target="_blank" rel="noopener">利用規約</a><a href="privacy.html" target="_blank" rel="noopener">プライバシー</a>${FEEDBACK?`<a href="${esc(FEEDBACK)}" target="_blank" rel="noopener noreferrer">感想を送る</a>`:''}</nav>
        <p class="made31"><span>広告も、商品の紹介料もありません。</span><span>顔と肌の画像は、AIで作った架空のものです</span></p></div>`
    el('help24').onclick=()=>openSheet('SKIN LAB の使い方',`<h3>肌の相談</h3><p>近い絵を選びながら25〜44問に答えると、肌タイプの見立て、朝と夜の手順、使うもの、見直す習慣が出ます。提案には、裏目に出たときの合図と、戻し方も付いています。とばすこともできます。続けた場合の90日のイメージも見られます。</p>
       <h3>伝えるシート</h3><p>相談の答えが、皮膚科やサロンでそのまま見せられる1枚になります。印刷やPDFにもできます。受診の目安も、同じ所で確かめられます。</p>
       <h3>肌の記録</h3><p>始めるものを1つ決め、30・60・90日に同じ絵で答えると、始めたときと見比べられます。</p>
       <h3>買う前チェック</h3><p>商品の成分表を撮るか貼り付けると、相談の答えと合わなかった成分の記録に照らして、見送る・確かめる・候補になる、を理由付きで示します。</p>
       <h3>合う成分・合わない成分</h3><p>合わなかったものと、問題なく使えたものを登録すると、疑わしい成分を絞り込みます。おすすめや商品の確認にも反映します。</p>
       <h3>コスメを比べる</h3><p>成分表の写真を撮るか、文字を入力。読めた名前を確認して、手持ちと候補を登録します。使い続ける美容液などは3本まで追加できます。</p>
       <h3>成分を組み合わせて試す</h3><p>架空の肌で2通りのケアを比べるシミュレーターです。頬や額のうるおいなどを調整したり、異なる成分の組み合わせを比べたりできます。実際の製品の効果や相性は予測できません。</p>
       <h3>クリニック・サロンで使う</h3><p>「店頭モード」では、受付のタブレットで答えてもらい、1枚のシートにまとめます。答えは端末に残りません。<a href="pro.html" target="_blank" rel="noopener">くわしい説明</a></p>
       <h3>データについて</h3><p>成分表は端末内で読み取り、写真と読み取った原文は保存しません。相談の答えと記録は、端末への保存をオンにすると、同じブラウザで開き直せます。</p>
       <h3>記録を長く残すには</h3><p>iPhoneやiPadのブラウザは、1週間ほど開かないと、記録を消すことがあります。ホーム画面に入れて、そこから開くと残ります。LINEやInstagramの中で開いたときは、SafariやChromeで開き直してください。答えと記録は、コピーして移せます。</p>
       <div class="hPair">${btn('move35',SkinPlace.keep(here)?.later||'続きを移す','minor','',hasNotes()||here.app||here.apple?'':'disabled')}${btn('paste35','続きを貼り付ける','minor')}</div>
       <h3>成分の研究</h3>${readingList()}
       <p class="meta">対応する表示名は${dict.keys.length}種。照合漏れもあるため、必ず現物の表示をご確認ください。診断・治療・アレルギー・商品の効果の判定には使えません。</p>
       <p class="meta">SKIN LAB　β 0.30　／　${esc(MAKER)}</p>
       ${btn('dismiss','閉じる','main24 full')}`)
    begin.innerHTML='<span><b>成分シミュレーター</b><small>成分を組み合わせて、90日間の変化を比較</small></span>'+icon('lab',23)
    begin.className='playRoute'
    begin.hidden=false
    begin.prepend(hero)
    cover.querySelector('.route24').append(begin)
    cover.querySelector('.tools28').addEventListener('toggle',needFace,{once:true})
    el('status24').append(trouble)
    if(el('plus27'))el('plus27').onclick=()=>openPlus()
    el('needs26').onclick=()=>openStudio('consult')
    if(el('inside35'))el('inside35').onclick=leaveApp
    el('carry35').onclick=openTake
    el('poke31').onclick=()=>greet(1)
    el('shop29').onclick=()=>openStudio('shop')
    el('diary28').onclick=()=>openStudio('diary')
    el('learn28').onclick=()=>openStudio('learn')
    el('counter31').onclick=()=>openStudio('counter')
    el('my24').onclick=()=>openStudio('mine')
    el('example24').onclick=()=>openStudio('example')
    el('read24').onclick=()=>openSheet('成分の研究',readingList())
    greet()
    updateLaunch()
    // The pictures of the first question come from the offline copy, once there is one: nothing more to load.
    const copied=navigator.serviceWorker,early=()=>setTimeout(()=>{if(!karte.done())warm(karte.ahead(0))},400)
    if(copied?.controller)early()
    else copied?.addEventListener('controllerchange',early,{once:true})
    const launch=document.createElement('button')
    launch.id='notebook24'
    launch.innerHTML=icon('compare',17)+'コスメ比較'
    launch.onclick=()=>openStudio('home')
    el('openDiary').before(launch)
    const returnBar=document.createElement('div')
    returnBar.id='s24return'
    returnBar.hidden=true
    returnBar.innerHTML=`<div>コスメ比較からのシミュレーション</div><small>架空の変化です。商品の効果や相性は予測できません。</small><div class="hPair"><button id="s24resume">比較に戻る</button><button id="s24restore">元の設定に戻す</button></div>`
    el('tabs13').before(returnBar)
    el('s24resume').onclick=()=>{
      if(guideTrial)SkinGuide26.reopen(guideTrial,el('s24resume'))
      else openStudio('resume')
    }
    returnBar.addEventListener('restore-game',restoreGame)
    el('s24restore').onclick=()=>{
      const setup=guideTrial?.fromSetup?{profile:personal15.slice(),kind:kind15,zone:guideTrial.zone,back:guideTrial.back}:null
      restoreGame()
      if(setup)choose10(setup.back,setup)
    }
    el('titleBack').onclick=()=>{if(gameBackup)restoreGame();show10('cover')}
    const cabButton=document.createElement('button')
    cabButton.className='primary'
    cabButton.textContent='手持ちと購入候補を比べる'
    cabButton.onclick=()=>{el('cab').close();openStudio('home')}
    el('cab').append(cabButton)
  }
  // On the first page the drop takes the colour of one everyday worry at a time.
  const worries=[['dry','洗うと、つっぱる'],['shine','昼には、もうテカる'],['pores','毛穴が、気になる'],['acne','同じ所に、くり返す'],['mark','跡が、なかなか消えない'],['spots','シミが、増えた気がする'],['dull','顔色が、くすんで見える'],['lines','目元の、小ジワ'],['sag','ほうれい線が、気になる'],['eyes','寝ても、クマが残る'],['red','すぐ、赤くなる']]
  let worry=0
  function greet(step=0){
    const cover=el('cover'),stage=cover.querySelector('.stage31')
    if(!stage)return
    worry=(worry+step)%worries.length
    const [tone,text]=worries[worry]
    stage.dataset.tone=tone
    el('worry31').innerHTML='<span>「'+text+'」</span>'
    if(!cover.hidden&&!pop.open){SkinDrop.mount(stage,{tone,smile:1});if(step){SkinDrop.feed(tone);tint(SkinDrop.tones[tone].field)}}
  }
  // The strip above the page on a phone follows the page.
  const tint=colour=>{const m=document.querySelector('meta[name=theme-color]');if(m)m.content=colour}
  setInterval(()=>{if(!document.hidden&&!pop.open&&!sheet.open&&!el('cover').hidden&&scrollY<innerHeight*.7&&!matchMedia('(prefers-reduced-motion:reduce)').matches)greet(1)},3400)
  function updateLaunch(){
    el('needs26').firstElementChild.textContent=karte.done()?(karte.waiting().length?'答え合わせをする':'相談の結果を見る'):'肌の相談をはじめる'
    const facts=[plus.selling?'':'無料',karte.done()?karte.waiting().length?'1分ほど':'':'約8分','登録なし'].filter(Boolean).join('・')
    document.querySelector('#cover .privacy24').innerHTML='<span>'+facts+'。</span><span>答えも写真も外に送りません</span>'
    el('carry35').hidden=!carried&&!(here.own&&!hasNotes())
    el('carry35').textContent=carried?'続きを貼り付ける':'ほかの画面の続きを貼り付ける'
    el('my24').querySelector('span').textContent=state.items.length?'自分の比較を開く':'コスメを比べる'
    if(el('plus27'))el('plus27').textContent=plus.active()?'購入済み':'買い切り版'
  }
  const karte=SkinKarte.create({btn,icon,esc,bottle,state:()=>state,items:()=>state.items,engine:course26,paint,voice,guest:()=>counter?.mode||''})
  const diary=SkinDiary.create({btn,icon,esc,state:()=>state,karte,date})
  const match=SkinMatch.create({btn,icon,esc,bottle,state:()=>state,items:()=>state.items,karte,voice})
  // Asked once, at the moment there is something worth keeping.
  // The result is seen before it is asked about. The question waits while something else is open,
  // and is still put when the visitor has already gone on: answers that are not kept are lost.
  let offering=0
  function offerLater(title){
    clearTimeout(offering)
    offering=setTimeout(()=>{if(sheet.open||['ask','editor'].includes(screen))offerLater(title);else offerKeep(title)},1600)
  }
  function offerKeep(title){
    if(persisted||counter)return
    const more=SkinPlace.keep(here)
    openSheet(title,`<p>この端末に残すと、次に開いたときも続きから使えます。残さない場合は、ページを閉じると消えます。</p>${more?`<p class="fade35">${more.note}</p>`:''}
      <p class="meta">写真は保存しません。外部にも送りません。共有の端末では残さないでください。</p>${more?.go?btn('home35',more.go,'main24 full')+btn('keep28',more.stay,'minor full'):btn('keep28','この端末に残す','main24 full')}${btn('dismiss','今は残さない','link24 full')}`)
  }
  // thenMove: kept here first, so that nothing is lost when the move is not finished.
  function keepHere(thenMove=false){
    if(counter)return
    storageWarning='';persisted=true;persist();dismiss();refresh()
    navigator.storage?.persist?.().catch(()=>{})
    if(thenMove)openMove()
    else toast(storageWarning||'この端末に残しました。')
  }
  // The entry leads back here on the day. Nothing about the skin is in it.
  function saveCalendar(){
    if(here.sealed){openSheet('カレンダーに入れる',SkinPlace.agenda(diary.days(),{date})+btn('dismiss','閉じる','main24 full'));return}
    const a=document.createElement('a'),url=URL.createObjectURL(new Blob([diary.ics(here.alone?{note:'ホーム画面のアイコンから開きます'}:{url:homeUrl})],{type:'text/calendar'}))
    a.href=url;a.download='skincare-record.ics';document.body.append(a);a.click();a.remove()
    setTimeout(()=>URL.revokeObjectURL(url),30000)
  }
  function paintChange(){
    karte.drawChange(body)
    if(!needFace())portrait.addEventListener('load',()=>karte.drawChange(body),{once:true})
  }
  function moveAsk(step){
    if(step==='full')toast('選べるのは3つまでです。外すと選び直せます。')
    else if(step==='done'){persist();updateLaunch();screen=counter?.mode==='sheet'?'sheet':'karte';render();offerLater('答えを残しますか？')}
    else if(step==='alarm'){persist();go('urgent',true)}
    else if(step==='stay'){
      // Other words for a concern open below the line just pressed: they are brought into sight.
      // Once one of them is taken they close, and the picture it stands for is shown.
      const open=body.querySelector('.near53');refresh()
      const near=body.querySelector('.near53'),taken=open&&!near&&body.querySelector('.pic27[aria-pressed=true]')
      taken?.focus({preventScroll:true})
      if(taken||near&&!open)(taken||near).scrollIntoView({block:taken?'center':'nearest',behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})
    }
    else if(step==='offer'){
      persist();render()
      if(state.items.length<plus.capacity())openSheet('今、1本登録しますか？',`<p>成分表の写真か文字から、疑わしい成分を絞り込みます。登録すると、この続きから相談に戻ります。</p>${btn('past29',icon('camera')+'合わなかったものを登録','main24 full','bad')}${btn('dismiss','あとで登録する','link24 full')}`)
    }
    else{persist();render()}
  }
  const path26=SkinPath26.create({btn,icon,esc,bottle,items:()=>state.items})
  // ---- One page on paper or as a PDF. It is written only when it is asked for,
  // and removed with the answers it was made from.
  const pageTitle=document.title
  function clearPrint(){
    document.body.classList.remove('printing31')
    el('print31')?.remove()
    document.title=pageTitle
  }
  // A4 less its margins is 273 mm high. A long sheet is set a little smaller to stay on one.
  function fitPage(page){
    page.classList.add('fitting31')
    for(let fit=1;fit>=.7;fit-=.03){
      page.style.setProperty('--fit',fit.toFixed(2))
      if(page.offsetHeight<=269/25.4*96)break
    }
    page.classList.remove('fitting31')
  }
  function printSheet(){
    clearPrint()
    const page=document.createElement('div')
    page.id='print31'
    page.innerHTML=joined(karte.sheetPage({no:counter?.no||'',name:'SKIN LAB'}))
    document.body.append(page)
    fitPage(page)
    document.body.classList.add('printing31')
    // The title becomes the suggested name of a PDF.
    document.title='肌の相談シート'+(counter?.no?'_'+counter.no:'')
    try{window.print()}catch{toast('印刷の画面を開けませんでした。ブラウザのメニューから印刷してください。')}
  }
  window.addEventListener('afterprint',()=>{touch();document.title=pageTitle})
  // ---- A shared tablet. The owner's notebook is put aside untouched; a visitor's
  // answers stay in memory only and are erased at the end, or when left alone.
  // Only the mode and the reception number outlive a reload of this tab.
  const counterKey='skinlab.counter'
  const mind=x=>{try{if(x)sessionStorage.setItem(counterKey,JSON.stringify(x));else sessionStorage.removeItem(counterKey)}catch{}}
  const typedNo=()=>SkinClinic.cleanNo(el('counterNo31')?.value)
  const touch=()=>{if(counter)counter.last=Date.now()}
  function takeCounter(mode){
    counter={mode,no:'',live:false,lost:false,last:Date.now(),own:{state,persisted,isDemo,storageWarning},clock:setInterval(watchIdle,1000)}
    blank()
  }
  function blank(){
    clearPrint();dismiss();cleanPhoto()
    state=book.fresh();persisted=false;isDemo=false;snapshot=null;storageWarning='';editor=null
    karte.reset();path26.reset()
  }
  function beginVisit(){
    const no=typedNo()
    if(!counter)takeCounter(draft.mode)
    else blank()
    Object.assign(counter,{no,live:true,lost:false,last:Date.now()})
    mind({mode:counter.mode,no,live:true})
    karte.start(true);go('ask')
  }
  function endVisit(){
    blank()
    Object.assign(counter,{no:SkinClinic.nextNo(counter.no),live:false,lost:false})
    mind({mode:counter.mode,no:counter.no,live:false})
    go('counterEnd')
  }
  function leaveCounter(){
    const own=counter.own
    clearInterval(counter.clock);blank();counter=null;mind(null)
    ;({state,persisted,isDemo,storageWarning}=own)
    // The notebook may have been changed, or its copy removed, in another tab.
    if(persisted)try{
      const raw=localStorage.getItem(storeKey),kept=JSON.parse(raw)
      if(raw===null)persisted=false
      else if(lib.validState(kept))state=kept
    }catch{}
    closeStudio()
  }
  function askEnd(){
    if(counter.live)confirmSheet('終了して、答えを消しますか？','いまの答えが、この端末からすべて消えます。シートの確認や印刷がまだのときは「戻る」を押してください。','終了して消す',endVisit)
    else confirmSheet('店頭モードを終えますか？','スタッフの方へ。この端末の、元の画面に戻ります。','店頭モードを終える',leaveCounter)
  }
  function watchIdle(){
    if(!counter?.live)return
    const {ask,read,last}=SkinClinic.idle,limit=screen==='ask'?ask:read,quiet=Date.now()-counter.last,left=Math.ceil((limit+last-quiet)/1000),shown=el('left31')
    if(left<=0)endVisit()
    else if(quiet<limit){if(shown)dismiss()}
    else if(shown)shown.textContent=left
    else openSheet('続けますか？',`<p>しばらく操作がありません。あと <b id="left31">${left}</b> 秒で、答えを消して終わります。</p>${btn('counterStay31','続ける','main24 full')}`)
  }
  // A reload must not open the owner's notebook in front of a visitor.
  function resumeCounter(){
    let kept
    try{kept=JSON.parse(sessionStorage.getItem(counterKey))}catch{}
    if(!SkinClinic.modes.some(([mode])=>mode===kept?.mode))return
    takeCounter(kept.mode)
    Object.assign(counter,{no:SkinClinic.cleanNo(kept.no),lost:kept.live===true})
    unveil();go('counterEnd')
  }
  // The window opens in the colour of its page at once. Fading in from white is a flash.
  function unveil(){pop.classList.add('opening31');pop.showModal()}
  function openStudio(which){
    from=el('cover').hidden?'home':'cover'
    pause()
    if(which!=='resume'){
      snapshot=null
      isDemo=which==='example'||(which==='home'&&!state.items.length)
      if(which==='example')samplePlan=lib.exampleBoard()
    }
    activeList='added'
    scrollStack=[]
    if(!pop.open)unveil()
    if(which==='goals'){path26.reset();go('goals')}
    else if(which==='counter')go('counter')
    else if(which==='diary')go('diary')
    else if(which==='shop'){screen='goals';match.clear();go('shop',true)}
    else if(which==='learn'){screen='goals';go('learn',true)}
    else if(which==='consult'){
      path26.reset();screen='goals'
      if(karte.done())go('karte',true)
      else{karte.start();go('ask',true)}
    }
    else if(which==='mine'&&!state.items.length){go('result');startEditor('a')}
    else {if(snapshot)scrollStack=[{screen:'history',top:0}];screen='result';render()}
  }
  function closeStudio(){
    dismiss()
    cleanPhoto()
    clearPrint()
    path26.reset()
    pop.close()
    updateLaunch()
    greet()
  }
  function pageName(){
    return {goals:'肌の相談',ask:'肌の相談',karte:'相談の結果',urgent:'急ぐ症状',sheet:'肌の相談シート',counter:'店頭で使う',counterEnd:'店頭モード',change:'90日の変化',diary:'肌の記録',check:'今日の肌',learn:'合う・合わない成分',advice:path26.title(),checked:'成分の確認結果',shop:'買う前チェック',result:snapshot?'比較の記録':'買う前の比較',shelf:'マイ棚',history:'比較ノート',editor:editor?.id?'登録内容を編集':({a:'手持ちを登録',b:'購入候補を登録',extra:'継続する一本を登録',shelf:'一本を登録',check:'商品の成分を確認',shop:'買う前チェック',past:'使ったものを登録'})[editor?.slot],pick:'コスメを選ぶ',details:'成分の比較表'}[screen]
  }
  function go(next,sub=false,top=0){
    if(sub)scrollStack.push({screen,top:body.scrollTop})
    else scrollStack=[]
    screen=next
    render(top)
  }
  function back(){
    const prev=scrollStack.pop()
    if(prev){screen=prev.screen;render(prev.top)}
    else closeStudio()
  }
  // Drawing in place. What has not changed stays on the page, so no picture blinks, nothing slides
  // in again, and the pressed button keeps the focus. A part named by data-q is new for a new question.
  const alike=(x,y)=>x.nodeType===y.nodeType&&x.nodeName===y.nodeName&&(x.nodeType!==1||x.classList[0]===y.classList[0]&&['id','src','data-q','data-do','data-value'].every(k=>x.getAttribute(k)===y.getAttribute(k)))
  function patch(old,fresh){
    let at=old.firstChild
    const cut=until=>{while(at!==until){const gone=at;at=at.nextSibling;gone.remove()}}
    for(const want of [...fresh.childNodes]){
      let hit=at
      if(want.nodeType===1)while(hit&&!alike(hit,want))hit=hit.nextSibling
      else if(hit&&!alike(hit,want))hit=null
      if(!hit){old.insertBefore(want,at);continue}
      cut(hit);at=hit.nextSibling
      if(hit.nodeType!==1){if(hit.data!==want.data)hit.data=want.data;continue}
      for(const {name,value} of [...want.attributes])if(hit.getAttribute(name)!==value)hit.setAttribute(name,value)
      // What the visitor has opened stays open.
      for(const {name} of [...hit.attributes])if(!want.hasAttribute(name)&&!(name==='open'&&hit.nodeName==='DETAILS'))hit.removeAttribute(name)
      if(hit.hasAttribute('data-drop'))continue
      patch(hit,want)
      if(['INPUT','TEXTAREA'].includes(hit.nodeName)){if(hit.value!==want.value)hit.value=want.value;if(hit.checked!==want.checked)hit.checked=want.checked}
    }
    cut(null)
  }
  function draw(box,html,stay){
    if(!stay){box.innerHTML=html;return}
    const page=document.createElement('template');page.innerHTML=html;patch(box,page.content)
  }
  // Pictures are read before their question comes. A late one leaves a hole and then jumps in.
  const atHand=new Map()
  const warm=files=>{for(const file of files)if(!atHand.has(file)){const image=new Image();atHand.set(file,image);image.src=file;image.decode().catch(()=>atHand.delete(file))}}
  // still: the same screen after a choice on it. Otherwise a new screen, or the next question on the same card.
  function render(top=0,still=false){
    el('s24toast').hidden=true
    const sub=scrollStack.length>0,same=pop.dataset.screen===screen&&screen!=='editor',stay=still&&same,step=!still&&same&&['ask','check'].includes(screen),kept=stay||step,was=document.activeElement
    pop.dataset.screen=screen
    // The colour of the page waits for the next question, so nothing large changes while a visitor is choosing.
    if(!(stay&&screen==='ask'))pop.dataset.tone=({shop:'shine',learn:'acne',diary:'pores',result:'lines',shelf:'lines',history:'lines',pick:'lines',details:'lines',editor:'shine',counter:'pores',counterEnd:'pores'})[screen]||(screen==='check'?diary.tone():karte.tone(screen))
    const titles=pageName()
    draw(el('s24top'),`<div class="cap24">${sub?btn('back',icon('back',23),'plain square','','aria-label="戻る"'):mark(28)}<h2 id="s24title" tabindex="-1">${titles}</h2>
    ${screen==='result'&&isDemo&&!snapshot?'<span class="sampleTag">見本</span>':''}
    ${counter?.live?(counter.no?'<span class="sampleTag">No.'+counter.no+'</span>':'')+btn('close','終了','end31'):btn('close',icon('close',22),'plain square','','aria-label="閉じる"')}</div>`,kept)
    draw(body,joined(({urgent:karte.urgent,sheet:karte.sheet,counter:()=>SkinClinic.setup({btn,...draft,own:hasNotes()}),counterEnd:()=>SkinClinic.over({btn,no:counter.no,lost:counter.lost}),goals:()=>karte.home()+'<details class="more27 basics28"><summary>相談をせずに、悩みごとの基本を読む</summary>'+path26.goals()+'</details>',diary:()=>diary.view()+storagePanel(),check:diary.check,ask:karte.ask,karte:()=>karte.karte()+storagePanel(),change:karte.change,learn:()=>karte.learnView()+storagePanel(),advice:path26.advice,checked:()=>karte.notice(path26.item()?.keys||[])+path26.checked(),shop:match.view,result:resultView,shelf:shelfView,history:historyView,pick:pickView,editor:editorView,details:detailsView})[screen]()),kept)
    el('s24tabs').hidden=sub||!!counter||['editor','counter'].includes(screen)
    draw(el('s24tabs'),[['goals','相談','drop'],['diary','肌の記録','note'],['shelf','コスメ','shelf'],['result','比較','compare']].map(([id,label,g])=>btn('tab',icon(g,22)+label,'tab24',id,'aria-pressed="'+(screen===id||id==='result'&&screen==='history')+'"')).join(''),kept)
    if(screen==='editor')bindEditor()
    if(screen==='change')paintChange()
    const tone=pop.dataset.tone
    tint(['ask','check','karte','urgent','sheet'].includes(screen)?SkinDrop.tones[tone].field:'#f4f3fb')
    SkinDrop.mount(body,{tone})
    warm(screen==='ask'?karte.ahead():screen==='goals'&&!karte.done()?karte.ahead(0):['diary','check'].includes(screen)?diary.ahead():[])
    if(screen==='ask'&&same){if(stay)SkinDrop.nod(.7);else SkinDrop.feed(tone)}
    if(!stay||was!==document.body&&!was?.isConnected)(step&&body.querySelector('.card31 h3')||el('s24title')).focus({preventScroll:true})
    body.scrollTop=top
    if(pop.classList.contains('opening31')){void getComputedStyle(pop).backgroundColor;pop.classList.remove('opening31')}
  }
  function refresh(){render(body.scrollTop,true)}
  // The large bottles are the controls. The first read is always about labels,
  // and the optional simulation stays below the factual comparison.
  function bottleCard(b,slot){
    const cap=slot==='a'?'いま使う':'購入候補'
    const empty=slot==='a'&&!b&&resolve().b
    const content=`<span class="capLabel">${empty?'買い足し':cap}</span>
      ${b?bottle(b.kind,b.tone):'<span class="empty24">'+icon('plus',29)+'</span>'}
      <b>${b?esc(b.title):empty?'今は使わない':'一本を選ぶ'}</b>
      <span class="unit24">${b?(b.price!==null?cash(b.price):'価格未入力')+(b.days?' ・ '+b.days+'日分':''):empty?'比較元を選べます':'撮影・入力・棚'}</span>`
    return snapshot?'<div class="flask24">'+content+'</div>':btn('pick',content,'flask24',slot,'aria-label="'+cap+'コスメを選ぶ'+(b?'、'+esc(b.title):'')+'"')
  }
  function keptView(extra){
    return `<div class="carry"><div class="line24"><b>そのまま使い続けるもの</b>${snapshot?'':btn('pick',extra.length?'変更':'追加','link24','extra')}</div>
      ${extra.length?'<div class="carryRow">'+extra.map(b=>btn('inspect',bottle(b.kind,b.tone)+esc(b.title),'littleBottle',b.id)).join('')+'</div>'
        :'<p class="meta">美容液やクリームを加えると、手持ちとの重なりも分かります。</p>'}</div>`
  }
  function lead(r){
    const repeat=r.shared.find(k=>!resolve().a?.keys.includes(k))
    if(repeat){
      const already=resolve().extra.find(b=>b.keys.includes(repeat))
      return `<b>${esc(repeat)}</b>は、使い続ける「${esc(already.title)}」にもあります。`
    }
    if(!r.added.length && !r.lost.length)return '照合した範囲では成分名に変化はありません。配合量や使い心地は異なる場合があります。'
    if(!r.added.length)return '候補で確認した成分は、すべて手持ちにもあります。'
    if(r.rescued.length)return `<b>${esc(r.rescued[0])}</b>は、ほかの一本に入っているので残ります。`
    return `候補で新しく確認できるのは<b>${esc(r.added[0])}</b>${r.added.length>1?'など'+r.added.length+'種':''}です。`
  }
  function checkNotice({a,b,extra},r){
    if(!r?.omissions)return ''
    const unresolved=[a,b,...extra].map((x,i)=>{
      if(!x?.omitted)return ''
      const name=(['手持ち','候補'][i]||'継続'+(i-1))+'　'+esc(x.title)
      return `<div class="pendingRow25"><span>${name}（${x.omitted}件）</span>${snapshot?'':btn('reviewBottle',icon('pen',16)+'見直す','minor',x.id,'aria-label="'+name+'の成分を見直す"')}</div>`
    }).join('')
    return `<section class="pending25"><h3>成分の違いは、まだ確定できません</h3>
      <p>照合できない表記が${r.omissions}件あります。読み違いや辞書にない名前が、成分の差に見えることがあります。</p>
      ${unresolved}
      ${snapshot?'<p>記録した時点の内容です。現在のマイ棚を直しても、この記録は変わりません。</p>':''}</section>`
  }
  function tabResult(r){
    const {labels:groups,captions,pending}=RoutineLab.comparisonText(r)
    const list=r[activeList]
    return `<div class="labels24">
      <div class="line24 title25"><h3>${pending?'読み取れた範囲の比較':'成分名の比較'}</h3>${btn('glossary','比較の見方','link24')}</div>
      <div class="segments">${Object.entries(groups).map(([k,label])=>btn('group',label+'<b>'+r[k].length+'</b>','seg24',k,'aria-pressed="'+(k===activeList)+'"')).join('')}</div>
      <p class="meta" role="status">${captions[activeList]}</p>
      <div class="tagList">${allTags(list.slice(0,6),activeList)||'<span class="meta">該当する表示名はありません</span>'}
      ${list.length>6?btn('details','ほか'+(list.length-6)+'種を表で見る','link24'):''}</div>
      ${!pending?'<p class="meta tip25">'+lead(r)+'</p>':''}
      ${btn('details',icon('compare',18)+'成分の比較表を見る（'+r.labels.length+'種）','link24 full')}
      </div>`
  }
  function glossary(){
    openSheet('比較の見方',`<h3>成分表の「名前」を比較します</h3>
      <p>手持ちの一本を候補に替え、使い続けるコスメを両方に足して比べます。たとえば美容液に同じ名前が残れば、化粧水を替えても「外れる」には数えません。</p>
      <p>「共通」は候補と今の組み合わせの両方で確認した名前です。継続するものにだけある名前も比較表で見られます。</p>
      <h3>同じ名前でも配合量は不明です</h3>
      <p>一部の別名や英語名は同じ表示名にまとめます。ヒアルロン酸Naと加水分解ヒアルロン酸のように、別の名前は分けて扱います。表示順・濃度・配合目的は比較しません。</p>
      <h3>見つからなくても、無配合とは限りません</h3>
      <p>読み落としや辞書にない表記もあります。現物で必ずご確認ください。数の多さは品質の順位ではなく、効果やアレルギーの有無は判断できません。</p>
      ${btn('dismiss','比較に戻る','main24 full')}`)
  }
  function noteIntro(note){
    return `<div class="saved24"><span>${date(note.when)}</span><b>${book.choices[note.decision]}</b>${note.memo?'<p>'+esc(note.memo)+'</p>':''}</div>`
  }
  function resultView(){
    const {a,b,extra}=resolve(),ready=!!b
    const r=ready?RoutineLab.compare(a,b,extra):null
    const priceKnown=r?.delta!=null
    const days=RoutineLab.breakEvenDays(a,b)
    const stars=state.stars.filter(k=>r?.left.has(k)||r?.right.has(k))
    const title=isDemo?'一本を替えたら？':a?(ready?'手持ちと候補を比べる':'今使っている一本'):b?'今のケアに一本足す':'比べたいものを選ぶ'
    if(r&&activeList==='added'&&!r.added.length)activeList=r.lost.length?'lost':'common'
    const listed=(x)=>x?cash(RoutineLab.monthly(x)):'0円'
    return `<div class="report24">
      ${!snapshot&&state.notes.length?btn('tab','残した比較を見る（'+state.notes.length+'件）','link24','history'):''}
      ${snapshot?noteIntro(snapshot):!isDemo&&a&&ready?stepLine(3):''}
      <div class="headline24"><h3>${title}</h3>${snapshot?'':btn('mode',isDemo?'自分のコスメで':'見本を試す','link24')}</div>
      <div class="labStage">
        ${bottleCard(a,'a')}${bottleCard(b,'b')}
        ${a&&b&&!snapshot?btn('swap',icon('swap',22),'midKey','','aria-label="手持ちと候補を入れ替える"'):''}
      </div>
      ${!ready?`<div class="panel24"><h3>${a?'続けて購入候補を選ぼう':'一本目を登録しよう'}</h3>
        <p>成分表の写真、文字入力、シミュレーターの棚が使えます。価格はあとからでも大丈夫です。</p>
        ${btn('new',icon('camera')+(a?'購入候補を登録':'手持ちを登録'),'main24 full',a?'b':'a')}
        ${!a?btn('pick','買い足す一本だけを選ぶ','link24 full','b'):''}</div>`:
      `<div class="insight24 ${priceKnown?'':'noPrice25'}">
        <div class="line24"><div>
          ${priceKnown?'<span class="overline">'+(a?'候補に替えると、30日で':'買い足すと、30日で')+'</span>':''}
          <h3>${priceKnown?(a?costChange(r.delta):cash(r.delta)+'の追加'):(snapshot?'費用は未計算':'30日分の費用も比較')}</h3>
        </div>${btn(!priceKnown&&!snapshot&&!isDemo&&!(a&&b.price!==null&&r.beforeCost!==null)?'priceEdit':'cost',a&&b.price!==null&&r.beforeCost!==null?'内訳と試算':snapshot||isDemo||priceKnown?'費用の内訳':'費用を入力','cost25')}</div>
        ${priceKnown&&a?'<div class="amounts25">手持ち '+listed(a)+'<span>→</span>候補 '+listed(b)+'</div>':''}
        ${days?'<p class="threshold24">候補が <b>'+days.toLocaleString('ja-JP')+'日以上</b> もてば、1日分の費用は今と同じか、それ以下です。</p>':!priceKnown?'<p>'+(snapshot?'記録時の価格または日数が未入力です。':'価格と使い切る日数を入力すると計算できます。')+'</p>':''}
      </div>
      ${checkNotice({a,b,extra},r)}
      ${isDemo||snapshot?'':karte.notice(b.keys)}
      <div id="s24diff">${tabResult(r)}</div>
      ${stars.length?'<div class="favorite24"><b>注目成分</b><div class="tagList">'+allTags(stars)+'</div></div>':''}`}
      ${keptView(extra)}
      ${ready?`<div class="after24">
        <p class="meta">${isDemo?'見本の成分表と価格は架空です。':''}照合できた成分名で比較しています。数の多さは効果や安全性を示しません。</p>
        ${isDemo?btn('mine',icon('camera')+'自分のコスメで試す','main24 full'):!snapshot?btn('note',icon('save')+'この比較を記録する','main24 full'):''}
        <div class="hPair">${btn('trial',icon('lab')+'肌での変化を見る','minor')}${btn('export',icon('download')+'画像にする','minor')}</div>
        <p class="meta">架空の肌で変化を比較します。実際の効果は予測できません。</p>
      </div>`:''}
      ${!snapshot&&!isDemo?storagePanel():''}</div>`
  }
  let detailFilter='all',detailWord=''
  function tableRows(data){
    const words=detailWord.trim()&&new Set(dict.search(detailWord))
    const shown=data.rows.filter(row=>(!words||words.has(row.key)) && (
      detailFilter==='all'||(detailFilter==='diff'&&['added','lost'].includes(row.group))||
      (detailFilter==='star'&&state.stars.includes(row.key))||
      (detailFilter==='repeat'&&row.values.filter(Boolean).length>1)))
    const colors={...RoutineLab.comparisonText(data).labels,base:'継続'}
    const heading='<thead><tr><th scope="col">成分名</th>'+data.columns.map(x=>'<th scope="col">'+x.title+'</th>').join('')+'</tr></thead>'
    const row=({key,values,group})=>'<tr><th scope="row">'+btn('info',(state.stars.includes(key)?'<small>★ </small>':'')+esc(key),'cellName',key)+'</th>'+
      values.map((v,i)=>{
        const obj=data.columns[i].item,maybe=!v&&obj.omitted
        return '<td aria-label="'+esc(obj.title)+(v?'で照合':maybe?'は要確認':'で一致なし')+'">'+(v?'<span class="dot24" aria-hidden="true">●</span>':maybe?'<span class="maybe25" aria-hidden="true">?</span>':'<span aria-hidden="true">–</span>')+'</td>'
      }).join('')+'</tr>'
    let lastGroup=null,rows=''
    for(const x of shown){
      if(x.group!==lastGroup){
        lastGroup=x.group
        rows+='<tr class="rowLabel24 '+lastGroup+'"><th scope="rowgroup" colspan="'+(data.columns.length+1)+'">'+colors[lastGroup]+'</th></tr>'
      }
      rows+=row(x)
    }
    return '<p class="meta" role="status">'+shown.length+' / '+data.rows.length+'種　● 一致　– 一致なし'+(data.omissions?'　? 要確認':'')+'</p>'+
      (shown.length?'<table class="matrix24" style="--n:'+data.columns.length+'" aria-label="各コスメで照合された成分">'+heading+'<tbody>'+rows+'</tbody></table>':
        '<div class="first24"><p>'+(detailFilter==='star'&&!state.stars.length?'成分名から「注目成分に追加」を選ぶと、ここで見返せます。':'この条件に合う成分はありません。')+'</p>'+btn('tableClear','絞り込みを解除','minor')+'</div>')
  }
  function filterDetails(){
    const {a,b,extra}=resolve()
    for(const t of body.querySelectorAll('[data-do="tableFilter"]'))t.setAttribute('aria-pressed',t.dataset.value===detailFilter)
    el('s24matrix').innerHTML=tableRows(RoutineLab.matrix(a,b,extra))
  }
  function detailsView(){
    const {a,b,extra}=resolve()
    const m=RoutineLab.matrix(a,b,extra)
    return `<div class="matrixLegend24">${m.columns.map(({item,title})=>btn('inspect',bottle(item.kind,item.tone)+'<span><small>'+title+'</small>'+esc(item.title)+'</span>','legendBottle24',item.id)).join('')}</div>
      <p class="meta">成分名を押すと、一致したコスメと解説を確認できます。${extra.length?'「継続」は、候補にはなくても使い続けるボトルに残る成分です。':''}</p>
      ${checkNotice({a,b,extra},m)}
      <p class="meta">「–」は無配合の保証ではありません。${m.omissions?'「?」は未照合の表記があるため判断できない箇所です。':''}</p>
      <input type="search" id="s24find" autocomplete="off" aria-label="比較表の成分名を探す" placeholder="成分名で絞る　例　ヒアルロン酸" value="${esc(detailWord)}">
      <div class="tableFilters">${[['all','すべて'],['diff',m.omissions?'片側のみ':'増減だけ'],['repeat','2本以上'],['star','★ 注目']].map(([id,title])=>btn('tableFilter',title,'tableOpt',id,'aria-pressed="'+(detailFilter===id)+'"')).join('')}</div>
      <div id="s24matrix">${tableRows(m)}</div>
      <p class="meta">表示名が一致した範囲を示します。濃度・配合順・安全性や効能は判定できません。</p>`
  }
  // These sources describe specific formulations and endpoints, never game coefficients.
  const papers25=new Map([
    ['グリセリン',[18025807,'肌の水分量と赤み','20%配合クリーム・4週間','アトピー性皮膚炎のある24人が、グリセリン配合クリームと基剤を比較した試験です。配合クリームで、肌のいちばん外側にある角層の水分量に改善がみられました。','赤みや重症度には有意な群間差がありませんでした。配合量が違う製品で同じ結果になるとは言えません。']],
    ['ナイアシンアミド',[16766489,'皮脂が出る速さと量','2%配合の保湿剤・顔での試験','日本人100人の試験では、対照群と比べて2週後と4週後の皮脂分泌速度が低下しました。別の30人の試験では6週後の皮膚表面の皮脂量は減りましたが、分泌速度に有意な低下はありませんでした。','皮脂の分泌と見た目のツヤは別の指標です。成分名からニキビやテカリの変化は予測できません。']],
    ['セラミドNP',[42868105,'保湿クリームの比較','保湿クリーム・42日間','中等度のアトピー性皮膚炎がある成人60人が標準治療を受け、セラミドNPを含むクリームと対照品を比較しました。角層水分量などは両群で改善しました。','変化量の群間差は統計的に有意ではありませんでした。セラミドNP単独の効果を示す試験でもありません。']],
    ['レチノール',[17515510,'腕の小じわ','0.4%配合ローション・24週間','平均87歳の36人の左右の腕で、レチノール配合品と基剤を比較しました。配合品で小じわの評価に改善がみられました。','腕での結果です。年齢や部位、使用期間が異なる顔の変化にはそのまま当てはめられません。']],
    ['アスコルビン酸',[12823436,'胸元と腕の肌表面','ビタミンC 5%配合クリーム・6か月','光老化のある女性の胸元と腕で、配合クリームと基剤を比べた試験です。皮膚の表面の状態などに改善が報告されました。','別のビタミンC誘導体や、顔に90日間使った場合の効果を示すものではありません。']]
  ])
  function evidencePanel(k,code,guide=false){
    const paper=papers25.get(k)
    if(paper){
      const [id,topic,design,summary,limit]=paper
      const glossary=[['基剤','クリームやローションの土台です。調べたい成分を加えた場合と比べるために使います。'],['有意','「有意な差がない」とは、今回の試験では差があると結論づけられなかった、という意味です。同じ効果だと証明されたわけではありません。'],['光老化','紫外線などを長年浴びることで生じる肌の変化です。']].filter(([term])=>(summary+limit).includes(term))
      return `<section class="paper25"><h3>${guide?'研究で調べたこと':topic}</h3><strong>${design}</strong>
        <p>${summary}</p><p><b>読み取れる範囲</b><br>${limit}</p>
        <details class="terms25"><summary>用語の意味</summary>${glossary.map(([term,meaning])=>'<p><b>'+term+'</b>　'+meaning+'</p>').join('')}</details>
        <a href="https://pubmed.ncbi.nlm.nih.gov/${id}/" target="_blank" rel="noopener noreferrer">論文の要旨を読む（PubMed）</a></section>`+SkinProof.fold(SkinProof.forName(k,id),[],'ほかの根拠')+
        (guide?'':`<details class="game25"><summary>シミュレーションでの扱い　${roles[code]}</summary>
        <p>${counted22(code)?'数値はモデル独自の仮定です。研究の測定値を点数に換算していません。':'名前を記録するだけで、モデル内の数値は変えません。効果の有無を示すものではありません。'}</p></details>`)
    }
    const proof=SkinProof.forName(k).map(SkinProof.card).join('')
    if(proof)return '<section class="paper25"><h3>研究で調べたこと</h3>'+proof+'</section>'
    if(code===undefined)return '<p>この名前は比較と記録に使います。モデルの計算対象には含まれません。</p>'
    const ref=refs[code],url=typeof ref==='number'?'https://pubmed.ncbi.nlm.nih.gov/'+ref+'/':ref
    return `<div class="game25"><h3>シミュレーションでの扱い　${roles[code]}</h3>
      <p>${esc(cards[code])}</p>
      <p class="meta">${code>20?'特定の製品での配合目的です。別の製品でも同じ役割とは限りません。':evidence22(code)}
      ${ref?'<a href="'+esc(url)+'" target="_blank" rel="noopener noreferrer">'+(code>20?'製品の表示を見る':'参考資料を見る')+'</a>':''}</p></div>`
  }
  function info(k){
    if(!dict.keySet.has(k))return
    const {a,b,extra}=resolve()
    const code=dict.idByName.get(k)
    const seen=[...(a?[['手持ち',a]]:[]),...(b?[['候補',b]]:[]),...extra.map(x=>['継続',x])].filter(([,x])=>x.keys.includes(k))
    const more=state.items.filter(v=>v.keys.includes(k)&&!seen.some(([,x])=>v.id===x.id))
    const star=state.stars.includes(k)
    openSheet(k,`<div class="where24">
      ${seen.map(([name,x])=>'<div><b>'+name+'</b>'+esc(x.title)+'</div>').join('')||'<p>いまの比較では照合されていません。</p>'}
      ${more.length?'<p class="meta">ほかの手持ち　'+more.map(v=>esc(v.title)).join('、')+'</p>':''}</div>
      ${evidencePanel(k,code)}
      <p class="meta">成分表示だけで配合量や肌との相性は判断できません。アレルギーの判定には使えません。</p>
      ${btn('star',icon('star')+(star?'注目成分から外す':'注目成分に追加'),'main24 full',k)}`)
  }
  function inspect(id){
    const {a,b,extra}=resolve()
    const obj=[a,b,...extra].find(x=>x&&x.id===id)||pool().find(x=>x.id===id)
    if(!obj)return
    openSheet(obj.title,`<div class="profile24">${bottle(obj.kind,obj.tone)}
    <div><b>${kindName(obj.kind)}</b><p>${shortCost(RoutineLab.monthly(obj))}</p></div></div>
    <h3>照合した成分　${obj.keys.length}種</h3><div class="tagList">${allTags(obj.keys)}</div>
    <p class="meta">${obj.omitted?'未照合の表記 '+obj.omitted+'件は含みません。':''}モデル内の役割は成分名を押して確認できます。</p>`)
  }
  function priceEditor(){
    if(isDemo||snapshot)return
    const {a,b,extra}=resolve()
    if(!b)return
    const entries=[a,b,...extra].map((obj,i)=>obj&&{obj,role:['手持ち','購入候補'][i]||'継続 '+(i-1)}).filter(Boolean)
    openSheet('価格と日数を入力',`<p class="meta">1本の価格と、使い切るまでの日数を入力します。分からない欄は空けておけます。</p>
      ${entries.map(({obj,role},i)=>`<fieldset class="prices25"><legend>${role}　${esc(obj.title)}</legend>
        <div class="hPair">
          <label>価格（円）<input id="p25-${i}" aria-label="${role}の価格（円）" inputmode="numeric" maxlength="10" value="${obj.price??''}" placeholder="例 1,500"></label>
          <label>使い切る日数<input id="d25-${i}" aria-label="${role}の日数" inputmode="numeric" maxlength="5" value="${obj.days??''}" placeholder="例 45"></label>
        </div><div class="meta" id="row25-${i}"></div>
      </fieldset>`).join('')}
      <div class="priceBottom25">
       <p id="preview25" role="status" aria-live="polite"></p>
       ${btn('applyPrices','比較に反映する','main24 full')}
       <p class="meta">マイ棚の価格と日数も更新します。過去の記録は変わりません。</p>
      </div>`)
    const apply=sheet.querySelector('[data-do="applyPrices"]')
    function preview(){
      const draft=new Map()
      let bad=false
      entries.forEach(({obj},i)=>{
        const p=el('p25-'+i),d=el('d25-'+i),row=el('row25-'+i)
        const {price,days,error}=priceInfo({price:p.value,days:d.value})
        const item={...obj,price,days}
        draft.set(obj.id,item)
        for(const [field,val] of [[p,price],[d,days]]){
          field.setAttribute('aria-invalid',String(Number.isNaN(val)))
          field.setAttribute('aria-describedby',row.id)
        }
        row.classList.toggle('invalid24',!!error)
        row.textContent=error||(price===null||days===null?'未入力の項目があります':'30日分　'+cash(RoutineLab.monthly(item)))
        if(error)bad=true
      })
      apply.disabled=bad
      const estimate=labEstimate()
      function labEstimate(){
        if(bad)return '価格か日数の入力に誤りがあります。'
        const {delta}=RoutineLab.compare(a?draft.get(a.id):null,draft.get(b.id))
        if(delta===null)return '価格と日数がそろうと差額が出ます。'
        return '30日あたり　'+(a?costChange(delta):cash(delta)+'の追加')
      }
      el('preview25').textContent=estimate
      return bad?null:draft
    }
    for(const field of sheet.querySelectorAll('.prices25 input'))field.oninput=preview
    preview()
    apply.onclick=()=>{
      const values=preview()
      if(!values||snapshot||isDemo)return
      state.items=state.items.map(obj=>values.get(obj.id)||obj)
      dismiss();persist();refresh()
      toast(storageWarning||'価格と日数を反映しました。')
    }
  }
  function scenarioView(a,b){
    if(!a||b.price===null||RoutineLab.monthly(a)===null)return ''
    const point=RoutineLab.breakEvenDays(a,b)
    const start=b.days||Math.min(3650,point||30)
    const options=[...new Set([30,45,60,90,point,b.days].filter(n=>n&&n<=3650))].sort((x,y)=>x-y)
    return `<section class="scenario25" aria-labelledby="scenario-title">
      <h3 id="scenario-title">何日もつと、お得？</h3>
      <p class="meta">候補を使い切る日数を変えて試せます。登録内容は変わりません。</p>
      <div class="line24"><label for="scenarioDays">使い切るまで</label><span><input type="number" inputmode="numeric" id="scenarioDays" min="1" max="3650" step="1" value="${start}"> 日</span></div>
      <div class="presets25">${options.map(n=>btn('estimate',n+'日','minor',n,'aria-pressed="'+(n===start)+'"')).join('')}</div>
      <div id="scenarioResult" role="status" aria-live="polite"></div>
      ${point?'<p class="meta">今と同じか安くなる目安は '+point.toLocaleString('ja-JP')+'日以上です。</p>':''}
    </section>`
  }
  function updateScenario(){
    const field=el('scenarioDays'),{a,b}=resolve(),days=field.valueAsNumber
    const box=el('scenarioResult'),valid=Number.isInteger(days)&&days>0&&days<=3650
    field.setAttribute('aria-invalid',String(!valid))
    for(const option of sheet.querySelectorAll('[data-do="estimate"]'))option.setAttribute('aria-pressed',String(Number(option.dataset.value)===days))
    if(!valid){box.textContent='1〜3,650の整数で日数を入力してください。';return}
    const {beforeCost,afterCost,delta}=RoutineLab.compare(a,{...b,days})
    const max=Math.max(beforeCost,afterCost,1)
    const row=(title,cost)=>`<div class="bar25"><span>${title}</span><i aria-hidden="true"><u style="width:${100*cost/max}%"></u></i><span>${cash(cost)}</span></div>`
    box.innerHTML='<p>30日あたり <b>'+costChange(delta)+'</b></p>'+row('手持ち',beforeCost)+row('候補',afterCost)
  }
  function costs(){
    const {a,b,extra}=resolve(),c=RoutineLab.compare(a,b,extra)
    openSheet('30日分の計算',`<p class="meta">購入価格 ÷ 使い切る日数 × 30。日数はご自身の見積もりです。端数は最後に円単位で丸めます。</p>
    ${[a,b,...extra].map((x,i)=>x?`<div class="costRow"><div><span>${['手持ち','候補'][i]||'継続'}　${esc(x.title)}</span>
    <div class="meta">${x.price===null?'価格未入力':cash(x.price)} ／ ${x.days?x.days+'日':'期間未入力'}</div></div>
    <b>${cash(RoutineLab.monthly(x))}</b></div>`:'').join('')}
    ${!isDemo&&!snapshot?btn('priceEdit',icon('pen')+'価格と日数をまとめて編集','minor full'):''}
    <div class="pay24"><p>30日分の差　<b>${!a&&c.delta!==null?cash(c.delta)+'の追加':costChange(c.delta)}</b></p>
    ${extra.length?'<p>継続分を含む費用<br>'+cash(c.totals[0])+' から '+cash(c.totals[1])+'</p>':''}
    ${c.delta!==null?'<p>365日分なら　'+(a?costChange(365*c.delta/30):cash(365*c.delta/30)+'の追加')+'</p>':''}</div>
    ${scenarioView(a,b)}
    <p class="meta">継続分の価格が不明でも、2本の差額は計算できます。使い切る前に残った分やまとめ買い、実際の支払い時期は含みません。</p>`)
    if(el('scenarioDays')){el('scenarioDays').oninput=updateScenario;updateScenario()}
  }

  // A single board can be a replacement or an addition. Never silently mix
  // demonstration bottles with the user's labels.
  let pickSlot='a', filterText=''
  const byId=id=>state.items.find(x=>x.id===id)
  const flavor=b=>kindName(b.kind)+' ・ '+b.keys.length+'種'
  function shelfRow(b,action='manage',value=b.id){
    return btn(action,bottle(b.kind,b.tone)+'<span><b>'+esc(b.title)+'</b><small>'+flavor(b)+(b.omitted?' ・ 未照合 '+b.omitted+'件':'')+'</small></span><span class="rowPrice">'+shortCost(RoutineLab.monthly(b))+'</span>','bottleRow',value)
  }
  const openRating=(id,stay)=>openSheet(byId(id).title,karte.rateSheet(id),stay)
  function openManager(id){
    const x=byId(id)
    if(!x)return
    const active=state.board
    const other=active.extra.includes(id)
    openSheet(x.title,`<div class="profile24">${bottle(x.kind,x.tone)}<div><b>${flavor(x)}</b><p>${shortCost(RoutineLab.monthly(x))}</p></div></div>
      <div class="hPair">${btn('asA','手持ちにする','minor',id)}${btn('asB','候補にする','main24',id)}</div>
      ${[active.a,active.b].includes(id)?'':btn('asExtra',other?'継続から外す':'使い続けるものに追加','minor full',id)}
      ${btn('rate27','使ってみた評価を付ける','minor full',id)}
      ${btn('edit',icon('pen')+'登録内容を編集','minor full',id)}
      <div class="tagList">${allTags(x.keys)}</div>
      ${btn('removeBottle','棚から削除','danger24 full',id)}`)
  }
  function shelfView(){
    return `<div class="line24"><h3>登録したコスメ　${state.items.length} / ${plus.capacity()}</h3>${btn('new',icon('plus',18)+'登録','main24','shelf')}</div>
      <p class="meta">選んだ一本を比較に使ったり、あとで価格を編集したりできます。</p>
      <div class="rowStack">${btn('shop29',icon('camera',20)+'買う前に、商品を確かめる','minor full')}</div>
      ${!state.items.length?'<div class="emptyShelf">'+bottle(0,2)+bottle(1,1)+bottle(2,0)+bottle(3,5)+'</div><p>最初の一本を登録してみましょう。ラベルの写真がなくても、成分名だけで始められます。</p>':''}
      ${state.items.length>3?'<input type="search" id="s24filter" aria-label="棚を検索" placeholder="愛称・成分で探す" value="'+esc(filterText)+'">':''}
      <div id="s24rows" class="rowStack">${shelfRows()}</div>
      ${legacyShelf()}
      <h3>注目成分　${state.stars.length} / 30</h3>
      <div class="tagList">${allTags(state.stars)||'<p class="meta">比較結果の成分名を押して、次も見たいものに星を付けましょう。</p>'}</div>
      ${storagePanel()}`
  }
  function shelfRows(){
    const word=norm21(filterText)
    const matching=word&&dict.search(word)
    return state.items.filter(x=>!word||norm21(x.title).includes(word)||x.keys.some(k=>matching.includes(k))).map(x=>shelfRow(x)).join('')||(word?'<p>該当するコスメはありません。</p>':'')
  }
  function legacyShelf(){
    const rows=shelf.map(([kind,ids],i)=>{
      const keys=ids.filter(n=>n!==20&&dict.keySet.has(names[n])).map(n=>names[n])
      if(!keys.length)return ''
      return shelfRow({id:i,kind,tone:kind,title:labels[kind]+' '+(i+1),keys},'legacy',i)
    }).join('')
    return rows?`<details class="legacy24"><summary>シミュレーターの棚から選ぶ</summary><p class="meta">実在の成分だけをコピーします。</p><div class="rowStack">${rows}</div></details>`:''
  }
  function pickView(){
    const multi=pickSlot==='extra',t=board(),title=multi?'使い続けるもの':pickSlot==='a'?'いま使う一本':'購入候補の一本'
    return `<div class="line24"><h3>${title}</h3>${multi?btn('doneExtra','決定（'+t.extra.length+'/3）','main24'):''}</div>
      <p class="meta">${multi?'3本まで。両方の組み合わせに加えて比較します。':isDemo?'見本のボトルを選び直せます。':'マイ棚から選ぶか、新しく登録できます。'}</p>
      ${!isDemo?btn('new',icon('camera')+'撮影・文字で登録','main24 full',pickSlot):''}
      ${!multi&&t[pickSlot]?btn('unset',pickSlot==='a'?'手持ちを外して買い足しにする':'候補を外す','link24 full'):''}
      <div class="rowStack">${pool().filter(b=>!multi||![t.a,t.b].includes(b.id)).map(b=>{
        const on=multi?t.extra.includes(b.id):t[pickSlot]===b.id
        const other=!multi&&(t.a===b.id||t.b===b.id||t.extra.includes(b.id))
        return btn('use',bottle(b.kind,b.tone)+'<span><b>'+esc(b.title)+'</b><small>'+flavor(b)+'　'+(other&&!on?'選択中の枠から移動':shortCost(RoutineLab.monthly(b)))+'</small></span>'+(on?icon('check'):icon('plus',18)),'bottleRow',b.id,'aria-pressed="'+on+'"')
      }).join('')}</div>
      ${multi?btn('doneExtra','この内容で比べる','minor full'):''}
      ${isDemo?btn('mine','自分のコスメで比べる','minor full'):legacyShelf()}`
  }
  function useIt(slot,id,returnToBoard=true){
    if(!lib.use(board(),slot,id)){toast('使い続けるものは3本までです。');return}
    if(!isDemo)persist()
    activeList='added'
    if(returnToBoard)go('result')
    else refresh()
  }
  function mine(){
    isDemo=false;snapshot=null;activeList='added'
    go('result')
    if(!state.items.length)startEditor('a')
    else if(!state.board.a&&!state.board.b){pickSlot='a';go('pick',true)}
  }
  function historyView(){
    return `<h3>残した比較　${state.notes.length} / ${plus.capacity()}</h3>
      <p class="meta">記録したときの価格と成分を保持します。マイ棚での編集は過去の比較には反映されません。</p>
      ${state.notes.length?state.notes.map((n,i)=>{
        const r=RoutineLab.compare(n.a,n.b,n.extra)
        return `<div class="history24">
          ${btn('viewNote','<span class="line24"><small>'+date(n.when)+'</small><b>'+book.choices[n.decision]+'</b></span><span class="noteTitle">'+esc(n.a?.title||'買い足し')+' ／ '+esc(n.b.title)+'</span><span class="meta">'+RoutineLab.comparisonText(r).summary+'　・　'+(r.delta===null?'費用は未計算':'30日で'+(n.a?costChange(r.delta):cash(r.delta)+'の追加'))+'</span>'+(n.memo?'<span class="text24">'+esc(n.memo)+'</span>':''),'noteFace',i)}
          <div class="hPair">${btn('viewNote','詳しく見る','link24',i)}${btn('deleteNote','記録を削除','danger24',i)}</div>
        </div>`
      }).join(''):'<div class="first24">'+icon('note',40)+'<h3>買おうと思った理由を、あとで。</h3><p>自分のコスメを比べたら「この比較を記録する」で迷った点も残せます。</p>'+btn('mine','比較を始める','main24 full')+'</div>'}
      ${storagePanel()}`
  }
  function writeNote(){
    if(full(state.notes,'記録は40件までです。不要な記録を整理してください。'))return
    openSheet('今回の選択',`<p>成分と費用を見て、どうしますか？</p>
      <div class="decisions">${book.choices.map((v,i)=>'<label><input type="radio" name="decision24" value="'+i+'" '+(i===2?'checked':'')+'>'+v+'</label>').join('')}</div>
      <label for="memo24">決め手や気になること（任意）</label>
      <textarea id="memo24" maxlength="240" rows="3" placeholder="例　使い切るまでの長さを確かめたい"></textarea>
      <p class="meta">${persisted?'このブラウザに記録します。':'今はこのページ内のみ。記録画面で端末保存を選べます。'}</p>
      ${btn('saveNote','記録する','main24 full')}`)
  }
  function saveNote(){
    const decision=Number(sheet.querySelector('input[name="decision24"]:checked').value)
    const memo=el('memo24').value.trim()
    state.notes.unshift({when:Date.now(),decision,memo,...book.clone(resolve())})
    persist();dismiss();go('history');toast(persisted?'記録を端末に保存しました。':'記録しました。今はこのページ内のみです。')
  }
  let reader=null,pastMark=''
  const checking=slot=>['check','shop'].includes(slot)
  function cleanPhoto(){reader?.dispose();reader=null}
  const tones=['若葉','琥珀','水色','白','桃色','藤色']
  function startEditor(slot='shelf',old=null,copy=null){
    dismiss();pastMark=''
    if(!old&&!checking(slot)&&full(state.items,'棚は40本までです。不要な一本を削除してから登録してください。'))return
    if(slot==='extra'&&state.board.extra.length===3){toast('使い続けるものは3本までです。');return}
    isDemo=false;snapshot=null
    const chosen=byId(state.board.a)
    const kind=old?.kind??copy?.kind??(slot==='b'&&chosen?chosen.kind:slot==='extra'?1:0)
    const draftText=(old||copy)?.keys.join('、')||''
    editor={id:old?.id||null,slot,kind,tone:old?.tone??(slot==='b'?1:slot==='extra'?0:2),
      title:old?.title||'',price:old?.price??'',days:old?.days??'',raw:draftText,
      retained:old?.omitted||0,original:draftText,dirty:!!copy,busy:false,checked:null,undo:null}
    go('editor',true)
  }
  function stepLine(current){
    if(!current)return ''
    const steps=['手持ち','購入候補','比較']
    return '<ol class="steps25" aria-label="比較の手順">'+steps.map((step,i)=>
      '<li '+(i+1===current?'aria-current="step"':i+1<current?'class="done25"':'')+'><span>'+(i+1<current?icon('check',15):i+1)+'</span>'+step+'</li>'
    ).join('')+'</ol>'
  }
  function editorView(){
    const v=editor
    const step=v.id?0:v.slot==='a'&&!state.board.b?1:v.slot==='b'&&state.board.a?2:0
    const current=step===2?byId(state.board.a):null
    return `<div class="editor24">
      ${stepLine(step)}
      ${current?'<div class="paired25">'+bottle(current.kind,current.tone)+'<span>手持ち　<b>'+esc(current.title)+'</b></span></div>':''}
      ${v.retained?'<div class="pending25"><h3>前回、'+v.retained+'件を照合できませんでした</h3><p>保存したのは一致した名前だけです。容器の成分表と見比べて、足りない名前を入力してください。撮り直す場合は先に成分欄をクリアしてください。</p></div>':''}
      <div class="panel24 editorIntro">
        ${v.slot==='check'?'<p class="searchFor26">'+esc(path26.title())+'で探す名前<br><b>'+esc(path26.searchNames())+'</b></p>':''}
        <h3>${v.id?'成分名を見直す':v.slot==='past'?(pastMark==='bad'?'合わなかったものの成分表':pastMark==='ok'?'問題なく使えたものの成分表':'使ったことのあるものの成分表'):v.slot==='shop'?'買おうか迷っている商品の成分表':step===1?'今使っているコスメの成分表':step===2?'気になるコスメの成分表':'成分表を取り込む'}</h3>
        <p class="meta">容器の成分欄を正面から撮るか、下の欄に文字を貼り付けてください。写真は端末内で読み取り、保存しません。${['past','shop'].includes(v.slot)?'手元にないときは、商品ページの「全成分」をコピーして貼り付けられます。':''}</p>
        <div class="hPair"><button id="s24take" type="button" class="main24">${icon('camera')}撮影する</button>
          <label class="minor file24">${icon('image')}写真を選ぶ<input type="file" accept="image/*" id="s24file"></label></div>
        <details id="s24native"><summary>カメラが開かない場合</summary>
          <p class="meta">端末カメラを試すか、撮影済みの写真を選びます。アプリ内ブラウザではSafariやChromeで開き直してください。</p>
          <label class="minor file24 full">端末カメラ<input type="file" accept="image/*" capture="environment" id="s24camera"></label>
        </details>
        <div id="s24live" hidden><video autoplay playsinline muted id="s24video" aria-label="撮影中の映像"></video><div class="hPair">
          <button type="button" class="minor" id="s24stop">閉じる</button>
          <button type="button" class="main24" id="s24shot">${icon('camera')}撮影</button></div></div>
        <div id="s24photo" hidden>
          <div class="photoWrap"><canvas id="s24pic" aria-label="指で成分欄を囲んで再読み取り"></canvas><i id="s24crop" hidden></i></div>
          <p class="meta">成分欄を指で囲むと、その部分だけを読み直せます。別の写真を選ぶと、続きとして文字を追加します。</p>
          <div class="picKeys"><button id="s24retry" type="button" class="minor">もう一度読む</button><button type="button" id="s24rotate" class="plain square" aria-label="写真を右に90度回す">${icon('rotate')}</button><button type="button" class="link24" id="s24clearPic">外す</button></div>
        </div>
        <p id="s24readerMsg" role="status"></p>
        <div class="line24 labelRow"><label for="s24input">成分名の貼り付け・修正</label>${btn('clearText','クリア','link24')}</div>
        <textarea id="s24input" autocomplete="off" autocorrect="off" spellcheck="false" rows="3" maxlength="12000" placeholder="例　水、BG、グリセリン、ヒアルロン酸Na">${esc(v.raw)}</textarea>
        <div id="s24undo" hidden>${btn('undoCorrection','直前の修正を取り消す','link24')}</div>
        <div id="s24check" tabindex="-1"></div>
        <label for="s24search" class="meta searchLabel25">成分名を検索して追加</label>
        <input id="s24search" type="search" autocomplete="off" placeholder="例　セラミド、Glycerin">
        <div class="tagList" id="s24match"></div>
        <p class="meta">辞書の表示名は${dict.keys.length}種。読み落としがないか、現物と見比べてください。</p>
      </div>
      <div class="panel24 identity25">
        <div class="editorCap">
          <div id="s24vial">${bottle(v.kind,v.tone)}</div>
          <div><label for="s24name">商品名やメモ用の呼び名（任意）</label>
          <input id="s24name" autocomplete="off" maxlength="36" value="${esc(v.title)}" placeholder="${v.slot==='shop'?match.next():tones[v.tone]+'の'+kindName(v.kind)}">
          <details><summary>ボトルの色を選ぶ</summary>
          <div class="tones24">${swatches.map((s,i)=>btn('tone','<i style="--tone:'+s[1]+'"></i>','tone24',i,'aria-label="'+tones[i]+'" aria-pressed="'+(i===v.tone)+'"')).join('')}</div></details></div>
        </div>
        <div class="kind24" ${v.slot==='shop'?'hidden':''}>${[0,1,2,3,4,5].map(i=>btn('kind',kindName(i),'kindKey',i,'aria-pressed="'+(v.kind===i)+'"')).join('')}</div>${v.slot==='shop'?'':'<p class="meta">'+SkinMatch.nearest+'</p>'}
      </div>
      <div class="panel24 price24" ${['check','shop','past'].includes(v.slot)?'hidden':''}>
        <h3>30日分の費用を比べる <small>任意</small></h3>
        <div class="hPair"><label>購入価格（円）<input id="s24price" inputmode="numeric" maxlength="10" value="${v.price}" placeholder="例　1,500"></label>
        <label>使い切る日数<input id="s24days" inputmode="numeric" maxlength="5" value="${v.days}" placeholder="例　45"></label></div>
        <p id="s24est" class="meta"></p><p id="s24daysHint" class="meta" hidden></p>
      </div>
      ${!persisted&&!checking(v.slot)?'<label class="rememberOne"><input type="checkbox" id="s24keepOnSave">登録したコスメをこの端末に残す</label><p class="meta">オンにすると、相談の答えと記録も一緒に保存します。写真・読み取った原文は保存しません。共有端末ではオフのままお使いください。</p>':''}
      <div class="finish24"><div class="statusLine25"><div id="s24summary" role="status" aria-live="polite"></div>
        ${btn('reviewText','確認する','link24','','id="jump25" hidden')}</div>
        ${btn('register',v.id?'変更を反映':({a:step===1?'手持ちに登録して次へ':'手持ちに登録',b:'候補に登録して比べる',extra:'継続する一本に追加',shelf:'マイ棚に登録',check:'確認結果を見る',shop:'結果を見る',past:pastMark==='ok'?'登録する':'登録して評価する'})[v.slot],'main24 full')}
        <span id="s24saveMode" class="meta">${checking(v.slot)?'この操作ではマイ棚に追加しません。':persisted?'この端末に保存されます。':'現在はこのページでのみ有効です。'}</span>
      </div>
    </div>`
  }
  const normalizeNumber=(raw,max,min)=>{
    const s=String(raw).trim().normalize('NFKC')
    if(!s)return null
    if(!/^(?:\d+|\d{1,3}(?:,\d{3})+)$/.test(s))return NaN
    const n=Number(s.replaceAll(',',''))
    return Number.isInteger(n)&&n>=min&&n<=max?n:NaN
  }
  function priceInfo(source=editor){
    const p=normalizeNumber(source.price,9999999,0),d=normalizeNumber(source.days,3650,1)
    return {price:p,days:d,error:Number.isNaN(p)?'価格は0～9,999,999円の整数で入力してください。':Number.isNaN(d)?'日数は1～3,650日の整数で入力してください。':''}
  }
  function checkTypos(res){
    const shown=res.unknown.slice(0,25)
    if(!shown.length)return ''
    return `<div class="fix25"><h4>現物の表記と見比べてください</h4>
      <p class="meta">読み違い、または辞書にない名前です。候補が違うときは、元の文字を直接直せます。</p>
      ${shown.map((term,i)=>{
        const matches=term.length<=50?dict.similar(term):[]
        return `<div class="entry25"><div class="line24"><strong>${esc(term)}</strong>
          ${btn('locate','直接直す','link24',i,'aria-label="'+esc(term.slice(0,60))+'を直接直す"')}</div>
          ${matches.map(k=>btn('checkCorrection','候補　'+esc(k),'minor full',i+'-'+dict.keys.indexOf(k))).join('')}</div>`
      }).join('')}
      ${res.unknown.length>25?'<p>ほか'+(res.unknown.length-25)+'件。修正すると順に表示されます。</p>':''}
    </div>`
  }
  function locateUnknown(i){
    if(!editor||editor.busy)return
    const input=el('s24input'),s=editor.checked.unknown[i]
    if(!s)return
    const at=input.value.indexOf(s)
    input.focus({preventScroll:true})
    if(at>=0&&input.value.indexOf(s,at+1)===-1){
      input.setSelectionRange(at,at+s.length)
      input.scrollTop=input.value.slice(0,at).split('\n').length>1?input.scrollHeight*at/input.value.length:0
    }else toast('成分欄で「'+s.slice(0,32)+'」の表記を確認してください。')
    input.scrollIntoView({block:'center'})
  }
  function reviewText(){
    const x=el('s24check')
    x.focus({preventScroll:true})
    x.scrollIntoView({block:'start'})
  }
  function checkCorrection(v){
    const [i,j]=v.split('-').map(Number)
    const original=editor.raw,missing=editor.checked.unknown[i],key=dict.keys[j]
    if(!missing||!key||editor.busy)return
    const replacement=dict.correction(original,missing,key)
    if(!replacement){
      el('s24input').focus()
      toast('この表記は、上の成分欄で直接直してください。')
      return
    }
    confirmSheet('成分名を修正しますか？','「'+missing+'」を「'+key+'」に変更します。手元の成分表と一致していますか？','修正する',()=>{
      if(!editor||editor.raw!==original||editor.busy)return
      setRaw(replacement,original)
      toast('「'+key+'」に修正しました。')
    })
  }
  function showCheck(){
    const v=editor,res=v.checked=dict.parse(v.raw)
    el('s24undo').hidden=v.undo===null
    const missing=res.unknown.length+v.retained
    const renderedGame=res.ids.filter(counted22)
    const left=res.all.filter(k=>!renderedGame.includes(dict.idByName.get(k)))
    const highlight=arr=>arr.map(n=>'<span>'+esc(n)+'</span>').join('')
    const aliases=[...res.hits].filter(([name,terms])=>terms.some(x=>norm21(x)!==norm21(name)))
    el('s24check').innerHTML=!res.total&&!v.retained?'<p class="meta">1つでも名前が一致すると登録できます。</p>':
      `<div class="checked24"><div class="line24"><b>照合できた成分　${res.all.length}種</b><span>未照合 ${missing}件</span></div>
      ${checkTypos(res)}
      ${v.retained?'<p class="pending25">前回の未照合 '+v.retained+'件は件数のみ残っています。成分表と一致したら下の確認ボタンを押してください。</p>':''}
      <div class="tokens24">${highlight(res.all)||'一致する表示名がありません'}</div>
      ${res.all.length?'<details><summary>シミュレーションでの扱い</summary><p class="meta">計算に使う '+renderedGame.length+'種</p><div class="tokens24">'+(highlight(renderedGame.map(n=>names[n]))||'該当なし')+'</div><p class="meta">表示名の比較・記録のみ '+left.length+'種。実際の効果の有無は示しません。</p><div class="tokens24 muted24">'+highlight(left)+'</div></details>':''}
      ${aliases.length?'<details><summary>別名で一致した表記　'+aliases.length+'種</summary>'+aliases.map(([name,terms])=>'<p class="meta">'+esc(terms.join('、'))+' として入力 ・ '+esc(name)+' に統一</p>').join('')+'</details>':''}
      ${v.retained?btn('resetOmitted','成分表と照合し、前回の未確認分を解決した','link24 full'):''}</div>`
    showSummary()
  }
  function showSummary(){
    const v=editor,info=priceInfo(),n=v.checked.all.length,miss=v.checked.unknown.length+v.retained
    const cost=RoutineLab.monthly(info)
    el('s24est').textContent=info.error||(cost===null?'どちらかが空欄の場合、成分だけで比較できます。':'30日換算　'+cash(cost)+'　・　1日分 約'+cash(cost/30))
    el('s24est').classList.toggle('invalid24',!!info.error)
    const boardNow=state.board
    const daysForPrice=(v.slot==='b'||(v.id&&v.id===boardNow.b))&&RoutineLab.breakEvenDays(byId(boardNow.a),info)
    el('s24daysHint').hidden=!daysForPrice
    el('s24daysHint').textContent=daysForPrice?'手持ちと比べると、候補が'+daysForPrice.toLocaleString('ja-JP')+'日以上もてば1日分の費用は増えません。日数が分からなければ空欄で登録できます。':''
    el('s24summary').textContent=v.busy?'写真を読み取り中…':info.error||(n?n+(checking(v.slot)?'種を照合':'種を比較に使用')+(miss?'　未照合 '+miss+'件':''):'成分名を入力してください')
    el('jump25').hidden=!miss||v.busy
    const b=body.querySelector('[data-do="register"]')
    b.disabled=v.busy||!n||!!info.error||miss>12000
  }
  function setRaw(t,undo=null){
    if(t.length>12000)return toast('文字数の上限に達しました。不要な部分を削ってください。')
    editor.dirty=true;editor.raw=t;editor.undo=undo
    el('s24input').value=t
    showCheck()
  }
  function bindEditor(){
    const v=editor
    if(el('s24keepOnSave'))el('s24keepOnSave').onchange=e=>{
      el('s24saveMode').textContent=e.target.checked?'登録時にこの端末に保存します。':'現在はこのページでのみ有効です。'
    }
    el('s24input').oninput=e=>{if(v.busy)reader?.cancel();v.raw=e.target.value;v.dirty=true;v.undo=null;showCheck()}
    for(const [id,k] of [['s24name','title'],['s24price','price'],['s24days','days']]){
      el(id).oninput=e=>{v[k]=e.target.value;v.dirty=true;showSummary()}
    }
    el('s24search').oninput=e=>{
      const found=dict.search(e.target.value).filter(k=>!v.checked.all.includes(k))
      el('s24match').innerHTML=!e.target.value?'':found.length?found.slice(0,12).map(k=>btn('append',icon('plus',14)+esc(k),'chip',k)).join(''):'<span class="meta">未追加の候補はありません。</span>'
    }
    cleanPhoto()
    reader=LabReader.attach(body,{getText:()=>v.raw,onBusy:value=>{v.busy=value;if(v.checked)showSummary()},onText:t=>{
      setRaw(t);el('s24readerMsg').scrollIntoView({block:'start',behavior:'instant'})
    }})
    showCheck()
  }
  function freshVial(){
    editor.dirty=true
    el('s24vial').innerHTML=bottle(editor.kind,editor.tone)
    el('s24name').placeholder=tones[editor.tone]+'の'+kindName(editor.kind)
    for(const k of ['kind','tone'])body.querySelectorAll('[data-do="'+k+'"]').forEach(btn=>btn.setAttribute('aria-pressed',String(Number(btn.dataset.value)===editor[k])))
  }
  function leaveEditor(){
    cleanPhoto();editor=null
  }
  function register(confirmed=false){
    if(!editor||editor.busy)return
    const v=editor,{price,days,error}=priceInfo(),keys=v.checked.all
    if(error||!keys.length)return
    const omitted=v.retained+v.checked.unknown.length
    if(omitted&&!confirmed){
      openSheet('未照合の表記が'+omitted+'件あります',`<p>照合できた${keys.length}種だけで比べると、本当は同じ成分でも差があるように見えることがあります。写真や読み取り原文は残りません。</p>
        ${btn('goReview','成分欄を見直す','main24 full')}
        ${btn('acceptPartial',checking(v.slot)?'未照合のまま結果を見る':'未照合のまま登録','link24 full')}`)
      return
    }
    const title=v.title.trim()||(v.slot==='shop'?match.next():tones[v.tone]+'の'+kindName(v.kind))
    const item={id:v.id||book.id(),title,kind:v.kind,tone:v.tone,price,days,keys,omitted}
    if(!RoutineLab.validBottle(item,dict.keySet)){toast('入力内容をもう一度確認してください。');return}
    if(checking(v.slot)){
      if(v.slot==='shop'){
        match.use(item)
        // The start page is already under the editor; do not show the result twice.
        if(scrollStack.at(-1)?.screen==='shop')scrollStack.pop()
      }
      else path26.use(item)
      leaveEditor()
      screen=v.slot==='shop'?'shop':'checked';render()
      return
    }
    if(v.id)state.items=state.items.map(b=>b.id===v.id?item:b)
    else state.items.unshift(item)
    if(!v.id&&!['shelf','past'].includes(v.slot))lib.use(state.board,v.slot,item.id)
    if(el('s24keepOnSave')?.checked){persisted=true;storageWarning='';navigator.storage?.persist?.().catch(()=>{})}
    leaveEditor();filterText='';activeList='added'
    persist();updateLaunch()
    if(v.slot==='past'){
      if(pastMark)karte.setVerdict(item.id,pastMark)
      const fine=pastMark==='ok';pastMark='';persist();back()
      if(fine)toast(storageWarning||'問題なく使えたものとして登録しました。')
      else openRating(item.id)
      return
    }
    if(v.id)back()
    else go(v.slot==='shelf'?'shelf':'result')
    // Only the very first registration has no alternative candidate on the shelf.
    // Keep result on the back stack so choosing a premade item is still possible.
    if(!v.id&&v.slot==='a'&&state.items.length===1&&!state.board.b)startEditor('b')
    toast(storageWarning||item.title+'　'+keys.length+'種を'+(v.id?'更新':'登録')+'しました。')
  }

  // Snapshot references are safe here: trial sets / arrays replace the originals,
  // so old WeakMap entries describing game-only notes stay intact.
  function trial(){
    const {a,b,extra}=resolve()
    if(!b)return
    const plans=[[a,...extra],[b,...extra]].map(lib.makePlan)
    const counts=plans.map(t=>new Set(t.ids.flat().filter(counted22)).size)
    if(!counts.some(Boolean)){
      openSheet('数値に使える成分がありません','<p>今回の成分は表示名の比較専用です。シミュレーションの数値は変化しません。</p>'+btn('dismiss','比較を続ける','main24 full'));return
    }
    const same=plans.map(t=>[...new Set(t.ids.flat().filter(counted22))].sort().join(','))
    openSheet('架空の肌で比べる',`<div class="trial24">${[a,b].map((obj,j)=>'<div><b>'+(j?'B　':'A　')+esc(obj?.title||'買い足し前')+'</b><p>'+([...new Set(plans[j].ids.flat().filter(counted22))].map(n=>names[n]).join('、')||'数値に使う成分なし')+'</p></div>').join('')}</div>
      ${RoutineLab.compare(a,b,extra).omissions?'<p class="pending25">未照合の表記があります。以下は読み取れた名前だけを使った仮の比較です。</p>':''}
      <p class="meta">使い続けるものは両方に加えます。上の成分だけが数値に影響します。濃度・配合量は反映されません。</p>
      ${same[0]===same[1]?'<p class="warning24">計算に使う成分が同じなので、同じ条件では数値に差が出ません。</p>':''}
      <p>シミュレーションの30日目から始めます。実際の効果や肌との相性を予測する機能ではありません。</p>
      <p class="meta">シミュレーター側の成分を一時的に入れ替えます。「元の設定に戻す」で復元できます。</p>
      ${btn('runTrial',icon('lab')+'シミュレーターで見る','main24 full')}`)
  }
  function rememberGame(){
    if(!gameBackup)gameBackup={boxes,sets:sets.slice(),period,branching,mode17,page13,pos13,zoomed,region14,
      personal15:personal15.slice(),kind15,selected10,target10,t:el('time').value,type:el('type').selectedIndex,event:el('event').selectedIndex,metric:el('metric').selectedIndex}
  }
  function canTryGuide(){
    // Do not replace a temporary experiment started from the shopping notebook.
    return !pop.open&&(!gameBackup||!!guideTrial)
  }
  function setGuideTrial(choice){
    if(!canTryGuide()||!valid15(choice.profile))return
    const {id,profile,zone,kind,before,day,detail}=choice
    if(names[id]!==SkinGuide26.ingredients[id]?.name)return
    rememberGame()
    guideTrial={...choice,fromSetup:choice.fromSetup||!!guideTrial?.fromSetup,back:guideTrial?.back??returnHome}
    personal15=profile.slice()
    kind15=selected10=kind
    boxes=[empty(),empty()]
    boxes[1][[0,3,1][id]]=[id]
    sets.splice(0,2,...boxes.map(box=>names.map((_,i)=>+box.flat().includes(i))))
    period=[1,1];branching=false
    mode17=before?2:0;target10=1;zoomed=!!zone||detail;region14=zone?2:1
    el('type').selectedIndex=kind
    el('event').selectedIndex=0
    el('metric').selectedIndex=SkinGuide26.ingredients[id].metric
    el('s24resume').textContent='成分を選び直す'
    el('s24restore').textContent=guideTrial.fromSetup?'肌設定に戻る':'元の設定に戻す'
    el('s24return').hidden=false
    show10('home');tab13(0);slide13(50);seek(day)
    el('s24resume').focus({preventScroll:true})
  }
  function syncGuideTrial(){
    if(!guideTrial)return
    const current=boxes.map(box=>{
      const ids=[...new Set(box.flat())]
      return ids.length?names[ids[0]]+(ids.length>1?' ほか'+(ids.length-1)+'種':''):'追加なし'
    })
    el('s24return').firstElementChild.textContent='A　'+current[0]+'　／　B　'+current[1]
  }
  function runTrial(){
    const {a,b,extra}=resolve()
    if(!b)return
    if(guideTrial)restoreGame()
    rememberGame()
    const both=[[a,...extra],[b,...extra]].map(lib.makePlan)
    boxes=both.map(p=>p.ids.map((v,k)=>{notes21.set(v,p.memo[k]);return v}))
    sets.splice(0,2,...boxes.map(box=>names.map((n,i)=>+box.flat().includes(i))))
    period=[1,1];branching=zoomed=false
    region14=1;mode17=0;target10=1
    el('type').selectedIndex=kind15;el('event').selectedIndex=0;el('metric').selectedIndex=0
    el('zoom').textContent='頬を拡大 4×'
    el('s24return').hidden=false
    el('s24return').firstElementChild.textContent='A　'+(a?.title||'買い足し前')+'　／　B　'+b.title
    closeStudio();show10('home');tab13(0);slide13(50);seek(30)
  }
  function restoreGame(){
    if(!gameBackup)return
    const x=gameBackup
    gameBackup=null;guideTrial=null
    el('s24resume').textContent='比較に戻る'
    el('s24restore').textContent='元の設定に戻す'
    boxes=x.boxes;sets.splice(0,2,...x.sets);period=x.period
    branching=x.branching
    zoomed=x.zoomed;region14=x.region14;mode17=x.mode17;personal15=x.personal15
    kind15=x.kind15;selected10=x.selected10;target10=x.target10
    el('type').selectedIndex=x.type;el('event').selectedIndex=x.event;el('metric').selectedIndex=x.metric
    el('zoom').textContent=zoomed?'全体に戻す':'頬を拡大 4×'
    el('s24return').hidden=true
    show10('home');tab13(x.page13);slide13(x.pos13);seek(x.t)
  }
  // Build a deliberately compact, private image. Never include the memo,
  // imported pixels, OCR text, product nicknames or medical recommendations.
  async function makeImage(){
    const {a,b,extra}=resolve()
    if(!b)return
    const r=RoutineLab.compare(a,b,extra)
    openSheet('比較カード','<p role="status" id="drawing24">カードを準備しています…</p>')
    const stamp=el('drawing24'),W=900,H=1250
    const cv=document.createElement('canvas');cv.width=W;cv.height=H
    const ctx=cv.getContext('2d')
    const line=(t,x,y,size,color='#1b1840',weight=500,align='left',width=760)=>{
      ctx.textAlign=align;ctx.font=weight>=600?size+'px "Shizuku Round",system-ui,sans-serif':weight+' '+size+'px system-ui,sans-serif'
      ctx.fillStyle=color;ctx.fillText(t,x,y,width)
    }
    const art=async obj=>{
      if(!obj)return null
      const src=bottle(obj.kind,obj.tone).replace('<svg ','<svg width="360" height="524" ')
      const img=new Image()
      img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(src)
      await img.decode()
      return img
    }
    try{
      const images=await Promise.all([a,b].map(art))
      await document.fonts.load('1em "Shizuku Round"')
      if(!stamp.isConnected||!sheet.open)return
      ctx.fillStyle='#dccffb';ctx.fillRect(0,0,W,H);ctx.fillStyle='#fff';ctx.beginPath();ctx.roundRect(0,542,W,H,[64,64,0,0]);ctx.fill()
      line('SKIN LAB',58,80,36,'#1b1840',650)
      line(isDemo?'架空の見本':date(snapshot?.when||Date.now()),842,78,24,'#4e4b70',450,'right')
      ;[a,b].forEach((obj,i)=>{
        const x=[247,653][i]
        if(images[i])ctx.drawImage(images[i],x-101,103,202,294)
        else line('＋',x,282,86,'#8a86ad',400,'center')
        line((i?'候補':'手持ち')+(obj?'の'+kindName(obj.kind):'なし'),x,419,31,'#1b1840',650,'center')
        line(obj?shortCost(RoutineLab.monthly(obj)):'0円 / 30日',x,465,27,'#4e4b70',450,'center')
      })
      line('30日分の差額',60,629,29)
      line(!a&&r.delta!==null?cash(r.delta)+'の追加':costChange(r.delta),840,633,46,'#1b1840',650,'right',490)
      const groups=Object.entries(RoutineLab.comparisonText(r).labels).map(([key,title])=>[title,r[key]])
      groups.forEach(([n,list],i)=>{
        const y=718+i*124
        ctx.fillStyle='#e1dff0';ctx.fillRect(60,y-45,780,2)
        line(n+'　'+list.length+'種',60,y,29,'#1b1840',650)
        let examples=list.slice(0,3).join('、')||'該当なし'
        if(examples.length>27)examples=examples.slice(0,26)+'…'
        line(examples+(list.length>3?' ほか':''),60,y+45,26,'#4e4b70',450)
      })
      line(r.omissions?'未照合 '+r.omissions+'件 ・ 読み取りが不完全なため成分差は未確定です。':'使い続けるもの '+extra.length+'本を含む ・ 照合した表示名のみ',60,1098,25,r.omissions?'#a8184a':'#4e4b70',600)
      line('登録した成分名を比較。濃度・効果・安全性は判断できません。',60,1142,23,'#4e4b70')
      line([...MAKER].join(' '),60,1205,20,'#8a86ad',600)
      const url=cv.toDataURL('image/png')
      openSheet('比較カード',`<img id="cardImage24" src="${url}" alt="30日の差額と成分の比較カード">
        <p class="meta">写真・呼び名・メモは含みません。${here.sealed||here.app?'画像を長押しすると、保存できます。':'保存できない場合は画像を長押ししてください。'}</p>
        ${here.sealed||here.app?btn('dismiss','閉じる','main24 full'):`<a class="main24 full" href="${url}" download="skincare-result.png">画像を保存する</a>`}`)
    }catch{if(stamp.isConnected)stamp.textContent='このブラウザでは画像を作成できませんでした。比較ノートへの記録をお試しください。'}
  }
  async function copyMemo(text,name='買い物メモ'){
    try{await navigator.clipboard.writeText(text);toast(name+'をコピーしました。メモ帳などに貼り付けられます。')}
    catch{openSheet(name,`<textarea rows="9" readonly aria-label="${name}">${esc(text)}</textarea><p class="meta">長押しでコピーできます。</p>${btn('dismiss','閉じる','main24 full')}`)}
  }
  function attemptLeave(close){
    if(counter&&(close||!scrollStack.length)){askEnd();return}
    const leave=()=>{
      if(screen==='editor')leaveEditor()
      if(close)closeStudio()
      else {if(screen==='result'&&snapshot)snapshot=null;back()}
    }
    if(screen==='editor'&&(editor?.dirty||editor?.busy)){
      confirmSheet('編集をやめますか？','登録していない入力と写真は破棄されます。','編集をやめる',leave)
    }else leave()
  }
  function setRemember(input){
    if(counter)return
    const warning=el('s24remember')?.closest('.saveBox')?.querySelector('.meta')
    function signal(t){
      if(warning)warning.textContent=t
      if(input.isConnected)input.checked=persisted
      toast(t)
    }
    if(input.checked){
      storageWarning='';persisted=true;persist()
      navigator.storage?.persist?.().catch(()=>{})
      signal(storageWarning||'このブラウザに保存しました。')
    }else{
      input.checked=true
      confirmSheet('端末への保存をやめますか？','このブラウザに保存した内容（'+countText(state)+'）を、すべて消します。今のページ内では引き続き使えます。','端末から消す',()=>{
        try{localStorage.removeItem(storeKey);persisted=false;storageWarning='';signal('端末保存をオフにしました。更新や終了で消えます。')}
        catch{signal('削除を確認できませんでした。ブラウザの設定もご確認ください。')}
      })
    }
  }
  function handle(e){
    const key=e.target.closest?.('button[data-do]')
    if(!key||key.disabled)return
    const {do:act,value:v}=key.dataset
    switch(act){
      case 'goal26':if(path26.choose(v))go('advice',true);break
      case 'ask27':karte.start();go('ask',true);break
      case 'again27':
        if(screen==='karte'&&scrollStack.length)back()
        karte.start(true);go('ask',!counter);break
      case 'fix28':
        if(screen==='karte'&&scrollStack.length)back()
        if(karte.jump(v))go('ask',!counter);break
      case 'turn33':openSheet('別の悩みが出たとき',karte.turnSheet(v));break
      case 'check36':case 'back36':case 'not36':{
        const t=act==='check36'?karte.check(v):(act==='back36'?karte.returned(v):karte.notDone(v))||{fresh:true};dismiss()
        if(t.ask){if(screen==='karte'&&scrollStack.length)back();if(karte.jump(t.ask))go('ask',!counter)}
        else if(t.turn)openSheet('別の悩みが出たとき',karte.turnSheet(t.turn))
        else if(t.title)openSheet(t.title,t.html)
        else if(t.fresh){persist();updateLaunch();render()}
        break
      }
      case 'early36':openSheet('答え合わせ',karte.earlySheet(v));break
      case 'turned33':{
        const t=karte.turned(v);dismiss()
        if(t.ask){if(scrollStack.length)back();if(karte.jump(t.ask))go('ask',!counter)}
        else{
          if(t.fresh){persist();updateLaunch();render()}
          if(t.title)openSheet(t.title,t.html)
          else if(t.fresh)toast('裏目に出たことを加えて、提案を組み直しました。')
        }
        break
      }
      case 'ans27':moveAsk(karte.choose(v));break
      case 'next27':moveAsk(karte.forward());break
      case 'prev27':if(karte.backward())render();break
      case 'karte27':karte.opened();go('karte',true);break
      case 'part31':karte.setPart(body,v);break
      case 'change27':go('change',true);break
      case 'learn27':go('learn',true);break
      case 'month34':karte.setMonth(body,Number(v));break
      case 'day27':karte.setDay(body,Number(v));break
      case 'zone27':karte.setZone(body,Number(v));break
      case 'memo27':copyMemo(karte.memo());break
      case 'doctor31':copyMemo(karte.doctorMemo(),'伝えるメモ');break
      case 'goOn31':scrollStack.pop();screen='ask';moveAsk(karte.forward());break
      case 'pre31':karte.choosePre(v);persist();refresh();break
      case 'print31':if(!blocked(true))printSheet();break
      case 'counterMode31':draft={mode:v,no:typedNo()};refresh();break
      case 'counterGo31':beginVisit();break
      case 'counterEnd31':case 'counterOff31':askEnd();break
      case 'counterStay31':dismiss();break
      case 'forget27':
        confirmSheet('相談の回答を消しますか？','肌の記録も一緒に消えます。登録したコスメと評価は残ります。','回答を消す',()=>{karte.forget();persist();updateLaunch();go('goals')});break
      case 'rate27':openRating(v);break
      case 'verdict27':{const [id,x]=v.split(' ');karte.setVerdict(id,x);persist();openRating(id,true);break}
      case 'react27':{const [id,x]=v.split(' ');karte.react(id,x);persist();openRating(id,true);break}
      case 'rated27':dismiss();refresh();break
      case 'addNg27':karte.addNg(v);persist();refresh();break
      case 'unng27':karte.dropNg(v);persist();refresh();break
      case 'diary28':go('diary');break
      case 'begin28':if(diary.begin(v)){persist();refresh();offerKeep('肌の記録を残しますか？')}break
      case 'check28':diary.open();go('check',true);break
      case 'pick28':if(diary.pick(v)==='stay')refresh();else render();break
      case 'prev28':if(diary.previous())render();break
      case 'save28':if(diary.save()){persist();go('diary');toast(storageWarning||'今日の肌を記録しました。')}break
      case 'lesson33':{const x=diary.learned();if(x){karte.remember(x);persist();go('karte',true);toast('裏目に出たことを加えて、提案を組み直しました。')}break}
      case 'drop28':confirmSheet('この日の記録を削除しますか？','元に戻せません。','削除する',()=>{diary.drop(Number(v));persist();refresh()});break
      case 'renew28':confirmSheet('新しく始め直しますか？','今の開始日と、これまでの肌の記録は消えます。相談の答えとコスメは残ります。','始め直す',()=>{diary.renew();persist();refresh()});break
      case 'ics28':if(!blocked())saveCalendar();break
      case 'keep28':keepHere();break
      case 'home35':keepHere(true);break
      case 'move35':openMove();break
      case 'copy35':case 'addr35':copyOut(act);break
      case 'paste35':openTake();break
      case 'take35':takeIn();break
      case 'result35':dismiss();openStudio('consult');break
      case 'shop29':match.clear();go('shop',true);break
      case 'scan29':startEditor('shop');break
      case 'again29':back();match.clear();go('shop',true);startEditor('shop');break
      case 'use29':match.setUse(v);refresh();break
      case 'seen29':match.open(Number(v));render();break
      case 'shelf29':
        openSheet('登録したコスメから選ぶ',state.items.map(o=>btn('own29',bottle(o.kind,o.tone)+'<span>'+esc(o.title)+'</span>','checkPick26',o.id)).join(''));break
      case 'own29':{const item=byId(v);if(item){dismiss();match.useOwn(item);render()}break}
      case 'past29':startEditor('past');if(editor?.slot==='past'){pastMark=v;render()}break
      case 'alert26':if(path26.choose('sensitive'))render();break
      case 'memo26':copyMemo(path26.memo());break
      case 'see26':{
        const example=path26.model()
        if(example)SkinGuide26.example(example,key)
        break
      }
      case 'sample26':path26.sample();go('checked',true);break
      case 'scan26':startEditor('check');break
      case 'rescan26':back();startEditor('check');break
      case 'pick26':
        openSheet('マイ棚から選ぶ',state.items.map(o=>btn('fromShelf26',bottle(o.kind,o.tone)+'<span>'+esc(o.title)+'</span>','checkPick26',o.id)).join(''))
        break
      case 'fromShelf26':{
        const item=state.items.find(o=>o.id===v)
        if(item){dismiss();path26.use(item);go('checked',true)}
        break
      }
      case 'keep26':case 'keep29':{
        const item=act==='keep29'?match.item():path26.item()
        if(!item||state.items.some(o=>o.id===item.id))break
        if(full(state.items,'マイ棚には40本まで登録できます。'))break
        confirmSheet('マイ棚に追加しますか？',item.title+'の照合結果を'+(persisted?'この端末に保存します。':'このページで使えるようにします。端末への保存はオフです。')+'写真と原文は保存しません。','追加する',()=>{
          state.items.unshift(item);persist();updateLaunch();refresh();toast(storageWarning||'マイ棚に追加しました。')
        })
        break
      }
      case 'close':attemptLeave(true);break
      case 'back':attemptLeave(false);break
      case 'dismiss':dismiss();break
      case 'tab':
        filterText='';snapshot=null
        if(v==='result'&&isDemo&&state.items.length&&screen!=='result')isDemo=false
        go(v);break
      case 'mode':
        if(isDemo)mine()
        else{isDemo=true;samplePlan=lib.exampleBoard();snapshot=null;activeList='added';go('result')}
        break
      case 'mine':mine();break
      case 'pick':pickSlot=v;go('pick',true);break
      case 'use':useIt(pickSlot,v,pickSlot!=='extra');break
      case 'doneExtra':go('result');break
      case 'unset':useIt(pickSlot,null);break
      case 'swap':{
        const t=board();[t.a,t.b]=[t.b,t.a]
        if(!isDemo)persist()
        activeList='added';refresh();break
      }
      case 'group':{
        activeList=v
        const {a,b,extra}=resolve()
        el('s24diff').innerHTML=tabResult(RoutineLab.compare(a,b,extra))
        el('s24diff').querySelector('[aria-pressed=true]').focus({preventScroll:true});break
      }
      case 'details':detailWord='';detailFilter='all';go('details',true);break
      case 'tableFilter':detailFilter=v;filterDetails();break
      case 'tableClear':detailFilter='all';detailWord='';el('s24find').value='';filterDetails();break
      case 'inspect':inspect(v);break
      case 'cost':costs();break
      case 'priceEdit':priceEditor();break
      case 'estimate':el('scenarioDays').value=v;updateScenario();break
      case 'info':info(v);break
      case 'glossary':glossary();break
      case 'reviewBottle':
        if(!isDemo&&!snapshot&&byId(v)?.omitted)startEditor('shelf',byId(v))
        break
      case 'star':
        if(state.stars.includes(v))state.stars=state.stars.filter(k=>k!==v)
        else if(state.stars.length<30)state.stars.push(v)
        else{dismiss();toast('注目成分は30種までです。');break}
        persist();dismiss();refresh();toast(state.stars.includes(v)?'注目成分に追加しました。':'注目成分から外しました。');break
      case 'manage':openManager(v);break
      case 'asA':case 'asB':case 'asExtra':
        dismiss();isDemo=false;useIt(({asA:'a',asB:'b',asExtra:'extra'})[act],v);break
      case 'removeBottle':
        confirmSheet('マイ棚から削除しますか？','「'+byId(v).title+'」を現在の比較と棚から外します。過去の記録には残ります。','削除する',()=>{
          lib.remove(state,v);filterText='';persist();updateLaunch();refresh()
        });break
      case 'new':startEditor(v);break
      case 'edit':startEditor('shelf',byId(v));break
      case 'legacy':{
        const [kind,ids]=shelf[Number(v)]
        const keys=ids.filter(n=>n!==20&&dict.keySet.has(names[n])).map(n=>names[n])
        startEditor(screen==='pick'?pickSlot:'shelf',null,{kind,keys});break
      }
      case 'kind':case 'tone':editor[act]=Number(v);freshVial();break
      case 'register':register();break
      case 'goReview':dismiss();reviewText();break
      case 'acceptPartial':dismiss();register(true);break
      case 'checkCorrection':checkCorrection(v);break
      case 'reviewText':reviewText();break
      case 'locate':locateUnknown(Number(v));break
      case 'undoCorrection':
        if(editor.undo!==null&&!editor.busy){setRaw(editor.undo);toast('修正前の文字に戻しました。')}
        break
      case 'append':
        if(editor.busy)reader.cancel()
        if(!editor.checked.all.includes(v))setRaw([editor.raw,v].filter(Boolean).join('、'))
        el('s24search').value='';el('s24match').replaceChildren()
        el('s24search').focus({preventScroll:true});break
      case 'clearText':
        if(!editor.raw)break
        confirmSheet('成分欄を空にしますか？','この画面の成分名をすべて消します。登録済みの内容は、変更を反映するまで残ります。','空にする',()=>{
          reader.cancel();editor.retained=0;setRaw('')
        });break
      case 'resetOmitted':
        confirmSheet('前回の未照合分を解決しますか？','実際の成分欄と見比べて、不足していた名前を反映できた場合だけ確定してください。新しい未照合の名前は残ります。','確認できました',()=>{
          editor.retained=0;editor.dirty=true;showCheck();reviewText()
        });break
      case 'backup':if(!blocked())backup();break
      case 'buy':buy(key);break
      case 'settle':plusSay('確認しています…');settlePlus(true);break
      case 'useCode':
        plus.accept(el('s24code').value).then(ok=>ok?openPlus():plusSay('この購入コードは確認できませんでした。途中で切れていないか確かめてください。'));break
      case 'copyCode':
        navigator.clipboard?.writeText(plus.code()).then(()=>plusSay('コピーしました。'),()=>{el('s24code').select();plusSay('コードを長押ししてコピーしてください。')});break
      case 'note':writeNote();break
      case 'saveNote':saveNote();break
      case 'viewNote':snapshot=state.notes[+v];isDemo=false;activeList='added';go('result',true);break
      case 'deleteNote':
        confirmSheet('この記録を削除しますか？','削除した過去の比較とメモは元に戻せません。','削除する',()=>{
          state.notes.splice(+v,1);persist();refresh()
        });break
      case 'trial':trial();break
      case 'runTrial':runTrial();break
      case 'export':makeImage();break
    }
  }
  pop.addEventListener('click',handle)
  sheet.addEventListener('click',handle)
  pop.addEventListener('change',e=>{
    if(e.target.id==='s24remember')setRemember(e.target)
    if(e.target.id==='s24restoreFile')restoreFrom(e.target)
    if(e.target.hasAttribute('data-own26')){
      path26.own(Number(e.target.dataset.own26),e.target.checked)
      el('next26').innerHTML=path26.nextStep()
    }
    if(e.target.hasAttribute('data-mark26'))path26.mark(Number(e.target.dataset.mark26),e.target.checked)
  })
  pop.addEventListener('input',e=>{
    if(e.target.id==='s24find'){detailWord=e.target.value;filterDetails()}
    if(e.target.id==='ng27'){
      const q=e.target.value,found=dict.search(q).filter(k=>!state.skin?.ng.includes(k))
      el('ngMatch27').innerHTML=!q?'':found.length?found.slice(0,10).map(k=>btn('addNg27',icon('plus',14)+esc(k),'chip',k)).join(''):'<span class="meta">該当する成分名はありません。</span>'
    }
    if(e.target.id==='s24filter'){
      filterText=e.target.value;el('s24rows').innerHTML=shelfRows()
    }
  })
  pop.addEventListener('cancel',e=>{e.preventDefault();attemptLeave(false)})
  pop.addEventListener('close',()=>{if(!pop.open)cleanPhoto()})
  for(const kind of ['click','keydown','input'])document.addEventListener(kind,touch,true)
  body.addEventListener('scroll',touch,{passive:true})
  if(typeof SkinGuide26!=='undefined')SkinGuide26.connect({
    find:key=>state.items.filter(item=>item.keys.includes(key)).map(item=>item.title),
    canTry:canTryGuide,trial:setGuideTrial,sync:syncGuideTrial
  })
  initLanding()
  resumeCounter()
  function followRoute(){
    // Never discard a photo, a draft or a running game on a fragment change.
    if(counter||sheet.open||el('care26')?.open||el('cover').hidden||screen==='editor'&&pop.open)return
    if(location.hash==='#care'||location.hash==='#quiz')openStudio('goals')
    else if(location.hash==='#counter')openStudio('counter')
    else if(location.hash==='#compare')openStudio('example')
    else if(location.hash==='#shelf')openStudio('mine')
    else if(location.hash==='#skin'){if(pop.open)closeStudio();choose10(false)}
    else if(!location.hash&&pop.open)closeStudio()
  }
  followRoute()
  window.addEventListener('hashchange',followRoute)
  window.addEventListener('storage',followOtherTab)
  window.addEventListener('storage',e=>plus.changedElsewhere(e))
  startPlus()
}
