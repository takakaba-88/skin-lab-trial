'use strict'
// Before buying: one ingredient list read against the visitor's own record.
// The answer is a next step with its reasons. It is never a score, and never
// says that a product suits someone: amounts and formulas are not on a label.
const SkinMatch=(()=>{
  const uses=[['0','化粧水'],['1','美容液'],['2','乳液'],['3','クリーム'],['wash','洗顔料'],['sun','日焼け止め']]
  const retinoids=['レチノール','レチナール','パルミチン酸レチノール'],acids=['サリチル酸','グリコール酸']
  const scents=['香料','リモネン','リナロール','ゲラニオール'],alcohols=['エタノール','無水エタノール']
  const strong=[...retinoids,...acids,'アゼライン酸','アスコルビン酸']
  // Found in so many products that its presence decides nothing.
  const common=['グリセリン']
  // Only names whose paper is shown elsewhere in the app count as a plus.
  const wanted={
    dry:[['グリセリン','水分を保つ成分'],['ヒアルロン酸Na','水分を保つ成分'],['ワセリン','油膜で水分の蒸発を抑える成分']],
    lines:[['グリセリン','水分を保つ成分'],['ヒアルロン酸Na','水分を保つ成分']],
    shine:[['ナイアシンアミド','皮脂に関する研究がある成分'],['グリセリン','軽い保湿にも使われる成分']],
    pores:[['サリチル酸','毛穴の詰まりに使われる成分'],['レチノール','毛穴の目立ちに使われる成分']],
    acne:[['サリチル酸','ニキビに関する研究がある成分'],['アゼライン酸','ニキビに関する研究がある成分']],
    spots:[['アスコルビン酸','シミのケアに使われるビタミンC'],['ナイアシンアミド','シミの研究がある成分'],['アゼライン酸','シミのケアに使われる成分']],
    red:[]
  }
  const verdicts={
    wait:['いまは買わずに待ちましょう','症状があるうちは、新しいものを足さないほうが安全です。落ち着いてから、もう一度確かめてください。'],
    avoid:['見送りをおすすめします','あなたの答えや記録から、避けたい点があります。'],
    check:['確かめてから決めましょう','気をつけたい点があります。下の内容を確かめてください。'],
    good:['候補になります','記録と重なる注意点は見つからず、悩みに関係する成分が入っています。'],
    spare:['買い足さなくてもよさそうです','同じ役割のものを、すでに使っています。今のものに不満がなければ十分です。'],
    label:['容器の表示で決めましょう','記録と重なる注意点は見つかりませんでした。この種類は、成分名より表示が手がかりです。'],
    plain:['成分からの決め手はありません','記録と重なる注意点も、悩みに関係する成分も見つかりませんでした。使い心地や値段で選んでかまいません。']
  }
  const list=v=>Array.isArray(v)?v:v===undefined?[]:[v]
  function judge(item,use,items,skin){
    const a=skin.answers,has=(q,v)=>list(a[q]).includes(v),inside=k=>item.keys.includes(k),pick=l=>l.filter(inside)
    const others=items.filter(x=>x.id!==item.id),known=SkinKarte.done(a)
    const r=SkinKarte.read(a,others,skin),risk=SkinKarte.risk(item.keys,others,skin)
    const names=SkinKarte.concerns,rinse=['wash','sun'].includes(use)
    const avoid=[],care=[],good=[],notes=[]
    const add=(to,keys,text)=>{if(keys.length)to.push({keys,text})}
    if(skin.verdicts[item.id]?.v==='bad')avoid.push({keys:[],text:'以前「合わなかった」と記録した商品です。'})
    add(avoid,risk.ng,'合わない成分として記録しています。')
    add(avoid,risk.repeat,'合わなかった2本以上の商品に共通しています。')
    if(has('cond','preg'))add(avoid,pick(retinoids),'ビタミンAの仲間です。妊娠中・授乳中は避けましょう。')
    if(has('avoid','scent'))add(care,pick(scents),'避けたいと答えた、香りに関わる成分です。')
    if(has('avoid','alcohol'))add(care,pick(alcohols),'避けたいと答えたアルコールです。')
    else if(r.care.includes('dry'))add(care,pick(alcohols),'乾燥が気になる間は、アルコールが刺激になることがあります。')
    const power=pick(strong)
    if(has('cond','derm'))add(care,power,'治療中は、使う前に主治医か薬剤師に確認してください。')
    else if(a.sting==='often'||r.care.includes('red'))add(care,power,'しみやすい・赤みが出やすい人には、刺激になることがある成分です。')
    if(r.care.includes('acne')&&!rinse)add(care,pick(['ワセリン']),'ニキビができやすい人は、顔への使用を避けたい成分です。')
    for(const family of [retinoids,acids]){
      const mine=pick(family),same=mine.length?others.filter(x=>skin.verdicts[x.id]?.v!=='bad'&&x.keys.some(k=>family.includes(k))):[]
      if(same.length)care.push({keys:mine,text:'登録済みの「'+same[0].title+'」にも、同じ仲間の成分があります。重ねて使うと刺激になることがあります。'})
    }
    // One poor product alone accuses everything in it, water-common names included.
    // Until a second product narrows it down, that is a remark and not a caution.
    const listed=new Set([...avoid,...care].flatMap(x=>x.keys)),maybe=risk.maybe.filter(k=>!listed.has(k))
    if(maybe.length&&SkinKarte.learn(others,skin).narrowed)add(care,maybe,'合わなかった1本にも入っていて、問題なく使えたものには入っていません。まだ疑いの段階です。')
    else if(maybe.length)notes.push('合わなかった1本と同じ成分が'+maybe.length+'種あります。1本だけでは原因を絞れないため、結果には入れていません。問題なく使えたものも登録すると、確かめられます。')
    const troubled=new Set([...avoid,...care].flatMap(x=>x.keys))
    // Position only means something when nothing on the label was missed.
    const front=k=>!item.omitted&&item.keys.indexOf(k)<5
    if(!rinse)for(const k of r.care)for(const [name,why] of wanted[k]){
      if(!inside(name)||troubled.has(name)||k==='pores'&&(name==='サリチル酸')!==(a.poresT==='plug'))continue
      const old=good.find(x=>x.name===name)
      if(old)old.for.push(names[k].name)
      else good.push({name,why,for:[names[k].name],common:common.includes(name),front:front(name),also:others.find(x=>skin.verdicts[x.id]?.v!=='bad'&&x.keys.includes(name))?.title||''})
    }
    const kind={wash:'洗顔料',sun:'日焼け止め',2:'保湿剤',3:'保湿剤'}[use]
    const product=r.products.find(p=>p.kind===kind||use==='sun'&&p.kind.startsWith(kind)),owned=has('have',{wash:'wash',sun:'sun',0:'lotion',1:'serum',2:'cream',3:'cream'}[use])
    const decisive=good.some(x=>!x.common&&!x.also)
    if(use==='0'&&!owned)notes.push('化粧水は、なくても困りません。先に洗顔料・保湿剤・日焼け止めをそろえましょう。')
    if(owned&&decisive)notes.push('同じ種類のものを使っています。足すより、使い切ってから替えましょう。')
    if(power.some(k=>!troubled.has(k))&&!rinse)notes.push(power.some(k=>retinoids.includes(k))?'使うなら夜だけ、少量から。日中は日焼け止めを塗ります。':'使うなら少量から。刺激を感じたら中止します。')
    if(['low','mid','high'].includes(a.cost))notes.push('あなたの予算の目安は、1本 '+SkinKarte.questions.cost.o.find(([k])=>k===a.cost)[1]+'です。')
    const verdict=known&&r.stop?'wait':avoid.length?'avoid':care.length?'check':owned&&!decisive?'spare':rinse?'label':good.some(x=>!x.common)?'good':'plain'
    // A label can contradict what the karte asks for; the rest must be read on the pack.
    const look=(product?.look||[]).map(text=>({text,state:text==='無香料'&&pick(scents).length||text==='アルコールフリー'&&pick(alcohols).length?'no':''}))
    return {verdict,known,avoid,care,good,notes,look,pick:product?.pick||'',omitted:item.omitted}
  }

  function create({btn,icon,esc,bottle,state,items,karte,voice=()=>''}){
    let seen=[],at=-1
    const skin=()=>state().skin||{answers:{},verdicts:{},ng:[]}
    const first=()=>({洗顔料:'wash',保湿剤:'3',日焼け止め:'sun'})[karte.done()?karte.result().next?.kind:'']||'3'
    function use(item){
      seen=[...seen.filter(x=>x.item.id!==item.id),{item,use:first()}].slice(-6);at=seen.length-1
    }
    // A shelf item already has a kind of its own.
    const useOwn=item=>{use(item);seen[at].use=String(item.kind)}
    const now=()=>seen[at]
    function setUse(u){
      if(!now()||!uses.some(([k])=>k===u))return
      now().use=u
      if(/^[0-3]$/.test(u)&&!items().some(x=>x.id===now().item.id))now().item={...now().item,kind:Number(u)}
    }
    const chips=keys=>keys.map(k=>btn('info',esc(k),'chip lost',k)).join('')
    const row=x=>'<div class="point29">'+(x.keys.length?'<div class="tagList">'+chips(x.keys)+'</div>':'')+'<p>'+esc(x.text)+'</p></div>'
    function view(){
      if(!now())return start()
      const {item,use:u}=now(),j=judge(item,u,items(),skin()),[title,text]=verdicts[j.verdict]
      const listed=items().some(x=>x.id===item.id),keepable=/^[0-3]$/.test(u)
      return `<div class="guidePath26">
        <div class="kinds29" role="group" aria-label="商品の種類">${uses.map(([k,t])=>btn('use29',t,'',k,'aria-pressed="'+(k===u)+'"')).join('')}</div>
        <div class="verdict28 verdict29 ${j.verdict}29"><small>${esc(item.title)}</small><b>${title}</b><p>${text}</p>${j.omitted?'<p class="partial29">読み取れない名前が'+j.omitted+'件あります。読み取れた範囲での結果です。</p>':''}</div>
        ${j.known?'':btn('ask27','<span><b>肌の相談に答えると、もっと詳しく見られます</b><small>今は、合わない成分の記録だけを見ています</small></span><span aria-hidden="true">›</span>','see26')}
        ${j.avoid.length?'<h3>見送りたい理由</h3>'+j.avoid.map(row).join(''):''}
        ${j.care.length?'<h3>気をつける点</h3>'+j.care.map(row).join(''):''}
        ${j.good.length?'<h3>悩みに関係する成分</h3>'+j.good.map(x=>`<div class="point29 plus29"><div class="tagList">${btn('info',esc(x.name),'chip',x.name)}</div><p>${x.for.join('と')}に。${x.why}。${x.front?'成分表の前のほうにあります。':''}${x.common?'多くの化粧品に入っているため、決め手にはしません。':''}${x.also?'登録済みの「'+esc(x.also)+'」にも入っています。':''}</p>${SkinProof.fold(SkinProof.forName(x.name))}</div>`).join('')+(j.good.some(x=>x.front)?'<p class="meta">化粧品の成分は、多い順に書かれています。ただし1%以下のものと、医薬部外品は順番が決まっていません。</p>':''):''}
        ${j.look.length?'<h3>容器で確かめる表示</h3>'+(j.pick?'<p class="meta">'+j.pick+'</p>':'')+'<ul class="look29">'+j.look.map(x=>'<li class="'+(x.state?'no29':'')+'"><b>'+x.text+'</b>'+(x.state?'<small>成分表に、反対の成分があります</small>':'')+'</li>').join('')+'</ul>':''}
        ${j.notes.length?'<h3>買うときのメモ</h3><ul class="tips27">'+j.notes.map(t=>'<li>'+t+'</li>').join('')+'</ul>':''}
        ${seen.length>1?'<h3>今日確かめた商品</h3><div class="rowStack">'+seen.map((s,i)=>btn('seen29','<span><b>'+esc(s.item.title)+'</b><small>'+verdicts[judge(s.item,s.use,items(),skin()).verdict][0]+'</small></span>'+(i===at?icon('check',18):'<span aria-hidden="true">›</span>'),'seen29',i,i===at?'aria-current="true"':'')).join('')+'</div><p class="meta">この一覧は保存しません。</p>':''}
        ${btn('again29',icon('camera',18)+'別の商品を確かめる','main24 full')}
        ${keepable&&!listed?btn('keep29',icon('save',18)+'コスメに登録する','minor full'):''}
        <p class="guard26">成分名だけを見た一般的な案内です。配合量や使い心地、効果、アレルギーはわかりません。初めて使うときは、目立たない所で少量から試してください。</p>${voice('この結果は、選ぶ役に立ちましたか？')}</div>`
    }
    function start(){
      return `<div class="guidePath26"><div class="opening26"><h3>買う前に、成分表を確かめる</h3><p>${karte.done()?'あなたの肌カルテと、合わなかった成分の記録に照らして確かめます。':'合わなかった成分の記録に照らして確かめます。肌の相談に答えると、悩みに合わせた結果になります。'}</p></div>
        ${btn('scan29',icon('camera')+'成分表を撮る・貼り付ける','main24 full')}
        <p class="meta">写真は端末の中だけで読み取り、保存しません。通販の商品ページにある「全成分」をコピーして貼り付けることもできます。</p>
        ${items().length?btn('shelf29','登録したコスメから選ぶ','minor full'):''}
        ${karte.done()?'':btn('ask27','先に肌の相談に答える','link24 full')}</div>`
    }
    return {view,start,use,useOwn,setUse,item:()=>now()?.item,open:i=>{if(seen[i])at=i},next:()=>'商品'+(seen.length+1),clear:()=>{at=-1}}
  }
  return {uses,verdicts,wanted,judge,create}
})()
