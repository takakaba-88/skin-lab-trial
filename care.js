'use strict'
// Ingredient guide. These breakpoints only sort educational examples in the
// fictional 0–100 UI. They are not skin measurements, diagnoses or risk limits.
const SkinGuide26=(()=>{
  const areas=['頬・あご','額・鼻']
  const links={
    dry:['米国皮膚科学会｜乾燥肌の保湿','https://www.aad.org/public/everyday-care/skin-care-basics/dry/dermatologists-tips-relieve-dry-skin'],
    role:['DermNet｜保湿と保護の役割','https://dermnetnz.org/topics/barrier-cream'],
    vaseline:['米国皮膚科学会｜ワセリンの注意点','https://www.aad.org/public/everyday-care/skin-care-secrets/routine/petroleum-jelly'],
    oil:['米国皮膚科学会｜脂性肌のケア','https://www.aad.org/public/everyday-care/skin-care-basics/dry/oily-skin'],
    study:['2%配合の保湿剤を比較した研究｜PubMed','https://pubmed.ncbi.nlm.nih.gov/16766489/'],
    redness:['米国皮膚科学会｜顔の赤み','https://www.aad.org/public/everyday-care/skin-care-secrets/face/facial-redness'],
    spots:['米国皮膚科学会｜痛みのある吹き出物','https://www.aad.org/news/how-to-treat-painful-pimple-home']
  }
  const ingredients=[
    {name:'グリセリン',role:'保湿',metric:0,
      description:'角層に水分を保つ役割のある保湿成分です。乾燥が気になるときに、保湿剤の表示で探せる名前です。',
      tips:'使い心地や刺激は製品の処方で変わります。成分名だけで保湿力の強さや、自分に合うかは決められません。',
      note:'保湿によるうるおいの変化を表す設定です。実際の変化の速さを示すものではありません。',refs:['dry','role']},
    {name:'ワセリン',role:'油膜で保護',metric:0,
      description:'肌の表面を油膜で覆い、水分の蒸発を抑えます。ニキビができやすい人は、顔への使用を避けましょう。',
      tips:'うるおいを保つ働きと表面のツヤは別です。油膜によるツヤが気になる場合は、保湿剤の質感も選ぶ目安になります。',
      note:'このモデルでは油膜でうるおいとテカリが増えます。テカリの増加は皮脂が増えたという意味ではありません。',refs:['vaseline','dry']},
    {name:'ナイアシンアミド',role:'皮脂に着目',metric:1,
      description:'皮脂に関する研究がある成分です。2%配合の保湿剤を使った試験では、集団によって変化した皮脂の指標が異なりました。',
      tips:'ある試験では皮脂の分泌速度が低下し、別の試験では肌表面の皮脂量が減っても分泌速度に有意な差はありませんでした。テカリやニキビの改善を約束する結果ではありません。',
      note:'このモデルではテカリがゆっくり変わる設定です。実際の皮脂量や、ニキビが治る時期は予測できません。',refs:['study','oil']}
  ]
  function advice(profile,zone){
    const offset=zone===1?7:1
    const [water,shine,red]=profile.slice(offset,offset+3)
    const dry=water<50,oily=shine>=60,irritation=red>=65,spots=profile[5]>=70
    const cautious=irritation||spots
    const focus=irritation?'赤み':spots?'吹き出物':dry&&oily?'乾燥とテカリ':dry?'乾燥':oily?'テカリ':'保湿の見本'
    const ids=[]
    if(!cautious){
      if(dry)ids.push(0)
      if(oily)ids.push(2)
      if(dry&&!oily&&profile[5]<45)ids.push(1)
    }
    return {zone,area:areas[zone],water,shine,red,dry,oily,irritation,spots,cautious,focus,ids}
  }
  function plan(id){
    if(!Number.isInteger(id)||!ingredients[id])throw new RangeError('Unknown ingredient')
    // The left side adds nothing. The right side changes exactly one input.
    const flags=[0,0,0]
    flags[id]=1
    return [[0,0,0],flags]
  }
  function courses(profile,id,engine){
    const plans=plan(id)
    return [false,true].map(t=>[0,1].map(side=>engine(side,t,false,profile,0,plans,[1,1],false,false)))
  }
  function reading(paths,zone,day,before){
    const [base,plus]=paths[zone]
    const a=before?plus[0]:base[day],b=plus[day]
    return {a,b,delta:b.map((n,i)=>n-a[i])}
  }
  const sourceList=keys=>keys.map(k=>`<a target="_blank" rel="noopener noreferrer" href="${links[k][1]}">${links[k][0]} <span aria-hidden="true">↗</span></a>`).join('')
  function update(profile,zone){
    const a=advice(profile,zone)
    const primary=a.ids.length?ingredients[a.ids[0]].name:null
    el('hintArea26').textContent=a.area+'　／　'+(a.cautious?a.focus+'が気になるとき':primary?a.focus+'に着目':'ケアを知る')
    el('hintName26').textContent=a.cautious?'成分を選ぶ前に確認':primary?'成分候補を見る ・ '+primary+(a.ids.length>1?' ほか':''):'保湿の仕組みを見てみる'
  }
  let openView,renderView,reopen,exampleView
  function install(){
    const modal=document.createElement('dialog')
    modal.id='care26'
    modal.setAttribute('aria-labelledby','careTitle26')
    modal.innerHTML=`<div class="cap26"><h2 id="careTitle26" tabindex="-1">成分の候補</h2><button type="button" aria-label="成分の候補を閉じる" data-care="close">×</button></div>
      <div class="body26"><p class="modelDemo26" id="demoInfo26" hidden>表示中の数値は架空のモデルの設定例です。あなたの肌を測定・判定した結果ではありません。</p><div class="seg26" role="group" aria-label="候補を選ぶ部位">${areas.map((key,i)=>`<button data-care="zone" data-n="${i}">${key}</button>`).join('')}</div>
      <div id="inputs26"></div><div id="info26"></div><div id="simulation26" hidden></div></div>`
    document.body.append(modal)
    let current,zone=0,id=0,day=30,before=false,detail=false,paths,origin,active,example=false
    const group=(role,n)=>modal.querySelectorAll('button[data-care="'+role+'"]').forEach(b=>b.setAttribute('aria-pressed',Number(b.dataset.n)===n))
    const safety=()=>`<details class="sources26"><summary>赤みや痛みが気になるとき</summary>
      <p>赤みには複数の原因があります。赤みが続く、痛みのある深い吹き出物が続く、繰り返すといった場合は、成分を試す前に皮膚科にご相談ください。</p>
      ${sourceList(['redness','spots'])}</details>`
    const why=()=>`<details class="sources26"><summary>候補の選び方</summary><p>部位ごとに、うるおいが50未満なら保湿、テカリが60以上なら皮脂に着目します。油膜の例はテカリが60未満で、吹き出物の設定が45未満のときに表示します。</p>
      <p>赤みが65以上、または吹き出物が70以上のときは、注意点を優先します。いずれも例を切り替えるためのモデル上の目安です。医学的な基準ではなく、低い値でも使用の安全性を保証しません。</p></details>`
    function loadArea(preferred){
      active=advice(current,zone)
      example=!active.ids.length&&!active.cautious
      group('zone',zone)
      el('inputs26').textContent=`うるおい ${active.water}　 テカリ ${active.shine}　 赤み ${active.red}`
      modal.scrollTop=0
      if(active.cautious){
        el('careTitle26').textContent='成分を選ぶ前に'
        el('simulation26').hidden=true
        el('simulation26').replaceChildren()
        paths=null
        el('info26').innerHTML=`<div class="caution26"><h3>${active.irritation?'赤み':'吹き出物'}が気になるとき</h3>
          <p>この設定では、新しい成分の提案を控えています。見た目や数値だけでは、原因も合う成分も判断できません。</p>
          <p>赤みが続く、深くて痛い吹き出物が続くといった場合は、製品を追加する前に皮膚科にご相談ください。</p></div>
          <p class="copy26">モデル上の吹き出物の経過は、どの成分でも共通です。数値が下がっても、実際の症状の改善は予測できません。</p>
          <div class="sources26">${sourceList(['redness','spots'])}</div>${why()}
          <button data-care="close" class="end26">前の画面に戻る</button>`
        return
      }
      el('careTitle26').textContent=example?'保湿の仕組み':'成分の候補'
      id=active.ids.includes(preferred)?preferred:active.ids[0]??0
      const head=example?'この設定では、追加する成分は絞れません。保湿の例を見てみましょう。':
        active.dry&&active.oily?'乾燥とテカリに分けて、1成分ずつ見比べられます。':
        active.dry?'乾燥が気になるときの保湿成分を見てみましょう。':'テカリが気になるときに、皮脂に着目して選んだ例です。'
      el('info26').innerHTML=`<p class="reason26">${head}</p>
        <div class="pick26">${active.ids.length<2
          ?`<div class="one26"><small>${ingredients[id].role}</small><b>${ingredients[id].name}</b></div>`
          :active.ids.map(i=>`<button data-care="pick" data-n="${i}"><small>${ingredients[i].role}</small><b>${ingredients[i].name}</b></button>`).join('')}</div>
        <p class="copy26" id="desc26"></p>`
      showIngredient()
    }
    function showIngredient(){
      group('pick',id)
      const ing=ingredients[id]
      el('desc26').textContent=ing.description
      paths=courses(current,id,course26)
      const part=el('simulation26')
      part.hidden=false
      part.innerHTML=`<div class="lab26"><div class="line26"><h3>架空の肌で比較</h3><button class="zoom26" data-care="detail"></button></div>
        <p class="limits26">0〜100のモデル上の値です。実際の効果や改善率を示すものではありません。</p>
        <div class="seg26" role="group" aria-label="比べ方"><button data-care="method" data-n="0">同じ日で比較</button><button data-care="method" data-n="1">初日と比較</button></div>
        <div class="duo26">${[0,1].map(i=>`<figure><figcaption id="photoName26-${i}"></figcaption><canvas width="600" height="600" id="face26-${i}" aria-hidden="true"></canvas></figure>`).join('')}</div>
        <div id="change26" role="status" aria-atomic="true"></div>
        <div class="day26"><output id="day26" for="range26"></output><input type="range" aria-label="比較する日数" id="range26" min="0" max="90" step="1" value="${day}"></div>
        <div role="group" aria-label="比較する日" class="dates26">${[0,7,14,30,60,90].map(d=>`<button data-care="day" data-n="${d}">${d?d+'日':'初日'}</button>`).join('')}</div>
        ${library.trial&&library.canTry()?'<button type="button" class="try26" data-care="trial">この条件でシミュレーターを開く <span aria-hidden="true">↗</span></button><p class="bridge26">Aは追加なし、Bは'+ing.name+'。元の設定は保持されます。</p>':''}
        <div id="trend26"></div>
        <p class="limits26">${ing.note} 吹き出物は成分にかかわらず同じ経過です。</p></div>
        <div class="shop26"><h3>コスメを選ぶとき</h3><p>成分表示で「${ing.name}」を探せます。${ing.tips}</p>
        <div id="found26"></div><div class="sources26">${sourceList(ing.refs)}</div></div>
        ${safety()}${why()}
        <button data-care="close" class="end26">前の画面に戻る</button>`
      el('range26').oninput=e=>{day=Number(e.target.value);showResult()}
      const matches=library.find?.(ing.name)||[]
      if(matches.length){
        const acc=document.createElement('details'),title=document.createElement('summary'),list=document.createElement('p')
        title.textContent='マイ棚で名前が一致したコスメ　'+matches.length+'本'
        list.textContent=matches.join(' ／ ')+'。表示名のみの一致で、配合量や相性はわかりません。'
        acc.append(title,list)
        el('found26').append(acc)
      }
      showResult()
    }
    function showResult(){
      if(!paths)return
      group('method',Number(before));group('day',day)
      const ing=ingredients[id]
      const {a,b,delta}=reading(paths,zone,day,before)
      const when=day?day+'日目':'初日'
      el('day26').textContent=when
      el('range26').value=day
      el('range26').setAttribute('aria-valuetext',when)
      const zoom=modal.querySelector('[data-care="detail"]')
      zoom.textContent=detail?'顔全体を表示':zone?'額を拡大':'頬を拡大'
      zoom.setAttribute('aria-pressed',detail)
      const index=detail?(zone?2:1):-1
      const stamp=before?0:day
      paint(el('face26-0'),paths[0][0][stamp],stamp,index,current,paths[1][0][stamp])
      paint(el('face26-1'),paths[0][1][day],day,index,current,paths[1][1][day])
      el('photoName26-0').textContent=before?'初日':'追加なし'
      el('photoName26-1').textContent=before?when:ing.name
      const pretty=n=>n>0?'＋'+n:n<0?'−'+(-n):'±0'
      el('change26').innerHTML=`<p>${active.area}　／　${before?ing.name+'の変化':when+'の差'}</p>`+
        ['うるおい','テカリ'].map((n,i)=>`<div class="${ing.metric===i?'key26':''}"><span>${n}</span><span>${a[i]} ${before?'→':'／'} ${b[i]}</span><b>${pretty(delta[i])}</b></div>`).join('')
      drawTrend(ing)
    }
    function drawTrend(ing){
      const key=ing.metric,values=paths[zone]
      const x=d=>5+d*3.1,y=p=>68-p*.61
      const points=side=>values[side].map((p,d)=>x(d).toFixed(1)+','+y(before&&!side?values[0][0][key]:p[key]).toFixed(1)).join(' ')
      const left=before?'初日の値':'追加なし'
      const right=ing.name
      el('trend26').innerHTML=`<div class="legend26"><b>${key?'テカリ':'うるおい'}</b><span>${left}</span><span>${right}</span></div>
        <svg aria-hidden="true" viewBox="0 0 290 74" fill="none">
          <path d="M5 7H284M5 37.5H284M5 68H284" stroke="#e1dff0"/>
          <polyline points="${points(0)}" stroke="#8a86ad" stroke-dasharray="5 4" stroke-width="1.8"/>
          <polyline points="${points(1)}" stroke="#d0245e" stroke-width="2.5"/>
          <path d="M${x(day)} 6V68" stroke="#8a86ad" stroke-width="1"/>
          <circle cx="${x(day)}" cy="${y(values[1][day][key])}" r="4" fill="#d0245e" stroke="white" stroke-width="1.5"/>
        </svg><div class="axis26"><span>初日</span><span>30日</span><span>60日</span><span>90日</span></div>`
    }
    function show(profile,area,from,options={}){
      pause()
      current=profile.slice()
      el('demoInfo26').hidden=!options.sample
      origin=from
      zone=area;day=options.day??30;before=!!options.before;detail=!!options.detail
      loadArea(options.id)
      modal.showModal()
      modal.scrollTop=0
      document.documentElement.classList.add('viewCare26')
      el('careTitle26').focus({preventScroll:true})
    }
    modal.addEventListener('close',()=>{
      document.documentElement.classList.remove('viewCare26')
      paths=null;current=null
      el('simulation26').replaceChildren()
      if(origin?.getClientRects().length)origin.focus({preventScroll:true})
    })
    modal.addEventListener('click',e=>{
      const b=e.target.closest('button[data-care]')
      if(!b)return
      const n=Number(b.dataset.n)
      switch(b.dataset.care){
        case 'close':modal.close();break
        case 'trial':{
          if(!paths||!library.canTry())break
          const choice={profile:current.slice(),zone,id,day,before,detail,
            kind:origin===el('hint26')?selected10:el('type').selectedIndex,fromSetup:origin===el('hint26')}
          modal.close()
          library.trial(choice)
          break
        }
        case 'zone':if(n!==zone){zone=n;if(origin===el('hint26'))editZone16(zone);loadArea()}break
        case 'pick':if(n!==id){id=n;showIngredient()}break
        case 'detail':detail=!detail;showResult();break
        case 'method':before=!!n;showResult();break
        case 'day':day=n;showResult();break
      }
    })
    el('hint26').hidden=false
    el('hint26').onclick=e=>show(editing15,editingZone26,e.currentTarget)
    el('guideMain26').hidden=false
    el('guideMain26').onclick=e=>show(active15(),zoomed&&[2,3].includes(region14)?1:0,e.currentTarget)
    exampleView=([kind,area,id],from)=>show(preset15(kind),area,from,{id,sample:true})
    openView=modal
    renderView=showResult
    reopen=(choice,from)=>show(active15(),zoomed?[2,3].includes(region14)?1:0:choice.zone,from,
      {id:choice.id,day:Number(el('time').value),before:mode17===2,detail:zoomed})
  }
  const library={}
  return {advice,plan,courses,reading,ingredients,install,update,
    connect(handlers){Object.assign(library,handlers)},
    example:(sample,from)=>exampleView(sample,from),
    sync(){library.sync?.()},
    reopen(choice,from){reopen(choice,from)},
    refresh(){if(openView?.open)renderView()}}
})()
