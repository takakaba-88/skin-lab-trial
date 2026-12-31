'use strict'
// Before buying: one ingredient list read against the visitor's own record.
// The answer is a next step with its reasons. It is never a score, and never
// says that a product suits someone: amounts and formulas are not on a label.
const SkinMatch=(()=>{
  const uses=[['0','化粧水'],['1','美容液'],['2','乳液'],['3','クリーム'],['wash','洗顔料'],['sun','日焼け止め']]
  // Where to put what has no button of its own.
  const nearest='ないものは、近いものへ。オールインワンは「クリーム」、クレンジングは「洗顔料」、下地は「日焼け止め」、パックは「美容液」。'
  const {retinol:[,retinoids],acid:[,acids],alcohol:[,alcohols],cool:[,cool],sls:[,sls]}=SkinPick.kin
  const scents=['香料','リモネン','リナロール','ゲラニオール']
  const strong=[...retinoids,...acids,'アゼライン酸','アスコルビン酸']
  // Found in so many products that its presence decides nothing.
  const common=['グリセリン']
  // Only names whose paper is shown elsewhere in the app count as a plus.
  const wanted={
    dry:[['グリセリン','水分を保つ成分'],['ヒアルロン酸Na','水分を保つ成分'],['ワセリン','油膜で水分の蒸発を抑える成分']],
    lines:[['レチノール','小ジワの比較試験がある成分'],['グリセリン','水分を保つ成分'],['ヒアルロン酸Na','水分を保つ成分']],
    shine:[['ナイアシンアミド','皮脂に関する研究がある成分'],['グリセリン','軽い保湿にも使われる成分']],
    pores:[['サリチル酸','毛穴の詰まりに使われる成分'],['ナイアシンアミド','皮脂に関する研究がある成分'],['レチノール','ハリや小ジワの比較試験がある成分']],
    acne:[['サリチル酸','ニキビに関する研究がある成分'],['アゼライン酸','ニキビに関する研究がある成分']],
    spots:[['アスコルビン酸','シミのケアに使われるビタミンC'],['ナイアシンアミド','シミの研究がある成分'],['アゼライン酸','シミのケアに使われる成分']],
    // Marks and circles are met by a jar only where they are brown.
    mark:[['アスコルビン酸','色のケアに使われるビタミンC'],['ナイアシンアミド','色の濃さを比べた試験がある成分'],['アゼライン酸','シミのケアに使われる成分']],
    dull:[['グリセリン','水分を保つ成分'],['アスコルビン酸','日差しで傷んだ肌の比較試験がある成分']],
    eyes:[['アスコルビン酸','ほかの2つと合わせて、目の下の色を比べた試験がある成分']],
    sag:[['レチノール','小ジワとハリの比較試験がある成分'],['グリセリン','水分を保つ成分'],['ヒアルロン酸Na','水分を保つ成分']],
    red:[]
  }
  // The same answer leads to the same name as in the consultation.
  const poreName={plug:'サリチル酸',droop:'レチノール'}
  const only={pores:(a,name)=>name===(poreName[a.poresT]||'ナイアシンアミド'),lines:(a,name)=>name!=='レチノール'||['always','deep'].includes(a.linesT),mark:a=>a.markT==='brown',eyes:a=>a.eyesT==='brown',
    dull:(a,name)=>name==='グリセリン'?a.dullT==='rough':['sunny','yellow','dark'].includes(a.dullT),sag:(a,name)=>name==='レチノール'?['fold','jaw'].includes(a.sagT):a.sagT==='noon'}
  const fits=(k,name,a)=>!only[k]||only[k](a,name)
  const verdicts={
    wait:['いまは買わずに待ちましょう','症状があるうちは、新しいものを足さずに待ちます。落ち着いてから、もう一度確かめてください。'],
    avoid:['見送りをおすすめします','あなたの答えや記録から、避けたい点があります。'],
    check:['確かめてから決めましょう','気をつけたい点があります。下の内容を確かめてください。'],
    good:['候補になります','記録と重なる注意点は見つからず、悩みに関係する成分が入っています。'],
    spare:['買い足さなくてもよさそうです','同じ役割のものを、すでに使っています。今のものに不満がなければ十分です。'],
    label:['容器の表示で決めましょう','記録と重なる注意点は見つかりませんでした。この種類は、成分名より表示が手がかりです。'],
    plain:['成分からの決め手はありません','記録と重なる注意点も、悩みに関係する成分も見つかりませんでした。使い心地や値段で選んでかまいません。']
  }
  const list=v=>Array.isArray(v)?v:v===undefined?[]:[v]
  // A registered product keeps its kind as a number. The last two are not drawn on the face.
  const kindOf=u=>({wash:4,sun:5})[u]??Number(u),useOf=kind=>({4:'wash',5:'sun'})[kind]||String(kind)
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
    else if(use!=='wash'&&SkinType.read(a).parched)add(care,pick(alcohols),'つっぱる間は、アルコールが乾きにつながることがあります。')
    const power=pick(strong)
    const young=power.filter(k=>SkinKarte.early(k,a,r.care))
    if(has('cond','derm'))add(care,power,'治療中は、使う前に主治医か薬剤師に確認してください。')
    else if(young.length)add(care,young,a.age==='u15'?'15歳未満の方には、まだすすめていない大人向けの成分です。保護者の方と一緒に決めてください。':'10代には、まだ必要が少ないとされる、大人向けの成分です。')
    else if(a.sting==='often'||r.care.includes('red'))add(care,power,'しみやすい・赤みが出やすい人には、刺激になることがある成分です。')
    // What went wrong before counts at the shelf too, as it does in the consultation.
    if(has('back','peel'))add(care,pick(acids).filter(k=>!care.some(x=>x.keys.includes(k))),'前に、角質ケアで肌が荒れています。同じ仲間の成分なので、今は見送るほうが安心です。')
    if(use==='1'&&has('back','serum'))care.push({keys:[],text:'前に、美容液で赤みや乾きが出ています。足すのは、最初の答え合わせが済んでからにしましょう。'})
    const unsaid=l=>pick(l).filter(k=>![...avoid,...care].some(x=>x.keys.includes(k)))
    if(!rinse&&SkinType.read(a).parched)add(care,unsaid(retinoids),'使い始めの1〜2か月は、乾きが増えやすい成分です。乾きが落ち着いてから、夜だけ、週2回で始めます。')
    if(r.care.includes('red'))add(care,unsaid([...cool,...alcohols,...scents,...sls,...item.keys.slice(0,5).filter(k=>k==='乳酸'),...(['2','3'].includes(use)?[]:['尿素'])]),'赤みの出やすい肌では、避けるようすすめられている成分です。')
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
    // Where the reading ends without a jar, a name on the label is no reason to buy one.
    const ended=new Set([r.insight?.lead,...(r.insight?.others||[])].filter(x=>x?.last).map(x=>x.of)),idle=new Set()
    if(!rinse)for(const k of r.care)for(const [name,why] of wanted[k]||[]){
      if(!inside(name)||troubled.has(name)||!fits(k,name,a))continue
      if(ended.has(k)){idle.add(names[k].name);continue}
      const old=good.find(x=>x.name===name)
      if(old)old.for.push(names[k].name)
      else good.push({name,why,for:[names[k].name],common:common.includes(name),front:front(name),also:others.find(x=>skin.verdicts[x.id]?.v!=='bad'&&x.keys.includes(name))?.title||''})
    }
    if(idle.size)notes.push([...idle].join('と')+'に使われる成分が入っていますが、今回の読み解きは、塗るものを足さずに進める内容です。')
    const kind={wash:'洗顔料',sun:'日焼け止め',2:'保湿剤',3:'保湿剤'}[use]
    const product=r.products.find(p=>p.kind===kind||use==='sun'&&p.kind.startsWith(kind)),owned=has('have',{wash:'wash',sun:'sun',0:'lotion',1:'serum',2:'cream',3:'cream'}[use])
    const decisive=good.some(x=>!x.common&&!x.also)
    // Filters, soap and colour are told apart by names of their own on the label.
    const made=SkinPick.label(item.keys),fresh=l=>l.filter(k=>!troubled.has(k)),frail=a.sting==='often'||r.care.includes('red')
    if(use==='sun'&&r.sun){
      const {free,patch,tint,id}=r.sun.kind,cross=patch?fresh(made.cross):[]
      add(avoid,cross,'湿布や塗り薬でかぶれた人が、避けたい吸収剤です。かぶれた薬の名前を、薬剤師に確かめてください。')
      if(id==='both')care.push({keys:[],text:'どちらの種類でも荒れているので、買う前に、皮膚科で調べるほうが早道です。'})
      else if(free)add(care,fresh(made.absorb).filter(k=>!cross.includes(k)),'吸収剤です。相談の答えからは、使っていないものを先に試します。')
      notes.push(made.absorb.length?made.scatter.length?'吸収剤と散乱剤を、組み合わせたものです。':'吸収剤で防ぐものです。':!made.scatter.length?'紫外線を防ぐ成分の名前を、読み取れませんでした。':
        item.omitted?'読み取れた範囲では、散乱剤だけです。容器に「紫外線吸収剤不使用」とあるか、確かめてください。':'散乱剤で防ぐものです。吸収剤の名前は、見当たりません。')
      if(made.tint.length)notes.push('酸化鉄が入っています。色つきのものに使われ、目に見える光も防ぐとされます。')
      else if(tint&&!item.omitted)notes.push('色つきの目印の「酸化鉄」が、見当たりません。')
      notes.push('SPFとPAは、成分名からは分かりません。容器の表示で確かめてください。')
    }
    if(use==='wash'&&known&&!r.stop){
      if(product?.shop?.mild)add(care,fresh(made.soap).slice(0,3),'石けん系の目印です。相談の答えからは、石けんでないものを先に試します。')
      if(made.soft.length&&!made.soap.length)notes.push('「'+made.soft[0]+'」は、石けんでない洗浄成分です。')
    }
    if(['2','3'].includes(use)&&known&&!r.stop&&frail)add(care,fresh(pick(['尿素'])),'しみることがある成分です。強くしみた人は、尿素と食塩のクリームで24%、グリセリンのクリームで10%でした。')
    if(use==='0'&&!owned)notes.push('化粧水は、なくても困りません。先に洗顔料・保湿剤・日焼け止めをそろえましょう。')
    if(owned&&decisive)notes.push('同じ種類のものを使っています。足すより、使い切ってから替えましょう。')
    if(power.some(k=>!troubled.has(k))&&!rinse)notes.push(power.some(k=>retinoids.includes(k))?'使うなら夜だけ、少量から。日中は日焼け止めを塗ります。':'使うなら少量から。刺激を感じたら中止します。')
    // The right product in the wrong place is how one trouble becomes another.
    if(known&&!r.stop&&!r.type.missing.length){
      if(['2','3'].includes(use))notes.push('塗る所の目安は、'+r.where+'。')
      if(use==='wash')notes.push('洗うときは、'+SkinType.evening(r.type).how+'。')
      if(use==='sun'&&r.type.T.moist<2)notes.push('保湿剤を控える額と鼻にも、日焼け止めは塗ります。')
    }
    if(['low','mid','high'].includes(a.cost))notes.push('あなたの予算の目安は、1本 '+SkinKarte.questions.cost.o.find(([k])=>k===a.cost)[1]+'です。')
    const verdict=known&&r.stop?'wait':avoid.length?'avoid':care.length?'check':owned&&!decisive?'spare':rinse?'label':good.some(x=>!x.common)?'good':'plain'
    // A label can contradict what the consultation asks for; the rest must be read on the pack.
    const look=(product?.look||[]).map(text=>({text,state:text==='無香料'&&pick(scents).length||text==='アルコールフリー'&&pick(alcohols).length||text==='紫外線吸収剤不使用'&&made.absorb.length?'no':''}))
    return {verdict,known,avoid,care,good,notes,look,pick:product?.pick||'',omitted:item.omitted}
  }

  function create({btn,icon,esc,bottle,state,items,karte,voice=()=>''}){
    let seen=[],at=-1
    const skin=()=>state().skin||{answers:{},verdicts:{},ng:[]}
    const first=()=>({洗顔料:'wash',保湿剤:'3',日焼け止め:'sun'})[karte.done()?karte.result().next?.kind:'']||'3'
    // A shelf item already has a kind of its own.
    const mine=item=>items().some(x=>x.id===item.id)
    function use(item,u=first()){
      seen=[...seen.filter(x=>x.item.id!==item.id),{item:mine(item)?item:{...item,kind:kindOf(u)},use:u}].slice(-6);at=seen.length-1
    }
    const useOwn=item=>use(item,useOf(item.kind))
    const now=()=>seen[at]
    function setUse(u){
      if(!now()||!uses.some(([k])=>k===u))return
      now().use=u
      if(!mine(now().item))now().item={...now().item,kind:kindOf(u)}
    }
    const chips=keys=>keys.map(k=>btn('info',esc(k),'chip lost',k)).join('')
    const row=x=>'<div class="point29">'+(x.keys.length?'<div class="tagList">'+chips(x.keys)+'</div>':'')+'<p>'+esc(x.text)+'</p></div>'
    function view(){
      if(!now())return start()
      const {item,use:u}=now(),j=judge(item,u,items(),skin()),[title,text]=verdicts[j.verdict]
      return `<div class="guidePath26">
        <div class="kinds29" role="group" aria-label="商品の種類">${uses.map(([k,t])=>btn('use29',t,'',k,'aria-pressed="'+(k===u)+'"')).join('')}</div><p class="meta">${nearest}</p>
        <div class="verdict28 verdict29 ${j.verdict}29"><small>${esc(item.title)}</small><b>${title}</b><p>${text}</p>${j.omitted?'<p class="partial29">読み取れない名前が'+j.omitted+'件あります。読み取れた範囲での結果です。</p>':''}</div>
        ${j.known?'':btn('ask27','<span><b>肌の相談に答えると、もっと詳しく見られます</b><small>今は、合わない成分の記録だけを見ています</small></span><span aria-hidden="true">›</span>','see26')}
        ${j.avoid.length?'<h3>見送りたい理由</h3>'+j.avoid.map(row).join(''):''}
        ${j.care.length?'<h3>気をつける点</h3>'+j.care.map(row).join(''):''}
        ${j.good.length?'<h3>悩みに関係する成分</h3>'+j.good.map(x=>`<div class="point29 plus29"><div class="tagList">${btn('info',esc(x.name),'chip',x.name)}</div><p>${x.for.join('と')}に。${x.why}。${x.front?'成分表の前のほうにあります。':''}${x.common?'多くの化粧品に入っているため、決め手にはしません。':''}${x.also?'登録済みの「'+esc(x.also)+'」にも入っています。':''}</p>${SkinProof.fold(SkinProof.forName(x.name))}</div>`).join('')+(j.good.some(x=>x.front)?'<p class="meta">化粧品の成分は、多い順に書かれています。ただし1%以下のものと、医薬部外品は順番が決まっていません。</p>':''):''}
        ${j.look.length?'<h3>容器で確かめる表示</h3>'+(j.pick?'<p class="meta">'+j.pick+'</p>':'')+'<ul class="look29">'+j.look.map(x=>'<li class="'+(x.state?'no29':'')+'"><b>'+x.text+'</b>'+(x.state?'<small>成分表に、反対の成分があります</small>':'')+'</li>').join('')+'</ul>':''}
        ${j.notes.length?'<h3>買うときのメモ</h3><ul class="tips27">'+j.notes.map(t=>'<li>'+t+'</li>').join('')+'</ul>':''}
        ${seen.length>1?'<h3>今日確かめた商品</h3><div class="rowStack">'+seen.map((s,i)=>btn('seen29','<span><b>'+esc(s.item.title)+'</b><small>'+verdicts[judge(s.item,s.use,items(),skin()).verdict][0]+'</small></span>'+(i===at?icon('check',18):'<span aria-hidden="true">›</span>'),'seen29',i,i===at?'aria-current="true"':'')).join('')+'</div><p class="meta">この一覧は保存しません。</p>':''}
        ${btn('again29',icon('camera',18)+'別の商品を確かめる','main24 full')}
        ${!mine(item)?btn('keep29',icon('save',18)+'コスメに登録する','minor full'):''}
        <p class="guard26">成分名だけを見た一般的な案内です。配合量や使い心地、効果、アレルギーはわかりません。初めて使うときは、目立たない所で少量から試してください。</p>${voice('この結果は、選ぶ役に立ちましたか？')}</div>`
    }
    function start(){
      return `<div class="guidePath26"><div class="opening26 pic31"><img src="t-cream.webp" width="300" height="300" alt=""><h3>買う前に、成分表を確かめる</h3><p>${karte.done()?'相談の答えと、合わなかった成分の記録に照らして確かめます。':'合わなかった成分の記録に照らして確かめます。肌の相談に答えると、悩みに合わせた結果になります。'}</p></div>
        ${btn('scan29',icon('camera')+'成分表を撮る・貼り付ける','main24 full')}
        <p class="meta">写真は端末の中だけで読み取り、保存しません。通販の商品ページにある「全成分」をコピーして貼り付けることもできます。</p>
        ${items().length?btn('shelf29','登録したコスメから選ぶ','minor full'):''}
        ${karte.done()?'':btn('ask27','先に肌の相談に答える','link24 full')}
        <h3>こんな答えが、理由つきで返ってきます</h3><ul class="kinds31"><li class="good29"><b>候補になります</b>悩みに関係する成分が入っている</li><li class="check29"><b>確かめてから</b>気をつけたい点がある</li><li class="avoid29"><b>見送り</b>合わなかった成分などが入っている</li><li><b>買い足さなくてよい</b>同じ役割のものを、もう使っている</li></ul></div>`
    }
    return {view,start,use,useOwn,setUse,item:()=>now()?.item,open:i=>{if(seen[i])at=i},next:()=>'商品'+(seen.length+1),clear:()=>{at=-1}}
  }
  return {uses,nearest,verdicts,wanted,judge,create}
})()
