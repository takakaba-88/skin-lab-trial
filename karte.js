'use strict'
// The consultation: picture questions, what suited or did not, a suggestion and
// a 90-day picture. Everything here is a fixed rule over the visitor's own
// answers. It never names a disease, a cause or a chance of improvement.
const SkinKarte=(()=>{
  const none=['none','どれもない']
  const levels=[['1','少し'],['2','気になる'],['3','かなり気になる']]
  // Everybody has to find an answer that is true. Where the lines cannot name every case, the last
  // one says so (pass): it settles the question, and nothing is read from it.
  const UNLIKE='この中にない・わからない'
  const concerns={
    dry:{name:'乾燥・つっぱり',theme:'dry',detail:{q:'いちばん近い乾き方は？',o:[['wash','洗顔のすぐあと'],['noon','昼から夕方'],['winter','冬や季節の変わり目'],['flake','粉をふく、皮がむける'],['always','いつも・決まっていない']]}},
    shine:{name:'テカリ・ベタつき',theme:'shine',detail:{q:'テカリ方は、どれに近い？',o:[['tzone','額・鼻・あごなど、一部だけ'],['all','顔全体'],['inner','テカるのに、つっぱる所もある']]}},
    pores:{name:'毛穴の目立ち',theme:'pores',detail:{q:'いちばん近い見え方は？',pic:true,pass:UNLIKE,o:[['plug','黒い点、白い角栓、ざらつき'],['open','丸く開いている'],['droop','縦に長い']]}},
    acne:{name:'ニキビ・吹き出物',theme:'acne',detail:{q:'いちばん多いのは、どれ？',note:'深くて痛いものが1つでもあれば、それを選んでください。',pic:true,pass:UNLIKE,o:[['white','白や黒の小さな粒'],['red','赤いふくらみ'],['pus','中心が白っぽい'],['deep','深くて痛い']]}},
    mark:{name:'ニキビ跡',theme:null,detail:{q:'いちばん気になる跡は、どれ？',pic:true,pass:UNLIKE,o:[['rosy','赤い、赤黒い'],['brown','茶色い'],['dent','へこんでいる'],['raise','盛り上がっている']]}},
    spots:{name:'シミ・そばかす',theme:'spots',detail:{q:'いちばん気になるシミは、どれ？',pic:true,pass:UNLIKE,o:[['freckle','小さな点が散らばる'],['clear','ふちがはっきり'],['haze','広くぼんやり'],['scar','ニキビのあと'],['raised','盛り上がり・ざらつき']]}},
    dull:{name:'くすみ',theme:null,detail:{q:'くすんで見えるのは、どんなとき？',pass:UNLIKE,o:[['rough','ごわつく、ざらつくとき'],['tired','寝不足の日や、夕方'],['sunny','日焼けのあと、夏のあと'],['yellow','いつも、黄色っぽい'],['dark','いつも、全体に暗い'],['pale','いつも青白く、だるさや息切れもある']]}},
    lines:{name:'シワ・小ジワ',theme:'lines',detail:{q:'シワが目立つのは？',pass:UNLIKE,o:[['dryday','乾いているときだけ'],['smile','笑ったとき、目を細めたときだけ'],['always','いつも。細かく、浅い線'],['deep','いつも。真顔でも残る、深い線']]}},
    sag:{name:'ほうれい線・たるみ',theme:null,detail:{q:'いちばん気になるのは、どれ？',pass:UNLIKE,o:[['fold','ほうれい線や口もとの線が、くっきりしてきた'],['jaw','頬やフェイスラインが、ゆるんできた'],['puff','朝だけ、むくんで見える'],['noon','夕方や、乾いた日に目立つ']]}},
    eyes:{name:'目の下のクマ',theme:null,detail:{q:'鏡を持って上を向くと、クマは？',note:'立ったまま、天井を見るくらいまで。色で変わるのか、形で変わるのかを見分けます。',o:[['shade','薄くなる'],['brown','茶色いまま'],['blue','青黒い、赤紫のまま'],['unk','わからない・まだ試していない']]}},
    red:{name:'赤み',theme:null,detail:{q:'赤くなるのはどんなとき？',o:[['after','化粧品を使ったあと'],['sun','日に当たったあと'],['flush','暑さ・寒さ・食事・お酒・緊張のとき'],['season','決まった季節だけ（春など）'],['mixed','ときどき。決まっていない'],['always','いつも']]}}
  }
  // Whoever has no concern still wants to know the basics. This one is never listed among the concerns.
  Object.defineProperty(concerns,'base',{value:{name:'基本の手入れ',theme:'start'},enumerable:false})
  const places={brow:'額',nose:'鼻・小鼻',cheek:'頬',chin:'あご・口まわり',eye:'目元'}
  const questions={
    // Two answers are enough for most people, and between them they fit everybody: there is
    // something of this kind, or there is not. The list opens only for those who say there is.
    now:{q:'ここ数日、ヒリヒリやかゆみはありますか？',note:'念のための確認です。',multi:true,
      fold:[['ない','カサつき、テカリ、ニキビなどの悩みだけ'],['ある','腫れ、長引く赤み、急なブツブツなども、こちらへ']],more:'近いものは、どれですか？',
      o:[['none','つらい症状はない'],['pain','ヒリヒリする・しみる・痛い'],['itch','かゆい'],['swell','腫れ・ただれ・汁が出る'],['rash','急に出た赤み・ブツブツ（いつものニキビは除く）'],['long','赤みが2週間以上続く'],['other','そのほかの、つらい症状']]},
    care:{q:'気になるのはどれですか？',note:'気になる順に3つまで。見つからないときは、いちばん下へ。',multi:true,max:3,pic:true,o:[...Object.entries(concerns).map(([k,c])=>[k,c.name]),['none','特にない。基本を知りたい'],['other','この中にない・うまく言えない']]},
    feel:{q:'洗顔後、何も塗らずに30分たつと？',pass:'わからない・試したことがない',o:[['tight','顔全体がつっぱる'],['part','頬や口もとなど、一部だけつっぱる'],['fine','特に変わらない'],['oily','ベタついてくる']]},
    oil:{q:'昼すぎ、顔のあぶらが出るのは？',note:'何も塗り足さない日の、15時ごろを思い出してください。',pass:'わからない',o:[['tzone','額・鼻・あごなど、一部だけ'],['all','顔全体'],['little','ほとんど出ない']]},
    foam:{q:'洗顔料を使うのは？',note:'洗いすぎも、洗い足りないも、ここから分かります。',o:[['both','朝と夜'],['night','夜だけ'],['am','朝だけ'],['rare','ほとんど使わない']]},
    back:{q:'ケアを変えたあと、別の悩みが出たことは？',note:'同じ裏目を、くり返さない提案にするために聞きます。',multi:true,o:[['none','ない・わからない・この中にない'],['moist','保湿を増やしたら、ベタつき・角栓・ニキビが出た'],['gentle','洗い方をやさしくしたら、ざらつき・角栓が出た'],['strong','しっかり洗ったら、つっぱり・赤み・粉が出た'],['peel','角質ケアや毛穴パックで、ヒリつき・赤みが出た'],['serum','美容液で、赤み・乾きが出た']]},
    since:{q:'いちばん気になる悩みは、いつごろから？',note:'急に出たものか、長く続くものかで、案内を変えます。だいたいで大丈夫です。',pass:'わからない',o:[['week','この2週間のうち'],['month','2週間〜半年くらい前'],['half','半年〜1年くらい前'],['year','1年以上前']]},
    tried:{q:'これまでに試したことは？',note:'同じことをくり返さないように、次の案内を変えます。',multi:true,o:[['none','まだ何もしていない'],['more','保湿を増やした'],['swap','化粧品を替えた'],['otc','市販の塗り薬を使った'],['clinic','皮膚科に行った'],['else','そのほか（美容液、洗い方、エステなど）']]},
    best:{q:'今までで、肌の調子がいちばん良かったのは？',note:'うまくいったことは、残したまま進めます。',o:[['none','思い当たらない・この中にない'],['moist','保湿をしっかりしていたとき'],['gentle','洗い方をやさしくしていたとき'],['clean','洗顔を、ていねいにしていたとき'],['less','使うものを減らしていたとき'],['item','決まった1本を使っていたとき'],['clinic','皮膚科に通っていたとき']]},
    trig:{q:'悪くなるきっかけに心当たりは？',note:'きっかけごとの対策をお伝えします。',multi:true,o:[['none','ない・わからない・この中にない'],...Object.entries(SkinProof.triggers).map(([k,t])=>[k,t.label])]},
    habw:{q:'洗い方・塗り方で、当てはまるものは？',note:'責めるためではなく、買い足さずに変えられることを探すためです。',multi:true,o:[none,...['rub','hot','wash3','wipe','pack','nocream','hop'].map(k=>[k,SkinProof.habits[k].label])]},
    habl:{q:'普段の過ごし方で、当てはまるものは？',note:'化粧品より先に見直したほうがよいことを探します。',multi:true,o:[none,...['touch','sleep','nosun','smoke'].map(k=>[k,SkinProof.habits[k].label])]},
    past:{q:'使って合わなかった化粧品はありますか？',note:'商品を登録すると、疑わしい成分を絞り込めます。',o:[['none','ない'],['one','1本ある'],['many','2本以上ある'],['lost','あるが、何だったか覚えていない']]},
    poor:{q:'使って合わなかった成分はありますか？',note:'選んだものは、おすすめから外します。',multi:true,o:[['none','ない・わからない・この中にない'],['retinol','レチノール'],['vitc','ビタミンC'],['acid','ピーリング・サリチル酸'],['nia','ナイアシンアミド'],['vase','ワセリン']]},
    make:{q:'メイクや日焼け止めは、どのくらい使いますか？',note:'夜の落とし方を決めるために使います。',o:[['daily','ほぼ毎日'],['some','ときどき'],['no','ほとんど使わない']]},
    time:{q:'朝と夜のケアに、どのくらいかけられますか？',note:'続けられる数に絞ります。朝と夜で違うときは、短いほうを。',o:[['short','1分くらい。最小限にしたい'],['mid','3分くらい'],['long','5分以上でも平気']]},
    cost:{q:'1本に出せる金額は？',note:'買い物メモに書いておきます。',o:[['low','1,500円まで'],['mid','1,500〜4,000円'],['high','4,000円以上'],['any','決めていない・ものによる']]},
    goal:{q:'90日後、いちばん叶えたいことは？',note:'案内の優先順位を決めるために使います。',pass:'この中にない・決めていない',o:[['calm','荒れにくい肌にしたい・保ちたい'],['look','見た目の悩みを軽くしたい'],['find','自分に合うものを見つけたい'],['less','手間やお金を減らしたい']]},
    sting:{q:'新しい化粧品で、しみたり赤くなったりしますか？',pass:'わからない',o:[['often','よくある'],['some','たまにある'],['rare','ほとんどない']]},
    have:{q:'いま使っているものは？',note:'持っていないものを、次に探す候補にします。オールインワンは「乳液・クリーム」へ。',multi:true,
      o:[['wash','洗顔料'],['lotion','化粧水'],['serum','美容液'],['cream','乳液・クリーム'],['sun','日焼け止め'],['none','何も使っていない']]},
    tex:{q:'好きな塗り心地は？',o:[['light','さっぱり、軽い'],['rich','しっとり、濃い'],['any','こだわらない']]},
    avoid:{q:'避けたいものはありますか？',multi:true,o:[none,['scent','香料'],['alcohol','アルコール（エタノール）']]},
    cond:{q:'当てはまるものはありますか？',note:'おすすめから外す成分を決めるために使います。',multi:true,
      o:[none,['preg','妊娠中・授乳中、その可能性がある'],['derm','皮膚科に通院中・塗り薬を使用中'],['patch','湿布や痛み止めの塗り薬で、かぶれたことがある'],['out','日中、屋外にいる時間が長い']]}
  }
  for(const [k,c] of Object.entries(concerns)){
    questions[k+'L']={q:c.name+'は、どのくらい？',note:'いちばん近い絵を選んでください。',pic:true,o:levels}
    questions[k+'T']=c.detail
    // Pores and marks are not asked about at the eye: hardly anyone means that place.
    if(['dry','acne','spots','red','pores','mark'].includes(k))questions[k+'W']={q:c.name+'は、顔のどこに出ますか？',note:'いくつでも。こめかみは額、フェイスラインは、あごを選んでください。',multi:true,pic:true,o:Object.entries(places).filter(([p])=>p!=='eye'||!['pores','mark'].includes(k))}
  }
  questions.spotsC={q:'最近、形・色・大きさが変わったシミはありますか？',o:[['no','ない'],['yes','ある'],['unk','わからない']]}
  questions.spotsB={q:'そのぼんやりした色は、左右に、同じように出ていますか？',note:'鏡で、左右を見比べてください。種類を見分ける手がかりになります。',o:[['yes','左右に、同じように'],['no','片側だけ、または左右で違う'],['unk','わからない']]}
  questions.markN={q:'新しいニキビは、今もできますか？',note:'跡より先に止めるものがあるかを、確かめます。',o:[['yes','今もできる（ときどきでも）'],['no','もう、ほとんどできない']]}
  questions.eyesR={q:'目もとを、こすることはありますか？',note:'買い足す前に、変えられることを探します。',o:[['itch','かゆくて、こすってしまう'],['makeup','メイク落としや洗顔で、こすっている'],['habit','くせで、つい触る、こする'],['no','ほとんどこすらない']]}
  questions.alarm=SkinClinic.alarm
  questions.acneN={q:'赤いニキビは、顔の片側にいくつくらい？',note:'赤いもの、中心が白っぽいもの、深いものを合わせて。だいたいで大丈夫です。',o:[['n0','0〜5個'],['n6','6〜20個'],['n21','21個以上']]}
  questions.acneS={q:'ニキビの跡はありますか？',note:'両方あるときは、へこみや盛り上がりを選んでください。',o:[['no','ない'],['color','赤みや茶色の跡がある'],['dent','へこみや盛り上がりがある']]}
  questions.tan={q:'日焼けをすると、肌はどうなりますか？',note:'日焼け止めの使い方と、色の残りやすさを考えるために使います。',pass:'わからない・どれとも言えない',o:[['burn','赤くなり、あまり黒くならない'],['both','赤くなって、そのあと黒くなる'],['tan','あまり赤くならず、黒くなる']]}
  // Sunlight and what went wrong with a sunscreen decide its numbers and its kind.
  questions.area={q:'お住まいの地域は？',note:'紫外線の強さが、地域で変わるためです。市や町の名前は聞きません。',pass:'この中にない・答えない',o:Object.entries(SkinPick.areas).map(([k,[name]])=>[k,name])}
  questions.outside={q:'ふだんの日、外に出ている時間は？',note:'日焼け止めの数値と、塗り直す間隔を決めるために使います。',o:[['in','ほとんど屋内。合わせて30分くらいまで'],['walk','通勤や買い物くらい。1時間くらいまで'],['long','1時間より長い日が多い'],['work','屋外の仕事やスポーツで、汗をかく']]}
  questions.screen={q:'日焼け止めで、困ったことは？',note:'種類と塗り心地を選ぶために使います。',multi:true,o:[['none','ない・使ったことがない'],['itch','赤み・かゆみが出た'],['eye','目にしみた'],['white','白くなる・きしむ'],['dry','乾く・つっぱる'],['heavy','ベタつく・毛穴が詰まる'],['off','落としにくい']]}
  questions.itchy={q:'赤みやかゆみが出たのは、どちらでしたか？',note:'「紫外線吸収剤不使用」「ノンケミカル」と書いてあったかを、思い出してください。',o:[['usual','ふつうの日焼け止め'],['free','「紫外線吸収剤不使用」などのもの'],['both','両方'],['unk','わからない']]}
  questions.spf={q:'いまの日焼け止めの表示は？',note:'手元にあれば、容器を見てください。',o:[['low','SPF30より低い、またはPA++まで'],['mid','SPF30〜50・PA+++くらい'],['high','SPF50以上・PA++++'],['unk','わからない']]}
  // Has a question of its own now. Shown only to those who had already chosen it.
  const retired=(id,v)=>id==='cond'&&v==='out'
  questions.age={q:'年代を教えてください',note:'年代によって、すすめない成分があります。',o:[['u15','15歳未満'],['teen','15〜19歳'],['t20','20代'],['t30','30代'],['t40','40代'],['t50','50代以上']]}
  // Kept with the answers, but chosen on the sheet rather than asked in turn.
  questions.pre=SkinClinic.pre
  const list=v=>Array.isArray(v)?v:v===undefined?[]:[v]
  const has=(a,q,...v)=>v.some(x=>list(a[q]).includes(x))
  const picked=a=>has(a,'care','none','other')?['base']:list(a.care).filter(k=>Object.keys(concerns).includes(k)).slice(0,3)
  const easy=a=>picked(a)[0]==='base'
  // Something troubles them, but none of the eleven names fits.
  const nameless=a=>has(a,'care','other'),NAMELESS='一覧にない悩み'
  // Everyday words for a concern that is on the list under another name.
  const byWord=[['皮むけ・粉ふき','dry'],['ざらつき・黒ずみ・いちご鼻','pores'],['ブツブツ','acne'],['ごわつき・顔色の悪さ','dull'],['ハリのなさ・むくみ','sag'],['ほてり・赤ら顔','red']]
  // "I cannot say" settles a question as well. It is kept beside the answers under a name of its
  // own (xoil), so that the question is not put again, and nothing is read from it.
  const passed=(a,id)=>a['x'+id]!==undefined,unsaid=(a,id)=>a[id]===undefined&&!passed(a,id)
  // Nothing is asked that the record does not use. The number of questions follows
  // the answers. Each chapter opens with what was understood.
  const chapters=[['今の肌',['care','now','alarm']],['あなたの肌タイプ',['feel','oil','sting']],['きっかけと習慣',['since','tried','best','back','trig','foam','habw','habl']],['日差しと日焼け止め',['tan','area','outside','screen','itchy']],['合うもの・合わないもの',['goal','past','poor','avoid','age','cond','have','spf','make','time','tex','cost']]]
  const inflamed=a=>['red','pus','deep'].includes(a.acneT)
  // Where the shine shows was already said beside the concern itself.
  const oilTold=a=>picked(a).includes('shine')&&['tzone','all'].includes(a.shineT)
  // These only shape a suggestion, so they are left out where none is shown.
  const taste=['time','tex','cost'],unshown=['area','spf',...taste]
  // Asked only when the answer before it leaves something open.
  const opened={oil:a=>!oilTold(a),itchy:a=>has(a,'screen','itch'),spf:a=>has(a,'have','sun'),since:a=>!has(a,'care','none'),tried:a=>!has(a,'care','none'),trig:a=>!has(a,'care','none')}
  // A mark is asked about once: beside pimples the question about marks stands for both.
  const follow=(k,a)=>({spots:[...(a.spotsT==='haze'?['spotsB']:[]),'spotsC'],acne:picked(a).includes('mark')?[]:['acneS'],mark:picked(a).includes('acne')?[]:['markN'],eyes:['eyesR']}[k]||[])
  const flow=(a,short=false)=>['care','now',...(SkinClinic.sore(a)?['alarm']:[]),...picked(a).flatMap(k=>k==='base'?[]:[k+'L',k+'T',...(k==='acne'&&inflamed(a)?['acneN']:[]),...(questions[k+'W']?[k+'W']:[]),...follow(k,a)]),
    ...chapters.slice(1).flatMap(([,ids])=>ids).filter(id=>(!opened[id]||opened[id](a))&&!(short&&unshown.includes(id)))]
  const chapterOf=id=>Math.max(0,chapters.findIndex(([,ids])=>ids.includes(id)))
  // Large headlines turn between phrases, never in the middle of 「かもしれません」 or of a quoted word.
  // A quoted word stays on one line with the particle and the comma after it.
  const quoted=/“[^”]+”(?:(?:[とにでの]は|の[がも]|から|まで|より|[のをはがにもへや]|と(?!いう)|で(?![すし]))[、。]?|[、。])?/g
  const phrase=t=>t.replace(quoted,'<span class="hold31">$&</span>').replaceAll('かもしれません','<wbr>かもしれません')
  // The concern a question belongs to, as in acneT or spotsC.
  // Looked up for every answer of every visitor, so each name is taken apart once.
  const owners=new Map(),owner=id=>{
    if(!owners.has(id)){const k=/^([a-z]+)[A-Z]$/.exec(id)?.[1];owners.set(id,k&&Object.hasOwn(concerns,k)?k:'')}
    return owners.get(id)
  }
  // An answer whose question is gone must not count any more.
  function tidy(a,id){
    if(id==='now')delete a.alarm
    if(id==='acneT'&&!inflamed(a))delete a.acneN
    if(id==='spotsT'&&a.spotsT!=='haze')delete a.spotsB
    if(id==='care'){if(picked(a).includes('mark'))delete a.acneS;if(picked(a).includes('acne'))delete a.markN}
    for(const k of ['itchy','spf','since','tried','trig'])if(!opened[k](a))delete a[k]
    const asked=flow(a)
    for(const k of Object.keys(a))if(k[0]==='x'&&(a[k.slice(1)]!==undefined||!asked.includes(k.slice(1))))delete a[k]
    return a
  }
  // What stands alone: no concern at all, or one that has no name here.
  const alone=(id,v)=>v==='none'||id==='care'&&v==='other'
  function answer(a,id,v){
    const q=questions[id],next={...a}
    if(!q||!q.o.some(([k])=>k===v))return a
    if(!q.multi){next[id]=v;return tidy(next,id)}
    let now=list(a[id])
    if(now.includes(v))now=now.filter(x=>x!==v)
    else if(alone(id,v))now=[v]
    else{
      now=now.filter(x=>!alone(id,x))
      if(q.max&&now.length>=q.max)return a
      now=[...now,v]
    }
    if(now.length)next[id]=now;else delete next[id]
    return tidy(next,id)
  }
  const done=a=>!!(list(a.now).length&&picked(a).length)
  const labelOf=(id,v)=>questions[id]?.o.find(([k])=>k===v)?.[1]||'',shortly=t=>t.replace(/（[^）]*）$/,'')

  // ---- What suited and what did not. Names only: never an allergy finding.
  const reactions=[['sting','しみた・痛い'],['red','赤くなった'],['itch','かゆい'],['acne','吹き出物が増えた'],['dry','乾いた'],['tone','色が抜けた・黒ずんだ'],['sticky','ベタついた'],['feel','香り・使い心地が合わない'],['same','変化を感じない']]
  const bodily=['sting','red','itch','acne','tone']
  const verdictNames={good:'合った',ok:'問題なく使えた',bad:'合わなかった'}
  const everywhere=new Set(['水'])
  // What is rinsed off within a minute was never really tried on the skin, so a fine
  // cleanser clears a name only where every poor product with that name was one too.
  const clears=(item,name,bad)=>item.kind!==4||bad.every(y=>y.item.kind===4||!y.item.keys.includes(name))
  function learn(items,skin){
    const rated=items.filter(x=>skin.verdicts[x.id]).map(x=>({item:x,...skin.verdicts[x.id]}))
    // Stickiness alone says nothing about irritation, so it never makes a suspect.
    const bad=rated.filter(x=>x.v==='bad'&&(!x.r.length||x.r.some(r=>bodily.includes(r))))
    const fine=rated.filter(x=>x.v!=='bad')
    const texture=rated.filter(x=>x.v==='bad'&&!bad.includes(x))
    const count=(group,k)=>group.filter(x=>x.item.keys.includes(k)).length
    const keys=[...new Set(rated.flatMap(x=>x.item.keys))].filter(k=>!everywhere.has(k))
    const rows=keys.map(name=>({name,bad:count(bad,name),fine:count(fine.filter(x=>clears(x.item,name,bad)),name),good:count(fine.filter(x=>x.v==='good'),name)}))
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
    const idle=items.filter(x=>!skin.verdicts[x.id]).map(x=>({id:x.id,title:x.title,cut:x.keys.filter(k=>names.has(k)&&clears(x,k,l.bad)).length})).sort((a,b)=>b.cut-a.cut)[0]
    const step=!l.bad.length?'bad':!left?'none':idle?.cut?'rate':!l.fine.length?'ok':left<=3?'done':l.bad.length<2?'more':'ok'
    return {start,left,step,idle:step==='rate'?idle:null}
  }
  // What did not suit before, with its whole family: whoever says vitamin C may have met a derivative.
  const formerly=a=>list(a.poor).filter(x=>['retinol','vitc','acid','nia','vase'].includes(x)),poorly=a=>formerly(a).flatMap(x=>SkinPick.kin[x][1])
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
    ['dryT','always','いつも乾くなら、種類を替える前に、塗る量を確かめる'],
    ['dryW','eye','目元は薄く塗り、目に入らないようにする'],
    ['shineT','tzone','額と鼻だけ保湿剤を薄くする。顔全体を強く洗う必要はありません'],
    ['shineT','all','保湿剤は軽い質感を選ぶ。日中は、あぶらとり紙でそっと押さえる'],
    ['shineT','inner','テカっていても、保湿は省かない。ただし塗るのは頬から、額と鼻には重ねない'],
    ['poresT','plug','しぼり出さない、はがさない。詰まりは、洗う順番と塗る場所から見直す',1],
    ['poresT','open','毛穴の形は変わりにくいもの。詰まりと刺激を増やさないことを目標にする'],
    ['poresT','droop','毛穴の形は変わりにくいもの。保湿と毎日の日焼け止めを優先する'],
    ['acneT','white','ノンコメドジェニックの表示を優先する'],
    ['acneT','red','触らず、つぶさない。増えていないかを30日ごとに確かめる',1],
    ['acneT','pus','つぶさない。跡が残りやすくなるとされています',1],
    ['acneW','brow','前髪や整髪料が額に触れていないか見直す',1],
    ['acneW','chin','手をつく癖、ひげ剃り、マスクのこすれを見直す',1],
    ['acneW','cheek','手やスマートフォンなど、頬に触れるものを見直す',1],
    ['acneN','n0','赤いニキビは、週1回、顔の片側だけ数える。増えていないかが手がかりになる',1],
    ['acneN','n6','赤いニキビは、週1回、顔の片側だけ数える。増えていないかが手がかりになる',1],
    ['acneN','n21','数が多いときは、化粧品を替えるより先に、皮膚科で治療の選択肢を聞く',1],
    ['acneS','no','跡がないうちに、触らない・つぶさないを続ける',1],
    ['acneS','color','色の跡は、日焼け止めを続けながら待つ。新しいニキビを増やさないことが先'],
    ['acneS','dent','へこみや盛り上がりは、化粧品では変わりにくいもの。ニキビが落ち着いたあとの治療を、皮膚科で聞く',1],
    ['spotsW','cheek','頬の高い所は、日焼け止めを塗り残していないか確かめる'],
    ['spotsW','eye','目元は、日焼け止めを塗り残しやすい所。帽子やサングラスも使う'],
    ['spotsT','scar','新しいニキビを増やさず、つぶさない。毎日の日焼け止めを優先する'],
    ['markT','rosy','赤い跡は、こすらず、日焼け止めを続けて待つ。数か月かかることがある'],
    ['markT','brown','茶色い跡は、毎日の日焼け止めが先。美容液は、そのあとで1つだけ'],
    ['markT','dent','へこみは、塗って埋めるものではない。皮膚科で、治療の方法と順番を聞く',1],
    ['markT','raise','盛り上がった跡は、押さない、こすらない。皮膚科で相談する',1],
    ['markN','yes','跡のケアより先に、新しいニキビを止める'],
    ['markN','no','新しいニキビは止まっているので、跡のケアに力を移せる'],
    ['spotsB','yes','左右に同じように出る色は、光やレーザーの予約より先に、種類を見分けてもらう',1],
    ['spotsB','no','片側だけのシミは、形と色の変化も見ておく。変わってきたら皮膚科へ',1],
    ['spotsB','unk','明るい所で、正面から写真を撮り、左右を見比べる'],
    ['spotsC','unk','いちばん気になるシミを、今日、写真に撮っておく。1か月後に、形・色・大きさを見比べる',1],
    ['spotsT','raised','盛り上がったシミには、シミ用の化粧品を足さない。はがさずに、皮膚科で種類を確かめる',1],
    ['dullT','rough','ざらつきは、はがさず、保湿を重ねて落ち着かせる'],
    ['dullT','tired','寝不足の日は、足さずに、いつもの手順だけにする'],
    ['dullT','sunny','日焼けのあとの色には、こすらないことと、毎日の日焼け止めを優先する'],
    ['dullT','yellow','黄みは、洗って落ちるものではない。日差しと、こすれを減らす'],
    ['dullT','dark','暗さは、落とすものではない。日差しと、こすれを減らす'],
    ['dullT','pale','だるさや息切れもあるなら、化粧品より先に、内科で相談する',1],
    ['eyesT','shade','影のクマには、色を消すための美容液を買い足さない'],
    ['eyesT','brown','目の下まで日焼け止めを塗り、落とすときにこすらない'],
    ['eyesT','blue','透けて見える青みは、塗っても動きにくい。睡眠と、メイクで補う'],
    ['eyesT','unk','鏡を持って上を向き、クマが薄くなるかを見る'],
    ['eyesR','itch','かゆみを先に止める。薬局か眼科で相談する',1],
    ['eyesR','makeup','目元のメイクは、落とすものをなじませてから、押さえて落とす',1],
    ['eyesR','habit','目もとを触った回数を、1日だけ数える。気づくだけでも、減らしやすくなる',1],
    ['eyesR','no','目もとをこすらない習慣は、そのまま続ける'],
    ['sagT','fold','ほうれい線は、あおむけで薄くなるかを見る。薄くなる分は、重さで動いている'],
    ['sagT','jaw','フェイスラインは、塗って持ち上がるものではない。日焼け止めで進みを抑える'],
    ['sagT','puff','朝のむくみは、昼に引くかを見てから、次を決める'],
    ['sagT','noon','夕方に深くなる線は、昼に1回、保湿を薄く重ねて比べる'],
    ['spotsT','haze','広くぼんやりしたシミは種類の見分けが難しいため、続くときは皮膚科で確かめる'],
    ['linesT','dryday','まず保湿から。塗った日と塗らない日の見え方を比べる'],
    ['linesT','smile','笑ったときの線は、消すより“残さない”。目尻まで日焼け止めを塗り、まぶしい日は目を細めない'],
    ['linesT','always','保湿だけでは変わりにくいもの。毎日の日焼け止めを優先する'],
    ['linesT','deep','深い線は、塗って消すより、日焼け止めで進みを抑えることを優先する'],
    ['redW','eye','目元の赤みが続くときは、化粧品を休んで皮膚科へ',1],
    ['redT','sun','赤いうちは冷やして、しみない保湿だけ。次に外へ出る日は、塗り直す時刻まで決めておく',1],
    ['redT','flush','熱い湯や急な温度差など、赤くなる場面をメモして避ける',1],
    ['redT','season','その時期に入ったら、帰ってすぐ洗い流す。新しい化粧品は、その前に決めておく',1],
    ['redT','mixed','赤くなった日と、その直前にしたことを書く。場面が見えてきたら、答えを直す',1],
    ['cond','preg','レチノールなど、ビタミンAの仲間が入ったものは避ける。迷うものは主治医か薬剤師に確認する',1],
    ['tan','burn','赤くなりやすいので、日焼け止めの量を守り、帽子や日傘も使う'],
    ['tan','both','日差しの強い日は、日焼け止めに、帽子や日傘を足す'],
    ['tan','tan','刺激のあとに色が残りやすいとされる肌なので、こすらない・つぶさない',1],
    ['area','north','日差しの弱い10〜3月は、日焼け止めの数値を下げられる',0,a=>!SkinPick.year(a).one],
    ['area','main','日差しの弱い11〜1月は、日焼け止めの数値を下げられる',0,a=>!SkinPick.year(a).one],
    ['area','south','一年を通して日差しがあるので、冬も日焼け止めを休まない'],
    ['outside','in','日焼け止めは、SPFの高さより、PAの＋の数で選ぶ'],
    ['outside','walk','昼にも外へ出る日は、その前に日焼け止めを塗り直す'],
    ['outside','long','日焼け止めは、2〜3時間おきに塗り直す。帽子や日傘も使う'],
    ['outside','work','「UV耐水性」の日焼け止めを選び、汗をふいたら、そのつど塗り直す'],
    ['screen','eye','目のまわりだけ、スティックの日焼け止めにする'],
    ['screen','white','日焼け止めは、白くなりにくいものから選ぶ'],
    ['screen','dry','日焼け止めは、油分のある質感から選ぶ',0,a=>!has(a,'screen','heavy')],
    ['screen','heavy','日焼け止めは、油分の少ない質感から選ぶ',0,a=>!has(a,'screen','dry')],
    ['screen','off','耐水性のない日焼け止めを選び、落とす手間を減らす',0,a=>a.outside!=='work'&&!has(a,'cond','out')],
    ['itchy','usual','次の日焼け止めは、吸収剤を使っていない、無香料のものから'],
    ['itchy','unk','次の日焼け止めは、吸収剤を使っていない、無香料のものから'],
    ['itchy','free','荒れた理由を、吸収剤だと決めつけない。香料とアルコールのないものから'],
    ['itchy','both','次の日焼け止めを決める前に、皮膚科で調べる',1],
    ['cond','patch','日焼け止めは、吸収剤を使っていないものを選ぶ。かぶれた薬の名前は、薬剤師に確かめる',1],
    ['spf','unk','今の日焼け止めの、SPFとPAの表示を確かめる'],
    ['age','u15','大人向けの成分は外しました。使うものは、保護者の方と一緒に決める',1],
    ['age','teen','シワやシミ向けの強い成分は外し、洗う・保湿・日焼け止めを中心にしました'],
    ['age','t20','年代を理由に外すものはありません。悩みと、しみやすさから選びました'],
    ['age','t30','年代を理由に外すものはありません。悩みと、しみやすさから選びました'],
    ['age','t40','毎日の日焼け止めと保湿を、いちばん大事な手順にする'],
    ['age','t50','年齢とともに乾きやすくなるので、毎日の保湿と日焼け止めを優先し、こすらずに洗う'],
    ['since','week','急に出た悩みなので、この2〜3週間に始めたもの、替えたものを思い出す',1],
    ['since','month','始まった時期の前後に、替えたものや生活の変化がなかったか振り返る',1],
    ['since','year','長く続く悩みは短い期間で決めず、90日の記録で見比べる'],
    ['tried','more','量をさらに増やす前に、塗る場所を見直す'],
    ['tried','swap','次々に替えず、試すのは1つだけ。刺激がなければ6〜8週間は続ける'],
    ['tried','otc','市販薬は説明書の期間を超えて続けず、変わらなければ薬剤師か皮膚科へ',1],
    ['tried','clinic','治療中や再発のときは、自己判断で足さず、記録を持ってもう一度相談する',1],
    ['tried','else','試したものの名前と期間を、書いておく。次に選ぶとき、同じ向きをくり返さずに済む',1],
    ['past','one','その1本と、問題なく使えているものを登録して、疑わしい成分を絞る',1],
    ['past','many','2本以上を登録して、共通する成分を探す',1],
    ['past','lost','次に合わないものがあったら、捨てる前に成分表を写真に残す',1],
    ['goal','calm','新しい成分より先に、洗う・保湿・日焼け止めの3つを安定させる'],
    ['goal','look','効果を急がず、試すのは1つずつ。変化は30日ごとに絵で見比べる'],
    ['goal','find','使ったものを登録し、合った・合わなかったを残す'],
    ['goal','less','朝と夜の手順を最小限にしました'],
    ['feel','tight','つっぱる頬だけ、保湿をしっかり。額と鼻の洗い方は弱めない',0,(a,t)=>t.greasy],
    ['feel','tight','湯をぬるくして、泡は短く。保湿は、頬からしっかり塗る',0,(a,t)=>!t.greasy],
    ['feel','part','保湿剤は頬から塗り、額と鼻には重ねない',0,(a,t)=>t.greasy],
    ['feel','part','保湿剤は頬から塗り、頬だけ多めにする',0,(a,t)=>!t.greasy],
    ['feel','oily','保湿剤は省かず、軽いものを薄く塗る'],
    ['oil','tzone','泡は額と鼻から先に。顔全体を「さっぱり用」にはしない'],
    ['oil','all','保湿剤は省かず、軽い質感を選ぶ'],
    ['oil','little','あぶらは少ないので、皮脂を落とすための化粧品は足さない'],
    ['best','moist','うまくいった保湿は、頬にそのまま残す。変えるのは、ほかの場所だけ'],
    ['best','gentle','うまくいったやさしい洗い方は、頬にそのまま残す'],
    ['best','clean','ていねいな洗顔は、額と鼻に残す。朝も夜も洗顔料で洗う',0,(a,t)=>t.T.wash>2],
    ['best','clean','ていねいさは残して、力と湯の熱さは足さない',0,(a,t)=>t.T.wash<3],
    ['best','less','うまくいったのは少ないとき。新しく足すのは、1つまでにする'],
    ['best','item','その1本を登録して「合った」を選ぶ。入っている成分が、次に選ぶときの手がかりになる',1],
    ['best','clinic','そのとき使っていた薬の名前と時期を、受診のときに伝える',1],
    ['back','moist','保湿剤は、額と鼻には塗らない',0,(a,t)=>t.T.moist===0],
    ['back','moist','保湿剤は、乾く所から塗る。額と鼻には重ねない',0,(a,t)=>t.T.moist>0],
    ['back','gentle','やさしくするのは、力と湯の熱さだけ。額と鼻の洗顔料は減らさない'],
    ['back','strong','弱めるのは、こする力と湯の熱さ。洗顔料まで抜かない'],
    ['back','peel','角質ケアは休む。サリチル酸も候補から外しました',1],
    ['back','serum','赤み・乾きが出たのが今の美容液なら、休む。新しいものも、最初の答え合わせが済むまで足さない',1,a=>has(a,'have','serum')],
    ['back','serum','美容液は、最初の答え合わせが済むまで足さない',1,a=>!has(a,'have','serum')],
    ['foam','both','洗う回数は、朝と夜のまま。変えるのは、泡をのせる順番だけ',0,(a,t)=>t.C.wash>1],
    ['foam','both','朝だけ、頬に泡をのせない。額と鼻は、今までどおり洗う',0,(a,t)=>t.C.wash<2&&t.T.wash>1],
    ['foam','both','朝だけ、洗顔料をやめて、ぬるま湯で流す',0,(a,t)=>t.T.wash<2],
    ...['night','rare'].flatMap(v=>[['foam',v,'朝も、額・鼻・鼻のわきだけは洗顔料で洗う',0,(a,t)=>t.T.wash>1&&t.C.wash<2],
      ['foam',v,'朝も、洗顔料で短く洗う',0,(a,t)=>t.C.wash>1],['foam',v,'朝は、ぬるま湯のままでよい。夜は洗顔料で洗う',0,(a,t)=>t.T.wash<2]]),
    ['foam','am','夜も、洗顔料で短く洗う',0,(a,t)=>t.C.wash>1],
    ['foam','am','夜は顔全体を、朝は額・鼻・鼻のわきだけを、洗顔料で洗う',0,(a,t)=>t.T.wash>1&&t.C.wash<2],
    ['foam','am','洗顔料が1日1回なら、朝より夜に。朝は、ぬるま湯で流す',0,(a,t)=>t.T.wash<2],
    ['make','daily','夜の手順に、メイク・日焼け止めを落とすことを入れました'],
    ['time','short','朝と夜の手順を最小限にしました'],
    ['cost','low','値段より表示で選ぶ。洗顔料・保湿剤・日焼け止めの3つを先にそろえる'],
    ['cost','high','高いものほど合うとは限りません。まず小さい容量で確かめる']
  ]
  // The body and what went wrong before come first, then the wish, what turned bad, the triggers and the habits: only this visitor said
  // them. What the first card already rests on was read there, so it moves to the end.
  const personal=['cond','itchy','poor','goal','back','trig','habw','habl','best'],inShort=x=>x.note||x.todo.split('。')[0]
  // While skin is sore, only what takes a strain away is repeated.
  const relief=['sweat','stress','shave','nose']
  const habit=(k,a,stop)=>{const h=SkinProof.habits[k];return h.calm&&!stop&&has(a,'care','none')?{...h,...h.calm}:h}
  function reflect(a,stop,type,lead,habits=[]){
    const care=picked(a),seen=new Set(),used=new Set([...(lead?.seen||[]).filter(Array.isArray).map(x=>x.join(' ')),...(lead?.beside||[]).map(x=>x.id+' '+x.v)])
    const subject={acneN:'赤いニキビの数（顔の片側）',acneS:'ニキビの跡',markN:'新しいニキビ',spotsB:'左右の出方',eyesR:'目もとのこすれ',tan:'日焼けの反応',age:'年代',since:'始まった時期',tried:'試したこと',goal:'叶えたいこと',feel:'洗顔後',oil:'昼すぎのあぶら',foam:'洗顔料を使うとき',best:'調子が良かったとき',back:'変えたあとの別の悩み',make:'メイク・日焼け止め',time:'かけられる時間',cost:'予算',cond:'体の状態',past:'合わなかった化粧品',area:'お住まいの地域',outside:'外にいる時間',screen:'日焼け止めで困ったこと',itchy:'荒れた日焼け止め',spf:'今の日焼け止め'}
    const turn=({id,v})=>(used.has(id+' '+v)?100:0)+(personal.includes(id)?personal.indexOf(id):20+(owner(id)?care.indexOf(owner(id)):care.length))
    const notes=effects.filter(([id,v,text,calm,when])=>{
      if(owner(id)&&!care.includes(owner(id))||!has(a,id,v)||stop&&!calm||when&&!when(a,type)||seen.has(text))return false
      return seen.add(text)
    }).map(([id,v,to])=>({id,v,from:(subject[id]||concerns[owner(id)].name)+'：'+labelOf(id,v),to:lead?.freeze&&(id==='goal'&&v==='less'||id==='time'&&v==='short')?'いまは替えない時期なので、減らすのは、答え合わせのあとにします':to}))
    for(const k of list(a.trig))if(Object.hasOwn(SkinProof.triggers,k)&&(!stop||relief.includes(k)))notes.push({id:'trig',v:k,from:'きっかけ：'+SkinProof.triggers[k].label,to:inShort(SkinProof.triggers[k])})
    for(const k of habits){const id=has(a,'habl',k)?'habl':'habw';notes.push({id,v:k,from:(id==='habl'?'習慣：':'洗い方：')+SkinProof.habits[k].label,to:inShort(habit(k,a,stop))})}
    const names=list(a.poor).filter(v=>v!=='none').map(v=>labelOf('poor',v)).filter(Boolean)
    if(names.length)notes.push({id:'poor',v:'',from:'合わなかった成分：'+names.join('、'),to:'おすすめから外し、商品を調べたときにも知らせます'+(['wash','lotion','serum','cream'].some(k=>SkinPick.keep({have:a.have,poor:a.poor},k))||has(a,'have','sun')&&has(a,'poor','nia','vitc')?'。今使っているものの裏面も、一度見ておく':'')})
    return notes.map((x,i)=>({x,i,n:turn(x)})).sort((p,q)=>p.n-q.n||p.i-q.i).map(({x:{id,from,to}})=>({id,from,to}))
  }

  // ---- The suggestion.
  const moisture=['グリセリン','ワセリン','ヒアルロン酸Na']
  const stronger=['レチノール','サリチル酸','アゼライン酸','アスコルビン酸']
  // Made for grown skin. Salicylic acid is the exception for teenagers with acne.
  const early=(name,a,care)=>a.age==='u15'||a.age==='teen'&&!(name==='サリチル酸'&&care.includes('acne'))
  // Why this visitor should not be offered a name. Empty when nothing speaks against it.
  function barring(a,items,skin){
    const l=learn(items,skin),blocked=new Set([...l.ng,...(l.narrowed?l.suspects.map(s=>s.name):[])]),poor=new Set(poorly(a)),care=picked(a)
    return name=>poor.has(name)?'以前合わなかったため':blocked.has(name)?'合わなかった成分の候補に入っているため':
      name==='レチノール'&&has(a,'cond','preg')?'妊娠中・授乳中は避けるため':
      stronger.includes(name)&&has(a,'cond','derm')?'治療中のため':
      stronger.includes(name)&&early(name,a,care)?(a.age==='u15'?'15歳未満のため':'10代には、まだ必要が少ないとされるため'):
      stronger.includes(name)&&(a.sting==='often'||care.includes('red'))?'しみやすい・赤みがあるため':
      name==='サリチル酸'&&has(a,'back','peel')?'角質ケアのあとに、荒れたことがあるため':''
  }
  function read(a,items=[],skin={answers:a,verdicts:{},ng:[]},at=Date.now()){
    const care=picked(a),lv=k=>care.includes(k)?Number(a[k+'L'])||2:0
    const flags=[],tips=[]
    const symptoms=list(a.now).filter(x=>x!=='none')
    const reacting=care.includes('red')&&(a.redT==='after'||lv('red')===3)
    const stop=symptoms.length>0||reacting,barred=barring(a,items,skin)
    const insight=care.length?SkinInsight.read(a,{care,barred,checks:skin.checks,runs:skin.runs,walked:skin.walked,asked:skin.asked||at,at}):null,seen=insight?[insight.lead,...insight.others]:[]
    // The skin type as it stands, moved by what was checked and stays, then by whatever is under way.
    const base=insight?.base||[],begun=[...seen,...(insight?.way?[insight.way]:[])].filter(x=>x.on),today=[...base,...begun],doing=act=>today.some(x=>x.act===act)
    const settled=k=>!!insight?.done.includes(k),until=insight?insight.lead.start+insight.lead.days:0
    const type=today.reduce((t,x)=>SkinType.adjust(t,x.dial),SkinType.read(a))
    const urgent=SkinClinic.signs(a)
    if(urgent.length)flags.push(urgent.includes('breath')?'息苦しさや、唇・舌の急な腫れがあるときは、すぐに119番へ電話してください。':'急いだほうがよい症状を選んでいます。化粧品はすべて休み、'+(urgent.some(v=>v!=='eyes')?'いますぐ医療機関に連絡してください。夜や休日も、待たないでください。':'きょうのうちに眼科か皮膚科を受診してください。'))
    else if(symptoms.length)flags.push('いまの症状（'+symptoms.map(x=>shortly(labelOf('now',x))).join('、')+'）があるうちは、'+(SkinInsight.rest(a).adds?'足すのは、しみない保湿剤1つだけにしてください。':'新しい化粧品を足さないでください。')+(has(a,'now','swell')?'腫れて痛い、ただれて汁が出るときは、きょうのうちに皮膚科を受診してください。':has(a,'now','long')?(has(a,'cond','derm')?'治療中でも2週間を超えて続くときは、次の診察を待たずに、いまの皮膚科に相談してください。':'2週間を超えて続く赤みは、皮膚科で確かめてください。'):has(a,'now','other')?'ここにない症状は、この画面では見分けられません。皮膚科で相談してください。':has(a,'now','rash')?'体にも広がるとき、飲み始めた薬があるときは、待たずに、皮膚科か、薬を出した病院に相談してください。':'続くとき、くり返すとき、強いときは皮膚科に相談してください。'))
    else if(reacting)flags.push(a.redT==='after'?'使ったあとに赤くなる化粧品は、いったん使用をやめてください。赤みが引かないとき、くり返すときは皮膚科に相談してください。':a.redT==='sun'?'水ぶくれ、強い腫れ、熱や寒気、めまい、吐き気、頭痛があるときは、その日のうちに医療機関に相談してください。':'強い赤みには、いくつもの理由が考えられます。化粧品を選ぶ前に、皮膚科で確かめてください。')
    if(care.includes('acne')&&a.acneT==='deep'&&!has(a,'cond','derm'))flags.push('深くて痛い吹き出物が続く、繰り返すときは、化粧品だけで対処せず皮膚科に相談してください。')
    const changing=care.includes('spots')&&a.spotsC==='yes'&&!insight?.past.some(x=>x.id==='spots-change'&&x.live&&x.r==='good')
    if(changing)flags.push('形・色・大きさが変わったシミは、化粧品を試す前に皮膚科で確認してください。')
    if(care.includes('dull')&&a.dullT==='yellow')flags.push('白目まで黄色い、尿の色が濃い、体がかゆいときは、化粧品ではなく、急いで内科を受診してください。')
    if(has(a,'cond','derm'))flags.push('治療中は、新しい製品を足す前に主治医に確認してください。刺激になりやすい成分は候補から外しています。'+(has(a,'have','wash','lotion','serum','cream')?'今使っているものも、続けてよいかを聞いてください。':''))
    if(has(a,'cond','preg')&&has(a,'have','lotion','serum','cream'))flags.push('妊娠中・授乳中は、「レチノール」など、ビタミンAの仲間が入ったものを使いません。気づかずに塗っていても、あわてなくてかまいません。次の健診で伝えてください。')
    if(care.includes('acne')&&['half','year'].includes(a.since)&&(lv('acne')===3||care[0]==='acne')&&!settled('acne')&&!seen.some(x=>x.of==='acne'&&x.doctor))flags.push('半年以上続くニキビは、化粧品だけでなく皮膚科の治療も選択肢です。跡が気になるときは、早めに相談してみましょう。')
    if(care.includes('acne')&&a.age==='t50'&&['week','month'].includes(a.since)&&!has(a,'cond','derm')&&!settled('acne'))flags.push('50代を過ぎてから出はじめたブツブツは、ニキビに似た別のものや、飲み薬の影響のこともあります。1か月ほどで引かないときは、皮膚科で見分けてもらってください。薬が気になるときも、自分ではやめずに、処方した医師に聞いてください。')
    // Older answers kept the number of washes in a question of its own.
    const chosen=[...list(a.habw),...list(a.habl),...(a.wash==='3'?['wash3']:[])]
    // Young skin that does not feel tight is not told to buy a cream here and to wait with it there.
    const without=['u15','teen'].includes(a.age)&&!type.tight&&!care.some(k=>['dry','red'].includes(k))&&!seen.some(x=>x.act==='moist')
    const habits=Object.keys(SkinProof.habits).filter(k=>chosen.includes(k)&&(!stop||SkinProof.habits[k].urgent)&&!(k==='nocream'&&without))
    const triggers=list(a.trig).filter(k=>Object.hasOwn(SkinProof.triggers,k))
    const sensitive=a.sting==='often'
    if(sensitive||a.sting==='some')tips.push('新しいものは一度に1つだけ。顔全体に使う前に、目立たない所で少量から試す。')
    if(SkinPick.outdoors(a))tips.push('屋外にいる日は、日焼け止めを2〜3時間おきに塗り直す。汗をふいたら、そのつど。')
    if(stop)return {stop,flags,tips:[],care,habits,triggers,notes:reflect(a,true,type,null,habits),products:[],review:[],keys:[],removed:[],next:null,routine:null,insight:null,type:null,
      plan:SkinInsight.rest(a),later:urgent.length?[]:seen.filter(x=>x.of!=='red')}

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
    const l=learn(items,skin),held=new Set(seen.flatMap(x=>x.hold))
    // A new sunscreen covers the whole face and would blur the first check, so it follows it.
    // Only while the sun is weak where the visitor lives, and never when it is the
    // concern itself, or the skin burns or is outdoors for long.
    const sunny=care.some(k=>['spots','lines','red','sag'].includes(k))||care.includes('pores')&&a.poresT==='droop'||SkinPick.marks(a)==='color'||care.includes('dull')&&['sunny','yellow','dark'].includes(a.dullT)||care.includes('eyes')&&a.eyesT==='brown'||a.tan==='burn'||SkinPick.outdoors(a)||has(a,'habl','nosun')||doing('sun')
    const sunWaits=SkinPick.weak(a,at)&&!sunny&&!!insight&&!insight.past.length&&insight.lead.days<=28&&!has(a,'have','sun')
    const spot=k=>list(a[k+'W']).filter(x=>Object.hasOwn(places,x)).map(x=>places[x]).join('と')
    // A repeated suspect or a known name also changes what to look for on the pack.
    const firm=new Set([...l.ng,...l.suspects.filter(s=>s.bad>1).map(s=>s.name)])
    const noScent=has(a,'avoid','scent')||firm.has('香料'),noAlcohol=has(a,'avoid','alcohol')||firm.has('エタノール')||firm.has('無水エタノール')
    // The numbers, the kind and the texture of a sunscreen, for the month it would begin.
    const sun=SkinPick.sun(a,{type,at,from:sunWaits?Math.max(at,(skin.asked||at)+until*864e5):at,rated:l.rated,scent:sensitive||noScent,alcohol:noAlcohol,ng:[...firm]})
    // What is in use already, against the answers and the record. A kind that is not among
    // the suggestions is met here only when something speaks against the one at home.
    const keep=k=>SkinPick.keep(a,k,[...firm]),resting=today.flatMap(x=>x.drop)
    // A tinted one is asked for: only its owner can see whether the bottle at home is one.
    if(begun.some(x=>x.tint)&&has(a,'have','sun')&&sun.kind.id!=='both'&&sun.have?.id!=='short')sun.have={id:'tint',swap:true,text:'今の1本の裏面に「酸化鉄」があるなら、買わずに、そのまま続けます。ないなら、次は色つきのものへ。'}
    const review=[['wash','洗顔料'],['lotion','化粧水'],['serum','美容液'],['cream','保湿剤']].filter(([k,kind])=>!resting.includes(k)&&!byKind.has(kind)).map(([k,kind])=>({k,kind,doubt:keep(k),off:fewer(a)&&!begun.some(x=>x.freeze)&&(k==='lotion'||k==='serum')})).filter(x=>x.doubt&&!x.doubt.soft)
    // Both kinds went wrong: nothing is bought before it has been looked into.
    const ask=sun.kind.id==='both',far=sun.known?'は':'と、沖縄では'
    // A hypothesis that swaps one thing says so on the shelf, even for one already owned.
    const swaps={acid:['洗顔料','サリチル酸の入った、やさしいもの','サリチル酸'],med:['洗顔料','「ニキビを防ぐ」と書かれた、薬用のもの','ニキビを防ぐ'],nia:['保湿剤','ナイアシンアミドの入ったもの','ナイアシンアミド']}
    const lighter=begun.some(x=>x.light),richer=today.some(x=>x.rich)
    // A visit comes first: what the skin may take on is asked there, so nothing is bought before it.
    const visit=insight?.lead.act==='clinic'&&['acne','mark'].includes(insight.lead.of)
    const sore=care.includes('acne')&&spot('acne'),where=sore?'ニキビの出る'+sore+(has(a,'back','moist')?'には塗らず、乾く所だけ薄く':'は薄く、乾く所はしっかり'):SkinType.apply(type)
    const products=[...byKind.values()].map(p=>{
      const extra=[],by=begun.find(x=>swaps[x.act]?.[0]===p.kind)||base.findLast(x=>swaps[x.act]?.[0]===p.kind)
      if(sensitive||noScent)extra.push('無香料')
      if(noAlcohol)extra.push('アルコールフリー')
      const why=[],isSun=p.kind==='日焼け止め'
      if(isSun&&a.tan==='burn')why.push('赤くなりやすい肌なので、量と塗り直しを優先')
      // Only a concern that this thing has to do with is a reason to have it.
      const suits=p.for.filter(k=>({保湿剤:['dry','lines','red'].includes(k)||k==='shine'&&a.shineT==='inner'||k==='dull'&&a.dullT==='rough'||k==='sag'&&a.sagT==='noon',
        日焼け止め:['spots','lines','mark','sag','red'].includes(k)||k==='pores'&&a.poresT==='droop'||k==='dull'&&['sunny','yellow','dark'].includes(a.dullT)||k==='eyes'&&a.eyesT==='brown',
        洗顔料:['acne','shine','pores','dry'].includes(k)||k==='dull'&&a.dullT==='rough'})[p.kind]??true)
      why.push(suits.length?suits.map(k=>concerns[k].name).join('と')+'に':'毎日の基本の1本')
      if(p.kind==='保湿剤'){
        const oily=care.includes('shine')||type.greasy,dry=care.includes('dry')||type.tight
        // Oil all over, or acne, asks for a light one even where the cheeks feel tight.
        const light=!richer&&(lighter||a.tex==='light'||a.tex!=='rich'&&(type.oil==='all'||care.includes('acne')||oily&&!dry))
        p.pick=light?(dry?'乳液など、軽い質感のもの':'ジェルや乳液など、軽い質感のもの'):richer||dry||a.tex==='rich'?'クリームなど、濃い質感のもの':p.pick
        // A gel without any oil did not hold water in, so tight skin is not sent to one.
        if(!light||dry)p.look=p.look.filter(x=>x!=='オイルフリー')
        p.shop=SkinPick.cream(a,{dry:dry||!light&&care.includes('lines'),barred})
        if(light&&dry)why.push((a.tex==='light'?'軽い塗り心地が好みなので、':'')+'乾く所だけ、もう一度重ねる')
        why.push(where);p.where=where
      }
      if(p.kind==='洗顔料'){p.shop=SkinPick.wash(a,type);why.push(p.shop.why)}
      const adds=by?.at==='T'
      if(by?.act==='med'&&barred('サリチル酸'))p.shop={...p.shop,back:['有効成分が「サリチル酸」のものは、選びません（'+barred('サリチル酸')+'）',...p.shop.back]}
      if(by)p.pick=swaps[by.act][1]+(p.kind==='保湿剤'&&(adds||/軽い/.test(p.pick))?'で、軽い質感のもの':'')
      // The pack says morning and night. The skin type says where.
      if(p.kind==='洗顔料'&&type.C.wash<2)p.use=type.T.wash<2?'夜に、ぬるま湯で。朝は洗顔料を使わず、ぬるま湯で流します。':'朝は額・鼻・鼻のわきだけ、夜は顔全体に。ぬるま湯で、こすらずに洗います。'
      if(extra.length&&!isSun)why.push('回答と記録から「'+extra.join('」「')+'」を優先')
      // What was bought for an earlier check is at home by now.
      const mine=has(a,'have',owned[p.kind]||'-')||!!by?.kept||base.some(x=>x.buy===p.kind),later=visit&&p.kind==='保湿剤'&&!mine&&!type.tight,
        // Young skin that does not feel tight can do without a cream until it does.
        spare=!later&&p.kind==='保湿剤'&&!mine&&['u15','teen'].includes(a.age)&&!type.tight&&!care.some(k=>['dry','red'].includes(k))&&!by,hold=held.has(p.kind)||isSun&&ask||later||spare,
        // The basics are begun one at a time, in the order of the first card.
        turn=mine||hold?-1:(insight?.lead.order||[]).indexOf(p.kind),when=['今日から','10日後から','20日後から'][turn]||'',
        mark=!hold?when:spare?'要るときだけ':later?'皮膚科のあと':'答え合わせのあと'
      if(hold)why.push(isSun?'まだ買いません。合うものが分かってからにします':spare?'まだ買わなくて大丈夫。つっぱる日が出てきたら、そのとき1つ足します':later?'まだ買わなくて大丈夫。先に皮膚科で、今の肌に足してよいかを聞いてからにします':'まだ買わなくて大丈夫。先に、最初の答え合わせから')
      const heavy=lighter&&p.kind==='保湿剤'&&mine,rich=p.kind==='保湿剤'&&mine&&begun.some(x=>x.rich)
      if(heavy)why.push('今のものがジェルや乳液なら、買わずに、塗る場所と量だけを変える')
      const wait=sunWaits&&isSun&&!hold
      if(wait)why.push('いまは日差しの弱い時期なので、毎日の習慣にするのは、最初の答え合わせのあと。外に長くいる日'+far+'、待たずに塗る')
      // Two things begin together here, so the visitor is told which one to go back on first.
      else if(isSun&&when)why.push('足す順番は、「読み解き」の最初の一歩のとおり。外に長くいる日'+far+'、待たずに塗る')
      else if(isSun&&!hold&&!mine&&insight&&!doing('sun')){if(!sunny)why.push(!SkinPick.weak(a,at)?sun.season+'、待たずに今日から':insight.past.length?'最初の答え合わせが済んだので、今日から毎日の習慣に':'最初の答え合わせまで長いので、待たずに今日から');why.push('ざらつきやベタつきが出たら、先にこれを、'+(sun.feel.id==='light'?'さらに軽いもの':'軽いジェル')+'に替える')}
      if(isSun)return {...p,pick:sun.pick,look:sun.look,use:'朝の保湿のあと、外出前に。塗り直しは、'+sun.again,shop:sun,wait,why,hold,owned:mine,doubt:sun.doubt,swap:mine&&!hold&&sun.have?.swap?'替える':'',spare,mark,when}
      // One more beside the one at home: that one goes on, so it is looked at too.
      return {...p,wait,look:[...new Set([...(by?[swaps[by.act][2]]:[]),...extra,...p.look])].slice(0,5),why,hold,spare,mark,when,owned:mine,doubt:hold||heavy||rich||by&&!adds?null:keep(owned[p.kind]),swap:by&&!by.kept&&mine?(adds?'1つ足す':'替える'):heavy||rich?'替える':''}
    })
    // Retinol dries the skin in its first weeks. After trouble with a serum it is not planned at all.
    const calm=type.parched&&!has(a,'back','serum')?(care.includes('dry')?'乾き':'つっぱり')+'が落ち着いて':''
    const jars={nia:'ナイアシンアミド',acid:'サリチル酸',retinol:'レチノール'},spent=(name,k)=>insight?.past.some(x=>x.of===k&&(x.r==='same'||x.r==='no')&&jars[x.act]===name)
    const wanted=[],vain=[],add=(name,k,why,note='')=>{if(spent(name,k))vain.push({name,reason:'「'+concerns[k].name+'」に試して、変わらなかったため'});else if(!wanted.some(x=>x.name===name))wanted.push({name,for:k,why,note,after:name==='レチノール'?calm:''})}
    // Where the reading says that nothing in a jar will do more, no name is offered either,
    // and none for a concern that has settled.
    const ended=new Set([...seen.filter(x=>x.last).map(x=>x.of),...(insight?.done||[])])
    for(const {k} of sources.filter(x=>!ended.has(x.k))){
      if(k==='dry'){
        add('グリセリン',k,'水分を保つ成分');add('ヒアルロン酸Na',k,'水分を保つ成分')
        if(lv('dry')>1&&!care.includes('acne')&&!care.includes('shine'))add('ワセリン',k,'油膜で水分の蒸発を抑える成分','顔には薄く。ニキビができやすい人は避けます。')
      }
      if(k==='shine'){add('ナイアシンアミド',k,'皮脂に関する研究がある成分');add('グリセリン',k,'軽い保湿にも使われる成分')}
      if(k==='pores'){
        if(a.poresT==='plug')add('サリチル酸',k,'毛穴の詰まりに使われる成分','日本の化粧品では0.2%までと決められ、海外の試験より薄いことがあります。刺激や乾燥を感じたら中止します。')
        else if(a.poresT==='droop')add('レチノール',k,'ハリや小ジワの比較試験がある成分','夜だけ、週2回から。刺激を感じたら中止します。')
        else add('ナイアシンアミド',k,'皮脂に関する研究がある成分')
      }
      if(k==='spots'){
        add('アスコルビン酸',k,'シミのケアに使われるビタミンC')
        add('ナイアシンアミド',k,'色の濃さを比べた日本人の試験がある成分')
        if(a.spotsT!=='freckle')add('アゼライン酸',k,'シミのケアに使われる成分','ピリピリしたら中止します。')
      }
      if(k==='mark'&&a.markT==='brown'){add('アスコルビン酸',k,'色のケアに使われるビタミンC');add('ナイアシンアミド',k,'色の濃さを比べた日本人の試験がある成分');add('アゼライン酸',k,'シミのケアに使われる成分','ピリピリしたら中止します。')}
      if(k==='dull'){if(a.dullT==='rough')add('グリセリン',k,'水分を保つ成分');if(['sunny','yellow','dark'].includes(a.dullT))add('アスコルビン酸',k,'日差しで傷んだ肌の比較試験がある成分')}
      if(k==='eyes'&&a.eyesT==='brown')add('アスコルビン酸',k,'ほかの2つと合わせて、目の下の色を比べた試験がある成分')
      if(k==='sag'){
        if(['fold','jaw'].includes(a.sagT))add('レチノール',k,'小ジワとハリの比較試験がある成分','持ち上げるものではありません。夜だけ、週2回から。刺激を感じたら中止します。')
        if(a.sagT==='noon'){add('グリセリン',k,'水分を保つ成分');add('ヒアルロン酸Na',k,'水分を保つ成分')}
      }
      if(k==='acne'&&a.acneT==='white')add('サリチル酸',k,'毛穴の詰まりに使われる成分','日本の化粧品では0.2%までと決められ、海外の試験より薄いことがあります。刺激や乾燥を感じたら中止します。')
      if(k==='lines'){if(['always','deep'].includes(a.linesT))add('レチノール',k,a.linesT==='deep'?'日本人の試験で、深いシワが良くなった人は約3割だった成分':'小ジワの比較試験がある成分','夜だけ、週2回から。刺激を感じたら中止します。');add('グリセリン',k,'水分を保つ成分');add('ヒアルロン酸Na',k,'水分を保つ成分')}
    }
    const removed=[],keys=wanted.filter(({name})=>{
      const reason=barred(name)
      if(reason)removed.push({name,reason})
      return !reason
    // One new thing at a time: anything the first step does not ask for waits for the check.
    }).map(x=>({...x,later:!moisture.includes(x.name)&&!Object.entries(jars).some(([act,name])=>name===x.name&&doing(act))}))
    removed.push(...vain.filter(x=>!keys.some(y=>y.name===x.name)&&!removed.some(y=>y.name===x.name)))
    // What the first hypothesis needs comes before the usual order.
    const lead=insight?.lead,first=lead?.buy||swaps[lead?.act]?.[0],missing=products.filter(p=>(!p.owned||p.swap)&&!p.hold&&!p.wait)
    return {stop,flags,tips,care,habits,triggers,type,notes:reflect(a,false,type,insight?.lead,habits),products,review,keys,removed,next:missing.find(p=>p.kind===first)||missing.find(p=>!p.owned)||missing[0]||null,
      routine:routine(a,products,type,where,today,{sun,ask,far,keep,resting,emptying:insight?.way.id==='way-less'&&insight.way.on&&a.time!=='short'}),where,insight,sun,plan:null,later:[]}
  }

  // Few steps were asked for: what is not needed stays off the list.
  const fewer=a=>a.time==='short'||a.goal==='less'
  // In use, and to be looked at before it goes on being used.
  const unsure=p=>!!p?.doubt&&!p.doubt.soft&&!p.swap&&!p.hold

  // Morning and night on one page. Order: wash, treatment, moisturiser, sunscreen.
  function routine(a,products,type,where,today,{sun:guide,ask,far,keep,resting,emptying}){
    // Eight weeks without a change: what is in use stays on the list, however few steps were asked for.
    const short=fewer(a)&&!today.some(x=>x.freeze),item=(name,how,mark='')=>({name,how,mark})
    const find=kind=>products.find(p=>p.kind===kind),mark=p=>p?.swap||(p?.owned?(unsure(p)?'見直す':'手持ち'):p?.wait?'答え合わせのあと':p?.mark||'次に探す'),firm=k=>{const d=keep(k);return d&&!d.soft?d:null},aside=(p,k)=>p?unsure(p)&&p.doubt:firm(k),before=(p,k)=>aside(p,k)?aside(p,k).step:'',held=(p,k)=>p?mark(p):firm(k)?'見直す':has(a,'have',k)?'手持ち':'次に探す'
    const wash=find('洗顔料'),cream=find('保湿剤'),sun=products.find(p=>p.kind.startsWith('日焼け止め')),med=find('薬用の化粧水・クリーム')
    // What a hypothesis rests is not on tonight's list either.
    const own=(k,name,how)=>{const d=firm(k);return has(a,'have',k)&&(!short||emptying&&!d)&&!resting.includes(k)?[item(name,d?d.text:emptying?'あるものは使い切ってよい。なくなったら、次を買わずに、2週間抜いて比べます':how,d?'見直す':emptying?'使い切るまで':'手持ち')]:[]}
    const optional=[...own('lotion','化粧水','使っているものを。なくても困りません'),...own('serum','美容液','使っているものを。しみる日は休みます')]
    const again=optional.map(x=>x.mark==='見直す'?{...x,how:'朝と同じです。休むときは、夜も休みます'}:emptying?{...x,how:'朝と同じです'}:x)
    const drug=has(a,'cond','derm')?[item('処方された塗り薬','順番と量は、医師や薬剤師の指示に従います','治療')]:[]
    const two=today.some(x=>x.act==='nia'&&x.at==='T')?'額と鼻はナイアシンアミドの入ったもの、頬は今のもので。':''
    const moist=item(cream?cream.kind:'保湿剤',before(cream,'cream')+(two||(cream?.owned&&!cream.swap?'今のものを、':cream?cream.pick+'。':''))+where+(med?'。シミを防ぐ薬用のものに置き換えてもかまいません':''),held(cream,'cream'))
    const retinol=today.find(x=>x.act==='retinol'),beside=today.some(x=>x.act==='acid'&&x.at==='T')?'額と鼻はサリチル酸の入ったもの、頬は今のもので。':''
    const washing=({name,how})=>name==='ぬるま湯'?item(name,how):item(wash?wash.kind:name,before(wash,'wash')+beside+how,held(wash,'wash'))
    return {
      am:[washing(SkinType.morning(type)),...drug,...optional,moist,ask?item('日焼け止め','合うものが分かるまでは、帽子・日傘・日陰で。荒れずに使えている1本があれば、それを'+(type.T.moist<2?'、額と鼻にも':''),'調べてから'):
        item('日焼け止め',sun?.wait?'毎朝塗るのは、最初の答え合わせのあとから。外に長くいる日'+far+'、待たずに'+(type.T.moist<2?'、額と鼻にも':'')+'塗ります':'外に出る前、最後に。'+(guide.doubt?.step||'')+(guide.month+1)+'月の目安は、'+SkinPick.level(guide.plan.single?guide.plan.strong:guide.plan.all[guide.month])+'。人差し指と中指の長さ分'+(type.T.moist<2?'を、額と鼻にも':''),sun?mark(sun):has(a,'have','sun')?'手持ち':'次に探す')],
      pm:[...(a.make==='no'&&!guide.water?[]:[item('メイク・日焼け止めを落とす',(a.make==='daily'||!a.make?'寝る前に必ず。':'使った日だけ。')+(guide.water?'水に強い日焼け止めは、オイルなどを、こすらずになじませて':'製品の表示どおりに。「石けんで落とせる」日焼け止めだけの日は、省けます'))]),washing(SkinType.evening(type)),...drug,...again,
        ...(!retinol?[]:retinol.kept?[item('レチノールの入ったもの','今の回数のまま、少量','手持ち')]:[item('レチノールの入ったもの','日焼け止めを毎日塗れるようになってから。週2回、少量','そのあとで')]),moist]
    }
  }

  // Everything a professional would ask first, in the visitor's own words.
  // Rows are [label, text, where it belongs]; nothing here is a judgement.
  const concernText=(a,k)=>[labelOf(k+'L',a[k+'L']),labelOf(k+'T',a[k+'T']),list(a[k+'W']).map(x=>places[x]).filter(Boolean).join('・'),
    ...(k==='acne'?[inflamed(a)&&a.acneN?'赤いニキビは片側に'+labelOf('acneN',a.acneN):'',a.acneS==='no'?'跡はない':labelOf('acneS',a.acneS)]:[]),
    ...(k==='spots'?[a.spotsC==='yes'?'最近、形・色・大きさが変わったものがある':a.spotsC==='no'?'最近の変化はない':a.spotsC==='unk'?'最近変わったかは、わからない':'',a.spotsT==='haze'?{yes:'左右に、同じように出る',no:'片側だけ、または左右で違う'}[a.spotsB]:'']:[]),
    ...(k==='mark'?[{yes:'新しいニキビは、今もできる',no:'新しいニキビは、ほとんどできない'}[a.markN]]:k==='eyes'?[{itch:'かゆくて、目もとをこする',makeup:'メイク落としや洗顔で、目もとをこする',habit:'くせで、目もとを触る、こする',no:'目もとは、ほとんどこすらない'}[a.eyesR]]:[])].filter(Boolean).join('、')
  const rowNames={since:'始まった時期',tried:'試したこと',trig:'悪くなるとき',habw:'洗い方',habl:'習慣',goal:'叶えたいこと',feel:'洗顔後の肌',oil:'あぶらの出方',foam:'洗顔料を使うとき',best:'調子が良かったとき',back:'変えたあとの悩み',sting:'しみやすさ',tan:'日焼けの反応',past:'合わなかった商品',poor:'合わなかった成分',avoid:'避けたいもの',age:'年代',cond:'妊娠・授乳・通院',have:'使っているもの',make:'メイク・日焼け止め',outside:'外にいる時間',screen:'日焼け止めの悩み',itchy:'荒れた日焼け止め'}
  const NOTHING=['特にない','基本の手入れを知りたい']
  // Two kinds of blank: a question that was passed on purpose, and one that was never reached.
  const blanks=(a,on)=>[...new Set(flow(a,true).filter(id=>on(a,id)).map(id=>owner(id)?concerns[owner(id)].name+'の一部':rowNames[id]).filter(Boolean))].join('、')
  function summary(a,items=[],skin={answers:a,verdicts:{},ng:[]}){
    const text=(id,skip=['none'])=>list(a[id]).filter(v=>!skip.includes(v)).map(v=>labelOf(id,v)).filter(Boolean).join('、')
    const l=learn(items,skin),row=(label,value,where='rows')=>value?[[label,value,where]]:[]
    const poor=[...l.ng,...list(a.poor).filter(v=>v!=='none').map(v=>labelOf('poor',v)),...l.suspects.filter(s=>s.bad>1).map(s=>s.name+'（合わなかった'+s.bad+'本に共通）')]
    const products=l.rated.filter(x=>x.v==='bad').map(x=>x.item.title+(x.r.length?'（'+x.r.map(r=>reactions.find(([k])=>k===r)[1]).join('、')+'）':'')).join('、')
    // "None" is an answer worth handing over; a question left open is listed as such.
    const told=(id,none='なし')=>text(id)||(has(a,id,'none')?none:'')
    return [
      ...picked(a).map((k,i)=>[i?'ほかに気になること':'いちばん気になること',k==='base'?(nameless(a)?NAMELESS+'（くわしくは、口頭でお伝えします）':NOTHING.join('。')):concerns[k].name+(concernText(a,k)?'（'+concernText(a,k)+'）':''),'care']),
      ...row('ここ数日の症状',told('now')),...(SkinClinic.sore(a)?row('急ぐ症状',told('alarm')||'未回答','sign'):[]),
      ...row('年代',text('age')),...row('始まった時期',text('since')),...row('悪くなるとき',told('trig',labelOf('trig','none'))),...row('試したこと',told('tried','まだ何もしていない')),...row('試した結果',SkinInsight.results(a,{care:picked(a),barred:barring(a,items,skin),checks:skin.checks}).slice(-6).map(x=>'・'+x.text).join('\n')),...row('調子が良かったとき',a.best==='none'?'':text('best')),...row('変えたあとの悩み',told('back',labelOf('back','none'))),
      ...row('使っているもの',told('have')),...row('いまの日焼け止めの表示',text('spf',['unk'])),...row('メイク・日焼け止め',text('make')),
      ...row('洗い方・習慣',[text('habw'),text('habl'),has(a,'cond','out')?labelOf('cond','out'):''].filter(Boolean).join('、')||(has(a,'habw','none')&&has(a,'habl','none')?'当てはまるものなし':'')),
      ...row('洗顔後の肌',text('feel')),...row('昼すぎのあぶら',oilTold(a)?'':text('oil')),...row('洗顔料を使うとき',text('foam')),...row('しみやすさ',text('sting')),...row('日焼けの反応',text('tan')),
      ...row('外にいる時間',[text('outside'),text('area')].filter(Boolean).join('。')),...row('日焼け止めの悩み',[told('screen','ない・使ったことがない'),text('itchy',['unk'])?'荒れたのは、'+text('itchy'):''].filter(Boolean).join('。')),
      ...row('合わなかった成分',[...new Set(poor)].join('、')||(has(a,'poor','none')?labelOf('poor','none'):'')),...row('合わなかった商品',products||(a.past==='none'?'なし':text('past'))),
      ...row('避けたいもの',told('avoid')),...row('妊娠・授乳・通院',text('cond',['none','out','patch'])||(has(a,'cond','none')?'なし':list(a.cond).length?'選択なし':'')),...row('薬でのかぶれ',has(a,'cond','patch')?labelOf('cond','patch'):''),
      ...row('叶えたいこと',text('goal')),...row('好みと予算',taste.map(id=>a[id]==='any'?'':text(id)).filter(Boolean).join('、')),
      ...row('わからない・答えない項目',blanks(a,passed)),...row('答えなかった項目',blanks(a,unsaid)),
      ...row('施術・診察の前に',SkinClinic.picks(a).map(k=>SkinClinic.before[k][1]).join('、')||(has(a,'pre','none')?'どれもない':''),'pre')
    ]
  }

  // ---- The fictional face. Answers become starting values for the drawing only.
  function toProfile(a){
    const care=picked(a),lv=k=>care.includes(k)?Number(a[k+'L'])||2:0,at=(k,v)=>v[lv(k)]
    let wet=at('dry',[58,42,28,12]),wetT=wet+10
    if(a.feel==='tight'){wet-=6;wetT-=10}
    if(a.feel==='part')wet-=6
    let oilT=at('shine',[{tzone:62,all:70,little:30}[a.oil]||44,62,78,94]),oil=a.shineT==='tzone'||!lv('shine')?{all:55,little:20}[a.oil]||30:oilT-12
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
    const lines=(side,day)=>['smile','always','deep'].includes(a.linesT)?profile[6]:Math.round(profile[6]*(1-.4*Math.max(0,Math.min(1,(cheek[side][day][0]-profile[1])/45))))
    return {profile,cheek,tzone,lines,use,generic}
  }
  const watch={
    dry:['洗顔後のつっぱりや粉ふきが減ったか','季節が変わっても同じ量で足りるか','今の保湿剤を続けるか、質感を変えるか決める'],
    shine:['昼のテカリ方。同じ時間に見比べる','つっぱりが出ていないか','洗い方と保湿の量を見直す'],
    pores:['詰まりやざらつきが増えていないか','赤みや刺激が出ていないか','毛穴の形そのものは、この絵では変えていません'],
    acne:['増えていないか。4〜8週は様子を見る目安とされます','数が減らないなら皮膚科に相談する','あとの赤みや色は、薄くなるまで長くかかることがあります'],
    spots:['日焼け止めを毎日塗れているか','新しいシミが増えていないか','薄くなるまで6〜12か月、深いものは年単位とされます。90日で変わらなくても不思議ではありません'],
    lines:['乾いたときの目立ち方','目元にしみないか','深いシワは、保湿では変わりにくいものです'],
    mark:['新しいニキビが増えていないか','跡の数が増えていないか。濃さは、まだ変わらなくても不思議ではありません','赤みは数か月、茶色い色は薄くなるまで6〜12か月、深いものは年単位とされます'],
    dull:['ざらつきが減ったか。こすっていないか','同じ光で撮った写真の、首との色の差','日焼け止めを毎日塗れているか'],
    eyes:['目もとをこする回数が減ったか','上を向いたときに薄くなるか。形の影は、化粧品では変わりにくいものです','色のクマは、同じ光の写真で見比べる'],
    sag:['朝の、同じ時刻に撮った写真。夕方は深く見えます','日焼け止めを毎日塗れているか','形そのものは、化粧品では変わりにくいものです'],
    red:['赤みが2週間以上続くなら皮膚科へ','赤くなる場面をメモする','落ち着いてから、次の1つを試す'],
    base:['赤み、かゆみ、ブツブツが出ていないか','数を増やさずに、切らさず使えたか','最初の写真と並べて、気になる所が出てきたか']
  }

  // ---- Pictures. Drawn from the app's own AI-made face by tools/skin-pictures.py.
  // No visitor photo and no photo of a real person is used.
  const cheek={x:201,y:338},eye={x:186,y:268},brow={x:302,y:146}
  const plain={shine:'brow',pores:'nose',lines:'eye',dull:'dull',eyes:'eyes',sag:'sag'}
  const pictureName=(id,v)=>{
    const k=id.slice(0,-1)
    return id==='care'?(v==='none'?'cheek-0':v+'-2'):id.endsWith('W')?v+'-0':!id.endsWith('L')?(v==='red'?'bump':v):v==='0'?(plain[k]||'cheek')+'-0':k+'-'+v
  }
  const pictureFile=(id,v)=>'p-'+pictureName(id,v)+'.webp'
  const picture=(id,v)=>`<img src="${pictureFile(id,v)}" width="340" height="340" alt="" decoding="sync">`
  const seats=[[.5,.47],[.3,.35],[.7,.6],[.36,.68],[.68,.3],[.2,.55],[.55,.78],[.82,.45],[.45,.2],[.17,.22],[.85,.77],[.27,.85],[.62,.45],[.4,.52],[.76,.17],[.12,.72],[.9,.3],[.55,.32],[.33,.2],[.48,.64],[.7,.86],[.23,.44],[.6,.12],[.8,.62],[.1,.4],[.42,.9],[.92,.6],[.35,.08],[.63,.7],[.25,.67]]
  function dab(c,x,y,rx,ry,color,alpha,hard=0){
    c.save();c.translate(x,y);c.scale(rx,ry)
    const g=c.createRadialGradient(0,0,hard,0,0,1)
    g.addColorStop(0,'rgba('+color+','+alpha+')');g.addColorStop(1,'rgba('+color+',0)')
    c.fillStyle=g;c.fillRect(-1,-1,2,2);c.restore()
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
      else if(['clear','raised'].includes(a.spotsT)){if(i<(Number(a.spotsL)||2))dab(c,X,Y,8,6.5,'132,80,48',.6,.6)}
      else dab(c,X,Y,2.6,2.2,a.spotsT==='scar'?'158,72,60':'134,82,48',.62,.3)
    })
    c.restore()
  }

  // guest: '' for the owner of the device, 'sheet' or 'full' on a shared tablet.
  function create({btn,icon,esc,bottle,state,items,engine,paint,voice=()=>'',guest=()=>'',now=Date.now}){
    const fresh=()=>({answers:{},verdicts:{},ng:[]})
    const skin=()=>state().skin||fresh()
    const edit=change=>{const s=state();s.skin=s.skin||fresh();change(s.skin)}
    const answers=()=>skin().answers
    const result=()=>read(answers(),items(),skin(),now())
    // walk: every question. gaps: only unanswered ones. one: a single correction.
    // anew: every answer is given again. held: what was under way before a correction.
    let at=0,mode='walk',day=90,zone=0,part='read',spoken=null,warned=false,anew=false,held=null,reply=null,unfolded='',saidSome=false
    const DAY=864e5,midnight=t=>{const d=new Date(t);return new Date(d.getFullYear(),d.getMonth(),d.getDate()).getTime()}
    // Dates count from the day the questions were finished, not from today.
    const from=()=>skin().asked||now()
    const dateAfter=days=>{const d=new Date(from()+days*DAY),left=Math.round((midnight(d)-midnight(now()))/DAY);return {m:d.getMonth()+1,d:d.getDate(),left}}
    const on=days=>{const x=dateAfter(days);return x.m+'月'+x.d+'日'}
    const gone=()=>Math.round((midnight(now())-midnight(from()))/DAY),cards=r=>r.insight?[r.insight.lead,...r.insight.others]:[]
    // What is under way keeps its own first day, whatever is changed beside it. A way of
    // doing things that was tried to its end is remembered, so that it is not shown again.
    function running(){
      const r=has_()?result():null,was=Object.entries(skin().runs||{}).filter(([id])=>/^way-/.test(id))
      return Object.fromEntries([...was,...(r?.insight?[...cards(r),r.insight.way]:[]).filter(x=>x.on&&x.id!=='way-keep').map(x=>[x.id,Math.min(now(),from()+x.start*DAY)])])
    }
    function replan(change,over=[],runs=running()){
      for(const id of over)delete runs[id]
      edit(s=>{change(s);s.asked=now();if(Object.keys(runs).length)s.runs=runs;else delete s.runs})
    }
    // After a single correction the visitor is back on the tab it was made from.
    function finish(){
      if(anew)edit(s=>{delete s.runs;if(s.checks)s.walked=now();s.asked=now()})
      else replan(()=>{},[],held||{})
      anew=false;held=null;reply=null
      if(mode!=='one')part='read'
      return 'done'
    }
    const steps=()=>flow(answers(),guest()==='sheet')
    const has_=()=>done(answers())
    function start(again=false){
      const first=steps().findIndex(id=>unsaid(answers(),id))
      at=again||first<0?0:first
      mode=again||first<1?'walk':'gaps';spoken=null;unfolded='';anew=again;held=again?null:running()
    }
    function jump(id){const i=steps().indexOf(id);if(i<0)return false;held=running();anew=false;at=i;mode='one';spoken=null;unfolded='';return true}
    // The reply repeats the answer in the visitor's own words, and shows the change
    // it makes to the plan only when it really makes one.
    const closers=['ですね。','、わかりました。','なんですね。']
    const replies={
      since:q=>q+'からなんですね。',tried:q=>q+'。いろいろ試してこられたのですね。',trig:q=>'きっかけは'+q+'。備え方も、あとでお渡しします。',
      habw:q=>q+'。話してくださって、ありがとうございます。',habl:q=>q+'。言いにくいことも、助かります。',goal:q=>q+'。そこを目指しましょう。',
      feel:q=>q+'のですね。よくわかります。',oil:q=>q+'なのですね。場所で分けて考えます。',best:q=>q+'ですね。そこは残して、ほかを変えます。',back:()=>'ありがとうございます。同じ裏目を、くり返さない提案にします。',avoid:q=>q+'は、避けて選びますね。',cond:q=>q+'。大事なことを、ありがとうございます。',acneN:q=>q+'くらいですね。数えてくださって、ありがとうございます。',acneS:q=>q+'のですね。増やさない方法も、一緒に考えます。',eyesR:q=>q+'のですね。そこから、手を打てそうです。',
      tan:q=>q+'のですね。日焼け止めの使い方に生かします。',area:q=>q+'ですね。その地域の日差しで考えます。',outside:q=>q+'ですね。塗り直す間隔も、合わせます。',screen:q=>q+'。起きにくいものを探しますね。',itchy:q=>q+'だったのですね。大事な手がかりです。',spf:q=>q+'ですね。今の日差しに足りるか、確かめます。',age:q=>q+'ですね。',poor:q=>q+'は、おすすめから外しますね。',
      have:q=>q+'をお使いなんですね。',time:q=>'朝も夜も、'+q+'に収まる手順にしますね。',tex:q=>q+'塗り心地で探しますね。',cost:q=>q+'で考えますね。'
    }
    const calm={care:'困っていることがないのは、いいことです。基本だけ、確かめましょう。','care other':'名前が見つからなくても大丈夫です。手がかりから、一緒に探します。',best:'これから、一緒に見つけていきましょう。','best item':'その1本が、大事な手がかりです。あとで登録できます。',back:'わかりました。出てきたときに、戻せるように進めます。','oil little':'あぶらは、あまり出ないのですね。','foam both':'朝も夜も、洗顔料を使うのですね。','foam night':'朝は、水かぬるま湯なのですね。','foam am':'洗顔料は、朝だけなのですね。','foam rare':'洗顔料は、ほとんど使わないのですね。',now:'ヒリヒリやかゆみは、ないのですね。よかったです。',alarm:'急ぐ症状がなくて、よかったです。','acneS no':'いまは、跡はないのですね。','markN yes':'まだ、できているのですね。そちらを先に考えます。','markN no':'新しいものは、止まっているのですね。','spotsB yes':'左右に、同じように出るのですね。大事な手がかりです。','spotsB no':'左右で、違うのですね。','spotsC unk':'わからなくても大丈夫です。見比べ方を、あとでお渡しします。','spotsB unk':'わからなくても大丈夫です。あとで、鏡で見てみてください。','eyesR no':'こすらないのは、いいことです。','eyesT unk':'わからなくて大丈夫です。あとで、見分け方をお渡しします。','dullT pale':'だるさや息切れもあるのですね。体のことも、あとでお伝えします。',tried:'まだ何も試していないのですね。はじめの一歩から考えましょう。',trig:'思い当たらなくても大丈夫です。',habw:'肌にやさしい洗い方ができています。',habl:'いい習慣です。そのまま続けましょう。',
      screen:'困ったことは、ないのですね。使い心地を優先して選びます。','itchy unk':'わからなくても大丈夫です。どちらでもよいように選びます。','spf unk':'大丈夫です。見分け方を、あとでお渡しします。',past:'合わなかったものは、ないのですね。',poor:'わかりました。候補は広く考えます。',avoid:'わかりました。候補は広く考えます。',have:'いまは何も使っていないのですね。3つから始めましょう。',
      'tex any':'塗り心地は、おまかせですね。','cost any':'予算は、これから考えましょう。','feel fine':'つっぱりもベタつきもないのですね。','sting rare':'しみにくい肌なのは、心強いです。','sting often':'しみやすい肌なのですね。刺激の少なさを優先します。','make no':'夜の落とすケアは、省けそうです。','past lost':'思い出せなくても大丈夫です。次に使うものから、記録していきましょう。'}
    function listen(id){
      const a=answers(),v=list(a[id]).filter(x=>x!=='none'),said=v.map(x=>labelOf(id,x)).filter(Boolean)
      const quote=said.length?'「'+said.slice(0,2).map(shortly).join('」「')+'」'+(said.length>2?'など':''):''
      const only=calm[id+' '+v[0]]||!quote&&calm[id],kind=/^[a-z]+([LTWC])$/.exec(id)?.[1]
      const text=a[id]===undefined?(id==='age'?'わかりました。':'わかるところだけで大丈夫です。'):only||(!quote?'わかりました。':id==='now'?quote+'ですね。大切なことから、先にお伝えします。':
        kind==='L'?'いまは'+quote+'くらいですね。':kind==='C'?(v[0]==='yes'?'教えてくださって、ありがとうございます。大切なことです。':'いまは、変化はないのですね。'):replies[id]?.(quote)||quote+closers[at%3])
      const change=done(a)&&read(a,items(),skin()).notes.find(n=>n.id===id)?.to||''
      spoken={text,change:change.length<=46?change:''}
    }
    // Whoever has named a symptom sees the whole list again. After "there is something",
    // an earlier "calm" is not shown as the answer until a line of the list is chosen.
    const blankList=id=>saidSome&&unfolded===id
    const folded=id=>!!questions[id].fold&&unfolded!==id&&!list(answers()[id]).some(v=>v!=='none')
    // Leaving a question on purpose is remembered, until it is answered after all.
    const pass=id=>edit(s=>{const next={...s.answers};delete next[id];next['x'+id]='1';s.answers=tidy(next,id)}),must=id=>['now','alarm','care'].includes(id)
    function choose(v){
      const id=steps()[at],q=questions[id],before=answers(),quick=v==='none'&&folded(id),startOver=v==='none'&&blankList(id)
      if(q.fold)unfolded=id
      if(v==='pass'){if(!q.pass)return 'same';pass(id);return forward()}
      saidSome=!!q.fold&&v==='some'
      if(saidSome){spoken={text:'教えてくださって、ありがとうございます。',change:''};return 'next'}
      const next=quick||startOver?tidy({...before,[id]:[v]},id):answer(before,id,v)
      if(next===before)return q.max?'full':'same'
      edit(s=>s.answers=next)
      if(id==='alarm')warned=false
      if(q.multi&&!quick)return 'stay'
      const step=forward()
      return id==='past'&&['one','many'].includes(v)&&step==='next'&&!guest()?'offer':step
    }
    function forward(){
      const id=steps()[at]
      // "Back without a change" on a single correction is no answer.
      if(!must(id)&&unsaid(answers(),id)&&(mode!=='one'||questions[id].multi))pass(id)
      listen(id);unfolded=''
      // An urgent sign comes before the next question, once for each answer.
      // Trouble breathing is never passed over while it stays chosen.
      const urgent=id==='alarm'?SkinClinic.signs(answers()):[]
      if(urgent.includes('breath')||urgent.length&&!warned){warned=true;return 'alarm'}
      const gap=steps().findIndex((id,i)=>unsaid(answers(),id)&&(mode==='one'||i>at))
      if(mode==='one'){
        // A corrected answer may open one question of its own; new concerns open several.
        const opens={now:'alarm',acneT:'acneN',spotsT:'spotsB',shineT:'oil',screen:'itchy',have:'spf'}[id],i=steps().indexOf(opens)
        if(i>=0&&unsaid(answers(),opens)){at=i;return 'next'}
        if(id!=='care'||gap<0)return finish()
        at=gap;mode='gaps';return 'next'
      }
      if(mode==='gaps'){if(gap<0)return finish();at=gap;return 'next'}
      if(at>=steps().length-1)return finish()
      at++;return 'next'
    }
    const backward=()=>{if(unfolded&&(saidSome||!answers()[unfolded])){unfolded='';spoken=null;return true}if(at<1)return false;at--;mode='walk';spoken=null;unfolded='';return true}
    // The page takes the colour of what is being talked about.
    function tone(screen='karte'){
      const a=answers(),top=easy(a)?'dry':picked(a)[0]||'dry'
      if(screen==='urgent')return 'red'
      if(screen!=='ask')return ['karte','sheet'].includes(screen)&&done(a)&&read(a,items(),skin()).stop?'red':top
      const id=steps()[at]
      return id==='alarm'?'red':owner(id)||['','lines','shine','spots','pores'][chapterOf(id)]||top
    }
    const placeText=k=>list(answers()[k+'W']).map(x=>places[x]).filter(Boolean).join('・')
    function ask(){
      const all=steps(),id=all[at],q=questions[id],now=blankList(id)?[]:list(answers()[id]),firm=must(id),fold=folded(id),lost=nameless(answers())
      // The redness of pimples is asked about on its own, so it does not count as a symptom here.
      // Whoever sees that the concern comes next need not wonder where to put it now.
      const pimply=picked(answers()).some(k=>['acne','mark'].includes(k)),after_=pimply?'ニキビの赤みや痛みは、このあと聞きます。':fold&&!easy(answers())?'選んだ悩みは、このあとくわしく聞きます。':''
      const note=id==='past'&&guest()?'商品の名前は、あとでスタッフに伝えてください。':!q.fold?q.note:(fold?q.note:'いくつでも。新しい化粧品をすすめる前に、大切なことをお伝えします。')+after_
      // What fits none of the pictures or lines has a line of its own below them.
      const below=id==='care'?['other']:q.pass?['pass']:[],last=v=>btn('ans27','<span>'+(v==='pass'?q.pass:labelOf(id,v))+'</span>','opt27 none53',v,'aria-pressed="'+(v==='pass'?passed(answers(),id):now.includes(v))+'"')
      const two=(t,s)=>'<b>'+t+'</b><small>'+s+'</small>'
      const rows=fold?[['none',two(q.fold[0][0],lost?'つらくはない。見た目や手ざわりが気になるだけ':easy(answers())?'つらいところは、とくにない':q.fold[0][1])],['some',two(...q.fold[1])]]:q.fold?[...q.o.slice(1),q.o[0]]:q.o.filter(([v])=>!below.includes(v)&&(!retired(id,v)||now.includes(v)))
      const top=!easy(answers())&&concerns[picked(answers())[0]]?.name,title=id==='since'&&top?'「'+top+'」が気になり始めたのは？':id==='tried'&&top?'「'+top+'」のために、試したことは？':q.fold&&!fold?q.more:q.q
      const order=v=>q.max&&v!=='none'&&now.includes(v)?'<i class="rank27">'+(now.indexOf(v)+1)+'</i>':''
      // The first question of a chapter that is really asked.
      const ch=chapterOf(id),opening=ch>0&&chapterOf(all[at-1])<ch
      const names=picked(answers()).map(k=>concerns[k].name+(placeText(k)?'（'+placeText(k)+'）':'')).join('、')
      // The type is named as soon as it is known, except on a clinic's tablet and beside symptoms.
      const known=ch===2&&opening&&guest()!=='sheet'&&!SkinClinic.sore(answers())?SkinType.line(SkinType.read(answers())):''
      const say=mode==='one'?'ここだけ、直しましょう。':opening?(ch===1?(lost?'わかりました。':easy(answers())?'困りごとは、ないのですね。':names+'ですね。')+'次は、あなたの肌タイプを確かめます。':ch===2?(known||'ありがとうございます。')+'次は、きっかけと普段の習慣を教えてください。':ch===3?'ありがとうございます。次は、日差しのことを。'+(guest()==='sheet'?'':'日焼け止めを、数値と種類まで選びます。'):'あと少しです。最後に、合うもの・合わないものを確かめます。'):spoken?.text||(at?'つづきから聞かせてください。':'こんにちは。今日の肌のこと、聞かせてください。')
      return `<div class="ask27"><div class="talk31"><div data-drop="${tone('ask')}" data-smile="${id==='alarm'?0:at?.7:1}"></div><p class="say31" role="status">${say}${!opening&&spoken?.change?'<small><b>手順に反映</b>'+spoken.change+'</small>':''}</p></div>
        <div class="card31"><p class="chapter28"><b>${ch+1} / ${chapters.length}　${chapters[ch][0]}</b><span>${at&&picked(answers()).length?at+1+' / '+all.length:at+1+'問目'}</span></p>
        <div class="bar27"><progress max="${all.length}" value="${at+1}" aria-label="質問の進み具合"></progress></div>
        <div class="step31" data-q="${id+(fold?'-':'')}">${guest()&&!at?'<p class="meta told31">答えるのは自由です。答えは、この端末の中だけで1枚のシートにまとめ、終わると消します。外へは送りません。</p>':''}<h3 tabindex="-1">${title}</h3>${note?'<p class="meta">'+note+'</p>':''}
        <div class="${q.pic?'pics27':'opts27'}" role="group" aria-label="${title}">${rows.map(([v,label])=>
          btn('ans27',(q.pic?picture(id,v)+'<span>'+label.replace(/・/g,'・<wbr>'):'<span>'+label)+'</span>'+order(v),q.pic?'pic27':'opt27',v,'aria-pressed="'+now.includes(v)+'"')).join('')}${below.map(last).join('')}</div>
        ${id==='care'&&lost?'<div class="near53"><p>もしかして、この言い方なら近いですか？</p><div>'+byWord.map(([t,k])=>btn('ans27','<span>'+t.replace(/・/g,'・<wbr>')+'</span><small>'+concerns[k].name.replace('・','・<wbr>')+'へ</small>','chip',k)).join('')+'</div><p class="meta">どれも違うときは、このまま「次へ」。手がかりから、一緒に探します。</p></div>':''}
        ${q.pic?'<p class="art31">AIで作った架空の肌です。近いものを選ぶための目安で、診断ではありません。</p>':''}</div>
        ${q.multi&&!fold?'<div class="go31">'+btn('next27',mode==='one'?'決定':now.length||firm?'次へ':'選ばずに次へ','main24 full','',now.length||!firm?'':'disabled')+'</div>':''}
        <div class="foot31">${at&&mode!=='one'?btn('prev27','前の質問','link24'):'<span></span>'}${!firm&&!q.multi&&(mode==='one'||now.length||!q.pass||passed(answers(),id))?btn('next27',mode==='one'?'変えずに戻る':now.length||passed(answers(),id)?'次の質問':id==='age'?'答えない・とばす':q.o.some(([,t])=>/わからない/.test(t))?'この質問をとばす':'わからない・とばす','link24'):''}</div></div></div>`
    }
    // The pictures of the next questions, so that they are at hand when their turn comes.
    const ahead=(from=at+1)=>steps().slice(from).filter(id=>questions[id].pic).slice(0,3).flatMap(id=>questions[id].o.filter(([v])=>v!=='other'&&!retired(id,v)).map(([v])=>pictureFile(id,v)))
    const left=()=>steps().filter(id=>unsaid(answers(),id)).length
    function home(){
      const l=learn(items(),skin()),any=l.rated.length||l.ng.length,r=has_()?result():null,today=r?due(r):[],lead=today[0]||r?.insight?.lead
      const left_=lead?dateAfter(lead.start+lead.days).left:null,tile=(act,css,title,note,img)=>`<button type="button" class="second27 ${css}" data-do="${act}"><span><b>${title}</b><small>${note}</small></span><img src="t-${img}.webp" width="300" height="300" alt="" loading="lazy" decoding="async"></button>`
      return `<div class="home27">
        <button type="button" class="big27 hello31" data-tone="${tone()}" data-do="${r?'karte27':'ask27'}"><span><i>${today.length?'答え合わせの日です':r?'おかえりなさい':'はじめまして'}</i><b>${r?phrase(lead?.title||r.plan?.title||'あなたの相談の結果'):'肌の相談をはじめる'}</b><small>${today.length?'どう変わったかを選ぶと、次の一手が出ます。1分ほど':r?(left_===null?'相談の結果を開く':'答え合わせまで、あと'+left_+'日'):'絵を選びながら、じっくり聞きます。8分ほど'}</small></span><span data-drop="${tone()}" data-smile="1"></span></button>
        ${r&&left()?btn('ask27','まだ答えていない質問が'+left()+'問あります','minor full'):''}
        ${tile('shop29','','買う前チェック','成分表を撮って、候補になるか確かめる','cream')}
        ${tile('learn27','','合う成分・合わない成分',any?'評価したもの '+l.rated.length+'本　／　疑わしい候補 '+(l.suspects.length+l.ng.length)+'種':'使ったコスメを登録して、合わない成分を絞り込む','serum')}
        ${r?btn('again27','最初から答え直す','link24 full'):''}</div>`
    }
    const nameOf=k=>k==='base'&&nameless(answers())?NAMELESS:concerns[k].name
    const brief=k=>{
      if(k==='base')return nameOf(k)
      const a=answers(),level=labelOf(k+'L',a[k+'L']),kind=labelOf(k+'T',a[k+'T'])
      return concerns[k].name+(level||kind?'<small>'+[level,kind,placeText(k)].filter(Boolean).join('・')+'</small>':'')
    }
    const fork=([when,then],css)=>'<li class="'+css+'"><b>'+when+'</b><span>'+then+'</span></li>'
    const leaf=days=>{const x=dateAfter(days);return '<div class="leaf31"><small>'+x.m+'月</small><b>'+x.d+'</b><i>'+(x.left>1?'あと'+x.left+'日':x.left===1?'明日':x.left?'過ぎました':'今日')+'</i></div>'}
    const doctorBtn=()=>btn('part31',icon('note',18)+'受診で見せるシートを開く','minor full','tell')
    // Counted from the day it really began.
    const since=x=>{const left=dateAfter(x.start).left;return !x.on&&left<=0?'先の答え合わせのあとに':left?on(x.start)+'から':'今日から'}
    // Habits this visitor named that the card does not speak of. They cost nothing and begin with it.
    const alongside=x=>x.beside?.length?'<div class="with31"><dt>'+(result().insight.past.some(y=>y.live)?'ひきつづき、いっしょに':'いっしょに、今日から')+'</dt><dd><ul>'+x.beside.map(y=>'<li><small>'+(y.id==='acneW'?'ニキビの出る所：':'')+esc(labelOf(y.id,y.v))+'</small>'+y.to+'</li>').join('')+'</ul><p>買い足しは、要りません。'+(x.beside.some(y=>y.id!=='tried')?'良くなったら、これも続けます。':'')+'</p></dd></div>':''
    // One hypothesis: the answers it rests on, one act, one stop, a day to check.
    function hypothesis(x,first){
      // Two questions may share an answer in the same words.
      const seen=[...new Set(x.seen.map(s=>typeof s==='string'?s:labelOf(...s)))].map(t=>'<span>'+esc(t)+'</span>').join('')
      return `${seen?'<p class="based31"><b>手がかりにした答え</b>'+seen+'</p>':''}<p class="why31">${x.why}</p>
        ${x.twin?'<p class="wait33">「'+concerns[x.twin].name+'」の札と、同じ手順です。二重にはしません。'+(cards(result()).find(y=>y.of===x.twin)?.days===x.days?'同じ日に、一緒に見ます。':'始める日は同じで、答え合わせの日だけが違います。')+'</p>':!x.on?'<p class="wait33">始めるのは、先の答え合わせが済んでから。同じ場所を2つ同時に変えると、どちらが効いて、どちらが裏目に出たのかが分からなくなります。</p>':''}
        <dl class="plan31"><div class="do31"><dt>${since(x)}</dt><dd>${x.todo}</dd></div><div class="quit31"><dt>やめてよいこと</dt><dd>${x.quit}</dd></div>${first?alongside(x):''}</dl>
        <div class="test31"><div>${leaf((x.on?x.start:Math.max(x.start,gone()))+x.days)}<div><h4>この日に、答え合わせ</h4><p>${x.look}</p></div></div><ul class="fork31">${fork(x.yes,'yes31')}${fork(x.no,'no31')}${fork(x.turn,'turn33')}</ul>${first&&!guest()?btn('turn33','途中で、別の悩みが出たとき','minor full',x.id):''}${early(x)?btn('early36',x.visit?'受診したら、答え合わせをする':'確かめたら、答え合わせをする','minor full',x.id):''}</div>
        ${x.doctor?doctorBtn():''}${SkinProof.fold(x.papers,[...new Set([...x.pages,...(first?x.beside||[]:[]).flatMap(y=>y.pages)])],'この読み解きの根拠')}`
    }
    const leadCard=(x,again)=>`<div class="insight31"><h3>${x.id==='way-keep'?'このまま続けること':again?'次の一歩':'最初の一歩'}</h3>${hypothesis(x,true)}</div>`
    const knows=v=>has(answers(),'back',v),checkAt=()=>{const x=has_()&&result().insight?.lead;return x?from()+(x.start+x.days)*DAY:0}
    // The visitor's own record adds what went wrong, and the reading starts again.
    function remember(v,over=[],more=()=>{}){replan(s=>{s.answers={...s.answers,back:[...list(s.answers.back).filter(y=>y!=='none'&&y!==v),v]};more(s)},over);part='read'}

    // ---- The day of the check. Nothing is asked before it, except where one look or one
    // visit settles it. Not on a shared tablet, and not while the skin is sore.
    const due=r=>guest()?[]:cards(r).filter(x=>x.on&&x.start+x.days<=gone())
    const early=x=>!guest()&&x.on&&(x.visit||x.aye==='fix'||x.days<2)&&x.start+x.days>gone()
    const find=id=>has_()?cards(result()).find(x=>x.id===id):null
    const noted=(s,x)=>{s.checks=[...(s.checks||[]),x].slice(-40)}
    const entry=(x,r)=>({id:x.id,of:x.of,act:x.act,at:now(),r,d:Math.max(0,Math.min(400,gone()-x.start))})
    const quit36=y=>y.r==='off'&&y.end,fresh_=y=>y.of==='base'&&!(nameless(answers())&&y.end),reopen=y=>fresh_(y)?'気になることが、出てきた':'「'+nameOf(y.of)+'」'+(quit36(y)?'を、やっぱり相談する':'が、また気になってきた')
    const choices=x=>'<div class="opts27">'+SkinInsight.asks(x).map(([,label],i)=>btn('check36',label,'opt27',x.id+' '+i)).join('')+
      (x.id==='way-keep'?result().insight.kept.filter((y,i,l)=>(y.r==='good'||y.end)&&!l.slice(i+1).some(z=>z.of===y.of)).map(y=>btn('back36',reopen(y),'opt27',y.id)).join(''):'')+'</div>'
    function checkCard(l){
      const x=l[0]
      return `<div class="check36"><h3 tabindex="-1">答え合わせの日です</h3><p class="meta">${x.id==='way-keep'?'':nameOf(x.of)+'　'}${on(x.start)}から${x.visit?'':x.days+'日'}</p>
        <dl><dt>${x.visit?'すすめていたこと':'していたこと'}</dt><dd>${x.todo.replace(/^(?:今夜|今日)、|^明日の朝から、?/,'').replace(/明日の朝/g,'次の朝').replace(/、?(?:は、|も、)?今日から(?:休む|。)/g,m=>m.endsWith('休む')?'は休む':'。')}</dd>${x.beside?.length?'<dt>いっしょに変えたこと</dt><dd>'+x.beside.map(y=>y.to).join('')+'</dd>':''}<dt>見る所</dt><dd><b>${x.look}</b></dd></dl><h4>どうでしたか？</h4>${choices(x)}${l.length>1?'<p class="meta">このあと、「'+l.slice(1).map(y=>nameOf(y.of)).join('」「')+'」も聞きます。</p>':''}</div>`
    }
    const earlySheet=id=>{const x=find(id);return x?'<p><b>'+x.look+'</b></p>'+choices(x):''}
    // What an answer leads to: another question, a sheet with a choice, or a new plan.
    function check(value){
      const [id,i]=value.split(' '),x=find(id),row=x&&SkinInsight.asks(x)[i]
      if(!row)return {}
      const [key,label,text]=row
      if(key==='fix')return {ask:x.fix}
      if(key==='turn')return {turn:id}
      if(key==='not')return {title:'できない日があっても、かまいません',html:'<p>続けにくいのは、やり方が暮らしに合っていないからかもしれません。どちらで進めますか？</p>'+btn('not36','今日から、もう一度（'+x.days+'日）','main24 full','again '+id)+btn('not36','別の方法に進む','minor full','pass '+id)}
      if(key==='unsure')return {title:'はっきりしなくても、かまいません',html:'<p>見る所は、ここでした。</p><p><b>'+x.look+'</b></p>'+btn('not36','今日から、もう一度見る（'+x.days+'日）','main24 full','look '+id)+btn('not36','大きくは変わっていないとして、次へ','minor full','same '+id)}
      if(key==='worse')return {title:label,html:'<p>'+text+'</p>'+btn('dismiss','閉じる','main24 full')}
      if(key==='skip')replan(()=>{},[id])
      else replan(s=>{
        noted(s,entry(x,key==='derm'?'good':key))
        if(key==='derm')s.answers={...s.answers,cond:[...list(s.answers.cond).filter(v=>v!=='none'&&v!=='derm'),'derm']}
      },[id])
      part='read';reply=answerTo(x,key,label,text)
      return {fresh:true}
    }
    // The reply repeats the answer, says what it means, and names what comes next.
    function answerTo(x,key,label,text){
      const r=result(),next=cards(r).find(y=>y.of===x.of&&y.on&&y.id!=='way-keep')||r.insight?.lead,moved=next&&next.id!==x.id
      return {of:x.of,label,text,next:!moved||r.stop?'':next.id==='way-keep'?'これで、気になっていたことの答え合わせが、ひととおり済みました。':next.of===x.of?'次の一手は、下の「次の一歩」です。':'「'+concerns[x.of].name+'」は'+(key==='off'?'ここまでにして':key==='good'||key==='derm'?'このまま続けて':'いったん待って')+'、次は「'+concerns[next.of].name+'」です。'}
    }
    const replyCard=()=>reply?'<div class="reply36" role="status"><small>'+reply.label+'</small><p>'+reply.text+'</p>'+(reply.next?'<p><b>'+reply.next+'</b></p>':'')+'</div>':''
    function notDone(value){
      const [way,id]=value.split(' '),x=find(id)
      if(!x)return
      if(way==='again'||way==='look')replan(()=>{},[id])
      else replan(s=>noted(s,entry(x,way==='same'?way:'pass')),[id])
      const row=SkinInsight.asks(x).find(([k])=>k==='unsure')
      part='read';reply=way==='look'?{label:row?.[1]||'',text:'今日から、もう一度数えます。今日の肌を、明るい所で1枚撮っておくと、比べやすくなります。',next:''}:way==='same'?answerTo(x,way,row?.[1]||'','わかりました。はっきり分かるほどの変化はなかった、として進めます。'):way==='again'?{label:'できない日が多かった',text:'今日から、もう一度数えます。全部できなくても、できた日だけ印をつけておくと、比べやすくなります。',next:''}:answerTo(x,'pass','別の方法に進む','わかりました。続けられるものから選び直します。')
    }
    // It helped, and the trouble returned: the concern is open again.
    function returned(id){
      const y=result().insight?.kept.find(y=>y.id===id)
      if(!y)return
      // Nothing troubled this visitor before: now the concern itself is chosen.
      if(fresh_(y))return {ask:'care'}
      const x={id,of:y.of,act:y.act}
      replan(s=>noted(s,{...x,at:now(),r:'back',d:Math.max(0,Math.min(400,Math.round((midnight(now())-midnight(y.at))/DAY)))}))
      part='read';reply=answerTo(x,'back',reopen(y),quit36(y)?'試したことと日数は、「伝える」のシートに入っています。そのまま見せられます。':'教えてくださって、ありがとうございます。前と違うことを、1つだけ確かめます。')
    }
    const told36=y=>y.r==='off'?(y.end?'相談しないことにした':'気にしなくてよいと分かった'):(y.did||'受診した')+(y.label?'：'+y.label:'')
    const keptCard=l=>l.length&&!guest()?'<div class="use26 kept36"><h3>答え合わせが済んだこと</h3><p class="meta">'+(l.every(quit36)?'気が変わったら、いつでもここから再開できます。':'うまくいったことは、変えずに続けます。')+'</p>'+l.map(y=>'<div class="row28"><span><small>'+nameOf(y.of)+'</small><br>'+told36(y)+'</span>'+btn('back36',quit36(y)?'相談する':'また気になる','link24',y.id,'aria-label="'+reopen(y)+'"')+'</div>').join('')+'</div>':''
    const past36=y=>y.r==='pass'&&!y.label?(y.did||'受診')+'：できなかったので、別の方法へ':y.r==='back'?'また気になってきた':told36(y)
    const pastCard=l=>l.length&&!guest()?'<details class="more27"><summary>これまでの答え合わせ　'+l.length+'件</summary>'+l.slice().reverse().map(y=>{const d=new Date(y.at);return '<div class="row28"><span><small>'+(d.getMonth()+1)+'月'+d.getDate()+'日　'+(concerns[y.of]?nameOf(y.of):'')+'</small><br>'+past36(y)+'</span></div>'}).join('')+'</details>':''
    // Something new went wrong on the way. What was changed decides the one step
    // back, and the next reading may not repeat it.
    const turnSheet=(id='')=>'<p>始めたことが、裏目に出たのかもしれません。いちばん近いものを選んでください。</p><div class="rate27">'+SkinType.troubles.map(([k,n])=>btn('turned33',n,'opt27',(k+' '+id).trim())).join('')+btn('turned33','この中にない','opt27 none53',('none '+id).trim())+'</div>'
    function turned(value){
      const [k,id]=value.split(' '),x=find(id)||result().insight?.lead,v=x&&SkinType.flip(x.act,k)
      if(!x)return {}
      // What was put on or done when the skin turned red is not proposed again.
      if(k==='red'){
        if(!['clinic','still'].includes(x.act)){const was=entry(x,'turn');replan(s=>noted(s,was),[x.id])}
        return {ask:'now'}
      }
      if(v&&!has(answers(),'back',v)){
        const next={...answers(),back:[...list(answers().back).filter(y=>y!=='none'),v]}
        // The record keeps that it was tried, for the sheet and so that it is not proposed again.
        if((skin().checks||[]).some(y=>y.of===x.of)||!cards(read(next,items(),skin(),now())).some(y=>y.id===x.id&&y.of===x.of)){
          const was=entry(x,'turn')
          remember(v,[x.id],s=>noted(s,was));reply=answerTo(x,'turn','途中で、別の悩みが出た','同じ裏目を、くり返さない提案にしました。')
          return {fresh:true}
        }
      }
      // One step back, and the days are counted again.
      const late=due(result()).some(y=>y.id===x.id)
      if(late)replan(()=>{},[x.id])
      if(k==='none')return {fresh:late,title:'休むのは、1つだけ',html:'<p>いちばん新しく始めたものを、2週間休みます。ほかは、今のままで。</p><p>休んで引くなら、それが合わなかったのかもしれません。引かないときや、つらいときは、「伝える」のシートを持って皮膚科へ。</p>'+btn('dismiss','閉じる','main24 full')}
      return {fresh:late,title:'戻すのは、1か所だけ',html:'<p>良くなった所は、そのまま残せます。</p><ul class="fork31">'+fork(x.turn,'turn33')+'</ul><p class="meta">これに当てはまらないときは、いちばん新しく始めたものだけを休んで、2週間様子を見ます。それでも続くなら、「伝える」のシートを持って皮膚科へ。</p>'+btn('dismiss','閉じる','main24 full')}
    }
    const moreCards=(l,title)=>l.length?'<div class="use26 more31"><h3>'+title+'</h3>'+l.map(x=>'<details class="other31"><summary><small>'+(x.of==='way'?'進め方'+(x.start>0?'　'+since(x):''):nameOf(x.of)+'　'+(since(x)==='今日から'?'今日から、同時に':since(x)))+'</small><span>'+phrase(x.title)+'</span></summary>'+hypothesis(x)+'</details>').join('')+'</div>':''
    // While skin is sore: what to stop, when to be seen, how to bring things back.
    const restCard=(p,later)=>`<div class="insight31 rest31"><p class="why31">${p.why}</p>
        <ol class="stages31">${p.steps.map(([when,head,text])=>'<li><small>'+(when===0?'今日':typeof when==='number'?on(when)+'まで':when)+'</small><b>'+head+'</b><p>'+text+'</p></li>').join('')}</ol>
        ${doctorBtn()}${SkinProof.fold(p.papers||[],p.pages,'この順番の根拠')}</div>
        ${later.length?'<div class="use26 more31"><h3>落ち着いてから確かめること</h3>'+later.map(x=>'<details class="other31"><summary><small>'+concerns[x.of].name+'</small><span>'+phrase(x.title)+'</span></summary><p class="why31">'+x.why+'</p>'+SkinProof.fold(x.papers,x.pages)+'</details>').join('')+'</div>':''}`
    const review=()=>'<details class="more27 review28"><summary>答えの一覧を見る・1問だけ直す</summary>'+steps().map(id=>{
      const now=list(answers()[id]).map(v=>labelOf(id,v)).filter(Boolean).join('、')
      return '<div class="row28"><span><small>'+questions[id].q+'</small><br>'+(now||(passed(answers(),id)?questions[id].pass||'わからない・答えない':'未回答'))+'</span>'+btn('fix28','直す','link24',id,'aria-label="'+questions[id].q+'を直す"')+'</div>'}).join('')+'</details>'
    // A warning already told by the first card is not repeated above it.
    const told={'acne-deep':/^深くて痛い/,'spots-change':/^形・色/,'acne-care':/^治療中は/}
    const partNames={read:'読み解き',daily:'毎日',items:'使うもの',tell:'伝える'}
    // What stands on the bathroom shelf, by texture. Drawn, never a product.
    const texture=(name,how='')=>'<img src="t-'+({ぬるま湯:'water','メイク・日焼け止めを落とす':'oil',化粧水:'lotion',美容液:'serum',処方された塗り薬:'med'}[name]||(/^洗顔料/.test(name)?'foam':/^日焼け止め/.test(name)?'sun':/入ったもの$/.test(name)?'serum':/^薬用/.test(name)?'med':/^ジェル/.test(how)?'gel':'cream'))+'.webp" width="300" height="300" alt="" loading="lazy" decoding="async">'
    function karte(){
      const r=result(),l=learn(items(),skin()),lead=r.insight?.lead,today=due(r)
      // Right after a check, what follows for that concern comes first.
      const again=!!reply||!!r.insight?.past.some(x=>x.live),next_=reply&&cards(r).find(x=>x.of===reply.of&&x.on)||lead,top_=again&&!today.length&&!r.stop?next_:lead,rest_=cards(r).filter(x=>x!==next_)
      const flags=r.flags.filter(f=>!(lead&&told[lead.id]?.test(f)))
      // On the day of a check, and right after it, the question or the reply is what the page is for.
      const cover=`<div class="cover31${today.length||reply?' slim36':''}"><div data-drop="${tone()}" data-smile="${r.stop?0:1}"></div>
        <p class="who31">${top_?.id==='way-keep'?'答え合わせの、まとめ':top_?(r.type.id==='unsure'?'答えからの読み解き・':'<span>「'+r.type.name+'」の、</span>')+'<span>'+nameOf(top_.of)+'</span>':'答えからの読み解き'}</p><h3>${phrase(top_?top_.title:r.plan?r.plan.title:'今のケアを続けましょう')}</h3>
        <ol class="care27">${r.care.map(k=>'<li>'+brief(k)+'</li>').join('')}</ol>${answers().since?'<p class="meta">いちばん気になる悩みは「'+labelOf('since',answers().since)+'」から</p>':''}</div>
        ${flags.length?'<div class="flags27"><b>先に確認してください</b>'+flags.map(f=>'<p>'+f+'</p>').join('')+'</div>':''}`
      const go=(act,title,note)=>btn(act,'<span><b>'+title+'</b><small>'+note+'</small></span><span aria-hidden="true">›</span>','see26')
      const g=guest(),learnCard=g?'':go('learn27','合わなかった成分を絞り込む',l.rated.length?'評価したもの '+l.rated.length+'本':'今まで使ったものを登録すると、おすすめから外せます')
      const shopCard=g?'':go('shop29','買う前に、商品を確かめる','成分表を撮ると、あなたの答えと照らし合わせます')
      const diaryCard=g?'':go('diary28',skin().plan?'肌の記録を見る':'肌の記録をはじめる','30・60・90日に同じ絵で答えて、変化を見比べる')
      const tips=r.tips.length?'<div class="use26"><h3>今日から見直せること</h3><ul class="tips27">'+r.tips.map(t=>'<li>'+t+'</li>').join('')+'</ul></div>':''
      const foot=`<p class="guard26">選んだ答えをもとにした、一般的な案内です。診断や効果の保証ではありません。医師の監修は受けていません。合わないと感じたら使用をやめ、赤み、はれ、かゆみ、刺激、色の変化が出たときは皮膚科に相談してください。</p>
        <details class="refs26"><summary>参考にした資料</summary>${refs(r)}</details>${review()}${g?btn('counterEnd31','終了して、答えを消す','main24 full'):btn('again27','最初から答え直す','link24 full')+btn('forget27','相談の回答を消す','danger24 full')}${voice('この提案はどうでしたか？')}`
      const line=n=>'<li><small>'+n.from+'</small><span>'+n.to+'</span></li>'
      const notes=r.notes.length?'<div class="use26 notes28"><h3>あなたの答えから</h3><ul>'+r.notes.slice(0,3).map(line).join('')+'</ul>'+(r.notes.length>3?'<details class="more27"><summary>ほかに反映したこと　'+(r.notes.length-3)+'件</summary><ul>'+r.notes.slice(3).map(line).join('')+'</ul></details>':'')+'</div>':''
      const habits=r.habits.length?'<div class="use26"><h3>やめること・代わりにすること</h3><p class="meta">買い足さなくても、今日から変えられます。</p>'+r.habits.map(k=>{const h=habit(k,answers(),r.stop);return `<div class="item26 habit28"><p class="no28">${h.stop}</p><p class="yes28">${h.todo}</p><p class="how26">${h.why}</p>${SkinProof.fold(h.papers,h.refs)}</div>`}).join('')+'</div>':''
      const triggers=r.triggers.length?'<div class="use26"><h3>きっかけへの備え</h3>'+r.triggers.map(k=>{const t=SkinProof.triggers[k];return `<div class="item26"><p class="itemHead27"><b>${t.label}</b></p><p class="how26">${t.todo}</p>${SkinProof.fold(t.papers,t.refs)}</div>`}).join('')+'</div>':''
      const steps_=l=>'<ol class="steps28">'+l.map(s=>'<li>'+texture(s.name,s.how)+'<span><b>'+esc(s.name)+'</b>'+(s.mark?'<i class="'+({手持ち:'have28',見直す:'up28'}[s.mark]||'')+'">'+s.mark+'</i>':'')+'<small>'+esc(s.how)+'</small></span></li>').join('')+'</ol>'
      const daily=r.routine?'<div class="use26 daily28"><h3>朝と夜の手順</h3><p class="meta">夜に働く日は、「朝」を起きたあと、「夜」を寝る前と読みかえてください。</p><div class="ampm28"><div><h4>朝</h4>'+steps_(r.routine.am)+'</div><div class="night31"><h4>夜</h4>'+steps_(r.routine.pm)+'</div></div>'+SkinProof.fold([],['order','simple'],'順番の根拠')+'</div>':''
      // Nothing to buy is an answer too, with its reason and the day it is reviewed.
      // The next candidate belongs to the concern that is being checked, or there is none yet.
      // Only what the next step really is may be named.
      const jar=lead&&!lead.last&&{nia:'ナイアシンアミド',acid:'サリチル酸',retinol:'レチノール'}[r.insight.then()?.act],wait=lead&&!lead.last&&(r.keys.find(x=>x.for===lead.of&&x.after)||lead.act==='retinol'&&r.keys.some(x=>x.for===lead.of&&x.name==='レチノール')&&{name:'レチノール',after:'朝の日焼け止めが、毎日の習慣になって'}||jar&&{name:jar}),until=lead?on(lead.start+lead.days):'',after=r.products.find(p=>p.wait),first=[...r.review,...r.products].some(unsure)?'<p>その前に、「見直す」の印がついたものを、確かめてください。'+(g?'':'小さな文字は、下の「買う前に、商品を確かめる」で撮ると、読み取れます。')+'</p>':''
      const next=r.next?`<b>買うなら、まず${r.next.kind}</b><p>${r.next.pick}。表示は「${r.next.look.slice(0,3).join('」「')}」が手がかりです。</p>`:
        after?`<b>今日は、何も買い足しません</b><p>比べているあいだに新しいものを足すと、何が効いて、何が裏目に出たのか、分からなくなるからです。次に買うのは${after.kind}。いまは日差しの弱い時期なので、${until}の答え合わせのあとに足します。外に長くいる日${r.sun.known?'は':'と、沖縄では'}、待たずに塗ってください。</p>`:
        '<b>今日、買い足すものはありません</b><p>'+(r.products.some(p=>p.spare)?'今の肌には、足すより、減らすほうが合っていそうです。':r.products.some(p=>p.hold&&p.kind==='保湿剤')?lead?.act==='clinic'?'先に、皮膚科です。出された塗り薬によって、足してよいものが変わります。':'いまは、替えないこと、足さないことが試し方です。つっぱる日が続いたら、保湿剤を1つ、頬だけに足します。':'基本の3つはそろっています。')+(wait?.after?'次に足すのは、'+wait.after+'から、「'+esc(wait.name)+'」の入ったもの1つだけ。'+until+'に、写真で見比べます。':
          '足りないのは物ではなく、答え合わせです。'+(until?until+'に確かめて、':'')+(wait?'変わらなければ、次の候補は「'+esc(wait.name)+'」の入ったもの1つです。':'次の一手を決めましょう。'))+'</p>'
      const parts={
        read:r.stop?restCard(r.plan,r.later)+notes:today.length?replyCard()+checkCard(today)+moreCards([lead,...r.insight.others].filter(x=>x!==today[0]),'ほかの読み解き')+keptCard(r.insight.kept)+pastCard(r.insight.past):
          replyCard()+(again&&lead?leadCard(next_,true):'')+SkinType.card(r.type,{btn,phrase,at:from()})+(!again&&lead?leadCard(lead):'')+moreCards(rest_,'ほかの悩みの読み解き')+keptCard(r.insight?.kept||[])+moreCards(r.insight?.way?[r.insight.way]:[],'失敗しにくい進め方')+pastCard(r.insight?.past||[])+notes,
        daily:daily+habits+triggers+tips+diaryCard+(r.stop||g?'':go('change27','90日の変化のイメージ','おすすめを続けた場合を、架空の肌で見る')),
        items:r.stop?'':`<div class="next26"><small>買いもの</small>${next}${first}${g?'':btn('memo27',icon('note',18)+'買い物メモをコピー','minor full')}</div>${shopCard}
          <div class="use26"><h3>あなたに合わせた使うもの</h3>${r.review.map(x=>'<div class="item26 thing31 owned27">'+top(x,'見直す',x.off?'今の手順には入れていません。使うときは、先に確かめてください。':'続ける前に、確かめてください。')+SkinPick.say(x.doubt)+'</div>').join('')}${[...r.products].sort((x,y)=>turnOf(x)-turnOf(y)).map(p=>thing(p,r,until)).join('')}</div>
          <div class="use26"><h3>成分表で探す名前</h3>${r.keys.length?'<p class="meta">全部そろえる必要はありません。試すのは一度に1つだけにします。</p>'+r.keys.slice(0,3).map(keyRow).join('')+(r.keys.length>3?'<details class="more27"><summary>ほかの候補　'+(r.keys.length-3)+'種</summary>'+r.keys.slice(3).map(keyRow).join('')+'</details>':''):'<p>今回は、成分名よりも上の表示を手がかりにしてください。</p>'}
            ${r.removed.length?'<p class="removed27"><b>候補から外したもの</b>'+r.removed.map(x=>esc(x.name)+'（'+x.reason+'）').join('、')+'</p>':''}</div>${learnCard}`,
        tell:tellPart(r)
      }
      const shown=Object.keys(partNames).filter(k=>parts[k])
      if(!shown.includes(part))part='read'
      return `<div class="guidePath26 karte31">${cover}
        <div class="parts31" role="group" aria-label="結果の中身" style="--n:${shown.length}">${shown.map(k=>btn('part31',partNames[k],'',k,'aria-pressed="'+(k===part)+'"')).join('')}</div>
        ${shown.map(k=>'<div class="part31" data-part="'+k+'" '+(k===part?'':'hidden')+'>'+parts[k]+'</div>').join('')}${foot}</div>`
    }
    // One thing to use. The picture and the name stand side by side, the rest has the whole width.
    // The basics stand in the order in which they are begun.
    const turnOf=p=>p.when?parseInt(p.when)||0:99
    const top=(p,badge,text)=>'<div class="top34">'+texture(p.kind,p.pick)+'<div><p class="itemHead27"><b>'+p.kind+'</b>'+(badge?'<small'+(badge==='見直す'?' class="up28"':'')+'>'+badge+'</small>':'')+'</p><p>'+text+'</p></div></div>'
    // What is at home already says how to go on. How to choose the next one waits in a fold.
    function thing(p,r,until){
      const kept=p.owned&&!p.swap&&!p.hold,how=x=>x?'<p class="how26">'+x+'</p>':'',why=how(p.why.length?p.why.join('。')+'。':'')
      const head=top(p,p.owned?p.swap||(unsure(p)?'見直す':'使っている'):p.wait?until+'から':p.when||'',!kept?p.pick:unsure(p)?'続ける前に、確かめてください。':r.insight?.past.length?'今のものを続けます。':'今のもので始めます。')
      if(p.kind==='日焼け止め')return SkinPick.card(r.sun,{btn,esc,kept,now:r.next===p,owned:p.owned||p.hold,head,status:!kept&&p.why.length>1?why:''})
      const papers=[...(SkinProof.kinds[p.kind]||[]),...(p.shop?.papers||[]),...(p.look.includes('無香料')?['fragrance']:[])]
      const choose=(kept?'<p class="kind34"><b>'+p.pick+'</b></p>':'')+'<p class="look26" aria-label="探す表示">'+p.look.map(x=>'<span>'+x+'</span>').join('')+'</p>'+why+(kept?'':how(p.use))+(!p.shop?'':kept?SkinPick.shop(p.shop):SkinPick.fold('裏の成分表と、避けたいこと',SkinPick.shop(p.shop),r.next===p))+SkinProof.fold(papers)
      return `<div class="item26 thing31 ${kept?'owned27':''}">${head}${SkinPick.say(p.doubt&&p.swap?{...p.doubt,text:'今の1本は、'+p.doubt.text}:p.doubt)}${kept?how((p.where?p.where+'。':'')+p.use)+SkinPick.fold('買い替えるときの選び方',choose):choose}</div>`
    }
    function setPart(root,name){
      part=name
      root.querySelectorAll('.parts31 button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.value===name))
      root.querySelectorAll('.part31').forEach(s=>{s.hidden=s.dataset.part!==name})
      // Bring the start of the chosen part up when the bar is already stuck.
      const gap=root.querySelector('.parts31').previousElementSibling.getBoundingClientRect().bottom-root.getBoundingClientRect().top
      if(gap<0)root.scrollTop+=gap
    }
    // The page to hand over. It repeats the answers and leaves the reading out.
    const placed=k=>k==='shine'&&answers().shineT==='tzone'?['brow','nose']:k==='eyes'?['eye']:k==='sag'?({fold:['cheek'],jaw:['chin']}[answers().sagT]||[]):list(answers()[k+'W']).filter(x=>Object.hasOwn(places,x))
    const marks=()=>picked(answers()).map((k,i)=>k==='base'?{n:1,name:nameless(answers())?NAMELESS:NOTHING[0],text:nameless(answers())?'くわしくは、口頭でお伝えします':NOTHING[1],places:[]}:{n:i+1,name:concerns[k].name,text:concernText(answers(),k),places:placed(k)})
    const wishes=r=>SkinClinic.asks(r.care,r.stop,nameless(answers()))
    function paper(r){
      const m=marks();let n=0
      return `<div class="paper31"><h4>わたしの肌のこと</h4><p class="meta">選んだ答えだけをまとめています。皮膚科・サロン・薬局で、このまま見せられます。</p>${m.some(x=>x.places.length)?SkinClinic.face(m):''}
        <dl>${summary(answers(),items(),skin()).map(([t,v,where])=>'<div'+(where==='sign'?' class="sign31"':'')+'><dt>'+t+'</dt><dd>'+(where==='care'?SkinClinic.number(++n)+' ':'')+esc(v)+'</dd></div>').join('')}</dl>
        <h4>聞きたいこと</h4><ul>${wishes(r).map(t=>'<li>'+t+'</li>').join('')}</ul>${SkinProof.fold(SkinClinic.grounds.ask.papers,[],'聞くことを書いておく理由')}</div>
        <div class="hPair">${btn('print31',icon('print',18)+'印刷・PDF',guest()?'main24':'minor')}${guest()?btn('counterEnd31','終了して消す','minor'):btn('doctor31',icon('note',18)+'文字でコピー','minor')}</div>`
    }
    const tellPart=r=>SkinClinic.guide(answers())+SkinClinic.ready(answers(),{btn})+paper(r)
    // Where a consultation ends on a shared tablet that shows no suggestion.
    function sheet(){
      const r=result(),signs=SkinClinic.near(answers()).filter(x=>x.when!==SkinClinic.hurry[3].when)
      return `<div class="guidePath26 counter31"><div class="opening26"><h3>ありがとうございました</h3><p>最後に、下の項目だけ選んでから、端末をスタッフにお返しください。</p></div>
        ${signs.length?'<div class="flags27"><b>スタッフに、すぐ知らせてください</b>'+signs.map(x=>'<p>'+x.text+'（'+x.when+'）</p>').join('')+'</div>':''}
        ${SkinClinic.ready(answers(),{btn})}${paper(r)}<details class="more27"><summary>受診の目安（どなたにも同じ、一般的な目安）</summary>${SkinClinic.guide(answers())}</details>${review()}</div>`
    }
    const written=()=>{const d=new Date(now());return d.getFullYear()+'年'+(d.getMonth()+1)+'月'+d.getDate()+'日'}
    // What the record adds for whoever sees the visitor next: levels, by day.
    function trend(){
      const {plan,log=[]}=skin()
      const keys=Object.keys(plan?.lv||{}).filter(k=>k!=='base')
      if(!keys.length)return []
      const word=v=>v==='0'?'ほとんど気にならない':labelOf('dryL',v),d=new Date(plan.at)
      return [['',...keys.map(k=>concerns[k].name)],['はじめ（'+(d.getMonth()+1)+'月'+d.getDate()+'日）',...keys.map(k=>word(plan.lv[k]))],
        ...log.slice(-4).map(x=>[Math.round((midnight(x.at)-midnight(plan.at))/DAY)+'日目',...keys.map(k=>word(x.lv[k])||'−')])]
    }
    const sheetPage=({no='',name}={})=>SkinClinic.page({esc,no,name,day:written(),care:marks(),a:answers(),asks:wishes(result()),trend:trend(),
      rows:summary(answers(),items(),skin()).filter(([,,where])=>where==='rows')})
    const keyRow=k=>`<div class="key27">${btn('info',esc(k.name),'chip',k.name)}<p>${concerns[k.for].name}に。${k.why}。${k.note}${k.later?'<b>'+(k.after?'始めるのは、'+k.after+'から。':'答え合わせのあとの候補です。')+'</b>':''}</p>${SkinProof.fold(SkinProof.forName(k.name))}</div>`
    function refs(r){
      const themes=SkinPath26.themes,a=answers()
      const keys=new Set(r.care.flatMap(k=>themes[concerns[k].theme||(k==='red'?'sensitive':'start')].refs))
      const more=Object.entries(SkinClinic.grounds).filter(([id])=>a[id]!==undefined&&(!owner(id)||r.care.includes(owner(id)))).map(([,x])=>x)
      return [...keys].map(k=>`<a rel="noopener noreferrer" target="_blank" href="${esc(SkinPath26.sources[k][1])}">${SkinPath26.sources[k][0]} <span aria-hidden="true">↗</span></a>`).join('')
        +SkinProof.pages([...new Set(more.flatMap(x=>x.pages))])+SkinProof.fold([...new Set(more.flatMap(x=>x.papers))],[],'質問のもとにした研究')+'<p class="meta">'+SkinProof.legend+'<br>資料を確認した日　'+SkinClinic.checked+'</p>'
    }
    // For a dermatologist, a salon or a pharmacy. The visitor decides who sees it.
    function doctorMemo(){
      return ['【受診・カウンセリングで伝えるメモ】'+written(),...summary(answers(),items(),skin()).map(([t,v])=>'■ '+t+'\n　'+v.replaceAll('\n','\n　')),
        '■ 聞きたいこと\n　'+wishes(result()).join('\n　'),'（本人が選んだ答えをまとめたもので、診断ではありません）'].join('\n')
    }
    function memo(){
      const r=result(),later=r.keys.filter(x=>x.later),names=(when,l)=>l.length?[when+'　'+l.map(k=>k.name).join('、')]:[]
      return ['【買い物メモ】'+r.care.map(k=>concerns[k].name).join('・'),
        ...(r.next?[]:['□ 今日、買い足すものはありません']),...[...r.products].sort((x,y)=>turnOf(x)-turnOf(y)).filter(p=>(!p.owned||p.swap||p.doubt?.memo)&&!p.hold).map(p=>'□ '+p.kind+(p.wait?'（'+on(r.insight.lead.start+r.insight.lead.days)+'の答え合わせのあとに）':p.when&&p.when!=='今日から'?'（'+p.when+'）':p.owned&&!p.swap?'（'+p.doubt.memo+'）':'')+'：'+p.pick+'\n　表示　'+p.look.join('、')+(p.shop?.back||[]).map(x=>'\n　裏面　'+x).join('')),
        ...(['low','mid','high'].includes(answers().cost)?['予算の目安　1本 '+labelOf('cost',answers().cost)]:[]),
        ...names('成分名の例',r.keys.filter(x=>!x.later)),...names('確かめてから',later.filter(x=>!x.after)),...names(later.find(x=>x.after)?.after+'から',later.filter(x=>x.after)),
        ...avoidLine()].join('\n')
    }
    function avoidLine(){
      const l=learn(items(),skin()),bad=[...l.ng,...formerly(answers()).map(x=>SkinPick.kin[x][0].replaceAll('」「','、').replace(/[「」]/g,'')),...l.suspects.filter(s=>s.bad>1).map(s=>s.name)]
      if(has(answers(),'cond','preg'))bad.push('レチノール')
      if(has(answers(),'avoid','scent'))bad.push('香料')
      if(has(answers(),'avoid','alcohol'))bad.push('エタノール')
      if(has(answers(),'cond','patch'))bad.push(...SkinPick.crossing)
      return bad.length?['避けたい成分　'+[...new Set(bad)].join('、')]:[]
    }
    function change(){
      const r=result(),f=forecast(answers(),r,engine)
      return `<div class="guidePath26 change27"><p class="imagined31">架空の肌に描いたイメージです。あなたの肌の予測ではありません。</p><p>左は何も足さない場合、右はおすすめのケアを続けた場合です。</p>
        <div class="days27" role="group" aria-label="見る日">${[0,30,60,90].map(d=>btn('day27',d?d+'日後':'いま','',d,'aria-pressed="'+(d===day)+'"')).join('')}</div>
        <div class="duo27">${['何も足さない','おすすめを続ける'].map((t,i)=>'<figure><canvas width="600" height="600" id="face27-'+i+'" aria-hidden="true"></canvas><figcaption>'+t+'</figcaption></figure>').join('')}</div>
        <div class="zone27" role="group" aria-label="見る場所">${['顔全体','頬','額','目元'].map((t,i)=>btn('zone27',t,'',i,'aria-pressed="'+(i===zone)+'"')).join('')}</div>
        <div id="gauge27" role="status"></div>
        <div class="flags27 calm27"><b>この絵の読み方</b><p>架空の肌に、${f.use.length?f.use.map(esc).join('・'):'保湿成分'}を使ったときの独自の計算です。あなたの肌の未来や、効果の大きさを予測するものではありません。</p>
          <p>シミ、ニキビ跡、くすみ、クマ、たるみ、毛穴の形、吹き出物の数、赤みは、ケアの有無で変えていません。化粧品でどう変わるかを、成分名から計算できないためです。</p></div>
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
    function setDay(root,d){day=d;root.querySelectorAll('[data-do=day27]').forEach(b=>b.setAttribute('aria-pressed',Number(b.dataset.value)===day));drawChange(root)}
    const setMonth=(root,m)=>SkinPick.move(root,result().sun,m)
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
        ${l.bad.some(x=>x.r.some(r=>['red','itch','sting','tone'].includes(r)))?'<p class="flags27">'+(l.bad.some(x=>x.r.includes('tone'))?'色が抜けた、黒ずんだときは、使うのをやめて、商品を持って皮膚科に相談してください。':'')+'赤みやかゆみ、色の変化が出たものは、確かめるために塗り直さないでください。原因を知りたいときは皮膚科で検査を相談できます。</p>'+SkinProof.fold([],['jpcaution'],'この案内のもと'):''}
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
        ${v.v==='bad'?'<p><b>何が起きましたか？</b>（いくつでも）</p><div class="tagList">'+reactions.map(([k,n])=>btn('react27',n,'chip react27',id+' '+k,'aria-pressed="'+v.r.includes(k)+'"')).join('')+'</div><p class="meta">乾き・ベタつき・香りや使い心地・変化なしだけの場合は、刺激の候補には数えません。</p>':''}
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
    // Back on the first page the reply has been read. On the day of a check the reading opens first.
    const waiting=()=>has_()?due(result()).map(x=>x.id):[],opened=()=>{reply=null;if(waiting().length)part='read'}
    return {result,jump,turnSheet,turned,remember,knows,checkAt,check,earlySheet,notDone,returned,opened,waiting,home,ask,ahead,karte,sheet,sheetPage,urgent:()=>SkinClinic.urgent(answers(),{btn,guest:!!guest()}),tone,setPart,change,learnView,rateSheet,notice,memo,doctorMemo,start,choose,forward,backward,setVerdict,react,setDay,setMonth,setZone,drawChange,done:has_,
      choosePre:v=>edit(s=>s.answers=answer(s.answers,'pre',v)),reset:()=>{at=0;mode='walk';part='read';spoken=null;warned=false;anew=false;held=null;reply=null;day=90;zone=0},
      addNg:k=>edit(s=>{if(!s.ng.includes(k)&&s.ng.length<30)s.ng.push(k)}),dropNg:k=>edit(s=>s.ng=s.ng.filter(x=>x!==k)),
      forget:()=>{edit(s=>{s.answers={};for(const k of ['plan','log','asked','checks','runs','walked'])delete s[k]});at=0;part='read';spoken=null;anew=false;held=null;reply=null},sync:()=>{at=Math.min(at,steps().length-1)}}
  }
  return {early,places,concerns,questions,chapters,effects,reactions,verdictNames,flow,answer,done,learn,clue,risk,read,summary,labelOf,toProfile,forecast,pictureName,pictureFile,picture,create}
})()
