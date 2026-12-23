'use strict'
// The consultation: picture questions, what suited or did not, a suggestion and
// a 90-day picture. Everything here is a fixed rule over the visitor's own
// answers. It never names a disease, a cause or a chance of improvement.
const SkinKarte=(()=>{
  const none=['none','どれもない']
  const levels=[['1','少し'],['2','気になる'],['3','かなり気になる']]
  const concerns={
    dry:{name:'乾燥・つっぱり',theme:'dry',detail:{q:'乾燥を感じるのは？',o:[['wash','洗顔のすぐあと'],['noon','昼から夕方'],['winter','冬や季節の変わり目'],['flake','粉をふくことがある']]}},
    shine:{name:'テカリ・ベタつき',theme:'shine',detail:{q:'テカるのはどこ？',o:[['tzone','額と鼻だけ'],['all','顔全体'],['inner','テカるのに、つっぱる']]}},
    pores:{name:'毛穴の目立ち',theme:'pores',detail:{q:'近い見え方は？',pic:true,o:[['plug','黒っぽい点'],['open','丸く開いている'],['droop','縦に長い']]}},
    acne:{name:'ニキビ・吹き出物',theme:'acne',detail:{q:'近いのはどれ？',pic:true,o:[['white','白や黒の小さな粒'],['red','赤いふくらみ'],['pus','中心が白っぽい'],['deep','深くて痛い']]}},
    spots:{name:'シミ・そばかす',theme:'spots',detail:{q:'近い見え方は？',pic:true,o:[['freckle','小さな点が散らばる'],['clear','ふちがはっきり'],['haze','広くぼんやり'],['scar','ニキビのあと']]}},
    lines:{name:'小ジワ',theme:'lines',detail:{q:'小ジワが目立つのは？',o:[['dryday','乾いているときだけ'],['always','いつも同じくらい']]}},
    red:{name:'赤み',theme:null,detail:{q:'赤くなるのはどんなとき？',o:[['after','化粧品を使ったあと'],['flush','暑さ・寒さ・食事のとき'],['always','いつも']]}}
  }
  const places={brow:'額',nose:'鼻・小鼻',cheek:'頬',chin:'あご・口まわり',eye:'目元'}
  const questions={
    now:{q:'いま、肌にこんな症状はありますか？',note:'ある場合は、新しい化粧品をすすめる前に大切なことをお伝えします。',multi:true,
      o:[none,['pain','ヒリヒリ・痛い'],['itch','かゆい'],['swell','腫れ・ただれ・汁が出る'],['long','赤みが2週間以上続く']]},
    care:{q:'気になるのはどれですか？',note:'気になる順に3つまで。',multi:true,max:3,pic:true,o:Object.entries(concerns).map(([k,c])=>[k,c.name])},
    feel:{q:'洗顔後、何も塗らずに30分たつと？',o:[['tight','顔全体がつっぱる'],['part','頬だけつっぱる'],['fine','特に変わらない'],['oily','ベタついてくる']]},
    since:{q:'いちばん気になる悩みは、いつごろから？',note:'急に出たものか、長く続くものかで、案内を変えます。',o:[['week','この1〜2週間'],['month','1〜3か月前'],['half','半年ほど前'],['year','1年以上前']]},
    tried:{q:'これまでに試したことは？',note:'同じことをくり返さないように、次の案内を変えます。',multi:true,o:[['none','まだ何もしていない'],['more','保湿を増やした'],['swap','化粧品を替えた'],['otc','市販の塗り薬を使った'],['clinic','皮膚科に行った']]},
    trig:{q:'悪くなるきっかけに心当たりは？',note:'きっかけごとの対策をお伝えします。',multi:true,o:[['none','特にない・わからない'],...Object.entries(SkinProof.triggers).map(([k,t])=>[k,t.label])]},
    habw:{q:'洗い方・塗り方で、当てはまるものは？',note:'責めるためではなく、買い足さずに変えられることを探すためです。',multi:true,o:[none,...['rub','hot','wash3','nocream','hop'].map(k=>[k,SkinProof.habits[k].label])]},
    habl:{q:'普段の過ごし方で、当てはまるものは？',note:'化粧品より先に見直したほうがよいことを探します。',multi:true,o:[none,...['touch','sleep','nosun','smoke'].map(k=>[k,SkinProof.habits[k].label])]},
    past:{q:'使って合わなかった化粧品はありますか？',note:'商品を登録すると、疑わしい成分を絞り込めます。',o:[['none','ない'],['one','1本ある'],['many','2本以上ある'],['lost','あるが、何だったか覚えていない']]},
    poor:{q:'使って合わなかった成分はありますか？',note:'選んだものは、おすすめから外します。',multi:true,o:[['none','ない・わからない'],['retinol','レチノール'],['vitc','ビタミンC'],['acid','ピーリング・サリチル酸'],['nia','ナイアシンアミド'],['vase','ワセリン']]},
    make:{q:'メイクや日焼け止めは、どのくらい使いますか？',note:'夜の落とし方を決めるために使います。',o:[['daily','ほぼ毎日'],['some','ときどき'],['no','ほとんど使わない']]},
    time:{q:'朝と夜のケアに、どのくらいかけられますか？',note:'続けられる数に絞ります。',o:[['short','1分くらい。最小限にしたい'],['mid','3分くらい'],['long','5分以上でも平気']]},
    cost:{q:'1本に出せる金額は？',note:'買い物メモに書いておきます。',o:[['low','1,500円まで'],['mid','1,500〜4,000円'],['high','4,000円以上'],['any','決めていない']]},
    goal:{q:'90日後、いちばん叶えたいことは？',note:'案内の優先順位を決めるために使います。',o:[['calm','荒れにくい肌にしたい'],['look','見た目の悩みを軽くしたい'],['find','自分に合うものを見つけたい'],['less','手間やお金を減らしたい']]},
    sting:{q:'新しい化粧品で、しみたり赤くなったりしますか？',o:[['often','よくある'],['some','たまにある'],['rare','ほとんどない']]},
    have:{q:'いま使っているものは？',note:'持っていないものを、次に探す候補にします。',multi:true,
      o:[['wash','洗顔料'],['lotion','化粧水'],['serum','美容液'],['cream','乳液・クリーム'],['sun','日焼け止め'],['none','何も使っていない']]},
    tex:{q:'好きな塗り心地は？',o:[['light','さっぱり、軽い'],['rich','しっとり、濃い'],['any','こだわらない']]},
    avoid:{q:'避けたいものはありますか？',multi:true,o:[none,['scent','香料'],['alcohol','アルコール（エタノール）']]},
    cond:{q:'当てはまるものはありますか？',note:'おすすめから外す成分を決めるために使います。',multi:true,
      o:[none,['preg','妊娠中・授乳中、その可能性がある'],['derm','皮膚科に通院中・塗り薬を使用中'],['out','日中、屋外にいる時間が長い']]}
  }
  for(const [k,c] of Object.entries(concerns)){
    questions[k+'L']={q:c.name+'は、どのくらい？',note:'いちばん近い絵を選んでください。',pic:true,o:levels}
    questions[k+'T']=c.detail
    if(['dry','acne','spots','red'].includes(k))questions[k+'W']={q:c.name+'は、顔のどこに出ますか？',note:'いくつでも。場所ごとの案内に使います。',multi:true,pic:true,o:Object.entries(places)}
  }
  questions.spotsC={q:'最近、形・色・大きさが変わったシミはありますか？',o:[['no','ない'],['yes','ある']]}
  const list=v=>Array.isArray(v)?v:v===undefined?[]:[v]
  const has=(a,q,v)=>list(a[q]).includes(v)
  const picked=a=>list(a.care).filter(k=>Object.hasOwn(concerns,k)).slice(0,3)
  // Nothing is asked that the record does not use. One concern is 21 to 23
  // questions, three are 25 to 29. Each chapter opens with what was understood.
  const chapters=[['今の肌',['now','care']],['きっかけと習慣',['since','tried','trig','habw','habl']],['合うもの・合わないもの',['goal','feel','sting','past','poor','avoid','cond','have','make','time','tex','cost']]]
  const flow=a=>[...chapters[0][1],...picked(a).flatMap(k=>[k+'L',k+'T',...(questions[k+'W']?[k+'W']:[]),...(k==='spots'?['spotsC']:[])]),...chapters[1][1],...chapters[2][1]]
  const chapterOf=id=>Math.max(0,chapters.findIndex(([,ids])=>ids.includes(id)))
  function answer(a,id,v){
    const q=questions[id],next={...a}
    if(!q||!q.o.some(([k])=>k===v))return a
    if(!q.multi){next[id]=v;return next}
    let now=list(a[id])
    if(now.includes(v))now=now.filter(x=>x!==v)
    else if(v==='none')now=['none']
    else{
      now=now.filter(x=>x!=='none')
      if(q.max&&now.length>=q.max)return a
      now=[...now,v]
    }
    if(now.length)next[id]=now;else delete next[id]
    return next
  }
  const done=a=>!!(list(a.now).length&&picked(a).length)
  const labelOf=(id,v)=>questions[id]?.o.find(([k])=>k===v)?.[1]||''

  // ---- What suited and what did not. Names only: never an allergy finding.
  const reactions=[['sting','しみた・痛い'],['red','赤くなった'],['itch','かゆい'],['acne','吹き出物が増えた'],['dry','乾いた'],['sticky','ベタついた'],['same','変化を感じない']]
  const bodily=['sting','red','itch','acne']
  const verdictNames={good:'合った',ok:'問題なく使えた',bad:'合わなかった'}
  const everywhere=new Set(['水'])
  function learn(items,skin){
    const rated=items.filter(x=>skin.verdicts[x.id]).map(x=>({item:x,...skin.verdicts[x.id]}))
    // Stickiness alone says nothing about irritation, so it never makes a suspect.
    const bad=rated.filter(x=>x.v==='bad'&&(!x.r.length||x.r.some(r=>bodily.includes(r))))
    const fine=rated.filter(x=>x.v!=='bad')
    const texture=rated.filter(x=>x.v==='bad'&&!bad.includes(x))
    const count=(group,k)=>group.filter(x=>x.item.keys.includes(k)).length
    const keys=[...new Set(rated.flatMap(x=>x.item.keys))].filter(k=>!everywhere.has(k))
    const rows=keys.map(name=>({name,bad:count(bad,name),fine:count(fine,name),good:count(fine.filter(x=>x.v==='good'),name)}))
    const suspects=rows.filter(r=>r.bad&&!r.fine&&!skin.ng.includes(r.name)).sort((a,b)=>b.bad-a.bad)
    const cleared=rows.filter(r=>r.bad&&r.fine).sort((a,b)=>b.fine-a.fine)
    const suited=rows.filter(r=>!r.bad&&r.good).sort((a,b)=>b.good-a.good)
    return {rated,bad,fine,texture,suspects,cleared,suited,ng:skin.ng,
      omitted:rated.reduce((n,x)=>n+x.item.omitted,0),
      // One poor product cannot single anything out. Overlap or a fine product can.
      narrowed:bad.length>1||bad.length===1&&fine.length>0}
  }
  // The one registration or rating that would shorten the list the most.
  function clue(items,skin){
    const l=learn(items,skin),start=new Set(l.bad.flatMap(x=>x.item.keys).filter(k=>!everywhere.has(k)&&!skin.ng.includes(k))).size,left=l.suspects.length
    const names=new Set(l.suspects.map(s=>s.name))
    const idle=items.filter(x=>!skin.verdicts[x.id]).map(x=>({id:x.id,title:x.title,cut:x.keys.filter(k=>names.has(k)).length})).sort((a,b)=>b.cut-a.cut)[0]
    const step=!l.bad.length?'bad':!left?'none':idle?.cut?'rate':!l.fine.length?'ok':left<=3?'done':l.bad.length<2?'more':'ok'
    return {start,left,step,idle:step==='rate'?idle:null}
  }
  const formerly={retinol:['レチノール'],vitc:['アスコルビン酸'],acid:['サリチル酸'],nia:['ナイアシンアミド'],vase:['ワセリン']}
  const poorly=a=>list(a.poor).flatMap(x=>Object.hasOwn(formerly,x)?formerly[x]:[])
  function risk(keys,items,skin){
    const l=learn(items,skin),in_=k=>keys.includes(k),wish=[]
    if(has(skin.answers,'avoid','scent')&&in_('香料'))wish.push('香料')
    if(has(skin.answers,'avoid','alcohol'))wish.push(...['エタノール','無水エタノール'].filter(in_))
    return {ng:[...new Set([...l.ng,...poorly(skin.answers)])].filter(in_),repeat:l.suspects.filter(s=>s.bad>1&&in_(s.name)).map(s=>s.name),
      maybe:l.suspects.filter(s=>s.bad===1&&in_(s.name)).map(s=>s.name),wish}
  }

  // ---- What each answer changed. Shown beside the answer, so nothing is asked in
  // vain. "calm" lines also hold while skin is sore and nothing may be added.
  const effects=[
    ['dryT','wash','洗顔後すぐ、肌が少し湿っているうちに保湿剤を塗る'],
    ['dryT','noon','昼に乾く所だけ、保湿剤を薄く重ねる'],
    ['dryT','winter','乾く時期だけ濃い質感に替える。一年中同じものでなくてかまいません'],
    ['dryT','flake','粉をふく所は、はがさず、こすらない。赤みやかゆみを伴うときは皮膚科へ',1],
    ['dryW','eye','目元は薄く塗り、目に入らないようにする'],
    ['shineT','tzone','額と鼻だけ保湿剤を薄くする。顔全体を強く洗う必要はありません'],
    ['shineT','all','保湿剤は軽い質感を選ぶ。日中は、あぶらとり紙でそっと押さえる'],
    ['shineT','inner','テカっていても保湿は省かない。軽い質感のものを薄く塗る'],
    ['poresT','plug','しぼり出さない。詰まりは、やさしい洗顔から見直す',1],
    ['poresT','open','毛穴の形は変わりにくいもの。詰まりと刺激を増やさないことを目標にする'],
    ['poresT','droop','毛穴の形は変わりにくいもの。保湿と毎日の日焼け止めを優先する'],
    ['acneT','white','ノンコメドジェニックの表示を優先する'],
    ['acneT','red','触らず、つぶさない。増えていないかを30日ごとに確かめる',1],
    ['acneT','pus','つぶさない。跡が残りやすくなるとされています',1],
    ['acneW','brow','前髪や整髪料が額に触れていないか見直す',1],
    ['acneW','chin','手をつく癖、ひげ剃り、マスクのこすれを見直す',1],
    ['acneW','cheek','手やスマートフォンなど、頬に触れるものを見直す',1],
    ['spotsW','cheek','頬の高い所は、日焼け止めを塗り残していないか確かめる'],
    ['spotsW','eye','目元は、日焼け止めを塗り残しやすい所。帽子やサングラスも使う'],
    ['spotsT','scar','新しいニキビを増やさず、つぶさない。毎日の日焼け止めを優先する'],
    ['spotsT','haze','広くぼんやりしたシミは種類の見分けが難しいため、続くときは皮膚科で確かめる'],
    ['linesT','dryday','まず保湿から。塗った日と塗らない日の見え方を比べる'],
    ['linesT','always','保湿だけでは変わりにくいもの。毎日の日焼け止めを優先する'],
    ['redW','eye','目元の赤みが続くときは、化粧品を休んで皮膚科へ',1],
    ['redT','flush','熱い湯や急な温度差など、赤くなる場面をメモして避ける',1],
    ['cond','preg','レチノールなど、ビタミンAの仲間が入ったものは避ける。迷うものは主治医か薬剤師に確認する',1],
    ['since','week','急に出た悩みなので、この1〜2週間に始めたもの、替えたものを思い出す',1],
    ['since','month','始まった時期の前後に、替えたものや生活の変化がなかったか振り返る',1],
    ['since','year','長く続く悩みは短い期間で決めず、90日の記録で見比べる'],
    ['tried','more','量をさらに増やす前に、洗い方と塗り心地を見直す'],
    ['tried','swap','次々に替えず、試すのは1つだけ。刺激がなければ6〜8週間は続ける'],
    ['tried','otc','市販薬は説明書の期間を超えて続けず、変わらなければ薬剤師か皮膚科へ',1],
    ['tried','clinic','治療中や再発のときは、自己判断で足さず、記録を持ってもう一度相談する',1],
    ['past','one','その1本と、問題なく使えているものを登録して、疑わしい成分を絞る',1],
    ['past','many','2本以上を登録して、共通する成分を探す',1],
    ['past','lost','次に合わないものがあったら、捨てる前に成分表を写真に残す',1],
    ['goal','calm','新しい成分より先に、洗う・保湿・日焼け止めの3つを安定させる'],
    ['goal','look','効果を急がず、試すのは1つずつ。変化は30日ごとに絵で見比べる'],
    ['goal','find','使ったものを登録し、合った・合わなかったを残す'],
    ['goal','less','朝と夜の手順を最小限にしました'],
    ['feel','tight','朝は、洗顔料なしのぬるま湯洗顔にしました'],
    ['make','daily','夜の手順に、メイク・日焼け止めを落とすことを入れました'],
    ['time','short','朝と夜の手順を最小限にしました'],
    ['cost','low','値段より表示で選ぶ。洗顔料・保湿剤・日焼け止めの3つを先にそろえる'],
    ['cost','high','高いものほど合うとは限りません。まず小さい容量で確かめる']
  ]
  function reflect(a,stop){
    const care=picked(a),seen=new Set()
    const subject={since:'始まった時期',tried:'試したこと',goal:'叶えたいこと',feel:'洗顔後',make:'メイク・日焼け止め',time:'かけられる時間',cost:'予算',cond:'体の状態',past:'合わなかった化粧品'}
    // What the visitor wants first, then the concerns in their own order.
    const turn=id=>id==='goal'?-1:/[TW]$/.test(id)?care.indexOf(id.slice(0,-1)):care.length
    const notes=effects.filter(([id,v,text,calm])=>{
      const own=/^(.+)[TW]$/.exec(id)
      if(own&&!care.includes(own[1])||!has(a,id,v)||stop&&!calm||seen.has(text))return false
      return seen.add(text)
    }).sort((x,y)=>turn(x[0])-turn(y[0])).map(([id,v,to])=>({id,from:(/[TW]$/.test(id)?concerns[id.slice(0,-1)].name:subject[id])+'：'+labelOf(id,v),to}))
    const names=list(a.poor).filter(v=>v!=='none').map(v=>labelOf('poor',v)).filter(Boolean)
    if(names.length)notes.push({id:'poor',from:'合わなかった成分：'+names.join('、'),to:'おすすめから外し、商品を調べたときにも知らせます'})
    return notes
  }

  // ---- The suggestion.
  const stronger=['レチノール','サリチル酸','アゼライン酸','アスコルビン酸']
  function read(a,items=[],skin={answers:a,verdicts:{},ng:[]}){
    const care=picked(a),lv=k=>care.includes(k)?Number(a[k+'L'])||2:0
    const flags=[],tips=[]
    const symptoms=list(a.now).filter(x=>x!=='none')
    const reacting=care.includes('red')&&(a.redT==='after'||lv('red')===3)
    const stop=symptoms.length>0||reacting
    if(symptoms.length)flags.push('いまの症状（'+symptoms.map(x=>labelOf('now',x)).join('、')+'）があるうちは、新しい化粧品を足さないでください。続くとき、強いときは皮膚科に相談しましょう。')
    else if(reacting)flags.push(a.redT==='after'?'使ったあとに赤くなる化粧品は、いったん使用をやめてください。赤みが引かないときは皮膚科に相談しましょう。':'強い赤みには複数の原因があります。化粧品を選ぶ前に、皮膚科で確かめることをおすすめします。')
    if(care.includes('acne')&&a.acneT==='deep')flags.push('深くて痛い吹き出物が続く、繰り返すときは、化粧品だけで対処せず皮膚科に相談してください。')
    const changing=care.includes('spots')&&a.spotsC==='yes'
    if(changing)flags.push('形・色・大きさが変わったシミは、化粧品を試す前に皮膚科で確認してください。')
    if(has(a,'cond','derm'))flags.push('治療中は、新しい製品を足す前に主治医に確認してください。刺激になりやすい成分は候補から外しています。')
    if(care.includes('acne')&&['half','year'].includes(a.since)&&(lv('acne')===3||care[0]==='acne'))flags.push('半年以上続くニキビは、化粧品だけでなく皮膚科の治療も選択肢です。跡を残さないためにも、一度相談してみましょう。')
    // Older answers kept the number of washes in a question of its own.
    const chosen=[...list(a.habw),...list(a.habl),...(a.wash==='3'?['wash3']:[])]
    const habits=Object.keys(SkinProof.habits).filter(k=>chosen.includes(k)&&(!stop||SkinProof.habits[k].urgent))
    const triggers=list(a.trig).filter(k=>Object.hasOwn(SkinProof.triggers,k))
    const sensitive=a.sting==='often'
    if(sensitive||a.sting==='some')tips.push('新しいものは一度に1つだけ。顔全体に使う前に、目立たない所で少量から試す。')
    if(has(a,'cond','out'))tips.push('屋外にいる日は、日焼け止めを2時間ごとを目安に塗り直す。')
    if(stop)return {stop,flags,tips:[],care,habits,triggers,notes:reflect(a,true),products:[],keys:[],removed:[],next:null,routine:null}

    const themes=SkinPath26.themes
    const sources=care.filter(k=>!(k==='spots'&&changing)).map(k=>({k,products:themes[concerns[k].theme||'start'].products}))
    if(!sources.length)sources.push({k:null,products:themes.start.products})
    const byKind=new Map()
    for(const {k,products} of sources)for(const p of products){
      const old=byKind.get(p.kind)
      if(old){old.look.push(...p.look);if(k)old.for.push(k)}
      else byKind.set(p.kind,{kind:p.kind,pick:p.pick,use:p.use,look:[...p.look],for:k?[k]:[]})
    }
    const owned={洗顔料:'wash',保湿剤:'cream',日焼け止め:'sun'}
    const l=learn(items,skin),blocked=new Set([...l.ng,...(l.narrowed?l.suspects.map(s=>s.name):[])])
    const poor=new Set(poorly(a))
    const spot=k=>list(a[k+'W']).filter(x=>Object.hasOwn(places,x)).map(x=>places[x]).join('と')
    // A repeated suspect or a known name also changes what to look for on the pack.
    const firm=new Set([...l.ng,...l.suspects.filter(s=>s.bad>1).map(s=>s.name)])
    const noScent=has(a,'avoid','scent')||firm.has('香料'),noAlcohol=has(a,'avoid','alcohol')||firm.has('エタノール')||firm.has('無水エタノール')
    const products=[...byKind.values()].map(p=>{
      const extra=[]
      if(sensitive||noScent)extra.push('無香料')
      if(noAlcohol)extra.push('アルコールフリー')
      if(p.kind==='日焼け止め'&&has(a,'cond','out'))extra.push('UV耐水性')
      const why=[]
      if(p.for.length)why.push(p.for.map(k=>concerns[k].name).join('と')+'に')
      if(p.kind==='保湿剤'){
        const oily=care.includes('shine')||care.includes('acne'),dry=care.includes('dry')||a.feel==='tight'
        const light=a.tex==='light'||a.tex!=='rich'&&oily&&!dry
        p.pick=light?'ジェルや乳液など、軽い質感のもの':dry||a.tex==='rich'?'クリームなど、濃い質感のもの':p.pick
        if(!light)p.look=p.look.filter(x=>x!=='オイルフリー')
        if(light&&dry)why.push('軽い塗り心地が好みなので、乾く所だけ重ねる')
        if(!light&&oily)why.push(care.includes('acne')&&spot('acne')?'ニキビの出る'+spot('acne')+'は薄く、乾く所はしっかり':'額や鼻は薄く、頬はしっかり')
        else if(care.includes('dry')&&spot('dry'))why.push(spot('dry')+'に多めに')
        else if(a.feel==='part')why.push('頬に多めに')
      }
      if(extra.length)why.push('回答と記録から「'+extra.join('」「')+'」を優先')
      return {...p,look:[...new Set([...extra,...p.look])].slice(0,5),why,owned:has(a,'have',owned[p.kind]||'-')}
    })
    const wanted=[],add=(name,k,why,note='')=>{if(!wanted.some(x=>x.name===name))wanted.push({name,for:k,why,note})}
    for(const {k} of sources){
      if(k==='dry'){
        add('グリセリン',k,'水分を保つ成分');add('ヒアルロン酸Na',k,'水分を保つ成分')
        if(lv('dry')>1&&!care.includes('acne')&&!care.includes('shine'))add('ワセリン',k,'油膜で水分の蒸発を抑える成分','顔には薄く。ニキビができやすい人は避けます。')
      }
      if(k==='shine'){add('ナイアシンアミド',k,'皮脂に関する研究がある成分');add('グリセリン',k,'軽い保湿にも使われる成分')}
      if(k==='pores'){
        if(a.poresT==='plug')add('サリチル酸',k,'毛穴の詰まりに使われる成分','刺激や乾燥を感じたら中止します。')
        else add('レチノール',k,'毛穴の目立ちに使われる成分','夜だけ、少量から。刺激を感じたら中止します。')
      }
      if(k==='spots'){
        add('アスコルビン酸',k,'シミのケアに使われるビタミンC')
        if(a.spotsT!=='freckle')add('アゼライン酸',k,'シミのケアに使われる成分','ピリピリしたら中止します。')
      }
      if(k==='lines'){add('グリセリン',k,'水分を保つ成分');add('ヒアルロン酸Na',k,'水分を保つ成分')}
    }
    const removed=[],keys=wanted.filter(({name})=>{
      const reason=poor.has(name)?'以前合わなかったため':blocked.has(name)?'合わなかった成分の候補に入っているため':
        name==='レチノール'&&has(a,'cond','preg')?'妊娠中・授乳中は避けるため':
        stronger.includes(name)&&has(a,'cond','derm')?'治療中のため':
        stronger.includes(name)&&(sensitive||care.includes('red'))?'しみやすい・赤みがあるため':''
      if(reason)removed.push({name,reason})
      return !reason
    })
    return {stop,flags,tips,care,habits,triggers,notes:reflect(a,false),products,keys,removed,next:products.find(p=>!p.owned)||null,routine:routine(a,products,keys)}
  }

  // Morning and night on one page. Order: wash, treatment, moisturiser, sunscreen.
  function routine(a,products,keys){
    const short=a.time==='short'||a.goal==='less',item=(name,how,mark='')=>({name,how,mark})
    const find=kind=>products.find(p=>p.kind===kind),mark=p=>p?.owned?'手持ち':'次に探す'
    const wash=find('洗顔料'),cream=find('保湿剤'),sun=products.find(p=>p.kind.startsWith('日焼け止め')),med=find('薬用の化粧水・クリーム')
    const optional=[...(has(a,'have','lotion')&&!short?[item('化粧水','使っているものを。なくても困りません','手持ち')]:[]),...(has(a,'have','serum')&&!short?[item('美容液','使っているものを。しみる日は休みます','手持ち')]:[])]
    const drug=has(a,'cond','derm')?[item('処方された塗り薬','順番と量は、医師や薬剤師の指示に従います','治療')]:[]
    const moist=item(cream?cream.kind:'保湿剤',(cream?cream.pick+'。':'')+(med?'シミを防ぐ薬用のものに置き換えてもかまいません':'肌が少し湿っているうちに'),cream?mark(cream):has(a,'have','cream')?'手持ち':'次に探す')
    const extra=keys.find(k=>!['グリセリン','ワセリン','ヒアルロン酸Na'].includes(k.name))
    const washing=item(wash?wash.kind:'洗顔料','ぬるま湯で、こすらず',wash?mark(wash):has(a,'have','wash')?'手持ち':'次に探す')
    return {
      am:[a.feel==='tight'?item('ぬるま湯','洗顔料なしでもかまいません'):washing,...drug,...optional,moist,item('日焼け止め','外に出る前、最後に',sun?mark(sun):has(a,'have','sun')?'手持ち':'次に探す')],
      pm:[...(a.make==='no'?[]:[item('メイク・日焼け止めを落とす',a.make==='some'?'使った日だけ。製品の表示どおりに':'製品の表示どおりに。寝る前に必ず')]),washing,...drug,...optional,
        ...(extra&&!short?[item(extra.name+'の入ったもの','基本に慣れてから、1つだけ。少量から','試すなら')]:[]),moist]
    }
  }

  // ---- The fictional face. Answers become starting values for the drawing only.
  function toProfile(a){
    const care=picked(a),lv=k=>care.includes(k)?Number(a[k+'L'])||2:0,at=(k,v)=>v[lv(k)]
    let wet=at('dry',[58,42,28,12]),wetT=wet+10
    if(a.feel==='tight'){wet-=6;wetT-=10}
    if(a.feel==='part')wet-=6
    let oilT=at('shine',[44,62,78,94]),oil=a.shineT==='tzone'||!lv('shine')?30:oilT-12
    if(a.feel==='oily'){oilT+=6;oil+=6}
    const red=Math.min(90,at('red',[18,40,60,82])+(a.sting==='often'?6:0))
    const fit=n=>Math.max(0,Math.min(100,Math.round(n)))
    return [null,wet,oil,red,at('pores',[20,45,70,95]),at('acne',[0,24,52,88]),at('lines',[8,38,65,92]),wetT,oilT,red*.8].map((n,i)=>i?fit(n):null)
  }
  const modelled=['グリセリン','ワセリン','ナイアシンアミド','ヒアルロン酸Na']
  function forecast(a,result,engine){
    const use=result.keys.map(k=>k.name).filter(k=>modelled.includes(k))
    // Every suggestion includes a moisturiser, even when no name was singled out.
    const generic=!use.some(k=>k!=='ナイアシンアミド')
    const flags=[Number(generic||use.includes('グリセリン')),Number(use.includes('ワセリン')),Number(use.includes('ナイアシンアミド')),Number(use.includes('ヒアルロン酸Na'))]
    const profile=toProfile(a),plans=[[0,0,0,0],flags]
    // Trials do not support promising less redness from a moisturiser, so both
    // sides keep the redness chosen in the consultation.
    const run=(side,t)=>engine(side,t,false,profile,0,plans,[1,1],false,false).map(([h,o])=>[h,o,profile[t?9:3]])
    const cheek=[run(0,false),run(1,false)],tzone=[run(0,true),run(1,true)]
    // Fine lines follow dryness in the drawing. Deeper lines are left alone.
    const lines=(side,day)=>a.linesT==='always'?profile[6]:Math.round(profile[6]*(1-.4*Math.max(0,Math.min(1,(cheek[side][day][0]-profile[1])/45))))
    return {profile,cheek,tzone,lines,use,generic}
  }
  const watch={
    dry:['洗顔後のつっぱりや粉ふきが減ったか','季節が変わっても同じ量で足りるか','今の保湿剤を続けるか、質感を変えるか決める'],
    shine:['昼のテカリ方。同じ時間に見比べる','つっぱりが出ていないか','洗い方と保湿の量を見直す'],
    pores:['詰まりやざらつきが増えていないか','赤みや刺激が出ていないか','毛穴の形そのものは、この絵では変えていません'],
    acne:['増えていないか。4〜8週は様子を見る目安とされます','数が減らないなら皮膚科に相談する','あとの赤みや色は、薄くなるまで長くかかることがあります'],
    spots:['日焼け止めを毎日塗れているか','新しいシミが増えていないか','薄くなるまで6〜12か月、深いものは年単位とされます。90日で変わらなくても不思議ではありません'],
    lines:['乾いたときの目立ち方','目元にしみないか','深いシワは、保湿では変わりにくいものです'],
    red:['赤みが2週間以上続くなら皮膚科へ','赤くなる場面をメモする','落ち着いてから、次の1つを試す']
  }

  // ---- Pictures. The base is the app's own drawn model, never a visitor photo.
  const clear=()=>[null,62,22,12,12,0,0,64,24,10]
  const cheek={x:201,y:338},nose={x:301,y:318},eye={x:186,y:268},brow={x:302,y:146},chin={x:301,y:452}
  function scene(id,v){
    if(id.endsWith('W'))return {profile:clear(),day:0,point:{brow,nose,cheek,chin,eye}[v],scale:3,marks:null}
    if(id.endsWith('L')&&v==='0')return {profile:clear(),day:0,point:{shine:brow,pores:nose,lines:eye}[id.slice(0,-1)]||cheek,scale:{shine:3.2,pores:5.4,lines:5}[id.slice(0,-1)]||4.6,marks:null}
    const p=clear(),k=id==='care'?v:id.slice(0,-1),n=id==='care'?2:Number(v)-1
    if(id==='care'||id.endsWith('L')){
      const s={profile:p,day:0,point:cheek,scale:4.6,marks:null}
      if(k==='dry'){p[1]=[44,24,4][n];s.marks=['flake',n+1]}
      if(k==='shine'){p[2]=p[8]=[52,76,100][n];s.point=brow;s.scale=3.2;s.marks=['gloss',n+1]}
      if(k==='pores'){p[4]=[45,72,100][n];s.point=nose;s.scale=5.4;s.marks=['open',n+1]}
      if(k==='red'){p[3]=[42,68,100][n];s.marks=['flush',n+1]}
      if(k==='acne'){s.marks=['red',[2,5,9][n]]}
      if(k==='spots'){s.marks=['freckle',[7,16,30][n]]}
      if(k==='lines'){p[6]=[45,72,100][n];s.point=eye;s.scale=5;s.marks=['crease',n+1]}
      return s
    }
    return {profile:p,day:0,point:id==='poresT'?nose:cheek,scale:id==='poresT'?7:5,marks:[v,id==='poresT'?3:id==='acneT'?4:v==='freckle'?22:3]}
  }
  const seats=[[.5,.47],[.3,.35],[.7,.6],[.36,.68],[.68,.3],[.2,.55],[.55,.78],[.82,.45],[.45,.2],[.17,.22],[.85,.77],[.27,.85],[.62,.45],[.4,.52],[.76,.17],[.12,.72],[.9,.3],[.55,.32],[.33,.2],[.48,.64],[.7,.86],[.23,.44],[.6,.12],[.8,.62],[.1,.4],[.42,.9],[.92,.6],[.35,.08],[.63,.7],[.25,.67]]
  function dab(c,x,y,rx,ry,color,alpha,hard=0){
    c.save();c.translate(x,y);c.scale(rx,ry)
    const g=c.createRadialGradient(0,0,hard,0,0,1)
    g.addColorStop(0,'rgba('+color+','+alpha+')');g.addColorStop(1,'rgba('+color+',0)')
    c.fillStyle=g;c.fillRect(-1,-1,2,2);c.restore()
  }
  function overlay(canvas,[kind,n]){
    const c=canvas.getContext('2d'),W=canvas.width,u=W/100
    c.save();c.setTransform(1,0,0,1,0,0)
    const some=seats.slice(0,n).map(([x,y],i)=>[x*W,y*W,.8+(i*7%5)/10])
    if(kind==='flake'){
      dab(c,W*.5,W*.5,W*.6,W*.5,'214,186,170',.12*n,.2)
      // Lifted scales: a ragged pale edge over a faint shadow.
      seats.slice(0,n*10).forEach(([x,y],i)=>{
        const X=x*W,Y=y*W,r=u*(1.5+(i%4)*.55+n*.5),points=9
        dab(c,X+r*.25,Y+r*.5,r*1.3,r*.9,'140,78,58',.1+.09*n)
        c.fillStyle='rgba(255,247,236,'+(.2+.16*n)+')';c.beginPath()
        for(let j=0;j<points;j++){
          const t=j/points*6.283+i,q=r*(.55+((i*5+j*7)%6)/9)
          c.lineTo(X+Math.cos(t)*q*1.3,Y+Math.sin(t)*q*.75)
        }
        c.closePath();c.fill()
      })
    }
    if(kind==='gloss'){dab(c,W*.46,W*.42,W*(.2+.1*n),W*(.1+.05*n),'255,253,244',.2+.18*n);dab(c,W*.62,W*.6,W*.16,W*.08,'255,253,244',.1+.12*n)}
    if(kind==='flush')dab(c,W*.5,W*.5,W*.55,W*.5,'205,62,52',.1+.1*n,.1)
    if(kind==='crease')for(let i=0;i<n+1;i++){
      // Fine folds fanning out from the outer corner, fading at both ends.
      const x=W*(.45-(i%2)*.03),y=W*(.47+i*.035),X=W*(.2-.03*n+(i%2)*.05),Y=W*(.42+i*.1)
      for(const [off,color,a] of [[u*.8,'255,236,220',.22],[0,'116,62,44',.2+.13*n]]){
        const g=c.createLinearGradient(x,y,X,Y)
        g.addColorStop(0,'rgba('+color+',0)');g.addColorStop(.35,'rgba('+color+','+a+')');g.addColorStop(1,'rgba('+color+',0)')
        c.strokeStyle=g;c.lineWidth=u*(.55+.22*n);c.lineCap='round';c.beginPath()
        c.moveTo(x,y+off);c.quadraticCurveTo((x+X)/2,(y+Y)/2+u*(3+i)+off,X,Y+off);c.stroke()
      }
    }
    if(['plug','open','droop'].includes(kind))seats.slice(0,n*10).forEach(([x,y],i)=>{
      const X=x*W,Y=y*W,r=u*(kind==='plug'?1.15:1.5)*(.75+(i%4)*.12)*(.6+n*.16)
      if(kind==='plug')dab(c,X,Y,r,r,'48,30,24',.85,.35)
      else{dab(c,X,Y,r,kind==='droop'?r*2.3:r,'105,54,40',.6,.3);dab(c,X,Y+r*(kind==='droop'?2.1:1.1),r,r*.6,'255,232,212',.5)}
    })
    if(kind==='white')seats.slice(0,12).forEach(([x,y],i)=>{const X=x*W,Y=y*W;dab(c,X,Y,u*3,u*3,'196,110,84',.3);i%3?dab(c,X,Y,u*1.7,u*1.7,'255,246,226',.95,.35):dab(c,X,Y,u*1.2,u*1.2,'50,32,26',.85,.4)})
    if(['red','pus','deep'].includes(kind))some.slice(0,kind==='deep'?2:n).forEach(([x,y,s])=>{
      const r=u*s*(kind==='deep'?13:5.2)
      dab(c,x,y,r*2,r*2,'196,52,44',.45);dab(c,x,y+r*.3,r*1.15,r*1.1,'150,38,34',kind==='deep'?.5:.6);dab(c,x,y,r,r,'222,92,76',.8,.2)
      if(kind==='pus')dab(c,x,y,r*.55,r*.55,'255,244,206',.98,.5)
      else dab(c,x-r*.3,y-r*.4,r*.35,r*.3,'255,238,226',.6)
    })
    if(kind==='freckle')some.forEach(([x,y,s],i)=>dab(c,x,y,u*1.9*s,u*1.6*s,'134,82,48',.45+(i%3)*.1,.3))
    if(kind==='clear')some.slice(0,2).forEach(([x,y,s])=>dab(c,x,y,u*9*s,u*7.5*s,'132,80,48',.62,.72))
    if(kind==='haze'){dab(c,W*.5,W*.48,W*.44,W*.3,'140,92,62',.5,.15);dab(c,W*.36,W*.58,W*.22,W*.16,'140,92,62',.25)}
    if(kind==='scar')seats.slice(0,6).forEach(([x,y],i)=>dab(c,x*W,y*W,u*4,u*3.6,i%2?'166,70,62':'138,82,56',.5,.3))
    c.restore()
  }
  // Marks chosen in the consultation, placed on the whole face and left unchanged.
  function faceMarks(canvas,a,{point=null,scale=4}={}){
    if(!picked(a).includes('spots'))return
    const c=canvas.getContext('2d'),u=canvas.width/600,n=[0,8,16,28][Number(a.spotsL)||2]
    const m=point?u*scale:u,W=canvas.width
    c.save();c.setTransform(m,0,0,m,point?W/2-m*point.x:0,point?W/2-m*point.y:0)
    for(const side of [201,401])seats.slice(0,n).forEach(([x,y],i)=>{
      const X=side+(x-.5)*92,Y=334+(y-.5)*62
      if(a.spotsT==='haze'){if(i<1)dab(c,side,332,48,26,'140,92,62',.16+.09*(Number(a.spotsL)||2),.2)}
      else if(a.spotsT==='clear'){if(i<(Number(a.spotsL)||2))dab(c,X,Y,8,6.5,'132,80,48',.6,.6)}
      else dab(c,X,Y,2.6,2.2,a.spotsT==='scar'?'158,72,60':'134,82,48',.62,.3)
    })
    c.restore()
  }

  function create({btn,icon,esc,bottle,state,items,engine,paint,voice=()=>''}){
    const fresh=()=>({answers:{},verdicts:{},ng:[]})
    const skin=()=>state().skin||fresh()
    const edit=change=>{const s=state();s.skin=s.skin||fresh();change(s.skin)}
    const answers=()=>skin().answers
    const result=()=>read(answers(),items(),skin())
    // walk: every question. gaps: only unanswered ones. one: a single correction.
    let at=0,mode='walk',day=90,zone=0
    const steps=()=>flow(answers())
    const has_=()=>done(answers())
    function start(again=false){
      const first=steps().findIndex(id=>answers()[id]===undefined)
      at=again||first<0?0:first
      mode=again||first<1?'walk':'gaps'
    }
    function jump(id){const i=steps().indexOf(id);if(i<0)return false;at=i;mode='one';return true}
    function choose(v){
      const id=steps()[at],q=questions[id],before=answers()
      const next=answer(before,id,v)
      if(next===before)return q.max?'full':'same'
      edit(s=>s.answers=next)
      if(q.multi)return 'stay'
      const step=forward()
      return id==='past'&&['one','many'].includes(v)&&step==='next'?'offer':step
    }
    function forward(){
      const gap=steps().findIndex((id,i)=>answers()[id]===undefined&&(mode==='one'||i>at))
      if(mode==='one'){
        // Changing the concerns opens new questions; anything else returns at once.
        if(steps()[at]!=='care'||gap<0)return 'done'
        at=gap;mode='gaps';return 'next'
      }
      if(mode==='gaps'){if(gap<0)return 'done';at=gap;return 'next'}
      if(at>=steps().length-1)return 'done'
      at++;return 'next'
    }
    const backward=()=>at>0?(at--,mode='walk',true):false
    const placeText=k=>list(answers()[k+'W']).map(x=>places[x]).filter(Boolean).join('・')
    const canvas=(id,v)=>`<canvas width="300" height="300" data-scene="${id}" data-v="${v}" aria-hidden="true"></canvas>`
    function ask(){
      const all=steps(),id=all[at],q=questions[id],now=list(answers()[id]),must=['now','care'].includes(id)
      const top=concerns[picked(answers())[0]]?.name,title=id==='since'&&top?'「'+top+'」が気になり始めたのは？':id==='tried'&&top?'「'+top+'」のために、試したことは？':q.q
      const order=v=>q.max&&now.includes(v)?'<i class="rank27">'+(now.indexOf(v)+1)+'</i>':''
      const ch=chapterOf(id),opening=ch>0&&id===chapters[ch][1][0]
      const heard=!opening?'':ch===1?picked(answers()).map(k=>concerns[k].name+(placeText(k)?'（'+placeText(k)+'）':'')).join('、')+'ですね。次に、悪くなるきっかけと普段の習慣を教えてください。':'ありがとうございます。最後に、合うもの・合わないものを確かめます。'
      return `<div class="ask27"><p class="chapter28"><b>${ch+1} / 3　${chapters[ch][0]}</b></p>${heard?'<p class="heard28">'+heard+'</p>':''}<div class="bar27"><progress max="${all.length}" value="${at+1}" aria-label="質問の進み具合"></progress><span>${picked(answers()).length?at+1+' / '+all.length:at+1+'問目'}</span></div>
        <h3 tabindex="-1">${title}</h3>${q.note?'<p class="meta">'+q.note+'</p>':''}
        <div class="${q.pic?'pics27':'opts27'}" role="group" aria-label="${title}">${q.o.map(([v,label])=>
          btn('ans27',(q.pic?canvas(id,v):'')+'<span>'+label+'</span>'+order(v),q.pic?'pic27':'opt27',v,'aria-pressed="'+now.includes(v)+'"')).join('')}</div>
        ${q.pic?'<p class="meta">絵は架空の肌です。近いものを選ぶための目安で、診断ではありません。</p>':''}
        ${q.multi?btn('next27',mode==='one'?'決定':'次へ','main24 full','',now.length||!must?'':'disabled'):''}
        <div class="line24">${at&&mode!=='one'?btn('prev27','前の質問','link24'):'<span></span>'}${!must&&!q.multi?btn('next27',mode==='one'?'変えずに戻る':now.length?'次の質問':'わからない・とばす','link24'):''}</div></div>`
    }
    const left=()=>steps().filter(id=>answers()[id]===undefined).length
    function home(){
      const l=learn(items(),skin()),any=l.rated.length||l.ng.length
      return `<div class="home27">
        <button type="button" class="big27" data-do="${has_()?'karte27':'ask27'}"><span><b>${has_()?'あなたの肌カルテを見る':'肌の相談をはじめる'}</b><small>${has_()?'おすすめと、90日の変化のイメージ':'絵を選びながら、じっくり聞きます。5〜6分ほど'}</small></span>${icon('drop',30)}</button>
        ${has_()?btn('again27','答え直す','link24 full'):''}
        ${has_()&&left()?btn('ask27','まだ答えていない質問が'+left()+'問あります','link24 full'):''}
        <button type="button" class="second27" data-do="shop29"><span><b>買う前チェック</b><small>成分表を撮って、候補になるか確かめる</small></span>${icon('camera',26)}</button>
        <button type="button" class="second27" data-do="learn27"><span><b>合う成分・合わない成分</b><small>${any?'評価したもの '+l.rated.length+'本　／　疑わしい候補 '+(l.suspects.length+l.ng.length)+'種':'使ったコスメを登録して、合わない成分を絞り込む'}</small></span>${icon('compare',26)}</button></div>`
    }
    const summary=k=>{
      const a=answers(),level=labelOf(k+'L',a[k+'L']),kind=labelOf(k+'T',a[k+'T'])
      return concerns[k].name+(level||kind?'<small>'+[level,kind,placeText(k)].filter(Boolean).join('・')+'</small>':'')
    }
    function karte(){
      const r=result(),l=learn(items(),skin())
      const head=`<div class="opening26 ${r.stop?'gentle26':''}"><div><span>あなたの肌カルテ</span></div>
        <ol class="care27">${r.care.map(k=>'<li>'+summary(k)+'</li>').join('')}</ol>${answers().since?'<p class="meta">いちばん気になる悩みは「'+labelOf('since',answers().since)+'」から</p>':''}</div>
        ${r.flags.length?'<div class="flags27"><b>先に確認してください</b>'+r.flags.map(f=>'<p>'+f+'</p>').join('')+'</div>':''}`
      const learnCard=btn('learn27','<span><b>合わなかった成分を絞り込む</b><small>'+(l.rated.length?'評価したもの '+l.rated.length+'本':'今まで使ったものを登録すると、おすすめから外せます')+'</small></span><span aria-hidden="true">›</span>','see26')
      const shopCard=btn('shop29','<span><b>買う前に、商品を確かめる</b><small>成分表を撮ると、このカルテと照らし合わせます</small></span><span aria-hidden="true">›</span>','see26')
      const tips=r.tips.length?'<div class="use26"><h3>今日から見直せること</h3><ul class="tips27">'+r.tips.map(t=>'<li>'+t+'</li>').join('')+'</ul></div>':''
      const review='<details class="more27 review28"><summary>答えの一覧を見る・1問だけ直す</summary>'+steps().map(id=>{
        const now=list(answers()[id]).map(v=>labelOf(id,v)).filter(Boolean).join('、')
        return '<div class="row28"><span><small>'+questions[id].q+'</small><br>'+(now||'未回答')+'</span>'+btn('fix28','直す','link24',id,'aria-label="'+questions[id].q+'を直す"')+'</div>'}).join('')+'</details>'
      const foot=`<p class="guard26">回答をもとにした一般的な案内です。診断や効果の保証ではありません。合わないと感じたら使用をやめてください。</p>
        <details class="refs26"><summary>参考にした資料</summary>${refs(r)}</details>${review}${btn('again27','最初から答え直す','link24 full')}${btn('forget27','相談の回答を消す','danger24 full')}${voice('この提案はどうでしたか？')}`
      const line=n=>'<li><small>'+n.from+'</small><span>'+n.to+'</span></li>'
      const notes=r.notes.length?'<div class="use26 notes28"><h3>あなたの答えから</h3><ul>'+r.notes.slice(0,5).map(line).join('')+'</ul>'+(r.notes.length>5?'<details class="more27"><summary>ほかに反映したこと　'+(r.notes.length-5)+'件</summary><ul>'+r.notes.slice(5).map(line).join('')+'</ul></details>':'')+'</div>':''
      const habits=r.habits.length?'<div class="use26"><h3>やめること・代わりにすること</h3><p class="meta">買い足さなくても、今日から変えられます。</p>'+r.habits.map(k=>{const h=SkinProof.habits[k];return `<div class="item26 habit28"><p class="no28">${h.stop}</p><p class="yes28">${h.todo}</p><p class="how26">${h.why}</p>${SkinProof.fold(h.papers,h.refs)}</div>`}).join('')+'</div>':''
      const triggers=r.triggers.length?'<div class="use26"><h3>きっかけへの備え</h3>'+r.triggers.map(k=>{const t=SkinProof.triggers[k];return `<div class="item26"><p class="itemHead27"><b>${t.label}</b></p><p class="how26">${t.todo}</p>${SkinProof.fold(t.papers,t.refs)}</div>`}).join('')+'</div>':''
      const steps_=l=>'<ol class="steps28">'+l.map(s=>'<li><span><b>'+esc(s.name)+'</b><small>'+esc(s.how)+'</small></span>'+(s.mark?'<i class="'+(s.mark==='手持ち'?'have28':'')+'">'+s.mark+'</i>':'')+'</li>').join('')+'</ol>'
      const daily=r.routine?'<div class="use26 daily28"><h3>朝と夜の手順</h3><div class="ampm28"><div><h4>朝</h4>'+steps_(r.routine.am)+'</div><div><h4>夜</h4>'+steps_(r.routine.pm)+'</div></div>'+SkinProof.fold([],['order','simple'],'順番の根拠')+'</div>':''
      const diaryCard=btn('diary28','<span><b>'+(skin().plan?'肌の記録を見る':'肌の記録をはじめる')+'</b><small>30・60・90日に同じ絵で答えて、変化を見比べる</small></span><span aria-hidden="true">›</span>','see26')
      if(r.stop)return `<div class="guidePath26">${head}<div class="use26"><h3>いまは、足すより休ませる</h3>
        <ul class="tips27"><li>症状が出てから使い始めたものをやめる</li><li>使った商品の容器と、症状が出た日を残しておく</li>${has(answers(),'cond','out')?'<li>日差しは、帽子や日傘でよける</li>':''}</ul></div>
        <p>落ち着いてから答え直すと、使うものの案内が出ます。</p>${notes}${habits}${triggers}${diaryCard}${learnCard}${foot}</div>`
      return `<div class="guidePath26">${head}
        <div class="next26"><small>次の一歩</small>${r.next?`<b>次に探すなら、${r.next.kind}</b><p>${r.next.pick}。表示は「${r.next.look.slice(0,3).join('」「')}」が手がかりです。</p>`:'<b>買い足さなくて大丈夫です</b><p>基本のものはそろっています。下の使い方と成分を、手持ちの表示と見比べてみましょう。</p>'}
          ${btn('memo27',icon('note',18)+'買い物メモをコピー','minor full')}</div>
        ${shopCard}
        ${notes}${daily}${habits}${triggers}${diaryCard}
        ${btn('change27','<span><b>90日の変化のイメージ</b><small>おすすめを続けた場合を、架空の肌で見る</small></span><span aria-hidden="true">›</span>','see26')}
        <div class="use26"><h3>あなたに合わせた使うもの</h3>${r.products.map((p,i)=>`<div class="item26 ${p.owned?'owned27':''}"><p class="itemHead27"><b>${i+1}. ${p.kind}</b>${p.owned?'<small>使っている</small>':''}</p>
          <p>${p.pick}</p><p class="look26" aria-label="探す表示">${p.look.map(x=>'<span>'+x+'</span>').join('')}</p>
          ${p.why.length?'<p class="how26">'+p.why.join('。')+'。</p>':''}<p class="how26">${p.use}</p>${SkinProof.fold([...(SkinProof.kinds[p.kind]||[]),...(p.look.includes('無香料')&&i===0?['fragrance']:[])])}</div>`).join('')}</div>
        <div class="use26"><h3>成分表で探す名前</h3>${r.keys.length?'<p class="meta">全部そろえる必要はありません。試すのは一度に1つだけにします。</p>'+r.keys.slice(0,3).map(keyRow).join('')+(r.keys.length>3?'<details class="more27"><summary>ほかの候補　'+(r.keys.length-3)+'種</summary>'+r.keys.slice(3).map(keyRow).join('')+'</details>':''):'<p>今回は、成分名よりも上の表示を手がかりにしてください。</p>'}
          ${r.removed.length?'<p class="removed27"><b>候補から外したもの</b>'+r.removed.map(x=>esc(x.name)+'（'+x.reason+'）').join('、')+'</p>':''}</div>
        ${tips}${learnCard}${foot}</div>`
    }
    const keyRow=k=>`<div class="key27">${btn('info',esc(k.name),'chip',k.name)}<p>${concerns[k.for].name}に。${k.why}。${k.note}</p>${SkinProof.fold(SkinProof.forName(k.name))}</div>`
    function refs(r){
      const themes=SkinPath26.themes
      const keys=new Set(r.care.flatMap(k=>themes[concerns[k].theme||'sensitive'].refs))
      return [...keys].map(k=>`<a rel="noopener noreferrer" target="_blank" href="${esc(SkinPath26.sources[k][1])}">${SkinPath26.sources[k][0]} <span aria-hidden="true">↗</span></a>`).join('')
    }
    function memo(){
      const r=result()
      return ['【買い物メモ】'+r.care.map(k=>concerns[k].name).join('・'),
        ...r.products.filter(p=>!p.owned).map(p=>'□ '+p.kind+'：'+p.pick+'\n　表示　'+p.look.join('、')),
        ...(['low','mid','high'].includes(answers().cost)?['予算の目安　1本 '+labelOf('cost',answers().cost)]:[]),
        ...(r.keys.length?['成分名の例　'+r.keys.map(k=>k.name).join('、')]:[]),
        ...avoidLine()].join('\n')
    }
    function avoidLine(){
      const l=learn(items(),skin()),bad=[...l.ng,...poorly(answers()),...l.suspects.filter(s=>s.bad>1).map(s=>s.name)]
      if(has(answers(),'cond','preg'))bad.push('レチノール')
      if(has(answers(),'avoid','scent'))bad.push('香料')
      if(has(answers(),'avoid','alcohol'))bad.push('エタノール')
      return bad.length?['避けたい成分　'+[...new Set(bad)].join('、')]:[]
    }
    function change(){
      const r=result(),f=forecast(answers(),r,engine)
      return `<div class="guidePath26 change27"><p>左は何も足さない場合、右はおすすめのケアを続けた場合です。</p>
        <div class="days27" role="group" aria-label="見る日">${[0,30,60,90].map(d=>btn('day27',d?d+'日後':'いま','',d,'aria-pressed="'+(d===day)+'"')).join('')}</div>
        <div class="duo27">${['何も足さない','おすすめを続ける'].map((t,i)=>'<figure><canvas width="600" height="600" id="face27-'+i+'" aria-hidden="true"></canvas><figcaption>'+t+'</figcaption></figure>').join('')}</div>
        <div class="zone27" role="group" aria-label="見る場所">${['顔全体','頬','額','目元'].map((t,i)=>btn('zone27',t,'',i,'aria-pressed="'+(i===zone)+'"')).join('')}</div>
        <div id="gauge27" role="status"></div>
        <div class="flags27 calm27"><b>この絵の読み方</b><p>架空の肌に、${f.use.length?f.use.map(esc).join('・'):'保湿成分'}を使ったときの独自の計算です。あなたの肌の未来や、効果の大きさを予測するものではありません。</p>
          <p>シミ、毛穴の形、吹き出物の数、赤みは、ケアの有無で変えていません。化粧品でどう変わるかを、成分名から計算できないためです。</p></div>
        <div class="use26"><h3>自分の肌で見ること</h3>${r.care.map(k=>`<div class="item26"><p class="itemHead27"><b>${concerns[k].name}</b></p><dl class="watch27">${[30,60,90].map((d,i)=>'<dt>'+d+'日</dt><dd>'+watch[k][i]+'</dd>').join('')}</dl></div>`).join('')}</div>
        <p class="meta">同じ場所、同じ明るさで写真を撮っておくと見比べやすくなります。</p></div>`
    }
    function drawChange(root){
      const duo=[0,1].map(i=>root.querySelector('#face27-'+i))
      if(!duo[0])return
      const a=answers(),f=forecast(a,result(),engine)
      duo.forEach((c,i)=>{
        const p=f.profile.slice();p[6]=f.lines(i,day)
        const view=[{},{point:cheek,scale:4},{point:brow,scale:3.4},{point:eye,scale:4.4}][zone]
        paint(c,f.cheek[i][day],day,[-1,0,2,-1][zone],p,f.tzone[i][day],view)
        faceMarks(c,a,view)
      })
      const rows=(zone===2?f.tzone:f.cheek),[x,y]=[rows[0][day],rows[1][day]]
      root.querySelector('#gauge27').innerHTML='<p class="meta">'+(zone===2?'額・鼻':'頬・あご')+'　'+(day?day+'日後':'いま')+'　（絵の濃さの目安）</p>'+['うるおい','ツヤ・テカリ'].map((n,i)=>
        `<div class="row27"><b>${n}</b><span><i style="width:${x[i]}%"></i></span><span class="to27"><i style="width:${y[i]}%"></i></span></div>`).join('')
    }
    function paintAll(root){
      root.querySelectorAll('canvas[data-scene]').forEach(c=>{
        const s=scene(c.dataset.scene,c.dataset.v),p=s.profile
        paint(c,p.slice(1,4),s.day,1,p,p.slice(7),{point:s.point,scale:s.scale})
        if(s.marks)overlay(c,s.marks)
      })
      drawChange(root)
    }
    function setDay(root,d){day=d;root.querySelectorAll('[data-do=day27]').forEach(b=>b.setAttribute('aria-pressed',Number(b.dataset.value)===day));drawChange(root)}
    function setZone(root,z){zone=z;root.querySelectorAll('[data-do=zone27]').forEach(b=>b.setAttribute('aria-pressed',Number(b.dataset.value)===zone));drawChange(root)}

    const verdictText=id=>{
      const v=skin().verdicts[id]
      return v?verdictNames[v.v]+(v.r.length?'（'+v.r.map(r=>reactions.find(([k])=>k===r)[1]).join('、')+'）':''):'まだ評価していません'
    }
    function clueCard(){
      const c=clue(items(),skin()),say={
        rate:c.idle&&['次は「'+esc(c.idle.title)+'」を評価しましょう','使ったことがあり、問題がなければ、候補が'+c.left+'種から'+(c.left-c.idle.cut)+'種に減ります。'],
        ok:['次は、問題なく使えているものを1本','合わなかったものと似た種類だと、候補が減りやすくなります。'],
        more:['もう1本で、さらに絞れます','問題なく使えているもの、またはほかに合わなかったものを登録してください。'],
        done:['候補が'+c.left+'種まで絞れました','成分名を控えておくと、買うときや皮膚科で相談するときに役立ちます。']}[c.step]
      return say?`<div class="clue29">${c.start>c.left?'<p class="count29"><span>'+c.start+'種</span><i aria-hidden="true">→</i><b>'+c.left+'種</b></p>':'<p class="count29"><b>候補 '+c.left+'種</b></p>'}<p><b>${say[0]}</b><br>${say[1]}</p>${c.idle?btn('rate27','評価する','minor full',c.idle.id):''}</div>`:''
    }
    function learnView(){
      const l=learn(items(),skin()),chips=(rows,css,num)=>rows.map(x=>btn('info',esc(x.name)+(num?'<small>'+num(x)+'</small>':''),'chip '+css,x.name)).join('')
      const lead=!l.rated.length?'合わなかったものと、問題なく使えたものを登録してください。両方の成分を見比べて、疑わしいものを絞ります。':
        !l.bad.length?'合わなかったものを1本登録すると、絞り込みが始まります。':
        !l.narrowed?'1本だけでは、どの成分か絞れません。問題なく使えたものを足すと、候補が減ります。':
        l.suspects.length?'合わなかったものにだけ入っていた成分です。まだ「疑い」の段階です。':'登録した範囲では、特定の成分に絞れませんでした。配合量や使い方、体調が関係することもあります。'
      const strong=l.suspects.filter(s=>s.bad>1),weak=l.suspects.filter(s=>s.bad===1)
      return `<div class="guidePath26"><div class="opening26"><h3>合う成分・合わない成分</h3><p>${lead}</p></div>
        ${clueCard()}
        <div class="hPair past29">${btn('past29',icon('plus',18)+'合わなかった','main24','bad')}${btn('past29',icon('plus',18)+'問題なく使えた','minor','ok')}</div>
        <p class="meta">どちらかを押して、成分表を登録します。今は使っていないものでもかまいません。手元にないときは、商品ページの「全成分」をコピーして貼り付けられます。</p>
        ${l.bad.some(x=>x.r.some(r=>['red','itch','sting'].includes(r)))?'<p class="flags27">赤みやかゆみが出たものは、確かめるために塗り直さないでください。原因を知りたいときは皮膚科で検査を相談できます。</p>':''}
        ${strong.length?'<h3>疑わしい候補</h3><p class="meta">合わなかった2本以上に共通し、問題なく使えたものには入っていません。</p><div class="tagList">'+chips(strong,'lost',x=>x.bad+'本に共通')+'</div>':''}
        ${weak.length?`<details class="more27" ${strong.length?'':'open'}><summary>${strong.length?'ほかに可能性があるもの':'可能性があるもの'}　${weak.length}種</summary><p class="meta">合わなかった1本にだけ入っていました。登録が増えると絞れます。</p><div class="tagList">${chips(weak,'lost')}</div></details>`:''}
        ${l.suited.length?'<h3>合ったものに入っていた成分</h3><p class="meta">この成分のおかげとは限りませんが、次に選ぶときの手がかりになります。</p><div class="tagList">'+chips(l.suited.slice(0,16),'',x=>x.good>1?x.good+'本':'')+'</div>':''}
        ${l.cleared.length?`<details class="more27"><summary>可能性が下がったもの　${l.cleared.length}種</summary><p class="meta">合わなかったものにも、問題なく使えたものにも入っていました。</p><div class="tagList">${chips(l.cleared,'common')}</div></details>`:''}
        ${l.omitted?'<p class="pending25">照合できなかった成分名が'+l.omitted+'件あります。その中に原因がある場合は、ここに出ません。</p>':''}
        <h3>成分名がわかっている場合</h3><p class="meta">医師に言われたものや、自分で合わないとわかっている成分を入れてください。</p>
        <input type="search" id="ng27" autocomplete="off" aria-label="合わない成分を探す" placeholder="例　エタノール、レチノール"><div class="tagList" id="ngMatch27"></div>
        <div class="tagList">${l.ng.map(k=>btn('unng27',esc(k)+' <span aria-hidden="true">×</span>','chip lost',k,'aria-label="'+esc(k)+'を外す"')).join('')}</div>
        <h3>登録したもの　${items().length}本</h3>
        <div class="rowStack">${items().map(b=>btn('rate27',bottle(b.kind,b.tone)+'<span><b>'+esc(b.title)+'</b><small>'+verdictText(b.id)+'</small></span>'+icon('pen',18),'bottleRow',b.id)).join('')||'<p class="meta">まだありません。</p>'}</div>
        <p class="guard26">成分名の重なりだけを見ています。配合量、組み合わせ、体調はわかりません。アレルギーの判定には使えません。</p></div>`
    }
    function rateSheet(id){
      const v=skin().verdicts[id]||{v:'',r:[]}
      return `<p>使ってみて、どうでしたか？</p><div class="rate27">${Object.entries(verdictNames).map(([k,n])=>btn('verdict27',n,'opt27',id+' '+k,'aria-pressed="'+(v.v===k)+'"')).join('')}</div>
        ${v.v==='bad'?'<p><b>何が起きましたか？</b>（いくつでも）</p><div class="tagList">'+reactions.map(([k,n])=>btn('react27',n,'chip react27',id+' '+k,'aria-pressed="'+v.r.includes(k)+'"')).join('')+'</div><p class="meta">乾き・ベタつき・変化なしだけの場合は、刺激の候補には数えません。</p>':''}
        ${btn('rated27',v.v?'決定':'あとで評価する','main24 full')}`
    }
    function setVerdict(id,v){edit(s=>{if(v==='bad'||s.verdicts[id]?.v!==v)s.verdicts[id]={v,r:v==='bad'?s.verdicts[id]?.r||[]:[]};else delete s.verdicts[id]})}
    function react(id,r){edit(s=>{const x=s.verdicts[id];if(x)x.r=x.r.includes(r)?x.r.filter(k=>k!==r):[...x.r,r]})}
    // Shown next to any product the visitor is considering.
    function notice(keys){
      const r=risk(keys,items(),skin()),line=(t,a)=>a.length?'<p>'+t+'　<b>'+a.map(esc).join('、')+'</b></p>':''
      const text=line('合わないと登録した成分',r.ng)+line('合わなかった複数の商品に共通する成分',r.repeat)+line('避けたいもの',r.wish)+(r.maybe.length?'<p>合わなかった1本にも入っていた成分　'+r.maybe.length+'種（'+r.maybe.slice(0,3).map(esc).join('、')+(r.maybe.length>3?' ほか':'')+'）</p>':'')
      return text?'<div class="flags27"><b>あなたの記録と重なる成分があります</b>'+text+'<p class="meta">必ず合わないという意味ではありません。</p></div>':''
    }
    return {result,jump,home,ask,karte,change,learnView,rateSheet,notice,memo,start,choose,forward,backward,setVerdict,react,setDay,setZone,paintAll,done:has_,
      addNg:k=>edit(s=>{if(!s.ng.includes(k)&&s.ng.length<30)s.ng.push(k)}),dropNg:k=>edit(s=>s.ng=s.ng.filter(x=>x!==k)),
      forget:()=>{edit(s=>{s.answers={};delete s.plan;delete s.log});at=0},sync:()=>{at=Math.min(at,steps().length-1)}}
  }
  return {places,concerns,questions,reactions,verdictNames,flow,answer,done,learn,clue,risk,read,toProfile,forecast,scene,create}
})()
