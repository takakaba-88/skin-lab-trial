'use strict'
// Down to what can be read on the pack. Sunscreen: SPF and PA from measured
// sunlight and the time spent outdoors, the family of filter from what went wrong
// before, then texture, water resistance, amount, topping up and taking off.
// Cleanser and moisturiser: what the back of the pack says and what to leave.
// No product is named. These are fixed rules over the visitor's own answers and
// never a finding, a score or a promise.
const SkinPick=(()=>{
  const list=v=>Array.isArray(v)?v:v===undefined?[]:[v]
  const has=(a,q,...v)=>v.some(x=>list(a[q]).includes(x))
  const care=(a,...k)=>k.some(x=>list(a.care).slice(0,3).includes(x))

  // ---- Sunlight. The mean of each day's strongest UV index, January to December,
  // from the Japan Meteorological Agency: Sapporo and Naha 2005 to 2017, Tsukuba
  // 2005 to 2025. The steps at 3, 6 and 8 are the World Health Organization's.
  const uv={north:[.9,1.5,2.4,3.5,4.8,5.6,6.1,5.8,4.2,2.4,1.1,.7],main:[1.8,2.6,3.6,4.9,5.8,6.1,7,7.3,5.5,3.6,2.3,1.6],south:[3.4,4.5,5.6,6.6,7.4,8.6,10.3,9.7,8.5,6.3,4.3,3.4]}
  const areas={north:['北海道','札幌','2005〜2017年'],main:['本州・四国・九州','つくば','2005〜2025年'],south:['沖縄・奄美','那覇','2005〜2017年']}
  const bands=['弱い','中くらい','強い','とても強い'],band=v=>v<2.5?0:v<5.5?1:v<7.5?2:3
  const known=a=>Object.hasOwn(uv,a.area),place=a=>known(a)?a.area:'main'
  const month=at=>new Date(at).getMonth()
  const weak=(a,at)=>!band(uv[place(a)][month(at)])
  // Red after a day in the sun says the same as skin that burns.
  const burns=a=>a.tan==='burn'||care(a,'red')&&a.redT==='sun'
  // Older answers said "outdoors for long" in another question.
  const outdoors=a=>has(a,'cond','out')||has(a,'outside','long','work')
  const stays={in:'ほとんど屋内',walk:'通勤や買い物くらい',long:'1時間より長い日が多い',work:'屋外で汗をかく'}
  const stay=a=>Object.hasOwn(stays,a.outside)?a.outside:has(a,'cond','out')?'long':'walk'

  // ---- The numbers, as [SPF, plus signs of PA]. Japan's own guidance gives about
  // SPF 5 to 17 for daily life and 30 to 50+ for a day in strong sun. That is measured
  // at about twice the amount people put on, so each step here stands twice as high.
  const steps=[[15,2],[30,3],[50,4]]
  const times={in:[0,1,1,1],walk:[0,1,1,2],long:[1,2,2,2],work:[1,2,2,2]}
  // Where colour or lines are the concern, long-wave light matters most, winter included.
  // A mark left by a pimple is either colour or shape. Two questions can tell which.
  const marks=a=>care(a,'mark')?({rosy:'color',brown:'color',dent:'dent',raise:'dent'}[a.markT]||''):care(a,'acne')?a.acneS||'':''
  const colour=a=>care(a,'spots','lines','sag')||care(a,'pores')&&a.poresT==='droop'||marks(a)==='color'||care(a,'dull')&&['sunny','yellow','dark'].includes(a.dullT)||care(a,'eyes')&&a.eyesT==='brown'||a.tan==='tan'
  function need(a,m){
    const v=uv[place(a)][m],b=band(v)
    let [spf,pa]=steps[times[stay(a)][b]]
    if(burns(a))spf={15:30,30:50,50:50}[spf]
    if(colour(a)){spf=Math.max(30,spf);pa=Math.min(4,pa+1)}
    if(care(a,'red'))spf=Math.max(30,spf)
    return {m,v,band:b,spf,pa}
  }
  const size=x=>x.spf*10+x.pa
  const spfText=n=>n===15?'SPF15〜30':'SPF'+n+'以上',paText=n=>'PA'+'+'.repeat(n)+(n<4?'以上':'')
  const level=x=>spfText(x.spf)+'・'+paText(x.pa)
  // The months of a season always sit together, also across the new year.
  function span(ms){
    if(ms.length===12)return '一年中'
    const first=ms.find(m=>!ms.includes((m+11)%12)),last=ms.find(m=>!ms.includes((m+1)%12))
    return first+1+(first===last?'':'〜'+(last+1))+'月'
  }
  // Where the milder months still ask for care, as on a long day in Okinawa, they are not called weak.
  const seasons=plan=>plan.light.months.some(m=>plan.all[m].band)?{low:'ふだんの月',high:'とくに強い月',tiles:['ふだんの月','とくに強い月']}:{low:'弱い時期',high:'強い時期',tiles:['日差しが弱い','日差しが強い']}
  // Never more than two bottles a year. One is enough where every month asks the
  // same, or where the visitor wants fewer things.
  function year(a){
    const all=[...Array(12).keys()].map(m=>need(a,m)),by=f=>all.reduce((p,x)=>f(size(x),size(p))?x:p)
    const top=by((x,p)=>x>p),low=by((x,p)=>x<p),part=x=>({spf:x.spf,pa:x.pa,months:all.filter(y=>size(y)===size(x)).map(y=>y.m)})
    return {all,one:size(top)===size(low),strong:part(top),light:part(low),single:a.time==='short'||a.goal==='less'||a.cost==='low'}
  }
  const because=a=>areas[place(a)][1]+'の観測と、外にいる時間（'+stays[stay(a)]+'）から決めました。'+
    [burns(a)?'赤くなりやすいので、SPFを1段上げています。':'',colour(a)?'色や小ジワを増やしたくないので、PAを1段上げています。':'',care(a,'red')?'赤みの出やすい肌への案内に合わせて、SPFは30を下回らないようにしています。':''].join('')

  // ---- The names a label can carry.
  const absorbers=['メトキシケイヒ酸エチルヘキシル','ジエチルアミノヒドロキシベンゾイル安息香酸ヘキシル','ビスエチルヘキシルオキシフェノールメトキシフェニルトリアジン','エチルヘキシルトリアゾン','t-ブチルメトキシジベンゾイルメタン','オクトクリレン','ポリシリコーン-15','メチレンビスベンゾトリアゾリルテトラメチルブチルフェノール','ホモサレート','サリチル酸エチルヘキシル','オキシベンゾン-3','フェニルベンズイミダゾールスルホン酸','テレフタリリデンジカンフルスルホン酸','ドロメトリゾールトリシロキサン','トリスビフェニルトリアジン','ジメチルPABAエチルヘキシル','ジメトキシベンジリデンジオキソイミダゾリジンプロピオン酸エチルヘキシル']
  const scatterers=['酸化亜鉛','酸化Zn','酸化チタン'],crossing=['オクトクリレン','オキシベンゾン-3']
  const soaps=['石ケン素地','カリ石ケン素地','カリ含有石ケン素地','ヤシ脂肪酸K','ラウリン酸K','ミリスチン酸K','パルミチン酸K','ステアリン酸K'],fats=['ラウリン酸','ミリスチン酸','パルミチン酸','ステアリン酸'],alkalis=['水酸化K','水酸化Na']
  const softs=['ココイルグリシンK','ココイルグリシンNa','ココイルグルタミン酸Na','ココイルグルタミン酸2Na','ココイルグルタミン酸K','ココイルグルタミン酸TEA','ラウロイルグルタミン酸Na','ラウロイルメチルアラニンNa','ココイルメチルタウリンNa','ラウロイルアスパラギン酸Na','コカミドプロピルベタイン','ラウリルベタイン','ヤシ油脂肪酸アシルグルタミン酸Na']
  function label(keys){
    const pick=l=>l.filter(k=>keys.includes(k)),fat=pick(fats),alkali=pick(alkalis),bar=pick(soaps)
    return {absorb:pick(absorbers),scatter:pick(scatterers),tint:pick(['酸化鉄']),cross:pick(crossing),soft:pick(softs),
      // Soap is written either by its own name or as a fatty acid beside an alkali.
      soap:bar.length?bar:fat.length&&alkali.length?[...fat,...alkali]:[]}
  }
  // A registered product that was fine, or was not, says more than any general rule.
  function tested(rated=[]){
    const with_=rated.filter(x=>x.item.kind!==4&&label(x.item.keys).absorb.length)
    const good=with_.find(x=>x.v!=='bad'),bad=with_.find(x=>x.v==='bad'&&x.r.some(r=>['sting','red','itch'].includes(r)))
    return good?{ok:good.item.title}:bad?{bad:bad.item.title}:{}
  }

  // ---- Which family of filter to try first, and why.
  function filter(a,record={}){
    const itch=has(a,'screen','itch')?a.itchy||'unk':'',patch=has(a,'cond','patch'),white=has(a,'screen','white'),haze=care(a,'spots')&&a.spotsT==='haze',brown=care(a,'mark')&&a.markT==='brown'
    const why=[],papers=[],pages=[],say=(text,p,g=[])=>{why.push(text);papers.push(...p);pages.push(...g)}
    let id='',free=false,tint=false
    if(itch==='both'){id='both';free=true;say('種類を替えても荒れたなら、次を当てにいくより、調べるほうが早道です。皮膚科には、成分を貼る検査と、光もあてる検査があります。分かるまでは、帽子・日傘・日陰を中心に。',['photopatch','filterrev'],['jpfilter'])}
    if(patch){id=id||'patch';free=true;say('湿布や塗り薬でかぶれたことがあるので、吸収剤の入っていないものを。痛み止めのケトプロフェンで光かぶれした大人14人のうち、11人が、吸収剤のオクトクリレンにも反応しました。かぶれた薬の名前を、薬剤師に確かめてください。',['octo','photopatch'],['keto'])}
    if(!id&&['usual','unk'].includes(itch)){id='itch';free=true;say('赤みやかゆみが出たことがあるので、次は吸収剤の入っていないものから。ただし、吸収剤でかぶれる人はまれで、香料や、土台のクリームで荒れることもあります。だから、無香料も一緒にそろえます。',['suntrial','filterrev'],['jpfilter'])}
    if(!id&&itch==='free'){id='base';say('吸収剤の入っていないもので荒れたなら、吸収剤のせいとは言えません。603人が毎日塗った試験でも、防止成分の入っていないクリームの組で、同じように荒れた人がいました。',['suntrial','filterrev'])}
    if(!id&&has(a,'cond','preg')){id='soft';free=true;say('妊娠中の日焼け止めには、酸化亜鉛か酸化チタンのものが案内されています（米国皮膚科学会）。授乳中や、その可能性があるときも、同じ選び方で始められます。',[],['pregcare'])}
    if(!id&&record.bad){id='record';free=true;say('合わなかった「'+record.bad+'」には、吸収剤が入っています。次は、吸収剤の入っていないもので比べます。',['filterrev'],['jpfilter'])}
    if(!id&&record.ok){id='known';say('「'+record.ok+'」は吸収剤入りで、問題なく使えています。種類をせばめる理由はありません。',['filterrev'])}
    if(!id&&care(a,'red')){id='soft';free=true;say('赤みの出やすい肌には、香料がなく、酸化亜鉛か酸化チタンで防ぐものがすすめられています。',['filterrev'],['aadred'])}
    if(!id&&a.sting==='often'){id='soft';free=true;say('しみやすい肌なので、吸収剤を使っていない、無香料のものから。敏感な肌用や子ども用に多い組み合わせです。',['filterrev'])}
    if(haze){tint=true;say('広くぼんやりした色には、目に見える光も関わるとされます。色つき（酸化鉄入り）は、その光まで防ぎます。肝斑の女性を夏の5か月比べた試験では、まわりとの色の差が縮んだのは、色つきの組だけでした。',['tintsummer','tint'])}
    else if(brown){tint=true;say('ニキビのあとの茶色は、紫外線だけでなく、目に見える光でも濃くなることがあるとされます。色つき（酸化鉄入り）は、その光も防ぎます。',['tint'])}
    if(white&&free&&!tint){tint=true;say('白くなるのは、散乱剤の白い粉に多い悩みです。種類は変えずに、色つきを選ぶと、白さが目立ちにくくなります。',['mineral'])}
    else if(white&&!free){id=id||'clear';say('白くなる、きしむのは、散乱剤の白い粉に多い悩みです。吸収剤入りのほうが、必要な量を塗りやすくなります。',[])}
    if(!why.length)say('日焼け止めで荒れたことがないので、種類はせばめません。続けて塗れる使い心地のほうを優先します。',['filterrev'])
    const title=id==='both'?'決める前に、皮膚科で調べる':free?'吸収剤を使っていない'+(tint?'、色つきのもの':'もの'):tint?'色つきのもの（酸化鉄入り）':id==='base'?'香料とアルコールの入っていないもの':id==='clear'?'吸収剤入りの、白くなりにくいもの':'吸収剤入りでも、不使用でも'
    return {id:id||'any',free,tint,patch,title,why,papers,pages:['uvenv',...pages]}
  }

  // ---- Texture, water, amount, topping up, taking off.
  function texture(a,type){
    const heavy=has(a,'screen','heavy'),dry=has(a,'screen','dry')
    const light=heavy||a.tex==='light'||type.oil==='all'||(type.greasy||care(a,'acne'))&&!type.tight,rich=dry||a.tex==='rich'||type.tight&&!type.greasy
    if(light&&!rich)return {id:'light',name:'ジェルか、さらっとした乳液',why:(heavy?'ベタつく、詰まる感じがあったので':type.greasy?'あぶらの出る肌なので':care(a,'acne')?'ニキビが気になるので':'軽い塗り心地が好みなので')+'、油分の少ない質感から'}
    if(rich&&!light)return {id:'rich',name:'クリームか、しっとりした乳液',why:(dry?'乾く、つっぱる感じがあったので':a.tex==='rich'?'しっとりした塗り心地が好みなので':'つっぱりやすい肌なので')+'、油分のある質感から'}
    return {id:'mid',name:'のびのよい乳液',why:type.greasy&&type.tight?'頬は乾き、額と鼻はあぶらが出るので、間をとります':'重すぎず、必要な量を塗りやすい質感から'}
  }
  const wet=a=>a.outside==='work'||has(a,'cond','out')
  const again={in:'長く外に出る日だけ、出る前にもう一度。',walk:'昼にも外へ出るなら、その前にもう一度。',long:'2〜3時間おきに。',work:'2〜3時間おきに。汗をふいたら、そのつど。'}
  const amount='真珠の玉2個分（人差し指と中指の長さ分）を、2回に分けて。さらっとした液なら、1円玉1枚分を2回。額・鼻・両頬・あごに置いて、のばします。'

  // The bottle already at home, by the numbers its owner chose.
  const labels={low:[20,2],mid:[30,3],high:[50,4]}
  function current(a,plan,m){
    if(!has(a,'have','sun')||!a.spf)return null
    const own=labels[a.spf]
    if(!own)return {id:'unk',swap:false,text:'今の1本の表示を見て、下の数値と比べてください。'}
    const enough=i=>own[0]>=plan.all[i%12].spf&&own[1]>=plan.all[i%12].pa
    // One plus sign short is no reason to throw a bottle away.
    if(!enough(m)){const x=plan.all[m],near=own[0]>=x.spf&&x.pa-own[1]===1;return {id:near?'near':'short',swap:!near,text:'今の1本は、'+(m+1)+'月の目安に'+(near?'、PAが1段だけ足りません。2回塗って使い切ってから、下の数値のものへ。':'届きません。次は、下の数値のものへ。')}}
    let n=1;while(n<12&&enough(m+n))n++
    if(n<12)return {id:'until',swap:false,text:'今の1本で過ごせるのは、'+((m+n-1)%12+1)+'月まで。'+((m+n)%12+1)+'月からは、'+seasons(plan).high+'の数値へ替えます。'}
    const spare=!plan.one&&!plan.single&&!wet(a)&&own[0]*10+own[1]>size(plan.light)
    return {id:spare?'spare':'fits',swap:false,text:'今の1本で、一年過ごせます。'+(spare?'使い切ったら、'+seasons(plan).low+'の分は、軽い1本に替えられます。':'')}
  }

  // Everything about the sunscreen. at: today. from: the day a new one would begin.
  function sun(a,{type,at,from=at,rated=[],scent=false,alcohol=false,more=[],ng=[]}){
    const plan=year(a),m=month(at),n=month(from),kind=filter(a,tested(rated)),feel=texture(a,type),water=wet(a),acne=care(a,'acne')
    // A bottle lasts about two months, so the month after counts as well.
    const [first,next]=[plan.all[n],plan.all[(n+1)%12]],{spf,pa}=plan.single?plan.strong:size(next)>size(first)?next:first
    const scentless=scent||kind.free||kind.id==='base',dry=alcohol||kind.id==='base'
    // Trouble with both families: the test decides, so neither family is asked for by name.
    const free=kind.free&&kind.id!=='both',have=kind.id==='both'?null:current(a,plan,m)
    // A bottle still in use, against an answer that speaks against it. Only its owner
    // knows whether that is the one, so both cases are said.
    // Of the names asked about, niacinamide and vitamin C are the ones that sunscreens often carry.
    const poor=['nia','vitc'].filter(x=>has(a,'poor',x)),told=[...(kind.patch?['オクトクリレン','オキシベンゾン-3']:[]),...poor.flatMap(x=>kin[x][1])]
    const named=strung([...(kind.patch?['「オクトクリレン」','「オキシベンゾン」']:[]),...poor.map(x=>kin[x][0]),...ng.filter(n=>!told.includes(n)).map(n=>'「'+n+'」')].slice(0,4)),itch=has(a,'screen','itch'),done=!!have?.swap,other=kind.free?'吸収剤を使っていないもの':'香料とアルコールの入っていないもの'
    const irks=[...(has(a,'screen','heavy')&&care(a,'pores','acne','shine')?['ベタつく、詰まる']:[]),...(has(a,'screen','dry')?['乾く、つっぱる']:[])]
    const doubt=!has(a,'have','sun')?null:
      kind.id==='both'?{text:'荒れずに使えている1本なら、続けてかまいません。赤みやかゆみが出るなら、休みます。'+(named?'裏面に'+named+'があるものも、休みます。':'')}:
      itch?{text:'赤みやかゆみが出たのが今の1本なら、休んで、'+other+'に替えます。'+(named?'裏面に'+named+'があるときも、替えます。':'')+(done?'':(named?'どちらでもなければ、':'出ていないなら、')+'続けてかまいません。'),step:'荒れたことのない1本を。',memo:'荒れたのが今の1本なら、替える'}:
      named?{text:'今の1本の裏面に'+named+'があるなら、'+(kind.patch?other:'入っていないもの')+'に替えます。'+(done?'':'なければ、続けてかまいません。'),step:named+'の入っていない1本を。',memo:'裏面を見て、替えるなら'}:
      irks.length&&!done?{soft:true,text:irks.join('、')+'と感じるのが今の1本なら、使い切る前に、'+feel.name+'に替えてかまいません。'+(has(a,'screen','dry')?'裏面のはじめの5つくらいに「エタノール」があるなら、次は、ないものにします。':''),step:'',memo:'合わない感じがあるなら、替える'}:null
    // The numbers being enough must not read as leave to go on with a bottle that hurts.
    if(doubt&&!doubt.soft&&have&&!have.swap&&have.id!=='unk')have.text='数値だけなら、'+have.text
    const look=[...new Set([spfText(spf),paText(pa),...(free?['紫外線吸収剤不使用']:[]),...(scentless?['無香料']:[]),...(dry?['アルコールフリー']:[]),...(kind.tint?['色つき']:[]),...(water?['UV耐水性']:[]),
      ...(acne||feel.id==='light'?['ノンコメドジェニック']:[]),...(has(a,'screen','off')&&!water?['石けんで落とせる']:[]),...more])].slice(0,6)
    // The months in which people here are asked to protect their skin at all.
    const months=plan.all.filter(x=>x.band).map(x=>x.m),season=months.length===12?'一年を通して日差しがあるので':'日差しの強い時期（'+span(months)+'）なので'
    const back=[...(kind.patch?['「オクトクリレン」「オキシベンゾン」がないこと']:[]),...(kind.id==='both'?['皮膚科の検査で分かった成分の名前が、ないこと']:[]),...(free?['「酸化亜鉛」か「酸化チタン」があり、「メトキシケイヒ酸エチルヘキシル」などの吸収剤がないこと']:[]),
      ...(kind.tint?['「酸化鉄」があること。医薬部外品では「黄酸化鉄」「ベンガラ」とも書かれます']:[]),...(scentless?['「香料」がないこと']:[]),...(dry?['「エタノール」がないこと']:[])]
    const skip=['SPFだけ高くて、PAの＋が少ないもの。SPFの高さでは、PAの弱さを補えません',...(water?[]:['水に入らない日の、耐水性の高いもの。落とす手間が増えます']),
      ...(kind.free||has(a,'screen','eye')?['スティック1本で、顔全体を済ませること。塗れた量は、乳液の3分の1ほどでした']:[])]
    return {plan,season,month:m,known:known(a),area:place(a),where:stay(a),because:because(a),buy:{spf,pa},kind,feel,water,acne,look,back,skip,
      eye:has(a,'screen','eye')?'目のまわりだけは、スティックに。垂れて目に入りにくくなります。':'',again:again[stay(a)],
      off:water?'耐水性のあるものは、洗顔料だけだと4割近く残りました。オイルなどのメイク落としを、こすらずになじませてから洗います。':'耐水性のないものなら、ふだんの洗顔料で、オイルとほぼ同じくらい落ちました。'+(a.make==='daily'?'メイクをした日は、メイク落としで一緒に。':''),
      have,doubt,pick:kind.id==='both'?'合うものが分かってから選びます。それまでは、帽子・日傘・日陰で':(free?'吸収剤を使っていない、':'')+(kind.tint?'色つきの'+(feel.name[0]==='の'?'、':''):'')+feel.name}
  }

  // Quoted names stand side by side. Anything else is set apart by a comma.
  const strung=l=>l.join('、').replaceAll('」、「','」「')
  // ---- Names that travel together: the words for the visitor, and the list the scanner reads.
  // The shelf check, the consultation and the look at what is in use all take them from here.
  const kin={
    retinol:['「レチノール」',['レチノール','レチナール','パルミチン酸レチノール']],
    vitc:['ビタミンC（「アスコルビ…」と付く名前）',['アスコルビン酸','アスコルビルグルコシド','L-アスコルビン酸2-グルコシド','3-O-エチルアスコルビン酸','3-グリセリルアスコルビン酸','ヘキシル3-グリセリルアスコルビン酸','テトラヘキシルデカン酸アスコルビル','リン酸アスコルビルMg']],
    acid:['「サリチル酸」「グリコール酸」',['サリチル酸','グリコール酸']],
    nia:['「ナイアシンアミド」（ニコチン酸アミド）',['ナイアシンアミド']],
    vase:['「ワセリン」',['ワセリン']],alcohol:['「エタノール」',['エタノール','無水エタノール']],cool:['「メントール」',['l-メントール','dl-カンフル']],urea:['「尿素」',['尿素']],sls:['「ラウリル硫酸Na」',['ラウリル硫酸Na']]}
  // ---- What is in use already. The shelf check warns about these names before a purchase,
  // so a tube at home is not waved through without a look at its back either.
  // What is rinsed off is looked at for less. Scent is left to the next purchase: nearly
  // everything carries it, and replacing it all at once is trouble of its own.
  const rests=['retinol','vitc','acid','nia','alcohol','cool','urea'],found={wash:['acid','cool','sls'],lotion:rests,serum:rests,cream:[...rests,'vase']}
  function keep(a,k,ng=[]){
    if(!has(a,'have',k))return null
    const base=k==='wash'||k==='cream',end=base?'替えます':'休みます',left=new Set(found[k]),out=[],soft=[],papers=[],pages=[]
    // Each family is named once, under the first reason that holds.
    const take=l=>l.filter(f=>left.delete(f)),label=f=>kin[f][0]
    const why=(to,l,text,p=[],g=[])=>{if(l.length){to.push(text(strung(l.map(label))));papers.push(...p);pages.push(...g)}}
    const trouble=k==='serum'&&has(a,'back','serum'),treated=k==='serum'&&has(a,'cond','derm')
    if(trouble){out.push('赤み・乾きが出たのが今の1本なら、休みます');pages.push('jpcaution')}
    if(has(a,'back','peel'))why(out,take(['acid']),t=>({wash:'つぶつぶ入りや、',lotion:'拭き取り用や、'}[k]||'')+t+'の入ったものなら、'+end,[],['exfoliate'])
    why(out,take(list(a.poor)),t=>'前に合わなかった'+t+'が裏面にあれば、'+end,[],['jpcaution'])
    if(has(a,'cond','preg'))why(out,take(['retinol']),t=>t+'など、ビタミンAの仲間が裏面にあれば、妊娠中・授乳中は'+end,['pregret'])
    if(care(a,'red'))why(out,take(k==='wash'?['cool','sls','acid']:['retinol','alcohol','cool','urea','acid']),t=>k==='lotion'?'収れん用・拭き取り用のものと、'+t+'が裏面にあるものは、赤みが引くまで休みます':t+'が裏面にあれば、'+(base?'':'赤みが引くまで')+end,k==='wash'?[]:['retsting'],['aadtips'])
    // Dryness, oily on top or not: alcohol counts where it stands near the front, retinol
    // wherever it stands. A cream seldom holds either, so there it is only a word in passing.
    const l=k!=='wash'&&SkinType.read(a).parched?take(['retinol','alcohol']):[]
    if(l.length){
      const ret=l.includes('retinol');(k==='cream'?soft:out).push([ret?'「レチノール」':'',l.includes('alcohol')?'裏面のはじめの5つくらいに「エタノール」':''].filter(Boolean).join('か、')+'があれば、'+(care(a,'dry')?'乾き':'つっぱり')+'が落ち着くまで'+(base?'、ないものに':'')+end)
      if(ret)papers.push('retdry','retsting');pages.push('dry')
    }
    if(k==='cream'&&care(a,'acne'))why(soft,take(['vase']),t=>'裏面のはじめの5つくらいに'+t+'がある、重いものなら、ニキビの出る所には塗りません',[],['jelly'])
    const told=new Set(found[k].filter(f=>!left.has(f)).flatMap(f=>kin[f][1])),more=ng.filter(n=>!told.has(n)).slice(0,3).map(n=>'「'+n+'」').join('')
    if(more){out.push('合わない成分に入れた'+more+'が裏面にあれば、'+end);pages.push('jpcaution')}
    if(treated){out.push('続けてよいかを、主治医か薬剤師に確かめてから使います');pages.push('exfoliate')}
    const proof={papers:[...new Set(papers)],pages:[...new Set(pages)]},add=l=>l.map(x=>x+'。').join('')
    // Soft: said once and quietly. The one at home goes on.
    if(!out.length)return soft.length?{soft:true,text:add(soft),...proof}:null
    const go=treated?'':(trouble?out.length>1?'どれでもなければ、':'別の1本なら、':'なければ、')+(k==='serum'?'しみない日だけ続けます。':'続けてかまいません。')
    return {text:add(out)+go+add(soft),step:'裏面を見てから。',memo:'裏面を見て、替えるなら',...proof}
  }

  // ---- Cleanser and moisturiser, to the same depth.
  function wash(a,type){
    const frail=a.sting==='often'||care(a,'red')||has(a,'back','strong','peel'),acne=care(a,'acne'),mild=frail||acne||type.tight||care(a,'dry')
    return {mild,why:acne?'ニキビのある120人の試験では、石けんで洗う組は3か月で減らず、石けんでない弱酸性のもので洗う組では減りました。刺激が出た人は、40.4%と1.8%です':mild?'強い洗浄成分は、つっぱりや乾燥につながるとまとめられています':'つっぱりがないので、石けん系のままでもかまいません。つっぱる日が出てきたら、石けんでないものへ',
      back:mild?['前のほうに「ココイル…」「ラウロイル…」で始まる名前があるもの（例　ココイルグリシンK）','石けん系の目印は、「石ケン素地」か、「ミリスチン酸」などと「水酸化K」の組み合わせ。しみた、つっぱったことがあるなら、避けて選びます']:['成分名では決めません。洗ったあと、つっぱらないかで選べます'],
      skip:['「弱酸性」の文字だけで選ぶこと。洗浄成分しだいで、乾きや刺激が増えた試験があります',...(frail||acne?['つぶつぶ入り（スクラブ）']:[]),...(type.greasy?['泡の立たないミルクだけで、額と鼻まで済ませること']:[])],
      papers:[...(acne?['syndet']:[]),'acidwash']}
  }
  // dry: oil is wanted. barred: names this visitor should not be offered.
  function cream(a,{dry=false,barred=()=>''}={}){
    const can=l=>l.filter(k=>!barred(k)),frail=a.sting==='often'||care(a,'red'),acne=care(a,'acne')
    const oil=can(['スクワラン','シア脂',...(acne?[]:['ワセリン'])]),plus=acne?can(['セラミドNP','ナイアシンアミド']):[]
    return {back:[...(barred('グリセリン')?[]:['「グリセリン」が、はじめの5つくらいまでにあるもの']),...(dry&&oil.length?['油分（'+oil.map(k=>'「'+k+'」').join('')+'など）も入っているもの']:[]),...(plus.length>1?['「セラミドNP」と「ナイアシンアミド」の入ったものも候補です']:[])],
      skip:[...(dry?['油分のないジェルだけで済ませること。健康な腕に7週間塗った試験で、肌を守る力が下がりました']:[]),...(frail?['「尿素」入り。強くしみた人は、尿素と食塩のクリームで24%、グリセリンのクリームで10%でした']:[]),...(acne?['「ワセリン」が主役の、重いもの']:[]),...(!dry&&!frail&&!acne?['「高保湿」の言葉だけで、重いものに替えること']:[])],
      papers:[...(dry?['plaincream']:[]),...(frail?['urea']:[]),...(plus.length>1?['cerania']:[])]}
  }

  // ---- The papers and pages each part rests on.
  const papers={when:['latitude','window'],pick:['uvaweak','stick'],use:['spf','twocoat','sunoff'],burden:['oxydose','suntrial','sunoff','vitd'],families:['scatter','filterrev'],acne:['acnesun']}
  const pages={when:['uvwho','uvsap','uvjma','uvnaha'],pick:['uvenv','jpsun','aadsun','jcia'],burden:['uvnies','uvenv','jpsun']}

  // ---- The card.
  const rows=l=>'<dl class="shop34">'+l.filter(([,v])=>v?.length).map(([t,v])=>'<div><dt>'+t+'</dt><dd>'+list(v).map(x=>'<span>'+x+'</span>').join('')+'</dd></div>').join('')+'</dl>'
  const shop=x=>rows([['裏の成分表で見る所',x.back],['避けたいこと',x.skip]])
  const numbers=x=>`<span class="hold31">${spfText(x.spf)}</span><span class="hold31">${paText(x.pa)}</span>`
  function tell(s,m){
    const x=s.plan.all[m]
    return `<b>${m+1}月</b>の強さは${x.v.toFixed(1)}（${bands[x.band]}）。${!x.band?'対策の目安の3に届かない月です。':x.v<3?'四捨五入で3。対策を始める月です。':''}数値は、<b class="hold31">${spfText(x.spf)}</b>・<b class="hold31">${paText(x.pa)}</b>。`
  }
  function tiles(s,owned){
    const {light,strong,one,single}=s.plan,[low,high]=seasons(s.plan).tiles,tile=(x,name,css)=>{
      const now=x.months.includes(s.month),buy=!owned&&s.kind.id!=='both'&&size(x)===size(s.buy)
      const tag=[now?'いま':'',buy?(single&&!one?'一年これ1本':'買うならこれ'):''].filter(Boolean)
      return `<div class="${css}${now?' on34':''}" data-months="${x.months.join()}"><small>${name}<span class="hold31">${span(x.months)}</span></small><b>${numbers(x)}</b>${tag.map(x=>'<em>'+x+'</em>').join('')}</div>`
    }
    return `<div class="duo34${one?' one34':''}">${one?tile(strong,'どの月も同じ','s34'):tile(light,low,'w34')+tile(strong,high,'s34')}</div>`
  }
  // Room for the number above the tallest bar. The dashed line in karte.css is drawn from the same height.
  const TOP=12.5
  const chart=s=>`<div class="uv34"><p class="cap34">${areas[s.area][1]}の、紫外線の強さ<span>点線は、対策の目安の3</span></p>
    <div class="bars34" role="group" aria-label="月を選ぶと、その月の数値が出ます">${s.plan.all.map(x=>`<button type="button" data-do="month34" data-value="${x.m}" class="${s.plan.one||s.plan.strong.months.includes(x.m)?'s34':'w34'}" aria-pressed="${x.m===s.month}" aria-label="${x.m+1}月。強さ${x.v.toFixed(1)}、${bands[x.band]}。${level(x)}"><span><i style="height:${Math.round(x.v/TOP*100)}%"><em>${x.v.toFixed(1)}</em></i></span><small>${x.m+1}</small></button>`).join('')}<hr></div>
    <p class="tell34" role="status">${tell(s,s.month)}</p></div>`
  // Another month was tapped. Only the marks move, so the focus stays where it was.
  function move(root,s,m){
    root.querySelectorAll('[data-do=month34]').forEach(b=>b.setAttribute('aria-pressed',Number(b.dataset.value)===m))
    root.querySelectorAll('.duo34>div').forEach(d=>d.classList.toggle('on34',d.dataset.months.split(',').includes(String(m))))
    root.querySelector('.tell34').innerHTML=tell(s,m)
  }
  const table=s=>'<table class="months34"><thead><tr><th>月</th><th>強さ</th><th>SPF</th><th>PA</th></tr></thead><tbody>'+s.plan.all.map(x=>'<tr'+(x.m===s.month?' aria-current="true"':'')+'><td>'+(x.m+1)+'月</td><td>'+x.v.toFixed(1)+'</td><td>'+spfText(x.spf).slice(3)+'</td><td>'+paText(x.pa).slice(2)+'</td></tr>').join('')+'</tbody></table><p class="meta">気象庁の観測（'+areas[s.area][1]+'、'+areas[s.area][2]+'の月平均）をもとに作りました。強さは、UVインデックスです。四捨五入して、2までが'+bands[0]+'、3〜5が'+bands[1]+'、6と7が'+bands[2]+'、8からが'+bands[3]+'、と分けています。</p>'
  const families=`<dl class="kinds34"><div><dt>吸収剤</dt><dd>紫外線を取り込んで防ぎます。白くならず、軽い塗り心地にしやすい反面、まれにかぶれる人がいます。</dd></div><div><dt>散乱剤</dt><dd>酸化亜鉛や酸化チタンの白い粉です。かぶれはほとんどない反面、少し白く見えます。酸化亜鉛はUV-Aを、酸化チタンはUV-Bを、より防ぎます。</dd></div></dl>
    <p>両方を組み合わせた製品も、たくさんあります。散乱剤は「反射剤」とも呼ばれますが、測ると、はね返していたのは4〜5%ほど。あとは吸収でした。</p>`
  // Does a high number burden the skin? Answered only as far as the studies go.
  const burden=`<p><b>「数値が高いほど、肌に負担」と直接くらべた試験は、探した範囲では見つかりませんでした。</b>分かっているのは、次のことです。</p>
    <ul><li>吸収剤の1つ（オキシベンゾン）の濃さと、かぶれる率に、明らかな関係は出ていません（64試験のまとめ）。</li><li>毎日塗った603人の18.9%に肌トラブルが出ました。多くは刺激で、防止成分のないクリームでも起きています。</li><li>耐水性のあるものは、洗顔料だけだと36.8%残りました。負担が増えるとすれば、落とすときかもしれません（ここは見立てです）。</li><li>強さが3以上の日にSPF50+を塗る組では、ビタミンDの足りない人が45.7%でした。好きに塗る組は36.9%です。</li></ul>
    <p><b>それでも、使い分けには理由があります。</b>弱い時期に、軽く、落としやすく、続けやすいものを選べるからです。環境省も皮膚科学会も、場面で選ぶよう案内しています。</p>
    <p><b>冬に下げてよいのは、SPFのほうです。</b>つくばの10年の観測から計算すると、1月のUV-Bは7月の21%まで減りますが、UV-Aは43%残ります。だから、PAは下げすぎません。</p>`
  const fold=(title,body,open=false)=>'<details class="more27 more34"'+(open?' open':'')+'><summary>'+title+'</summary>'+body+'</details>'
  const near={north:'雪の上で長く過ごす日は、冬でも、強い時期の数値で。',main:'東北は少し弱め、九州の南は少し強めに見てください。',south:''}
  // What to look at before going on with the one in use.
  const say=d=>d?'<p class="have34'+(d.soft?'':' low34')+'">'+d.text+'</p>'+SkinProof.fold(d.papers||[],d.pages||[],d.soft?'この案内の根拠':'見直す理由の根拠'):''
  // head and status come from the consultation: whose turn it is, and when to begin.
  // kept: the one at home goes on, so only the numbers and how to use it stay open.
  // now: this is the one to buy next, so its small print is open as well.
  function card(s,{head='',status='',btn,esc=x=>x,owned=false,kept=false,now=false}){
    const both=s.kind.id==='both',tips=[s.plan.light.spf>15||both?'':'弱い時期は、SPFとPAの表示がある日中用の乳液でも、代わりになります。塗るものを1つ減らせます。',s.where==='in'?'屋内が多い日は、SPFより、PAの＋の数を見ます。窓ガラスはUV-Bの大半を止めますが、UV-Aは種類によって通します。':''].filter(Boolean)
    const area=s.known?'':btn('fix28','地域を答えて、合わせる','minor full','area'),sea='<p class="how26">海・山・外でのスポーツの日は、どの月でも、SPF50以上・PA++++で、UV耐水性★★のものに。</p>'
    const reason=fold('この数値の決め方',`<p>${s.because}${s.known?near[s.area]:'お住まいの地域の答えがないので、本州〜九州の値です。'}</p>${tips.length?'<ul>'+tips.map(x=>'<li>'+x+'</li>').join('')+'</ul>':''}${table(s)}`)
    const choose=`<h4>先に試す種類</h4><p class="kind34"><b>${s.kind.title}</b></p>${s.kind.why.map(x=>'<p class="how26">'+esc(x)+'</p>').join('')}
      <h4>${both?'調べたあとの、お店での見分け方':'お店での見分け方'}</h4><p class="look26" aria-label="探す表示">${s.look.map(x=>'<span>'+x+'</span>').join('')}</p>`
    const fine=rows([['質感',s.feel.name+'。'+s.feel.why+'。'+s.eye],['水への強さ',s.water?'「UV耐水性」の表示があるもの。汗をかく日は★、水に入る日は★★。':'ふだんは、なくてかまいません。そのほうが、夜に落としやすくなります。'],['裏の成分表で見る所',s.back],['避けたいこと',s.skip]])
    const use=fold('塗る量・塗り直し・落とし方',rows([['塗る量',amount],['塗り直し',s.again],['落とし方',s.off]]))
    const facts=fold('数値が高いほど、肌に負担？',burden+SkinProof.fold(papers.burden,pages.burden,'この答えの根拠'))+fold('吸収剤と散乱剤のちがい',families+SkinProof.fold(papers.families,['uvenv'],'ちがいの根拠'))
    const proof=SkinProof.fold([...new Set([...SkinProof.kinds.日焼け止め,...s.kind.papers,...papers.when,...papers.pick,...papers.use,...(s.acne?papers.acne:[])])],[...new Set([...pages.when,...pages.pick,...s.kind.pages])],'この選び方の根拠')
    return `<div class="item26 sun34 ${owned?'owned27':''}">${head}${say(s.doubt)}${s.have?'<p class="have34 '+(s.have.swap?'low34':'')+'">'+s.have.text+'</p>':''}${status}
      ${tiles(s,owned)}${kept?area+use+fold('買い替えるときの選び方',choose+fine+chart(s)+sea+reason+facts+proof):chart(s)+area+sea+choose+fold('質感・水への強さ・裏面',fine,now)+reason+use+facts+proof}</div>`
  }
  return {uv,areas,seasons,bands,band,place,weak,outdoors,stays,stay,steps,times,marks,need,year,span,level,spfText,paText,absorbers,scatterers,crossing,soaps,softs,label,tested,filter,texture,sun,kin,found,keep,wash,cream,amount,tell,rows,shop,say,fold,move,card,papers,pages,families,burden}
})()
