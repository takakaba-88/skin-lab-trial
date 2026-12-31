'use strict'
// One hypothesis for each concern, chosen by the visitor's own answers, with one
// thing to do, one thing to stop and a day to check it. A rule may say only what
// its papers or pages support, and it always says what would prove it wrong, what
// a new trouble would look like, and the one step back.
// It never names the visitor's disease, a cause or a chance of improvement.
const SkinInsight=(()=>{
  const list=v=>Array.isArray(v)?v:v===undefined?[]:[v]
  // What a rule may look at. "can" is false for names this visitor should avoid.
  // past: what was checked before, oldest first, as {id,of,act,at,r,d}. r: good (it helped),
  // same or no (nothing changed), pass (not done, and on to the next), back (it helped, and the
  // trouble returned), turn (another trouble came of it), off (the concern may rest).
  // The season goes into the wording only. It is never a condition, so that a card stays the same card.
  const season=(a,at)=>{const m=new Date(at).getMonth();return {cold:m>8||m<3,weak:SkinPick.weak(a,at)}}
  function context(a,care,barred,day=0){
    const past=[]
    const h=(q,...v)=>v.some(x=>list(a[q]).includes(x)),known=q=>list(a[q]).length>0
    const t=SkinType.read(a)
    return {...season(a,day||Date.now()),a,h,known,t,is:(...k)=>k.includes(t.id),care:(...k)=>k.some(x=>care.includes(x)),concerns:care,owns:k=>h('have',k),lacks:k=>known('have')&&!h('have',k),
      // may: allowed, and nothing with an effect of its own went wrong before.
      // Retinol dries the skin in its first weeks, so it never begins on skin that is dry now.
      waits:t.parched,damp:care.includes('dry')?'乾き':'つっぱり',
      can:name=>!barred(name),may:name=>!barred(name)&&!h('back','serum'),skip:name=>name+'は今回は見送り（'+(barred(name)||'前に、美容液で荒れたことがあるため')+'）',
      past,tried:(...ids)=>past.some(x=>vain(x)&&ids.includes(x.id))}
  }
  const acne=c=>c.care('acne')
  // Water alone on the whole face in the morning: only where little oil shows and
  // nothing suggests that it stays behind. In the washing trial the once-a-day
  // group had more red pimples.
  const bare=c=>!c.t.greasy&&!c.care('acne','pores','shine')&&!c.h('back','gentle')
  // Washing the cheeks less is no next step for who hardly washes, or whom a change of washing has helped.
  const soaped=c=>c.h('foam','rare')||blocked(byId['dry-cleanser'],c)
  // Oil all over, or acne: the morning wash is for the whole face.
  const wide=c=>c.t.oil==='all'||acne(c)
  const soft=c=>c.h('back','moist','gentle'),ONLY='額・鼻・鼻のわき'
  // Cheeks that stay tight although something was put on them: the wash is next.
  const stiff=c=>soft(c)&&bareCheeks(c)&&c.t.tight&&!c.h('foam','rare')
  const cream=c=>['額と鼻には塗らない。','額は手に残った分だけ、鼻には塗らない。','額と鼻は、薄く1回だけ。'][c.t.T.moist]
  // Acne on the chin: what dry cheeks ask for stays on the cheeks.
  const dryAt=c=>acne(c)&&c.h('acneW','chin')?'頬':'頬と口もと'
  // More moisture or a gentler wash went wrong: only the oily places go back.
  // Oil all over and nothing tight: the whole face is washed, and what is rich gives way to
  // something light. Where nothing is put on the cheeks, "as it is now" would leave them bare.
  const slick=c=>c.t.oil==='all'&&!c.t.tight&&!c.care('dry'),heavy=c=>slick(c)&&c.h('back','moist'),bareCheeks=c=>c.lacks('cream')||c.owns('none')||c.h('habw','nocream')
  const unfed=c=>bareCheeks(c)&&!c.past.some(x=>x.live&&['moist','nia'].includes(x.act))
  const harsh=c=>c.h('habw','rub','hot','wash3'),times=c=>c.h('habw','wash3')||c.h('foam','am')?'':'洗う回数は変えない。',asnow=c=>harsh(c)?'頬を洗う回数は、増やさない。':'頬は、今の洗い方のまま変えない。'
  // Dry cheeks that already have their cream, and an oily brow: less there, more here. Not where the cheeks clog.
  const thirst=c=>c.care('dry')&&c.h('back','moist')&&!c.h('back','gentle')&&!slick(c)&&!bareCheeks(c)&&!(acne(c)&&c.h('acneW','cheek'))&&!(c.care('pores')&&c.h('poresW','cheek'))
  const apart=c=>{
    const less=c.h('back','moist'),soap=c.h('back','gentle')||c.t.night,none=c.t.T.moist?'手に残った分だけにする':'塗らない'
    if(slick(c))return '2週間、'+(soap?'朝も夜も、顔全体を洗顔料で洗う。泡は額と鼻から先に、頬は最後に短く。':'')+(less?'こってりしたものは休み、軽いジェルか乳液を、'+dryAt(c)+'にだけ薄く。額と鼻には塗らない。':'保湿剤は、今の量のまま増やさない。')+(soap?'':times(c))
    if(!c.h('back','gentle'))return '2週間、'+ONLY+'には、保湿剤を'+none+'。'+(bareCheeks(c)?dryAt(c)+'にだけ、朝と夜、保湿剤を塗る。'+times(c):thirst(c)?dryAt(c)+'には、今の保湿剤をもう一度重ねる。'+times(c):c.h('habw','wash3')?'頬の保湿は、今のまま変えない。':'洗う回数と、頬の保湿は、今のまま変えない。')
    return '2週間、'+ONLY+'だけ、'+(c.t.night?'朝も夜も洗顔料で洗':'泡を先にのせて、朝も夜も洗')+(less?'い、保湿剤は'+none+'。':'う。')+(bareCheeks(c)?'頬は、今のやさしさのまま、朝と夜に保湿剤を塗る。':less?'頬は、今のやさしさと保湿のまま変えない。':'頬は、今のやさしさのまま変えない。')
  }
  const apartAct=c=>slick(c)&&(c.h('back','gentle')||c.t.night)?'foam':c.h('back','gentle')?'zone':'bare'
  const apartAt=c=>slick(c)||thirst(c)?'F':'T',apartDial=c=>slick(c)?{T:{wash:c.h('back','gentle')||c.t.night?3:c.t.T.wash},C:{wash:Math.max(2,c.t.C.wash),moist:2}}:null
  // Half a year of new pimples, or a pharmacy cream that did not end them: time to be seen.
  const visitNow=c=>c.h('since','half','year')||c.h('tried','otc')||acne(c)&&(c.h('acneT','deep')||c.h('acneN','n21'))
  // Long pores speak of slack skin, but hardly in a teenager. Dark dots are seen on healthy noses
  // as well. For both, the way ends in leaving them alone before anyone thinks of a clinic.
  const leaner=c=>(c.h('goal','less')||c.h('time','short'))&&(c.owns('lotion')||c.owns('serum'))
  const scant=c=>c.h('oil','little')&&!c.h('feel','oily'),scantly=c=>scant(c)&&c.h('poresT','open')
  const young=c=>c.h('age','u15','teen'),droop=c=>c.h('poresT','droop')&&!young(c),quiet=c=>c.h('poresT','plug')||young(c)
  // Pores that trouble only the cheeks are not a matter of the nose.
  const cheekOnly=c=>c.h('poresW','cheek')&&!c.h('poresW','nose','brow','chin')
  // A doctor's visit is not something a teenager arranges alone.
  const family=c=>c.h('age','u15','teen')?'受診は、おうちの人にこの画面を見せて相談する。':''
  // What went well is said first: it stays, and only the place that suffered changes.
  const kept=c=>c.h('best','moist')?'保湿で調子が良かったのなら、頬には合っていたのだと思います。ただ、':c.h('best','gentle')?'やさしい洗い方で調子が良かったのなら、頬には合っていたのだと思います。ただ、':''
  // Flakes where the skin is oily, for half a year, in spite of more moisture.
  const longFlake=c=>c.h('since','half','year')&&c.h('tried','more')
  const cheeks=c=>acne(c)||c.t.night?'頬だけ、泡をもっと短くして比べます。':bare(c)?'朝だけ、洗顔料を使わずに比べます。':'朝だけ、頬に泡をのせずに比べます。'
  // Oily in summer and dry in winter: one thing moves with the season, how rich the moisturizer is.
  const swing=c=>c.cold?'2週間、頬の保湿剤だけを、1段濃いもの（ジェルや乳液なら、クリーム）にする。もうクリームなら、買わずに、夜だけもう一度重ねる。'+cream(c)+(harsh(c)?'':'洗い方は変えない。'):'2週間、保湿剤を1段軽いもの（クリームなら、乳液かジェル）にする。塗るのは頬から。'+cream(c)+(harsh(c)?'':'洗い方は変えない。')+'濃いものは、捨てずに取っておく。'
  const SWING='夏と冬で替えるのは、1つだけ。保湿剤の“濃さ”かもしれません',swingDial=c=>c.cold?null:{T:{moist:Math.min(1,c.t.T.moist)},C:{moist:2}}
  const swingWhy='健康な女性178人の額を測った中国の研究では、皮脂と水分は春と夏に多く、水分の逃げやすさは、秋と冬に高くなっていました。韓国で、同じ人を1年測った研究でも、皮脂がいちばん多かったのは夏です。季節で別の肌のように感じるのは、気のせいではなさそうです。だからといって、ひと通り買い替えなくても、動かすのは1つで足りるかもしれません。'
  const swingBack=c=>c.cold?'4月ごろになったら、軽いものへ戻します。':'10月ごろになったら、頬だけ、濃いものへ替えます。'
  // Skin that is rubbed raw by blowing the nose: the same step for dryness and for redness.
  const wipe=c=>'2週間、鼻をかむ紙を「保湿」や「ローション」と書かれたものに替え、こすらずに押さえる。寝る前と、かんだあとに、'+(c.can('ワセリン')&&!acne(c)?'白色ワセリン':'「無香料」の、しみない保湿剤')+'を、小鼻のわきと鼻の下へ薄く。'
  const WIPEWHY='腕をわざと傷めて、3日のあいだ紙でくり返し拭いた実験では、拭くこと自体で、肌の回復が遅れました。やわらげる成分を含む紙では、含まない紙より、回復が良好でした。鼻で調べたものではありませんが、かむたびに同じ所をこすっているなら、化粧品を替えるより先に、紙と拭き方を替える価値があります。'
  const WIPENO='2週間で引かない、汁やかさぶたが出るなら｜こすれだけの話ではなさそうです。皮膚科で確かめます。鼻水が続くなら、耳鼻科か薬局での手当ても、いっしょに。'
  // The basics that are missing, in the order to begin them. Tight skin gets its cream first. Young skin that is
  // not tight can do without one. Where the sun is weak, sunscreen follows the check, as it does everywhere else.
  const soon=c=>!c.weak||c.h('tan','burn')||SkinPick.outdoors(c.a)||c.h('habl','nosun')
  const basics=c=>{
    const need=k=>!c.known('have')||c.lacks(k),dry=c.h('feel','tight','part')
    // Two sunscreens that went wrong: the third is chosen after a dermatologist has looked for the reason.
    const jar=need('cream')&&(dry||!young(c))?['保湿剤']:[],soap=need('wash')?['洗顔料']:[],sun=need('sun')&&!c.h('itchy','both')?['日焼け止め']:[]
    return {now:[...(dry?jar:[]),...soap,...(soon(c)?sun:[]),...(dry?[]:jar)],then:soon(c)?[]:sun}
  }
  const spare=c=>c.care('base')&&young(c)&&!c.h('feel','tight','part')
  // Bare skin that was washed hard first, and bare skin that is dry in winter only.
  const strip=c=>harsh(c)&&(c.h('dryT','wash')||c.h('feel','tight','part')),wintry=c=>!strip(c)&&c.h('dryT','winter')&&c.cold
  const both=c=>c.h('dryT','wash')&&c.h('feel','tight')
  // Dark dots stay on healthy noses too, so none at all is no aim.
  const dots=c=>c.h('poresT','plug')&&!cheekOnly(c)?'黒い点は健康な人の鼻にも普通にあるので、ゼロは目指しません。':''
  // The next step for a rough nose, once the places are kept apart.
  const nose=c=>droop(c)?'詰まりより、ハリの影響かもしれません。毎日の日焼け止めを優先します。':c.t.night&&!c.h('foam','am')&&!c.h('back','gentle')?'次は朝も、鼻だけ洗顔料で洗って比べます。頬は変えません。':c.can('サリチル酸')?'鼻だけ、サリチル酸の入った洗顔料に替えて、4週間比べます。頬には使いません。':quiet(c)?'取り除こうとするのは、いったん休みます。':'化粧品で追いかけるのは、いったん休みます。角栓には、皮膚科の塗り薬という選択肢もあります。'
  // Said to those who are expecting or nursing: such colour often fades by itself.
  const EXPECT='妊娠がきっかけの色なら、産後も残ったのは、多い報告でも30%ほどでした。何年も残ることはありますが、いま急いで消さなくてよい色かもしれません。',EXPECTING={pregmelasma:c=>c.h('cond','preg'),melcause:c=>c.h('cond','preg'),pregcare:c=>c.h('cond','preg')}
  const tinted=c=>c.owns('sun')?'今のものの裏面に「酸化鉄」があるなら、買わずにそのまま。':''
  // Where more moisture went wrong before, or oil shows, only the cheeks get something richer.
  const cheeky=c=>c.t.greasy||c.h('back','moist')
  // Peeling, wiping and strips keep a mark going.
  const peels=c=>c.h('habw','rub','wipe','pack')||c.h('back','peel')
  const measured='顔を細かく分けて測った研究では、皮脂は額やあご、鼻のわきに多く、頬骨の上では少なめでした（女性5人）。'
  const niaNow=(c,text,other)=>c.may('ナイアシンアミド')?text:other,niaOnly=niaNow
  const tissue='額と鼻にティッシュを5秒あてる'
  const tight='洗って何も塗らずに30分。つっぱりの強さを、今日と比べます。'
  const again=(q)=>'分かったら｜「'+q+'」を答え直してください。仮説が変わります。'
  // After three checks without a change, or where nothing is left to try.
  const vain=x=>x.r==='same'||x.r==='no'
  // Settled: it helped or was let go, and the concern did not come back since.
  const settledOf=past=>{const live=past.filter(x=>x.live);return live.filter((x,i)=>(x.r==='good'||x.r==='off')&&!live.slice(i+1).some(y=>y.of===x.of&&y.r!=='good'))}
  // The end of all checks is not always a good one: 0 nothing changed, 1 a treatment has
  // begun, 2 a change helped, 3 only the reason is known now, or a visit has settled it.
  // Only a change that helped is praised, and under treatment nothing is changed at all.
  const left=c=>settledOf(c.past).every(x=>x.r==='off'&&x.end),helped=c=>settledOf(c.past).some(x=>x.r==='good'&&x.did&&!x.found)
  const treated=c=>c.h('cond','derm')&&c.past.some(x=>x.live&&x.act==='clinic'&&x.r==='good'),found=c=>settledOf(c.past).findLast(x=>x.r==='good'&&x.found)
  const ending=c=>treated(c)||!helped(c)&&c.h('cond','derm')&&!left(c)?1:helped(c)?2:found(c)?3:left(c)||c.past.some(x=>x.live&&vain(x))?0:3
  // What was found is told in the words of the check that found it: title｜why｜what to do.
  const last4=(c,...said)=>said[ending(c)],told=(c,i,other)=>found(c)?.found.split('｜')[i]??other,visited=c=>c.past.some(x=>x.live&&x.act==='clinic'&&x.r==='good')
  const sofar=c=>{const n=c.past.filter(x=>x.of===c.for&&x.live&&vain(x)).length;return (n>1?n+'つ確かめて、変わりませんでした。':n?'確かめて、変わりませんでした。':'')+(n?'何が関わっていないかが分かったので、むだにはなりません。':'')}
  // Who is seen already needs no new appointment, but the right words for the next one.
  const asked4=c=>seen4(c)?'相談できたか。':'予約が取れたか。'
  const carry=c=>c.h('cond','preg')?'妊娠中・授乳中と、予約のときに伝える。':'',nights=c=>c.h('cond','preg')&&c.h('trig','stress')
  const seen4=c=>c.h('cond','derm'),book4=c=>(c.h('tried','clinic')?'もう一度、皮膚科を予約する。':'皮膚科を予約する。')+carry(c),visit4=c=>seen4(c)?'次の診察で、いまの皮膚科に聞く。':book4(c),early4=c=>seen4(c)?'次の診察を待たずに、いまの皮膚科に相談する。':book4(c)
  const booking=c=>visit4(c)+family(c)+'「伝える」のシートに、試したことと日数が入っているので、そのまま見せる。'
  const dosed=c=>c.h('cond','derm')&&c.past.some(x=>x.id==='acne-care'&&x.live&&vain(x))
  const SEASON='そのまま次の季節まで続けます。季節が変わったら、「最初から答え直す」で確かめます。',BACK='「また気になってきた」を選んでください。その悩みの、次の一手が出ます。'
  const NOMORE='同じ悩みのために、化粧品をもう1本買い足すこと',VISITED='行けたら｜聞いた方法と、続ける期間を控えておきます。',NOTYET='まだなら｜「伝える」のシートだけ、先に作っておきましょう。当日が楽になります。'

  // id, of (concern or "way"), w (how telling), when, seen (answers it rests on).
  // yes and no are "condition｜what to do next".
  // act: the kind of change, which decides how it may go wrong (SkinType.turns).
  // at: the place it changes. T forehead and nose, C cheeks, F the whole face, '' none.
  // dial: what it moves in the steps for morning and night. drop: what it rests.
  const rules=[
  // ---- 乾燥
  {id:'dry-bare',act:'moist',buy:'保湿剤',of:'dry',w:9,when:c=>c.h('habw','nocream')||c.owns('none'),seen:c=>[strip(c)?['habw','hot','rub','wash3','nocream']:['habw','nocream'],['have','none'],['dryT']],
    title:c=>strip(c)?'乾く理由は2つ。“洗い方”と、洗ったあとの“塗らない時間”かもしれません':wintry(c)?'冬だけ乾くなら、要るのは一式ではなく、“冬のあいだの1本”かもしれません':c.owns('none')?'一式そろえるより、“毎日塗る1本”からです':'高い化粧品より、“塗らない日をなくす”ほうが先です',
    why:c=>(strip(c)?[c.h('habw','hot')?'熱い湯に触れたあとは、肌から水分が逃げやすくなりました（健康な50人の実験）。':'',c.h('habw','rub','wash3')?'くり返し洗うと、そのたびに水分が逃げやすくなった、という腕の実験もあります（15人）。':''].join('')+'そのうえ、':'')+
      'お風呂のあと何も塗らないと、肌の水分が入る前より減っていた、という小さな試験があります（10人）。'+(strip(c)?'片方だけ直しても、もう片方が残ります。':wintry(c)?'もう1つは空気です。湿度70%の部屋から40%の部屋に移ると、30分で目元の小ジワが増えた、という実験があります（20人）。夏は平気なら、乾く時期だけの手入れで足りるのかもしれません。':'一方、すぐ塗っても後で塗っても、水分量はほぼ同じでした。急いで塗ることより、抜かないことのほうが大事そうです。'),
    todo:c=>strip(c)?'今夜から、'+(c.h('habw','hot','rub')?[c.h('habw','hot')?'ぬるま湯で':'',c.h('habw','rub')?'こすらずに':''].filter(Boolean).join('、')+'洗う。':'')+(c.h('habw','wash3')?'洗顔料は、朝と夜の2回まで。':'')+'洗ったら、保湿剤を1つだけ'+(c.t.greasy?'、頬から塗る。'+cream(c):'塗る。'):
      (c.owns('cream')?'手持ちの保湿剤（乳液でもよい）':'保湿剤')+'を1つだけ、歯ブラシの隣に置く。朝と夜、歯みがきのついでに'+(c.t.greasy?'、頬から塗る。'+cream(c):'塗る。')+(wintry(c)?'暖房の風は、顔に直接当てない。':''),quit:c=>strip(c)?'つっぱりを、化粧水や美容液の重ねづけで埋めること':c.owns('cream')?'いま持っているものを使わないまま、次の1本を買うこと':'化粧水・美容液・クリームを、一度に全部そろえること',
    days:14,look:'洗顔から30分後のつっぱりと、夕方のかさつき。',
    yes:c=>'軽くなったら｜'+(strip(c)?'洗い方と、塗ること。どちらが効いたかは分けられないので、両方ともそのまま続けます。':'足りなかったのは、値段や種類より、回数だったようです。'+(wintry(c)?'春まで続け、暖かくなったら、塗る回数を減らして確かめます。':'そのまま続けます。')),no:'変わらなければ｜洗顔料か、塗るものの濃さを次に見直します。',
    papers:['bath','emollient','hot','towel','humid'],pages:['dry'],cite:{hot:c=>strip(c)&&c.h('habw','hot'),towel:c=>strip(c)&&c.h('habw','rub','wash3'),humid:c=>wintry(c)}},
  {id:'dry-turn',of:'dry',w:8.7,when:c=>c.h('back','moist','gentle'),seen:[['back','moist','gentle','strong'],['best','moist','gentle'],['feel','tight','part'],['oil']],act:apartAct,at:apartAt,
    title:c=>c.h('back','strong')?'増やすか減らすかではなく、場所で“分ける”番かもしれません':c.h('back','moist')?'保湿は、量ではなく“塗る場所”の線引きが足りなかったのかもしれません':'やさしく洗うのは、“頬だけ”でよかったのかもしれません',
    why:c=>kept(c)+(c.h('back','moist')?'保湿を増やすと':'やさしく洗うと')+'、頬は楽になっても、別の所がベタつく。それは、ケアが間違っていたのではなく、額と鼻には要らなかったのかもしれません。'+measured+'米国皮膚科学会も、混合肌では、乾く所にだけ保湿剤を塗る方法を挙げています。',
    todo:apart,quit:c=>thirst(c)?'ベタつくたびに強く洗うことと、顔全体に同じ量を塗ること':'ベタつくたびに強く洗い、乾くたびに塗り足すこと',
    days:14,look:'頬のつっぱりと、鼻のざらつき。2つを別々に、今日と比べます。',
    yes:'両方とも落ち着いたら｜場所を分けるのが合っていた見込みです。この分け方を続けます。',no:'頬がまだ乾くなら｜頬だけ、濃いものに替えて比べます。額と鼻は変えません。',
    papers:['facemap','creamdose'],pages:['pick']},
  {id:'dry-strip',act:'gentle',of:'dry',w:8,when:c=>(c.h('dryT','wash')||c.h('feel','tight'))&&c.h('habw','hot','rub','wash3'),seen:[['dryT','wash'],['feel','tight'],['habw','hot','rub','wash3'],['tried','more']],
    title:'足りないのは保湿より、洗いすぎの見直しかもしれません',
    why:'乾くのが、塗る前の「洗う」段階から始まっています。熱い湯に触れたあとや、くり返し洗ったあとは、肌から水分が逃げやすくなりました（手や腕での実験）。一方、洗顔料を朝と夜に使うこと自体は、洗浄成分を選んだ試験で、乾燥を悪くしていませんでした（女性30人・4週間）。減らすのは洗顔料ではなく、熱さ、力、洗いすぎのほうからです。',
    todo:c=>'2週間、見直すのは'+[c.h('habw','hot')?'「湯の熱さ」':'',c.h('habw','rub')?'「こする力」':'',c.h('habw','wash3')?'「洗う回数（朝と夜の2回まで）」':''].join('')+'だけ。洗顔料は抜かずに、今のものを使う。',
    quit:c=>c.owns('cream')?'保湿剤を、もう1本買い足すこと':'化粧水や美容液を重ねて、つっぱりを埋めること',
    days:14,look:tight,
    yes:'軽くなったら｜熱さや力が関わっていた見込みです。この洗い方を続けます。',no:c=>'変わらなければ｜洗い方ではなさそうです。'+(c.t.greasy?'頬だけ、':'')+'保湿剤を、クリームのような濃いものに替えて比べます。',
    papers:['hot','towel','cleandry'],pages:['dry']},
  {id:'dry-flake-oil',act:c=>longFlake(c)?'clinic':'moist',at:c=>longFlake(c)?'':'T',dial:c=>({T:{moist:c.h('back','moist')||longFlake(c)?1:2}}),turn:'ベタつく、赤みが広がるなら｜塗り足さずに、早めに皮膚科へ。洗う力も強めません。',buy:c=>longFlake(c)?'':'保湿剤',of:'dry',w:c=>longFlake(c)?8.95:c.h('back','moist')?8.8:8,when:c=>c.h('dryT','flake')&&c.h('dryW','brow','nose')&&(!c.h('dryW','cheek')||c.h('since','half','year')&&c.h('tried','more')),seen:[['dryT','flake'],['dryW','brow','nose','chin'],['tried','more'],['since','half','year']],
    title:c=>longFlake(c)?'保湿を増やしても戻るなら、見分けてもらう番です':'乾燥に見えて、保湿だけでは変わらないタイプかもしれません',
    why:'粉をふくのが、顔の中で皮脂の多い場所です。本来は乾きにくい所なので、ただの乾燥とは限りません。米国皮膚科学会は、眉や鼻のわきのかさつきと赤みを、皮膚科の塗り薬で手当てする症状として挙げています。',
    todo:c=>longFlake(c)?visit4(c)+'「保湿をすると一時は良くても、くり返す」と、そのまま伝える。それまで保湿は増やさず、粉は、はがさない。'+family(c):c.h('back','moist')?'保湿は増やさず、今の量のまま2週間。粉は、はがさない。':(c.owns('cream')?'2週間だけ、今の保湿剤を':'保湿剤を1つ決めて、2週間だけ')+'朝と夜きちんと塗る。粉は、はがさない。',quit:'粉を落とすスクラブと、濃いクリームの買い足し',doctor:true,
    days:14,look:c=>longFlake(c)?'皮膚科に行けたか。頭皮にも、同じかさつきがないか。':'眉間や小鼻のわきに、粉と赤みが残っていないか。',
    yes:c=>longFlake(c)?'行けたら｜塗る順番と、保湿を続けてよいかを聞きます。':'なくなったら｜ただの乾燥だった見込みです。今の保湿を続けます。',no:c=>longFlake(c)?'まだなら｜「伝える」のシートだけ、先に作っておきましょう。赤みや汁が出てきたら、予約を待たずに受診してください。':'残る、赤い、かゆいなら｜化粧品を替えずに皮膚科へ。見分けてもらうほうが早道です。',
    papers:['siteoil'],pages:['flaky','flakycare']},
  {id:'dry-seal',act:'moist',buy:'保湿剤',of:'dry',w:7,when:c=>c.owns('lotion')&&c.lacks('cream'),seen:[['have','lotion'],'乳液・クリームは使っていない',['tried','more'],['dryT']],
    title:c=>both(c)?'乾く理由は2つ。“洗い方”と、最後の“ふた”かもしれません':'足りないのは水分ではなく、“ふた”のほうかもしれません',
    why:c=>(both(c)?'洗ってすぐ、顔全体がつっぱるなら、乾くのは塗る前の「洗う」段階からかもしれません。米国皮膚科学会は、乾いた肌の人に、厚い泡が立つほど洗顔料を使わず、熱くない湯で、短く洗うことをすすめています。もう1つは“ふた”です。':'')+'化粧水の主役は水なので、塗ったあとに乾いていきます。米国皮膚科学会は、乾いた肌には、乳液のような軽いものより、クリームや軟膏がよいとしています。傷めた肌にワセリンを塗ると、守る力の回復が早まった実験もあります。',
    todo:c=>(both(c)?'洗顔料は少なめに、泡は短く、ぬるま湯で流す。':'')+'化粧水を重ねる代わりに、最後に'+(wide(c)?'軽い乳液かジェル':'クリーム')+'を1つ。'+(c.t.greasy?'塗るのは頬から。'+cream(c):'買い足すのは、この1本だけで足ります。'),quit:'化粧水の重ねづけと、もっと高い化粧水への買い替え',
    days:14,look:'夕方の、頬のつっぱり。',
    yes:c=>'軽くなったら｜'+(both(c)?'洗い方と、“ふた”。どちらが効いたかは分けられないので、両方ともそのまま続けます。':'次の2週間は、化粧水を抜いて比べます。なくても同じなら、1本減らせます。'),no:c=>'変わらなければ｜'+(both(c)?'泡の量と“ふた”だけの話では、なさそうです。洗い方を、もう一歩見直します。':'足りないのは“ふた”ではなさそうです。洗い方を次に確かめます。'),
    papers:['petrolatum','emollient'],pages:['dry']},
  {id:'dry-air',act:'moist',of:'dry',w:c=>c.h('dryT','winter')?6:4.5,when:c=>c.h('dryT','winter')||c.h('trig','season'),seen:[['dryT','winter'],['trig','season']],
    title:'変わったのは肌ではなく、空気のほうかもしれません',
    why:'湿度70%の部屋から40%の部屋に移ると、30分で目元の小ジワが増えた、という日本人20人の実験があります。乾くのが決まった季節だけなら、化粧品を総入れ替えする前に、空気から変える価値があります。',
    todo:c=>'寝室に湿度計を置く。40%を下回っていたら加湿して、'+(c.t.greasy?'頬の保湿剤だけ、この時期は濃いものに。':'保湿剤はこの時期だけ濃いものに。'),quit:'冬のたびに、ひと通り買い替えること',
    days:14,look:'湿度を保てた日と、40%を切った日の、朝のつっぱりの差。',
    yes:'差があれば｜空気の乾きが関わっていた見込みです。春になったら、軽い保湿に戻して比べます。',no:'湿度と関係なく乾くなら｜洗い方か、塗る量を次に確かめます。',
    papers:['humid','air'],pages:['dry']},
  {id:'dry-nose',act:'still',at:'T',of:'dry',w:8.85,when:c=>c.h('trig','nose')&&c.h('dryW','nose'),seen:[['trig','nose'],['dryW','nose'],['dryT'],['since','week','month']],
    turn:'塗った所にブツブツが出たら｜塗るものを、軽い保湿剤に替えます。やわらかい紙で押さえるのは、続けます。',
    title:'乾いているのではなく、紙で“けずれている”のかもしれません',why:WIPEWHY,todo:wipe,quit:'拭き取り化粧水、はがすケア、しみるものを、鼻のまわりに塗ること',doctor:true,
    days:14,look:'小鼻のわきと、鼻の下の、皮むけと赤み。',
    yes:'引いたなら｜こすれが関わっていた見込みです。鼻をかむ時期だけ、この紙と、この守り方に戻します。',no:WIPENO,
    papers:['tissuewipe'],pages:['nhsnose','jelly']},
  {id:'dry-preg',act:'moist',at:c=>cheeky(c)?'C':'F',buy:'保湿剤',of:'dry',w:7.8,when:c=>c.h('cond','preg'),seen:[['cond','preg'],['dryT'],['feel','tight','part'],['since','week','month']],
    turn:'眠れないほどかゆい、手のひらや足の裏がかゆいなら｜乾燥だけではないことがあります。妊娠中は、その日のうちに、かかっている産科へ電話してください。',
    title:'産前産後の乾きは、水分を足すより“逃がさない”ほうが先かもしれません',
    why:'ドイツの妊婦109人の腕の内側を、産後6か月まで測った研究では、水分の量は減っていないのに、水分の逃げやすさと、ざらつきが、少しずつ上がっていました。変化は小さく、妊娠していない人と比べた数字ではありません。それでも、急に乾くようになったのは、手入れの失敗とは限らない、という手がかりになります。米国皮膚科学会も、妊娠中の手入れは、簡単なものがいちばんとしています。',
    todo:c=>'2週間、品数は増やさない。洗ってすぐ、'+(c.owns('cream')?'今の保湿剤':'「無香料」の保湿剤1つ')+'を塗り、夜だけ、'+(cheeky(c)?'頬':'乾く所')+'にもう一度重ねる。'+(cheeky(c)?cream(c):''),quit:'乾くからと、化粧水や美容液を足すこと。レチノールの入ったもの',
    days:14,look:tight,
    yes:'軽くなったら｜足りなかったのは、品数ではなく、塗る回数だったようです。この塗り方を続けます。',no:c=>'変わらなければ｜'+(soaped(c)?'重ねる回数ではなさそうです。次は、保湿剤を1段濃いものに替えて比べます。':'次は、洗い方を見直します。'+cheeks(c)),
    papers:['postpartum'],pages:['pregcare','nhspreg']},
  {id:'dry-season',act:'moist',at:c=>c.cold?'C':'F',dial:swingDial,rich:c=>c.cold,light:c=>!c.cold,buy:'保湿剤',of:'dry',w:7.7,when:c=>c.h('dryT','winter')&&c.care('shine')&&!bareCheeks(c),seen:[['dryT','winter'],['shineT'],['trig','season'],['feel','tight','part']],
    title:SWING,why:swingWhy,todo:swing,quit:'季節のたびに、ひと通り買い替えること。一年中、同じ濃さで通すこと',
    days:14,look:'洗顔から30分後の頬のつっぱりと、15時の額のテカリ。別々に比べます。',
    yes:c=>'つっぱりが減ったら｜動かすのは、濃さだけで足りそうです。'+swingBack(c),no:c=>'つっぱりが変わらなければ｜濃さではなさそうです。'+(soaped(c)?'次は、塗る量を確かめます。':'次は、洗い方を見直します。'+cheeks(c)),
    papers:['season','siteoil'],pages:['dry','pick']},
  {id:'dry-zone',buy:'保湿剤',of:'dry',w:6.9,when:c=>c.is('inner','mixed'),seen:[['feel','tight','part'],['oil'],['dryT']],act:'moist',at:'C',
    title:'乾いているのは頬で、額と鼻は“別の肌”かもしれません',
    why:'洗うとつっぱるのに、昼にはテカる。あぶらの多さと、うるおいの多さは別ものです。脂性と答えた人のほうが肌の水分は少なかった、という測定もあれば、差がなかった、という測定もあります。顔全体を1つの肌として手当てすると、どこかが置いていかれます。',
    todo:c=>(unfed(c)?'2週間、保湿剤を1つだけ、朝と夜に。塗るのは'+dryAt(c)+'から。':'2週間、保湿剤は'+dryAt(c)+'から塗り、そこだけもう一度重ねる。')+cream(c)+times(c),quit:'顔全体に、同じ濃さのものを重ねること',
    days:14,look:'洗顔から30分後の頬のつっぱりと、15時の額のテカリ。別々に比べます。',
    yes:'つっぱりだけ減ったら｜この塗り分けが合っていそうです。額と鼻には、足しません。',no:c=>'つっぱりが変わらなければ｜'+(soaped(c)?'次は、頬の保湿剤を、1段濃いものに替えて比べます。':'次は、頬の洗い方を見直します。'+cheeks(c)),
    papers:['oilydry','same','facemap'],pages:['pick','dry']},
  {id:'dry-cleanser',of:'dry',w:c=>c.h('dryT','wash')?5:4,when:c=>(c.h('dryT','wash')||c.h('feel','tight'))&&!c.h('foam','rare'),seen:[['dryT','wash'],['feel','tight'],['tried','more']],
    title:'洗顔料が、今の肌には強いのかもしれません',
    why:'つっぱるのが洗ったあとなら、乾燥は塗る前から始まっています。強い洗浄成分は、洗ったあとのつっぱりや乾きにつながるとまとめられています。洗い方に思い当たることがないなら、次に確かめたいのは洗顔料そのものです。',
    todo:c=>acne(c)||c.t.night?'2週間、頬には泡だけを最後にのせて、短く流す。額と鼻から先に洗えば、時間の差がつきます。'+(acne(c)?'ニキビがあるので、回数は減らしません。':'回数は変えません。'):
      bare(c)?'2週間、朝だけ洗顔料をやめて、ぬるま湯で流す。買い替えるかどうかは、その結果で決める。':'2週間、朝だけ、頬に泡をのせない。'+ONLY+'は、今までどおり洗顔料で洗う。',
    act:c=>acne(c)||c.t.night||bare(c)?'gentle':'cheek',at:c=>bare(c)?'F':'C',dial:c=>acne(c)||c.t.night?null:bare(c)?{T:{wash:1},C:{wash:1}}:{C:{wash:1}},
    quit:'化粧水や美容液を重ねて、つっぱりを埋めること',
    days:14,look:tight,
    yes:'軽くなったら｜夜も、やさしい洗顔料に替える価値があります。',no:c=>'変わらなければ｜'+(c.for==='shine'?'洗顔料ではなさそうです。次は、テカリのほうを確かめます。'+niaOnly(c,'ナイアシンアミドを、額と鼻だけに。','昼に、ティッシュで押さえるケアを決めます。'):c.tried('dry-rich','dry-age','dry-season')?'濃さでも、洗顔料でもなさそうです。化粧品で確かめるのは、ここまでにします。':'洗顔料ではなさそうです。'+(c.t.greasy?'頬だけ、':'')+'保湿剤を濃いものに替えて比べます。'),
    papers:['surfactant','towel'],pages:['dry']},
  {id:'dry-amount',act:'moist',of:'dry',w:5,when:c=>c.h('dryT','noon','always'),seen:[['dryT','noon','always'],['tried','more'],['since','year']],
    title:c=>c.h('dryT','noon')?'昼に乾くのは、朝の量が足りないからかもしれません':'いつも乾くのは、種類より、量が足りないからかもしれません',
    why:c=>(c.h('dryT','noon')?'朝はよくて昼から':'時間に関係なく')+'乾くなら、種類より先に、量を確かめる価値があります。塗り薬の研究では、顔と首を塗るのに、平均で指先2.5本分が必要でした（人差し指の先から第一関節までで1本）。',
    todo:c=>(c.owns('cream')?'明日の朝、今の保湿剤を、':'保湿剤を1つ決めて、')+(c.t.greasy||c.care('acne','shine')?dryAt(c)+'に多めに。目安は、顔と首で指先2本半。'+cream(c):'顔と首に指先2本半。一度に塗りにくければ、2回に分ける。'),quit:'量を確かめる前の買い替え',
    days:7,look:'昼の同じ時刻に、頬を触ったときのつっぱり。',
    yes:'もつようになったら｜足りなかったのは、量だったようです。買い替えずに、今のものを使い切ります。',no:'増やしても乾くなら｜量ではなさそうです。クリームのような濃いものに替えて比べます。',
    papers:['fingertip'],pages:['dry']},
  {id:'dry-age',rich:true,act:'moist',at:c=>cheeky(c)?'C':'F',buy:'保湿剤',of:'dry',w:7.5,when:c=>c.h('age','t50')&&c.h('dryT','noon','flake','always')&&(c.h('feel','tight','part')||c.h('oil','little'))&&!acne(c),seen:[['age','t50'],['dryT'],['feel','tight','part'],['oil','little'],['past','many']],
    title:'年齢とともに減るのは、水分より“あぶら”のほうかもしれません',
    why:'18〜80歳の女性150人を測った研究では、年齢とともにはっきり減っていたのは皮脂でした。角質の水分の変化は、わずかです。化粧水を増やしてもすぐ乾くのは、ふたになるものが足りないからかもしれません。女性では閉経のあと、皮脂の出方が少しずつ減り、男性では80歳ごろまで大きく変わらなかった、という測定もあります。乾いた肌に、ほてり、寝汗、眠りにくさも重なるなら、更年期の変化のこともあるので、婦人科で相談できます。',
    todo:c=>'2週間、化粧水は増やさず、最後に油分のあるクリームを1つ。'+(c.h('back','moist')?'塗るのは頬と口もとだけ。額と鼻は変えない。':c.t.greasy?'塗るのは頬から。'+cream(c):'乾く所には、夜だけもう一度重ねる。')+(c.owns('cream')?'今のものがクリームなら、買わずに、重ねる回数だけを増やす。':''),quit:'化粧水を何度も重ねること。若いころと同じ、さっぱり用のもの',
    days:14,look:'洗って30分後と、昼の、頬のつっぱり。今日と比べます。',
    yes:'もつようになったら｜足りなかったのは、水分より油分だったようです。このクリームを続けます。',no:c=>'変わらなければ｜塗るものではなさそうです。'+(soaped(c)||c.tried('dry-cleanser')?'手入れを続けても乾くなら、皮膚科で確かめる番です。':'次は、洗い方を見直します。'+cheeks(c)),
    papers:['agebarrier','menosebum'],pages:['menopause','nhsmeno']},
  {id:'dry-flake',act:'moist',buy:'保湿剤',of:'dry',w:5,when:c=>c.h('dryT','flake'),seen:[['dryT','flake'],['dryW','cheek','eye']],
    title:'粉は落とすより、覆って待つほうが早そうです',
    why:'粉ふきは、肌の表面がはがれかけている状態です。実験で傷めた肌では、ワセリンを塗った所のほうが、塗らない所より守る力の回復が早まりました。こすって落とすと、その回復をやり直すことになります。',
    todo:c=>'夜、粉をふく所だけに、'+(!acne(c)&&c.can('ワセリン')?'ワセリンかクリーム':'クリーム')+'を薄く重ねる。',quit:'スクラブ、拭き取り、粉をつまんではがすこと',
    days:14,look:'粉をふく範囲が、狭くなったか。',
    yes:'狭くなったら｜そのまま続けます。粉がなくなったら、いつもの量に戻します。',no:'広がる、赤い、かゆいなら｜保湿では足りない状態かもしれません。皮膚科で見てもらいましょう。',
    papers:['petrolatum','emollient'],pages:['dry']},
  {id:'dry-any',act:'still',of:'dry',w:1,when:()=>true,seen:[['tried','more'],['since','year']],
    title:'いつ乾くかが分かると、変える所は1つに絞れます',
    why:'洗ってすぐ乾くなら洗い方、昼から乾くなら塗る量、冬だけなら空気。同じ乾燥でも、変える所が違います。',
    todo:'明日1日だけ、洗顔から30分後・昼・寝る前の3回、頬のつっぱりを確かめる。',quit:'いつ乾くか分からないまま、保湿剤を買い足すこと',
    days:1,look:'いちばんつっぱったのは、いつか。',yes:again('いちばん近い乾き方は？'),no:'1日中同じなら｜塗る量を、指先2本半に増やすところから始めます。',
    papers:['fingertip','surfactant'],pages:['dry']},

  // ---- テカリ
  {id:'shine-turn',of:'shine',w:8.6,when:c=>c.h('back','strong','moist','gentle'),seen:[['back','strong','moist','gentle'],['best','moist','gentle'],['shineT'],['feel','tight','part','oily']],act:c=>soft(c)?apartAct(c):'gentle',at:c=>soft(c)?apartAt(c):'F',dial:c=>soft(c)?apartDial(c):null,buy:c=>heavy(c)||soft(c)&&bareCheeks(c)?'保湿剤':'',light:heavy,
    title:c=>c.h('back','strong')?(soft(c)?'落とすか補うかではなく、場所で“分ける”番かもしれません':'テカリは、“力”で追いかけるほど戻ってくるのかもしれません'):c.h('back','moist')?'保湿が合わないのではなく、額と鼻には“要らない”のかもしれません':'やさしく洗うのは、“頬だけ”でよかったのかもしれません',
    why:c=>soft(c)?kept(c)+'額には、1時間に出る量の約8.5倍の皮脂が、もともとたまっているという測定があります（3人）。そこに油分を重ねたり、落とす力を弱めたりすると、頬には良くても、額と鼻ではベタつきになるのかもしれません。普通〜脂性肌用のやさしい洗顔料なら、毎日使っても、肌を守る力は落ちず、皮脂が増えすぎることもありませんでした（2週間）。':
      '皮脂を落とす力の強い洗浄成分を使った額では、2日休むと、皮脂がまた増えていました。やさしい洗浄成分のほうは、減ったままでした（21人・15日）。落とす力を上げるより、同じやさしさで続けるほうが、テカリには合うのかもしれません。',
    todo:c=>soft(c)?apart(c):'2週間、強い洗顔料と、こする洗い方を休む。額と鼻から先に、泡だけで洗う。昼は洗わずに、'+tissue+'。',
    quit:c=>soft(c)?'ベタつくたびに強く洗い、つっぱるたびに顔全体へ塗り足すこと':'さっぱり系を重ねることと、昼の洗い直し',
    days:14,look:'15時のティッシュの透け方と、洗顔から30分後のつっぱり。別々に比べます。',
    yes:c=>'テカリが軽くなり、つっぱらなければ｜このやり方が合っていそうです。'+(soft(c)&&(heavy(c)||bareCheeks(c))?'ほかは足しません。':'買い足すものはありません。'),no:c=>stiff(c)?'つっぱりが変わらなければ｜足りないのは保湿ではなく、洗顔料が強いのかもしれません。頬の洗い方だけを変えて、2週間比べます。':'テカリが変わらなければ｜'+niaOnly(c,'額と鼻だけに、ナイアシンアミドを4週間。頬には塗りません。','昼に押さえるケアを決めて、2週間比べます。'),
    papers:['rebound','reservoir','gentleoil'],pages:['oil','pick']},
  {id:'shine-foam',buy:'洗顔料',of:'shine',w:7.8,when:c=>c.h('foam','night','rare')&&!c.is('dry','calm')&&!c.h('habw','wash3'),seen:[['foam','night','rare'],['shineT'],['feel','oily']],act:'foam',at:c=>wide(c)?'F':'T',dial:c=>wide(c)?{T:{wash:3},C:{wash:2}}:{T:{wash:3}},
    title:'昼のテカリは、“朝に残した皮脂”かもしれません',
    why:'皮脂は、寝ている間も出ています。額には、1時間に出る量の約8.5倍がたまっているという測定があり（3人）、油分は、水だけでは落ちにくいものです。米国皮膚科学会も、脂性肌の洗顔は、朝と夜、汗をかいたあとを目安に挙げています。',
    todo:c=>wide(c)?'2週間、朝も夜も洗顔料で洗う。泡は額と鼻から先に、頬は最後に短く。':'2週間、'+(c.h('foam','rare')?'朝も夜も':'朝も')+'、'+ONLY+'だけは洗顔料で洗う。'+asnow(c),
    quit:'朝を水だけにしたまま、昼の拭き取りや、化粧直しを増やすこと',
    days:14,look:'15時に、額へティッシュを5秒。透ける広さを、今日と比べます。',
    yes:'透け方が減ったら｜額と鼻には、朝の洗顔料が要るようです。そのまま続けます。',no:c=>'変わらなければ｜残った皮脂ではなく、出る量のほうかもしれません。'+niaOnly(c,'ナイアシンアミドを、額と鼻だけで試します。','昼に、ティッシュで押さえるケアを決めます。'),
    papers:['reservoir','gentleoil'],pages:['oil','facewash']},
  {id:'shine-wash',act:'gentle',of:'shine',w:8,when:c=>c.h('habw','wash3'),seen:[['habw','wash3'],['shineT']],
    title:'洗う回数を増やしても、テカリは減りにくいようです',
    why:'額には、1時間に新しく出る皮脂の約8.5倍が、もともとたまっているという測定があります（3人）。洗ってもまたテカるのは、新しく出たというより、残っていた分かもしれません。一方、くり返し洗うほど、肌からは水分が逃げやすくなりました。',
    todo:'洗顔は朝と夜の2回まで。昼は洗わずに、'+tissue+'だけにする。',quit:'昼の洗顔と、拭き取りシートの往復',
    days:14,look:'15時に、額へティッシュを5秒。透ける広さを、今日と比べます。',
    yes:'変わらないか、減っていれば｜3回目の洗顔は、なくてもよさそうです。',no:c=>'広がったなら｜落とすより、出る量に働きかける番です。'+niaOnly(c,'ナイアシンアミドを、額と鼻だけで試します。','昼に、ティッシュで押さえるケアを決めます。'),
    papers:['reservoir','towel','washing'],pages:['oil']},
  {id:'shine-season',act:'moist',at:c=>c.cold?'C':'F',dial:swingDial,rich:c=>c.cold,light:c=>!c.cold,buy:'保湿剤',of:'shine',w:7.4,when:c=>c.h('dryT','winter')&&c.care('dry')&&!bareCheeks(c),seen:[['shineT'],['dryT','winter'],['trig','season'],['oil']],
    title:SWING,why:swingWhy,todo:swing,quit:'夏のベタつきに合わせて、冬もさっぱり用で洗うこと。一年中、同じ濃さで通すこと',
    days:14,look:'15時の額のテカリと、洗顔から30分後の頬のつっぱり。別々に比べます。',
    yes:c=>'テカリが増えず、つっぱりが減ったら｜動かすのは、濃さだけで足りそうです。'+swingBack(c),no:c=>'テカリが変わらなければ｜濃さではなさそうです。次は、出る量を確かめます。'+niaOnly(c,'額と鼻だけに、ナイアシンアミドを4週間。頬には塗りません。','昼に押さえるケアを決めて、2週間比べます。'),
    papers:['season','siteoil'],pages:['oil','pick']},
  {id:'shine-inner',act:'moist',at:'C',of:'shine',w:c=>c.h('shineT','inner')?7:5.5,when:c=>c.h('shineT','inner')||c.h('feel','tight'),seen:[['shineT','inner'],['feel','tight','part'],['tried','more']],
    title:'テカリと乾燥は、別々に手を打つほうが早そうです',
    why:'「乾くから皮脂が増える」とよく言われますが、それを確かめた研究は、探した範囲では見つかりませんでした。つっぱるのは頬、テカるのは額と鼻。場所で分けて考えたほうが、片方のケアが、もう片方の裏目に出にくくなります。',
    todo:c=>(unfed(c)?'つっぱる頬に、保湿剤を1つ、朝と夜に塗る。':'つっぱる頬には、保湿剤をもう一度重ねる。')+'テカる額と鼻は、塗り足さずに、昼に'+tissue.replace('額と鼻に','')+'。'+times(c),quit:'つっぱりに合わせて、額と鼻の洗い方まで弱めること',
    days:14,look:'洗顔から30分後のつっぱりと、15時のティッシュの透け方。別々に比べます。',
    yes:c=>'つっぱりだけ減ったら｜頬は、この塗り方で続けます。'+niaOnly(c,'テカリには、ナイアシンアミドを額と鼻だけで試します。','テカリは、昼に押さえるケアを続けます。'),no:c=>'つっぱりが変わらなければ｜'+(soaped(c)?'塗り方ではなさそうです。先に、テカリのほうを確かめます。':'次は、頬の洗い方を見直します。'+cheeks(c)),
    papers:['facemap','reservoir','sebum'],pages:['oil','pick']},
  {id:'shine-tzone',act:'bare',of:'shine',w:5,when:c=>c.h('shineT','tzone'),seen:[['shineT','tzone'],['feel','part','oily']],
    title:'替えるのは顔全体ではなく、額と鼻だけで足りそうです',
    why:'皮脂は額・鼻・あごで多く、頬では少ないと測定されています。顔全体を「さっぱり用」でそろえると、皮脂の少ない頬まで落としすぎになります。必要なのは買い替えより、塗り分けです。',
    todo:c=>'2週間、保湿剤は頬から塗る。'+cream(c)+times(c),quit:'化粧水から乳液まで、脂性肌用でそろえ直すこと',
    days:14,look:'15時に、額と頬へティッシュを1枚ずつ5秒。透け方を比べます。',
    yes:'額の透け方が減ったら｜塗りすぎが重なっていた見込みです。買い足しは要りません。',no:c=>'変わらなければ｜'+niaOnly(c,'額と鼻だけに、ナイアシンアミドを4週間。顔全体には要りません。','昼に、ティッシュで押さえるケアを決めます。'),
    papers:['siteoil','sebum'],pages:['oil']},
  {id:'shine-all',act:'nia',of:'shine',w:5,when:c=>c.h('shineT','all')&&c.may('ナイアシンアミド'),seen:[['shineT','all'],['feel','oily'],['tried','swap']],
    title:'洗って落とすより、出る量に働きかけるほうが合いそうです',
    why:'顔全体がテカるなら、塗り分けだけでは追いつきません。皮脂の出る速さが下がったと報告されているのは、洗い方ではなく、ナイアシンアミド2%の保湿剤でした（日本人100人・4週間）。',
    todo:c=>(!unfed(c)?'今の化粧水や乳液の成分表で「ナイアシンアミド」を探す。なければ、今の保湿剤と1本だけ入れ替える。':c.owns('lotion')?'今の化粧水の成分表で「ナイアシンアミド」を探す。なければ、それの入った軽い保湿剤を、1つだけ足す。':'「ナイアシンアミド」の入った軽い保湿剤を1つだけ、朝と夜に塗る。')+'額と鼻にも、薄く'+(unfed(c)&&!c.owns('lotion')?'。':'塗る。'),dial:{T:{moist:2}},quit:'皮脂用の美容液を、今のケアの上に重ねること',
    days:28,look:'15時のティッシュの透け方を、始めた日と比べます。',
    yes:'減っていれば｜その1本を続けます。ほかは替えません。',no:'4週間で変わらなければ｜その成分は見送りです。昼に押さえるケアへ切り替えます。',
    papers:['sebum','washing'],pages:['oil']},
  {id:'shine-press',act:'press',of:'shine',w:5,when:c=>c.h('shineT','all')&&!c.may('ナイアシンアミド'),seen:[['shineT','all'],['feel','oily']],
    title:'減らすことより、昼の押さえ方を決めるほうが合いそうです',
    why:c=>'皮脂への試験がある'+c.skip('ナイアシンアミド')+'です。額には、1時間に出る量の約8.5倍の皮脂がもともとたまっているという測定もあり、洗って減らそうとしても追いつきにくいものです。',
    todo:'昼と夕方の2回、額・鼻・頬の順に、ティッシュを5秒ずつあてる。',quit:'テカるたびの洗顔と、拭き取りシート',
    days:14,look:'押さえてから、次に気になるまでの時間。',
    yes:'3時間もてば｜そのやり方を続けます。',no:'すぐ戻るなら｜テカリ用のものを足すのは、ここまでにします。気になるなら、皮膚科で相談できます。',
    papers:['reservoir','washing'],pages:['oil']},
  {id:'shine-any',act:'still',of:'shine',w:1,when:()=>true,seen:[['feel','oily','part']],
    title:'どこがテカるかで、買うものが変わります',
    why:'自分で思う肌質と、測った皮脂の量は、合わないことが多いと報告されています。感覚で選ぶ前に、1回だけ確かめてみましょう。ティッシュがあれば足ります。',
    todo:'明日の15時、額・鼻・頬に、ティッシュを1枚ずつ5秒あてる。',quit:'確かめる前に、脂性肌用でそろえること',
    days:1,look:'どこのティッシュが透けたか。',yes:again('テカリ方は、どれに近い？'),no:'どこも透けないなら｜気になっているのは皮脂ではなく、肌のツヤかもしれません。減らすケアは要りません。',
    papers:['skintype','siteoil'],pages:['oil']},

  // ---- 毛穴
  {id:'pores-turn',of:'pores',w:8.8,when:c=>c.h('back','moist','gentle'),seen:[['back','moist','gentle','strong'],['best','moist','gentle'],['feel','tight','part'],['oil','all'],['poresT']],act:apartAct,at:apartAt,dial:apartDial,buy:c=>heavy(c)?'保湿剤':'',light:heavy,
    title:c=>slick(c)?'毛穴が開いて見えるのは、乾きより“残った油分”のほうかもしれません':c.h('back','strong')?'強めるか弱めるかではなく、場所で“分ける”番かもしれません':c.h('back','gentle')?(c.h('back','moist')?(c.h('best','moist')?'保湿は合っていて、合わなかったのは“鼻まで弱めたこと”かもしれません':'合わなかったのは保湿ではなく、“鼻まで弱めたこと”かもしれません'):'やさしく洗うのは、“頬だけ”でよかったのかもしれません'):
      c.h('best','moist')?'保湿は合っていて、合わなかったのは“塗った場所”かもしれません':'合わなかったのは保湿ではなく、“塗った場所”かもしれません',
    why:c=>slick(c)?(c.h('back','moist')&&c.h('back','gentle')?'保湿を増やすことも、洗い方をやさしくすることも、':c.h('back','moist')?'保湿を増やすことは、':'洗い方をやさしくすることは、')+'顔全体にあぶらが出る肌では、出た皮脂と塗った油分が残りやすくなる変え方です。60人を測った調査では、毛穴の大きさと最も強く関わっていたのは、皮脂の量でした。ニキビのある人の試験では、朝と夜の洗顔で、赤くない詰まりが減っています（男性34人・4週間）。乾かすのではなく、残さないほうへ戻します。':kept(c)+(c.h('back','gentle')?(c.h('back','moist')?'保湿を増やして、洗い方もやさしくする。頬には合っていても、額と鼻では、出た皮脂と塗った油分の両方が残りやすいのかもしれません。':'やさしく洗うのは、頬には合っていても、額と鼻には足りないことがあるのかもしれません。'):'同じ保湿剤でも、頬ではうるおいになり、額と鼻では、出た皮脂に重なるのかもしれません。')+measured+
      (c.h('back','gentle')?'ニキビのある人の試験では、朝と夜の洗顔で、赤くない詰まりが減っています（男性34人・4週間）。':'米国皮膚科学会は、混合肌では乾く所にだけ塗る方法を挙げ、塗りすぎは毛穴の詰まりにつながりうるとしています。'),
    todo:apart,quit:'ざらつくたびに強く洗い、つっぱるたびに顔全体へ塗り足すこと',
    days:14,look:c=>(slick(c)?'15時のテカリと、頬の毛穴。同じ照明の写真で、今日と比べます。':'鼻のざらつきと、頬のつっぱり。2つを別々に、今日と比べます。')+dots(c),
    yes:c=>slick(c)?'テカリが軽くなり、つっぱらなければ｜油分を減らすほうが合っていた見込みです。この塗り方を続けます。':'鼻が軽くなり、頬がつっぱらなければ｜場所を分けるのが合っていた見込みです。この分け方を続けます。',no:c=>slick(c)||cheekOnly(c)?'変わらなければ｜'+niaOnly(c,'保湿剤を、ナイアシンアミドの入ったものに入れ替えて、4週間比べます。','昼に1回、鼻と頬の皮脂をティッシュで押さえて比べます。'):'ざらつきが変わらなければ｜'+nose(c),
    papers:['facemap','plugwash','creamdose','poresize','filament'],pages:['pick','pores'],cite:{filament:c=>!!dots(c)}},
  {id:'pores-foam',buy:'洗顔料',of:'pores',w:7.6,when:c=>c.h('foam','night','am','rare')&&!c.is('dry','calm')&&!c.h('back','strong')&&!c.h('poresT','droop')&&(!cheekOnly(c)||c.h('oil','all')),seen:[['foam','night','am','rare'],['oil'],['poresT']],act:'foam',at:c=>acne(c)||cheekOnly(c)?'F':'T',dial:c=>cheekOnly(c)?{T:{wash:3},C:{wash:2}}:{T:{wash:3}},
    title:c=>c.h('foam','rare')?'足りないのは毛穴用の化粧品ではなく、“いつもの洗顔料”かもしれません':'足りないのは毛穴用の化粧品ではなく、“'+(c.h('foam','am')?'夜':'朝')+'の洗顔料”かもしれません',
    why:c=>(c.h('foam','am')?'朝に洗っても、昼のあいだに、皮脂と日焼け止めがまた重なります。':'夜に洗っても、寝ている間に皮脂は出ます。')+'ニキビのある人の試験では、朝と夜の洗顔で、赤くない詰まりが減りました（男性34人・4週間）。米国皮膚科学会も、毛穴が気になるときは、1日2回の洗顔をすすめています。'+(c.h('poresT','plug')&&!cheekOnly(c)?'黒い点は健康な人の鼻にも普通に見られるので、目指すのはゼロではなく、目立ちにくくすることです。':'')+'やさしさは大切ですが、'+(c.h('foam','am')?'夜を抜くと、その日の分が、朝まで残りやすいのかもしれません。':cheekOnly(c)?'朝を抜くと、頬にも皮脂が残りやすいのかもしれません。':'額と鼻まで抜くと、皮脂が残りやすいのかもしれません。'),
    todo:c=>cheekOnly(c)||acne(c)?'2週間、朝も夜も洗顔料で洗う。泡は額と鼻から先に、頬は最後に短く。':c.h('foam','am')?'2週間、夜は、顔全体を洗顔料で洗う。朝は、'+ONLY+'だけ。どちらも泡で、こすらずに。':'2週間、'+(c.h('foam','rare')?'朝も夜も':'朝も')+'、'+ONLY+'だけは洗顔料で洗う。泡で、こすらずに。'+asnow(c),
    quit:c=>c.h('foam','am')?'夜に洗わないまま、毛穴パックや、毛穴用の美容液を足すこと':'額と鼻を水だけにしたまま、毛穴パックや、毛穴用の美容液を足すこと',
    days:14,look:c=>cheekOnly(c)?'15時の、頬のテカリと毛穴。同じ照明の写真で、今日と比べます。':'起きて、洗う前の鼻のざらつき。指の腹でそっと触って、今日と比べます。',
    yes:c=>c.h('foam','am')?(cheekOnly(c)?'頬のテカリが減ったら':'ざらつきが減ったら')+'｜夜の洗顔料が要るようです。このまま続けます。':cheekOnly(c)?'頬のテカリが減ったら｜朝の洗顔料が要るようです。このまま続けます。':'ざらつきが減ったら｜額と鼻には、朝の洗顔料が要るようです。頬は、今のやさしさのまま続けます。',no:c=>'変わらなければ｜'+(cheekOnly(c)?'洗い残しではなさそうです。'+(c.may('ナイアシンアミド')?'保湿剤を、ナイアシンアミドの入ったものに入れ替えて比べます。':'昼に1回、頬の皮脂をティッシュで押さえて比べます。'):droop(c)?'詰まりより、ハリの影響かもしれません。毎日の日焼け止めを優先します。':c.can('サリチル酸')?'鼻だけ、サリチル酸の入った洗顔料に替えて、4週間比べます。頬には使いません。':'洗い残しではなさそうです。保湿剤を、鼻にだけ塗らずに比べます。'),
    papers:['plugwash','washing','filament'],pages:['pores','facewash'],cite:{filament:c=>c.h('poresT','plug')&&!cheekOnly(c)}},
  {id:'pores-strong',of:'pores',w:7.2,when:c=>c.h('back','strong','peel'),seen:[['back','strong','peel'],['poresT'],['habw','rub','hot']],act:'gentle',
    title:c=>c.h('back','strong')?'毛穴を追いかけるほど、“別の悩み”が増えていたのかもしれません':'はがすケアのあとの赤みは、毛穴を“目立たせる側”かもしれません',
    why:'米国皮膚科学会は、熱い湯やこする洗顔で肌が刺激を受けると、毛穴が目立ちやすくなるとしています。けれど、洗顔料まで抜くと、今度は皮脂が残ります。洗顔料を朝と夜に使うこと自体は、洗浄成分を選んだ試験で、乾燥を悪くしていませんでした（女性30人・4週間）。減らすのは、力と熱さのほうです。',
    todo:'2週間、弱めるのは「こする力」と「湯の熱さ」だけ。洗顔料は抜かない。はがすケアは休む。',quit:'毛穴パック、スクラブ、つっぱるまで洗うこと',
    days:14,look:c=>'つっぱりや赤みと、鼻のざらつき。2つを別々に、今日と比べます。'+dots(c),
    yes:'つっぱりや赤みが引き、ざらつきが増えなければ｜強さは要らなかった見込みです。この洗い方を続けます。',no:'毛穴の目立ち方が変わらなければ｜洗う力の問題ではなさそうです。見え方（黒い点・丸・縦長）に合わせて、次の1つを決めます。',
    papers:['cleandry','hot','towel','filament'],pages:['pores','facewash'],cite:{filament:c=>!!dots(c)}},
  {id:'pores-rough',act:'gentle',of:'pores',w:7,when:c=>c.h('habw','rub','hot')||c.h('habw','pack')&&!c.h('poresT','plug'),seen:[['habw','rub','hot','pack'],['poresT']],
    title:c=>c.h('habw','pack')&&!c.h('habw','rub','hot')?'毛穴を目立たせているのは、“はがすケア”のほうかもしれません':'毛穴を目立たせているのは、洗い方のほうかもしれません',
    why:'米国皮膚科学会は、熱い湯やこする洗顔で肌が刺激を受けると、毛穴が目立ちやすくなるとしています。落とそうとするほど目立つ、という逆の流れになっていないか、先に確かめます。',
    todo:c=>'2週間、ぬるま湯で、指の腹だけで洗う。'+(c.h('habw','pack')?'はがすパックと、スクラブは休む。':'道具は使わない。')+(c.h('habw','wash3')?'洗顔料は、朝と夜の2回まで。':'洗顔料と、洗う回数は減らさない。'),quit:'スクラブ、洗顔ブラシ、毛穴パック',
    days:14,look:'同じ鏡、同じ照明で撮った、鼻と頬の写真。',
    yes:'目立ちにくくなったら｜引き算のほうが合っていたようです。新しいものは足しません。',
    no:c=>'変わらなければ｜洗い方ではなさそうです。'+(c.h('poresT','plug')&&c.can('サリチル酸')?(cheekOnly(c)?'':'鼻だけ、')+'洗顔料をサリチル酸の入ったものに替えて比べます。':c.h('poresT','plug')?'もともとの毛穴の姿かもしれません。追いかけるのは、いったんやめてよさそうです。':droop(c)?'ハリの問題と考えて、毎日の日焼け止めを優先します。':scant(c)?young(c)?'もともとの毛穴の姿かもしれません。追いかけるのは、いったんやめてよさそうです。':'次は、乾きのほうを確かめます。':niaOnly(c,'保湿剤を、ナイアシンアミドの入ったものに入れ替えて比べます。','昼の皮脂を、ティッシュで押さえるケアに移ります。')),
    papers:['hot','towel'],pages:['pores']},
  {id:'pores-zone',of:'pores',w:6.9,when:c=>c.is('inner','mixed')&&!cheekOnly(c),seen:[['feel','tight','part'],['oil'],['best','moist','gentle','clean'],['poresT']],act:'bare',at:'F',
    title:'鼻と頬には、“反対のケア”が合いそうです',
    why:'鼻と鼻のわきは皮脂が多く、頬は乾きやすい。毛穴の面積が大きい人ほど、皮脂が多めなだけでなく、水分も逃げやすかった、という測定があります（女性199人）。残さないケアと、逃がさないケア。どちらも要るのに、顔全体に同じことをすると、片方が裏目に出やすくなります。',
    todo:c=>'洗うのは鼻から、塗るのは頬から。2週間、泡は'+ONLY+'に先にのせ、頬は最後に短く。保湿剤は頬に先に塗り、'+cream(c),quit:'「毛穴用」か「乾燥肌用」のどちらか1つで、顔全体をそろえること',
    days:14,look:c=>'鼻のざらつきと、頬のつっぱり。2つを別々に、今日と比べます。'+dots(c),
    yes:'両方とも軽くなったら｜この分け方が合っていそうです。季節が変わったら、もう一度確かめます。',no:c=>'ざらつきだけ残るなら｜'+(c.h('poresT','open')?niaOnly(c,'保湿剤を、ナイアシンアミドの入ったものに1本だけ入れ替えて、4週間比べます。','昼に1回、鼻の皮脂をティッシュで押さえて比べます。'):nose(c)),
    papers:['facemap','poreleak','filament'],pages:['pick','pores'],cite:{filament:c=>!!dots(c)}},
  {id:'pores-dry',buy:'保湿剤',of:'pores',w:6.4,when:c=>c.is('dry')||c.h('poresT','open')&&c.h('oil','little')&&!c.h('feel','oily')&&!c.h('age','u15','teen')||c.is('inner','mixed')&&cheekOnly(c),seen:[['feel','tight','part'],['oil'],['poresW','cheek'],['poresT']],act:'moist',
    title:'詰まりより、“乾き”で目立っているのかもしれません',
    why:c=>(c.is('dry')||scantly(c)?'あぶらがあまり出ないのに毛穴が目立つなら、':'あぶらが出るのは額と鼻なのに、目立つのが頬の毛穴なら、')+'皮脂だけでは説明しにくくなります。毛穴の面積が大きい人ほど、水分が逃げやすく、弾力も低かった、という測定があります（女性199人）。どちらが先かは分かっていないので、2週間だけ確かめます。',
    todo:c=>'2週間、頬'+(c.is('dry')||scantly(c)?'と鼻のわき':'')+'に、朝と夜、保湿剤を'+(unfed(c)?'1つ塗る。':'もう一度重ねる。')+(c.is('dry')||scantly(c)?'':'額と鼻には'+(unfed(c)?'塗らない。':'重ねない。'))+'洗顔料は変えない。',quit:'毛穴パック、引き締めの化粧水、さっぱり用の洗顔料',
    days:14,look:'同じ鏡、同じ照明で撮った、頬の写真。',
    yes:'目立ちにくくなったら｜乾きが関わっていた見込みです。この塗り方を続けます。',no:c=>'変わらない、ざらつきが増えたなら｜乾きではなさそうです。'+(c.is('dry')||scantly(c)?'鼻のわきに塗り足すのをやめて、':'')+(scantly(c)&&!young(c)?'次は、ハリのほうを確かめます。':'見え方（黒い点・丸・縦長）から考え直します。'),
    papers:['poreleak','oilydry'],pages:['pores']},
  {id:'pores-plug',act:c=>c.can('サリチル酸')?'acid':'gentle',buy:'洗顔料',of:'pores',w:5,when:c=>c.h('poresT','plug'),at:c=>cheekOnly(c)?'F':c.can('サリチル酸')?'T':'F',seen:[['poresT','plug'],['habw','pack'],['tried','swap'],['since','year']],
    title:'その黒い点は、汚れではないかもしれません',
    why:'鼻の黒い点には、毛穴にたまった皮脂と古い角質のことがあり、健康な人の鼻にも普通に見られます。米国皮膚科学会も、黒い点は汚れではなく、こすっても取れないとしています。こする刺激は、かえって毛穴を目立たせます。',
    todo:c=>c.can('サリチル酸')?'4週間、鼻パックと押し出しをやめる。足すのは、サリチル酸の入った洗顔料を1つだけ。'+(cheekOnly(c)?'使うのは夜に1回、黒い点のある所を中心に。':'使うのは額と鼻で、頬は今の洗顔料のまま。'):'4週間、鼻パックと押し出しをやめて、やさしい洗顔料だけにする。',quit:'毛穴パック、スクラブ、指での押し出し',
    days:28,look:'同じ鏡、同じ照明で撮った、鼻の写真。',
    yes:'点が減ったら｜その洗顔料を続けます。',no:'変わらなければ｜取り除くものではなく、もともとの毛穴の姿かもしれません。追いかけるのは、いったんやめてよさそうです。',
    papers:['filament','porereview','plugwash'],pages:['pores','types']},
  {id:'pores-open',act:c=>c.may('ナイアシンアミド')?'nia':'press',dial:c=>c.may('ナイアシンアミド')?{T:{moist:2}}:null,of:'pores',w:5,when:c=>(!c.h('oil','little')||c.h('feel','oily'))&&(c.h('poresT','open')||c.h('poresT','droop')&&c.h('age','u15','teen')),seen:[['poresT','open','droop'],['feel','oily'],['tried','swap']],
    title:'「引き締める」化粧品より、皮脂を見るほうが近道かもしれません',
    why:'60人を測った調査では、毛穴の大きさと最も強く関わっていたのは、皮脂の量でした。関わりが見られなかった測定もあるので（62人）、4週間だけ確かめます。ほかに関わっていた性別や年齢は、化粧品では変えられません。',
    todo:c=>'引き締め用は買わずに、'+niaNow(c,unfed(c)?'ナイアシンアミドの入った軽い保湿剤を1つだけ、朝と夜に。頬から塗って、鼻にも薄く。':'今の保湿剤を、ナイアシンアミドの入ったものに1本だけ入れ替える。頬から塗って、鼻にも薄く。','昼に1回、鼻と頬の皮脂をティッシュで押さえる。'),quit:'「毛穴を引き締める」とうたうものを買い足すこと',
    days:28,look:'15時の鼻と頬。同じ照明の写真で比べます。',
    yes:'目立ちにくくなったら｜その1つを続けます。',no:c=>'変わらなければ｜'+(young(c)?'もともとの毛穴の姿かもしれません。追いかけるのは、いったんやめてよさそうです。':'皮脂より、毛穴そのものの大きさやハリの影響が大きい見込みです。日焼け止めを優先します。'),
    papers:['poresize','oilydry','sebum'],pages:['pores']},
  {id:'pores-droop',act:c=>c.may('レチノール')&&!c.waits?'retinol':'sun',buy:'日焼け止め',of:'pores',w:7.1,when:c=>c.h('poresT','droop')&&!c.h('age','u15','teen'),seen:[['poresT','droop'],['habl','nosun'],['since','year']],
    title:'詰まりではなく、ハリの問題かもしれません',
    why:'目立つ毛穴には、皮脂のほかに、まわりの肌の弾力の低下が関わるとまとめられています。縦に長く見えるなら、こちらを先に疑います。洗い方や角質ケアを強くしても、近づきにくいタイプです。',
    todo:c=>'朝の日焼け止めを毎日に。'+(c.may('レチノール')?c.waits?'レチノールは、まだ足さない。始めの1〜2か月は乾きが増えやすいので、'+c.damp+'が落ち着いてから、夜だけ少量、週2回で。':'それができたら、夜だけレチノールを少量、週2回から。':c.skip('レチノール')+'、これだけに絞る。'),quit:'「引き締める」とうたう化粧水、毛穴パック、強い角質ケア',
    days:90,look:'朝の同じ時刻、同じ光で撮った、頬の写真。',
    yes:'目立ちにくくなったら｜そのまま続けます。',no:c=>'90日で変わらなければ｜'+(c.may('レチノール')&&c.waits?'レチノールを足したなら、足した日から90日までは続けて比べます。それでも同じなら、':'')+'化粧品で届く範囲を超えている見込みです。続けるのは日焼け止めだけにして、気になるなら皮膚科や美容皮膚科で相談を。',
    papers:['porereview','poreelastic','retinol8','retdry'],pages:['pores']},
  {id:'pores-any',act:'still',of:'pores',w:1,when:()=>true,seen:[['feel','oily']],
    title:'毛穴は、見え方で打つ手が変わります',
    why:'目立つ毛穴に主に関わるのは、皮脂、まわりの弾力の低下、毛穴そのものの大きさの3つとまとめられています。黒い点なら詰まり、丸ければ皮脂、縦長ならハリから考えます。',
    todo:'今夜、明るい所で鏡に近づき、鼻と頬の毛穴が、黒い点・丸・縦長のどれに近いかを見る。',quit:'見分ける前に、毛穴用と書かれたものを買うこと',
    days:1,look:'いちばん数が多いのは、どの見え方か。',yes:again('いちばん近い見え方は？'),no:'混ざっているなら｜数が多いほうを選んでください。',
    papers:['porereview'],pages:['pores']},

  // ---- ニキビ
  {id:'acne-deep',act:'clinic',of:'acne',w:10,when:c=>c.h('acneT','deep'),seen:[['acneT','deep'],['since','half','year'],['habl','touch']],
    title:'化粧品で粘らないほうがよいタイプです',
    why:'深くて痛い吹き出物は、皮膚の奥にできるため、市販の塗るものは効きにくいとされています（米国皮膚科学会）。跡のなりやすさには、最も重かったときの程度と、続いた期間が関わっていました。',
    todo:c=>early4(c)+family(c)+'それまでは触らず、痛む所には温かいタオルを10〜15分、1日3回あてる。タオルは毎回、清潔なものにする。',quit:'つぶすこと。ニキビ用の化粧品を、次々と足すこと',doctor:true,
    days:7,look:c=>asked4(c)+'腫れや痛みが強くなっていないか。',
    yes:'治療が始まったら｜効果を見るのは数週間先です。途中でやめないことが近道です。',no:'腫れや痛みが強くなるなら｜予約を待たずに受診してください。',
    papers:['scarrisk','scardelay','acnetime'],pages:['painful']},
  {id:'acne-care',act:'clinic',turn:'乾く、しみるなら｜自分でやめずに、病院か薬局に電話で聞きます。保湿剤を足してよいかも、そのとき確かめます。',of:'acne',w:9.5,when:c=>c.h('cond','derm'),seen:[['cond','derm'],['acneT'],['since','half','year']],
    title:'足すことより、今の治療を途切れさせないことが近道です',
    why:'26種類の治療薬を比べた研究では、最も早いとされた治療でも、最大の効果の半分に届くまで約5週間かかりました。途中で間引いたり、新しいものを足したりすると、合っているのかどうかが分からなくなります。',
    todo:'塗り薬を、決められた量と回数で続ける。乾くときは、保湿剤を足してよいかを薬局か病院で聞く。',quit:'自己判断で間引くことと、新しい化粧品を足すこと',doctor:true,
    days:56,look:'週1回、同じ曜日に数えた数が、下がっているか。',
    yes:'下がっていれば｜見えなくなっても、やめどきは医師と決めます。',no:'8週間続けて下がらなければ｜薬を替える相談ができます。数の記録を見せてください。',
    papers:['acnetime','moistacne'],pages:['adult']},
  {id:'acne-clinic',act:'clinic',of:'acne',w:9,when:c=>c.h('tried','clinic'),seen:[['tried','clinic'],['acneT'],['since','half','year']],
    title:'治療が合わなかったのではなく、途中だったのかもしれません',
    why:'26種類の治療薬を比べた研究では、最も早いとされた治療でも、最大の効果の半分に届くまで約5週間かかりました。数週間でやめた治療は、合わなかったとは言い切れません。',
    todo:'前に出た薬の名前と、続けた期間を、お薬手帳で確かめる。8週間より短ければ、それを伝えてもう一度相談する。',quit:'前の薬と新しい化粧品を、自己判断で重ねること',doctor:true,
    days:7,look:'薬の名前と、続けた週の数が分かったか。',
    yes:'分かったら｜そのメモを持って皮膚科へ。「何週間使って、どう変わったか」が、次の薬を決める材料になります。',no:'分からなければ｜処方した病院か薬局に聞けます。控えが残っていることがあります。',
    papers:['acnetime','acneguide'],pages:['adult']},
  {id:'acne-scar',act:'clinic',of:'acne',w:8.95,when:c=>c.h('acneS','dent')||c.care('mark')&&c.h('markT','dent','raise'),seen:['へこみや盛り上がりが残っている',['since','half','year'],['habl','touch']],
    title:'跡を埋めるより、新しいニキビを止めるほうが先です',
    why:'日本のニキビ患者240人の調査では、91%の人に跡があり、軽いニキビしか出たことのない人にも見られました。米国の1,972人の調査では、合った治療を始めるまでの遅れが、跡の出やすさと関わっていました。跡の治療も、ふつうはニキビが落ち着いてから始めるとされています。',
    todo:c=>visit4(c)+family(c)+'「跡が残り始めた」と伝えて、ニキビの治療と、跡の治療の順番を聞く。',quit:'跡用と書かれた化粧品やピーリングを、先に試すこと',doctor:true,
    days:7,look:c=>asked4(c)+'新しくできたニキビの数。',
    yes:'取れたら｜先にニキビを落ち着かせます。跡の治療は、そのあとに相談できます。',no:'まだなら｜「伝える」のシートだけ、先に作っておきましょう。当日が楽になります。',
    papers:['scarjp','scarus','scardelay'],pages:['aadscar']},
  {id:'acne-turn',of:'acne',w:8.6,when:c=>c.h('back','moist','strong','peel','gentle'),seen:[['back','moist','strong','peel','gentle'],['acneT'],['feel','tight','part']],act:c=>c.h('back','moist')?'bare':c.h('back','strong','peel')?'gentle':'foam',at:'F',dial:c=>c.h('back','moist')?{C:{moist:2}}:null,
    turn:c=>c.h('back','moist')?'つっぱるなら｜頬の乾く所だけ、量を元に戻します。ニキビの出る所には重ねません。':'つっぱるなら｜洗顔料は抜かずに、泡を短くします。頬の乾く所だけ、保湿剤を足します。',
    title:c=>c.h('back','moist')?(c.h('back','strong','peel')?'乾かしては塗る、その“往復”を止める番かもしれません':'保湿はやめるのではなく、“減らして選ぶ”番かもしれません'):c.h('back','strong','peel')?'“乾かすほど減る”とは、限らないようです':'やさしく洗うのと、“洗い足りない”のは別かもしれません',
    why:c=>c.h('back','moist')?'151人への質問では、保湿剤を使う量が多い人ほど、ニキビのある割合がわずかに高い結果でした（どちらが先かは分かりません）。一方、日本人女性29人の試験では、やさしい洗顔料としっかりした保湿を組み合わせると、ニキビが減り、乾燥も良くなりました（比べる相手のない試験です）。抜くか増やすかではなく、場所と量の問題かもしれません。':
      c.h('back','strong','peel')?'日本人男性20人の試験では、洗顔料で朝と夜に洗うだけで、2週間でニキビが減り、乾燥や刺激の訴えはありませんでした（比べる相手のない試験です）。日本皮膚科学会は、1日に何度も洗うことや、強くこすることは、悪化のもとになるとしています。':
      '1日1回・2回・4回の洗顔を比べた6週間の試験では、2回の組で詰まりが減り、1回の組では赤いニキビが増えていました（組の間に、はっきりした差は出ていません）。弱めるのは力と熱さで、回数ではなさそうです。',
    todo:c=>c.h('back','moist')?'4週間、保湿剤は乾く所だけに薄く塗り、ニキビの出る所には重ねない。洗顔料は、朝も夜も使う。':c.h('back','strong','peel')?'4週間、洗顔は朝と夜の2回だけ。泡で、こすらずに。はがすケアと、拭き取りは休む。'+(c.h('acneW','cheek')?'':'ニキビ用のものは、出る所の全体に薄く。頬には使わない。'):'4週間、朝も夜も洗顔料で洗う。弱めるのは、こする力と湯の熱さだけ。',
    quit:c=>c.h('back','moist')?'ニキビが出るたびに保湿をやめ、乾くたびに塗り足すこと':'ニキビが出た日に、洗う力や回数を足すこと',
    days:28,look:'週1回、顔の片側の赤いニキビの数。それと、洗顔後のつっぱり。',
    yes:'数が増えず、つっぱらなければ｜量と場所が合ってきた見込みです。このまま続けます。',no:'数が増え続けるなら｜化粧品でできることは、ここまでのようです。4週分の数を持って、皮膚科で相談します。',
    papers:['creamdose','mildmoist','comedo','twicemen','washing'],pages:['moist','jpmoist','jpwash','habits']},
  {id:'acne-many',act:'clinic',at:'F',of:'acne',w:8.9,when:c=>c.h('acneN','n21'),seen:['赤いニキビが、片側に21個以上',['acneT'],['since','half','year']],
    title:'数が多いときは、化粧品で追いかけないほうが早そうです',
    why:'英国の公的医療の案内（NHS）は、数が多い、深い、痛い、跡になりそうなときは、受診をすすめています。日本皮膚科学会も、化粧品や医薬部外品は「治療薬ではない」と説明し、早めの受診をすすめています。',
    todo:c=>visit4(c)+family(c)+'それまでは今使っているものを替えず、片側の赤いニキビの数だけ、週1回数える。',quit:'ニキビ用の化粧品を、次々と足すこと',doctor:true,
    days:7,look:c=>asked4(c)+'片側の赤いニキビの数。',
    yes:'治療が始まったら｜効果を見るのは数週間先です。途中でやめないことが近道です。',no:'まだなら｜「伝える」のシートだけ、先に作っておきましょう。当日が楽になります。',
    papers:['acnetime','count'],pages:['nhsacne','jpacne13']},
  {id:'acne-cycle',act:'still',at:'F',of:'acne',w:8,when:c=>c.h('trig','cycle'),seen:[['trig','cycle'],['acneW','chin'],['acneT']],
    title:'ケアの失敗ではなく、毎月の“波”かもしれません',
    why:'生理2周期を記録した研究では、63%の人で、生理前に赤いニキビが25%増えていました。波の高い時期に化粧品を替えると、合わなかったのか、時期のせいなのか、分からなくなります。',
    todo:'次の生理2回分、新しく出た日に印をつける。その間、化粧品は替えない。',quit:'生理前に増えたからといって、今のケアをやめること',doctor:true,
    days:60,look:'印が、毎月同じ時期に集まっているか。',
    yes:'集まっていれば｜周期が関わっている見込みです。その記録を皮膚科で見せると、周期をふまえて相談できます。',no:'ばらばらなら｜周期ではなさそうです。2か月続いたことになるので、その記録を持って皮膚科へ。',
    papers:['cycle','adultacne'],pages:['adult']},
  {id:'acne-shave',act:'still',turn:'剃ったあとに粉をふくなら｜剃った所だけ、保湿剤を薄く塗ります。剃る回数は増やしません。',of:'acne',w:8,when:c=>c.h('trig','shave')&&(!c.known('acneW')||c.h('acneW','chin','cheek')),seen:[['trig','shave'],['acneW','chin','cheek']],
    title:'ニキビではなく、剃ったあとの刺激かもしれません',
    why:'米国皮膚科学会は、毛の流れに逆らって剃る刺激で、ブツブツができると説明しています。出る場所が剃る所と重なるなら、変えるのは化粧品ではなく、剃り方かもしれません。',
    todo:'2週間、剃り方だけ変える。入浴後のやわらかい毛を、シェービング剤をつけて、毛の流れに沿って剃る。剃ったあとは、アルコールの入っていない保湿剤を薄く。',quit:'逆剃り、5〜7回を超えて使った刃、しみるローション',
    days:14,look:'剃った翌日の、ブツブツの数。',
    yes:'減ったら｜剃り方が関わっていた見込みです。この剃り方を続けます。',no:'変わらなければ｜ニキビとして手を打ちます。へこみや盛り上がりが残るときは、皮膚科へ。',
    papers:['shave340','shavereview'],pages:['shave']},
  {id:'acne-late',act:'clinic',of:'acne',w:c=>c.h('since','year')&&(c.h('acneS','color','dent')||c.care('mark')||c.h('tried','otc'))?8.4:c.h('tried','otc','more')||c.h('acneL','3')?7.5:6.2,when:c=>c.h('since','half','year'),seen:[['since','half','year'],['tried','otc','more','swap'],['acneS','color'],['markT','rosy','brown'],['trig','cycle'],['acneL','3'],['acneT']],
    title:'化粧品で粘る時間が、跡につながるかもしれません',
    why:'跡のなりやすさに関わっていたのは、重さだけでなく、続いた期間でした。英国の185人の調査でも、合った治療を受けるまでの遅れが、跡の程度と関わっていました。半年以上続いているなら、次の1本より、相談どきです。',
    todo:c=>visit4(c)+family(c)+'「半年以上続いていて、跡を残したくない」と、そのまま伝える。'+(c.h('trig','cycle')?'生理の日と、増えた日にも印をつけて見せる。':''),quit:'次の化粧品で、もう少し様子を見ること',doctor:true,
    days:14,look:'皮膚科に行けたか。',
    yes:'行けたら｜効果を見るのは数週間先です。週1回、数を数えておくと相談しやすくなります。',no:'まだなら｜「伝える」のシートだけ、先に作っておきましょう。当日が楽になります。',
    papers:['scardelay','scarrisk','acnetime'],pages:['adult']},
  {id:'acne-foam',buy:'洗顔料',of:'acne',w:7.2,when:c=>c.h('foam','night','am','rare'),seen:[['foam','night','am','rare'],['acneT'],['since','half','year']],act:'foam',at:'F',dial:{T:{wash:3},C:{wash:2}},
    turn:'つっぱるなら｜洗顔料は抜かずに、泡を短くします。頬の乾く所だけ、保湿剤を足します。',
    title:c=>c.h('foam','rare')?'ニキビには、“洗わない”が裏目に出ているのかもしれません':c.h('foam','am')?'夜に“洗わない”ことが、裏目に出ているのかもしれません':'朝を“水だけ”にしたことが、裏目に出ているのかもしれません',
    why:'ニキビのある男性を、1日1回・2回・4回の洗顔に分けた6週間の試験があります。組の間にはっきりした差は出ませんでしたが、2回の組では詰まりが減り、1回の組では赤いニキビが増えていました。日本皮膚科学会も、朝と夜の2回の洗顔をすすめています。',
    todo:'6週間、朝も夜も洗顔料で洗う。ぬるま湯で、泡だけで、こすらずに。ほかは変えない。',quit:'洗顔料は減らしたまま、ニキビ用の美容液を足すこと',
    days:42,look:'週1回、同じ曜日に、顔の片側の赤いニキビを数える。6回分を並べます。',
    yes:c=>'下がっていれば｜'+(c.h('foam','am')?'夜':'朝')+'の洗顔料は、抜かずに続けます。',no:'6週間で変わらなければ｜洗い方でできることは、ここまでのようです。皮膚科で、詰まりに働く塗り薬を相談します。',
    papers:['washing','twicemen'],pages:['jpwash']},
  {id:'acne-swap',act:'still',at:'F',hold:c=>c.known('have')&&c.lacks('cream')&&!c.owns('none')&&!c.t.tight&&!c.care('dry')?['保湿剤']:[],turn:'途中でつっぱるなら｜洗顔料は替えずに、頬だけ保湿剤を足します。数は、そのまま数え続けます。',buy:'洗顔料',of:'acne',w:7,when:c=>c.h('tried','swap')||c.h('habw','hop'),seen:[['tried','swap'],['habw','hop'],['acneT']],
    title:'“効かなかった”のではなく、まだ分かっていないのかもしれません',
    why:'有効成分の入っていないものを使った人でも、12週間でニキビは平均19個減っていました（約2万人のまとめ）。数週間で減っても増えても、その化粧品のおかげ・せいとは言えません。次々に替えるほど、答えが遠のきます。',
    todo:c=>(c.owns('none')?'これから使う洗顔料を1つに決めて、8週間替えない。':c.known('have')&&c.lacks('wash')?'洗顔料を1つだけ決めて、ほかは今のまま、8週間替えない。':'今使っているものを、そのまま8週間替えない。'+(c.lacks('cream')&&(c.t.tight||c.care('dry'))?'足すのは、つっぱる頬への保湿剤1つだけ。':'ニキビ用のものも、足さない。'))+'週1回、同じ曜日に数を数える。',quit:'1〜2週間での買い替え',
    days:56,look:'8回分の数を並べて、下がっているか。',
    yes:'下がっていれば｜続ける価値があります。ほかは足しません。',no:'8週間で下がらなければ｜化粧品でできることは、ここまでです。皮膚科で、詰まりに働く塗り薬を相談します。',
    papers:['placebo','acnetime'],pages:['habits']},
  {id:'acne-hair',act:'still',turn:'髪が広がって困るなら｜つけるのは毛先だけにします。額と生え際には、触れさせません。',of:'acne',w:c=>list(c.a.acneW).length<3?6.8:4.5,when:c=>c.h('acneW','brow'),seen:[['acneW','brow'],['acneT','white'],['tried','swap','more']],
    title:'顔ではなく、髪につけるものが関わっているかもしれません',
    why:'米国皮膚科学会は、整髪料などの油分が、額の上のほうや生え際、首の後ろに、小さな粒を作ることがあると説明しています。顔のケアをいくら替えても変わらないときに、見落としやすい所です。',
    todo:'6週間、油分の多い整髪料をやめる。枕カバーや帽子も洗って、残りを落とす。',quit:'額のために、顔用の化粧品を買い足すこと',
    days:42,look:'額の粒の数。週1回、同じ曜日に数えます。',
    yes:'減ったら｜髪につけるものが関わっていた見込みです。そのまま続けます。',no:'整髪料を使っていないか、6週間で変わらなければ｜髪は関係なさそうです。皮膚科で、詰まりに働く塗り薬を相談する番です。',
    papers:[],pages:['hair']},
  {id:'acne-touch',act:'still',turn:'パッチの下が赤い、かゆいなら｜貼るのはやめます。触った回数のメモは、そのまま。',of:'acne',w:6.6,when:c=>c.h('habl','touch'),seen:[['habl','touch'],['acneT','red','pus'],['spotsT','scar']],
    title:'跡を分けるのは、化粧品より“触る癖”かもしれません',
    why:'跡のなりやすさの手がかりは、最も重かったときの程度、続いた期間、家族歴、そして触る・つぶす癖の4つでした。このうち、今日から自分で変えられるのは、癖です。',
    todo:'1週間、触ったら回数をメモする。多い時間帯が分かったら、その間だけニキビ用のパッチで覆う。',quit:'つぶす、しぼる、かさぶたをはがすこと',
    days:7,look:'触った回数と、いちばん多い時間帯。',
    yes:'減ったら｜そのまま2か月。新しい跡が増えていないかを見ます。',no:'減らないなら｜意志の問題ではありません。貼るタイプのパッチで、触れなくするほうが楽です。',
    papers:['scarrisk','marks'],pages:['habits','painful']},
  {id:'acne-bare',act:'moist',buy:'保湿剤',of:'acne',w:6,when:c=>c.h('habw','nocream'),seen:[['habw','nocream'],['acneT'],['feel','tight','part']],
    title:'ニキビがあるからと、保湿を抜かなくてよさそうです',
    why:'ニキビの人の保湿剤をまとめた報告では、塗り薬の刺激を助けるものとして使われるほか、それ自体が役立つという報告もあるとされています。抜くかどうかより、選び方の問題です。',
    todo:c=>'「ノンコメドジェニック」と書かれた軽いジェルを1つ、朝と夜に。'+(c.t.greasy?'塗るのは頬から。'+cream(c):''),quit:'ベタつきを避けるために、何も塗らずに終えること',
    days:28,look:'新しくできた数と、洗顔後のつっぱり。',
    yes:'増えずに、つっぱりが減ったら｜その1本を続けます。',no:'増えたなら｜その1本が合っていないかもしれません。やめて、成分を登録しておくと次に避けられます。',
    papers:['moistacne'],pages:['moist']},
  {id:'acne-stress',act:'still',at:'F',of:'acne',w:6,when:c=>c.h('trig','stress'),seen:[['trig','stress'],['acneT']],
    title:'化粧品ではなく、忙しさと一緒に動いているのかもしれません',
    why:'大学生22人の調査では、試験の期間にニキビが悪化し、睡眠や食事などの影響を除いても、ストレスの強さと関わっていました。忙しい時期に化粧品を替えると、どちらの影響か分からなくなります。',
    todo:'2週間、忙しさ（3段階）と、新しくできた数を、並べてメモする。',quit:'忙しい時期に、新しい化粧品を試すこと',
    days:14,look:'忙しかった日のあとに、増えていないか。',
    yes:'重なっていれば｜忙しさも関わっている見込みです。増えても、慌てて替えません。次は、忙しい日でも続けられることを、1つだけ確かめます。',no:'関係がなければ｜触れるものと洗い方を、次に確かめます。',
    papers:['stress','sleepskin'],pages:['adult']},
  {id:'acne-mask',act:'moist',at:'C',turn:'ベタつく、ざらつくなら｜塗るのは、マスクの当たる所だけにします。額には塗りません。',of:'acne',w:6,when:c=>c.h('trig','mask')&&(!c.known('acneW')||c.h('acneW','cheek','chin','nose')),seen:[['trig','mask'],['acneW','cheek','chin','nose']],
    title:'肌質ではなく、こすれる場所に出ているのかもしれません',
    why:'日本人女性18人の調査では、冬、マスクの当たる頬は水分が逃げやすい傾向があり、赤みも強めでした。出る場所がマスクの範囲と重なるなら、変えるのは化粧品より、当たり方です。',
    todo:'2週間、着ける前と外した後に軽い保湿剤を薄く塗り、当たりのやわらかいものに替える。',quit:'マスクの下の、厚いメイク',
    days:14,look:'マスクの当たる所と、当たらない所の、新しくできた数。',
    yes:'当たる所だけ減ったら｜こすれが関わっていた見込みです。当たり方の工夫を続けます。',no:'差がなければ｜マスクは関係なさそうです。洗い方を次に確かめます。',
    papers:['mask'],pages:['mask']},
  {id:'acne-sweat',act:'still',turn:'流す回数が増えて、つっぱるなら｜洗顔料は朝と夜だけにして、汗のあとは水で流します。',of:'acne',w:5.6,when:c=>c.h('trig','sweat'),seen:[['trig','sweat'],['acneT']],
    title:'汗そのものより、汗のあとの流れかもしれません',
    why:'米国皮膚科学会は、運動でニキビが気になる人に、汗をこすらず押さえて拭き、早めに洗い流すことをすすめています。運動をやめる必要はなく、変えるのは、そのあとの5分です。',
    todo:'2週間、汗は清潔なタオルで押さえて拭き、終わったら早めに流す。',quit:'汗を、同じタオルでこすって拭くこと',
    days:14,look:'運動した日と、しない日の翌日。新しくできた数の差。',
    yes:'差が小さくなったら｜続けるのは、この流れだけで足ります。',no:'差がなければ｜汗は関係なさそうです。触れるものか、洗顔料を次に確かめます。',
    papers:[],pages:['workout']},
  {id:'acne-white',buy:c=>c.can('サリチル酸')?'洗顔料':'',act:c=>c.can('サリチル酸')?'acid':'clinic',at:c=>c.can('サリチル酸')?'F':'',of:'acne',w:5.4,when:c=>c.h('acneT','white'),seen:[['acneT','white'],['acneL','3']],
    title:'白い粒は、赤くなる前に手を打てる段階です',
    why:'白や黒の小さな粒は、毛穴が詰まった段階で、まだ赤くなっていません。この段階から使う塗り薬は、日本でも米国でも強くすすめられています。化粧品のサリチル酸は、日本では0.2%までと決められていて、試験で使われた2%などより薄くなります。自分で試すなら洗顔料、しっかり治療するなら皮膚科の塗り薬、と分けて考えます。',
    todo:c=>c.can('サリチル酸')?'8週間、洗顔料をサリチル酸の入ったものに替える。数が多いなら、待たずに皮膚科で「白い粒のうちに治療したい」と伝える。':'皮膚科で「白い粒のうちに治療したい」と伝える。それまでは、ノンコメドジェニックのものだけにする。',quit:'指や針で、粒を出すこと',doctor:true,
    days:56,look:'週1回、同じ曜日に数えた粒の数。',
    yes:'下がっていれば｜今のやり方を続けます。',no:'8週間で下がらなければ｜化粧品でできることは、ここまでです。皮膚科で、塗り薬を相談します。',
    papers:['acneguide','acne'],pages:['types','jpacne','jpstandard']},
  {id:'acne-base',act:'med',buy:'洗顔料',of:'acne',w:2,when:()=>true,seen:[['acneT'],['acneW']],
    title:'見るのは今日の数ではなく、8週間の下がり方です',
    why:'有効成分の入っていないものを使った人でも、12週間でニキビは平均19個減っていました（約2万人のまとめ）。数は、それくらいひとりでに動きます。1つ決めて、期限まで替えないことが、合うかどうかを知る近道です。',
    todo:'「ニキビを防ぐ」と書かれた薬用の洗顔料を1つ決める。週1回、同じ曜日に数を数える。',quit:'2つ以上を、同時に始めること',
    days:56,look:'8回分の数を並べて、下がっているか。',
    yes:'下がっていれば｜続けます。ほかは足しません。',no:'8週間で下がらなければ｜化粧品でできることは、ここまでです。皮膚科で、塗り薬を相談します。',
    papers:['placebo','acnetime','acneguide'],pages:['types']},

  // ---- シミ
  {id:'spots-change',act:'clinic',of:'spots',w:20,last:true,when:c=>c.h('spotsC','yes'),seen:['形・色・大きさが変わったシミがある',['spotsT']],
    title:'化粧品を選ぶ前に、確かめることが1つあります',
    why:c=>(c.h('cond','preg')?'妊娠中は、顔に茶色い色が出やすく、産後に薄くなることもよくあります。ただ、':'')+'形・色・大きさが変わったシミは、見た目だけで見分けることができません。米国皮膚科学会も、変化している点は皮膚科で見てもらうようすすめています。'+(c.h('tried','clinic')&&!seen4(c)?'前に見てもらっていても、変わったのがそのあとなら、もう一度見てもらう理由になります。':'')+'何でもないと分かれば、それから落ち着いて選べます。',
    todo:c=>early4(c)+'今日のうちに、定規をあてて写真を1枚撮っておく。',quit:'確かめる前に、シミ用の化粧品やレーザーを試すこと',doctor:true,hold:['薬用の化粧水・クリーム'],
    days:7,look:asked4,
    yes:c=>(seen4(c)?'相談できたら':'取れたら')+'｜写真と、変わり始めた時期を伝えてください。心配ないと言われたら、次は'+({freckle:'“夏に濃くしない”工夫',clear:'“消す”か“増やさない”かの選び方',haze:'ぼんやりした色の、見分け方',raised:'取るか、そのままにするかの選び方',scar:'色を長引かせない工夫'}[c.a.spotsT]||'シミの種類の、見分け方')+'に進みます。',no:'かゆい、血が出る、急に大きくなるなら｜予約を待たずに受診してください。',
    papers:['pregmelasma'],pages:['changing','melcause'],cite:EXPECTING},
  {id:'spots-raised',act:'clinic',of:'spots',w:9,last:true,when:c=>c.h('spotsT','raised'),seen:[['spotsT','raised'],['spotsC','no','unk'],['since','half','year'],['tried','otc','swap']],
    title:'盛り上がったシミは、塗るものを選ぶ前に、“何か”を確かめるほうが早そうです',
    why:'平らな色と、盛り上がったものとでは、進む道が変わります。米国皮膚科学会によると、いぼのように盛り上がる茶色いものは、年齢とともに増え、害のないものがよくあります。取る方法に挙げられているのは、凍らせる、削るなどの医療で、塗る化粧品ではありません。ただ、似た別のものもあります。そう見えたものを取って調べた9,204件では、61件（0.7%）が皮膚がんでした。割合は小さくても、見た目だけでは分けきれない、ということです。',
    todo:c=>visit4(c)+family(c)+'それまで、はがさない、削らない。定規をあてて、写真を1枚撮っておく。',quit:'シミ用の化粧品を塗り足すことと、自分ではがすこと',doctor:true,hold:['薬用の化粧水・クリーム'],
    days:14,look:asked4,
    yes:c=>(seen4(c)?'相談できたら':'取れたら')+'｜急がなくてよいものなら、そのままにする、という選び方もできます。取りたいときは、方法、費用、跡の残り方を聞きます。',no:'形や色が変わる、血が出る、急に大きくなるなら｜予約を待たずに受診してください。',
    papers:['raisedspot'],pages:['aadraised','changing']},
  {id:'spots-scar-acne',act:'sun',buy:'日焼け止め',of:'spots',w:8.5,when:c=>c.h('spotsT','scar')&&acne(c),seen:[['spotsT','scar'],'ニキビも気になる',['habl','touch','nosun']],
    title:'シミのケアより、新しいニキビを止めるほうが先です',
    why:'ニキビのあとに色が残った人の半数以上で、その色は1年以上、22%では5年以上続いていました（アジア7か国の、受診した人の調査）。今ある色が薄くなる前に、次のニキビが新しい色を残していきます。',
    todo:'美白の美容液は後回しにする。触らないことと、毎朝の日焼け止めの2つに絞る。',quit:'しみる美容液やピーリング。刺激で、濃くなることがあります',hold:['薬用の化粧水・クリーム'],
    days:90,look:'薄くなったかではなく、新しい跡が増えていないか。',
    yes:'増えていなければ｜順調です。今ある色は、薄くなるまで6〜12か月、深いものは年単位とされます。',no:'増えているなら｜シミではなく、ニキビの手当てに力を移します。皮膚科も選択肢です。',
    papers:['marks','pih'],pages:['fade','habits']},
  {id:'spots-turn',buy:'日焼け止め',of:'spots',w:8.3,when:c=>c.h('back','serum','peel'),seen:[['back','serum','peel'],['spotsT'],['sting','often','some']],act:'rest',drop:['serum'],
    title:'効かせようとした“刺激”が、新しい色を残すことがあります',
    why:'赤みやヒリつきのあとには、茶色い色が残ることがあります。炎症のあとの色をまとめた研究でも、早めの日焼け対策と一緒に、ケアの刺激で悪化させない注意が挙げられています。シミのために足したものが、次の色のもとになっていないか、先に確かめます。',
    todo:'2週間、しみた美容液と、はがすケアを休む。毎朝の日焼け止めと、こすらずに洗うことは続ける。',quit:'しみるのを“効いている印”と思って、続けること',hold:['薬用の化粧水・クリーム'],
    days:14,look:'ヒリつきと赤みが引いたか。新しい茶色が増えていないか。',
    yes:'落ち着いたら｜肌が受け止められる強さを、超えていた見込みです。次に試すなら1つだけ、夜に少量、週2回から。',no:'赤みや茶色が広がるなら｜シミ用のものは足さずに、皮膚科で見てもらいます。',
    papers:['pih'],pages:['fade','exfoliate']},
  {id:'spots-sun',act:'sun',buy:'日焼け止め',of:'spots',w:8,when:c=>c.h('habl','nosun')||c.lacks('sun'),seen:c=>[c.h('habl','nosun')?['habl','nosun']:'日焼け止めは使っていない',['spotsT'],['cond','out'],['outside','long','work']],
    title:'美容液より先に、日焼け止めの“日数”です',
    why:'オーストラリアの903人の試験では、日焼け止めを毎日塗る組は、気が向いたときだけの組より、4年半の肌の老化の進みが24%少なくなりました。日差しが入り続ける間は、シミ用の美容液を足しても追いつきにくくなります。',
    todo:'明日の朝から毎日。量は、人差し指と中指の長さ分。歯ブラシの隣に置いておく。',quit:'シミ用の美容液を、先に買うこと',hold:['薬用の化粧水・クリーム'],
    days:28,look:'28日のうち、塗れた日は何日か。',
    yes:c=>'25日以上なら｜'+(c.h('spotsT','clear')?'増やさない備えは、これで整いました。今あるシミも薄くしたいなら、次は美容液ではなく、皮膚科の相談です。':'ここで初めて、美容液を足す意味が出てきます。'),no:'届かなければ｜塗り心地が合っていません。塗りやすいものに替えるのが先です。',
    papers:['sunscreen','sundaily','spf'],pages:['apply']},
  {id:'spots-both',tint:true,act:'sun',buy:'日焼け止め',of:'spots',w:8.2,last:true,when:c=>c.h('spotsT','haze')&&c.h('spotsB','yes'),seen:[['spotsT','haze'],['spotsB','yes'],['habw','wipe','rub','pack'],['since','half','year']],
    title:'左右に同じように出る色は、光やレーザーの予約より、“見分け”が先です',
    why:c=>(c.h('cond','preg')?EXPECT:'')+'米国皮膚科学会は、顔の両側に広がる茶色い色のうち、肝斑という種類について、日差しと刺激で濃くなりうるとし、治療はまず塗り薬と日差し対策から、と案内しています。その治療をまとめた113の研究では、光やレーザー、ピーリングは、塗り薬と同じか、それに届かない結果で、好ましくない反応は多めでした。似た色でも、種類が違えば、向く方法が変わります。',
    todo:c=>'日焼け止めを、色つき（成分表に「酸化鉄」）のものに替える。'+tinted(c)+(c.h('cond','preg')?'治療をいつ始めるかは、産科か皮膚科で聞く。':'')+(c.h('habw','wipe')?'ローラーと拭き取りは、休む。':'')+'光やレーザーを考えているなら、予約の前に、皮膚科で種類を見分けてもらう。',quit:'種類が分かる前の、光、レーザー、ピーリング',doctor:true,hold:['薬用の化粧水・クリーム'],
    days:56,look:'同じ光の写真で、左右の頬の、まわりとの色の差。',
    yes:'差が縮まったら｜色つきと、こすらないことを続けます。',no:'変わらなければ｜皮膚科で種類を確かめ、塗り薬の相談をします。写真を持って行くと、早く伝わります。',
    papers:['melasmalaser','hidden','ruby','tint','pregmelasma'],pages:['melboth','melcare','melasma','melcause','pregcare'],cite:EXPECTING},
  {id:'spots-haze',tint:true,act:'sun',buy:'日焼け止め',of:'spots',w:6.5,last:true,when:c=>c.h('spotsT','haze'),seen:[['spotsT','haze'],['spotsW','cheek'],['since','year'],['cond','preg']],
    title:'美容液を選ぶ前に、種類を確かめるほうが早いシミです',
    why:c=>(c.h('cond','preg')?EXPECT:'')+'広くぼんやりした色には、見た目の似たものがいくつもあります（インドの調査では、100人が15種類に分かれました）。その中の肝斑という種類の試験では、色つきの日焼け止めのほうが、紫外線だけを防ぐものより良い結果でした（薬と併用）。',
    todo:c=>'日焼け止めを、色つき（成分表に「酸化鉄」）のものに替える。'+tinted(c)+'種類は、皮膚科で一度だけ見てもらう。'+(c.h('cond','preg')?'治療をいつ始めるかも、産科か皮膚科で聞く。':''),quit:'しみる美容液と、こするマッサージ。刺激で濃くなることがあります',doctor:true,hold:['薬用の化粧水・クリーム'],
    days:56,look:'同じ場所、同じ光の写真で、まわりとの色の差。',
    yes:'差が縮まったら｜色つきを続けます。',no:'変わらなければ｜種類を確かめる番です。写真を持って皮膚科へ。',
    papers:['types15','iron','tint','pregmelasma'],pages:['melasma','melcause','pregcare'],cite:EXPECTING},
  {id:'spots-clear',act:'sun',buy:'日焼け止め',of:'spots',w:c=>c.h('tried','otc','swap')&&c.h('since','half','year')?8.4:6.5,last:true,when:c=>c.h('spotsT','clear'),seen:[['spotsT','clear'],['tried','otc','swap'],['since','half','year'],['habl','nosun']],
    title:'化粧品が、いちばん苦手なシミかもしれません',
    why:c=>(c.h('tried','otc')&&c.h('since','half','year')?'市販の塗り薬で変わらなかったのは、塗り方のせいとは限りません。':'')+'ふちのはっきりしたシミには、日光の積み重ねでできるものが多くあります。専門家の合意で、まず挙げられているのは凍結療法やレーザーなどの医療です。塗り薬は代わりの方法か、そのあとの維持という位置づけでした。',
    todo:c=>'「薄くしたい」のか「増やしたくない」のかを、先に決める。薄くしたいなら、美容液の予算を皮膚科の相談に。'+(c.h('cond','preg')?'妊娠中・授乳中でもできる方法かを、先に聞く。':'')+'増やしたくないなら、日焼け止めを毎日。',quit:c=>c.h('tried','otc')?'シミの塗り薬や、美白の美容液を、次々と試すこと':'美白の美容液を、何本も試すこと',doctor:true,hold:['薬用の化粧水・クリーム'],
    days:90,look:'同じ光の写真で、数と濃さが増えていないか。',
    yes:'増えていなければ｜日焼け止めは、今の塗り方で続けます。それ以上は足しません。',no:'増えているなら｜塗る量を、人差し指と中指の長さ分に増やします。',
    papers:['lentigo','sunscreen','spf'],pages:['apply']},
  {id:'spots-freckle',act:'sun',buy:'日焼け止め',of:'spots',w:6.5,when:c=>c.h('spotsT','freckle'),seen:[['spotsT','freckle'],['cond','out'],['outside','long','work']],
    title:'消すことより、夏に濃くしないことが現実的です',
    why:'小さな点が散らばるそばかすは、体質との関わりが大きいものです。オランダの調査では、ある遺伝子の型を持つ人は、出やすさが3倍から11倍でした。体質は変えられませんが、浴びる日差しは減らせます。',
    todo:'日焼け止めを毎日に。外にいる時間が長い日は、つばの広い帽子も使う。',quit:'「そばかすが消える」とうたうもの、美白の化粧水の買い足し',hold:['薬用の化粧水・クリーム'],last:true,
    days:90,look:'同じ光の写真で、濃くなっていないか。',
    yes:'濃くなっていなければ｜今の塗り方で続けます。薄くしたいなら、化粧品ではなく、皮膚科や美容皮膚科で光の治療を相談できます。台湾の試験では、そばかすの15人全員が薄くなり、1人に茶色い跡が出ました。',no:'濃くなっているなら｜塗る量と、塗り直しを見直します。',
    papers:['freckle','frecklelight','spf'],pages:['apply']},
  {id:'spots-scar',act:'sun',buy:'日焼け止め',of:'spots',w:6.5,when:c=>c.h('spotsT','scar'),seen:[['spotsT','scar'],['tried','swap'],['since','month','half']],
    title:'3か月で、合わないと決めないほうがよいシミです',
    why:'ニキビのあとに色が残った人の半数以上で、その色は1年以上続いていました（アジア7か国の、受診した人の調査）。米国皮膚科学会も、薄くなるまで6〜12か月、深いものは年単位としています。変わらないのは、ケアが間違っているからとは限りません。',
    todo:'毎朝の日焼け止めと、こすらないことの2つに絞る。足すなら、しみないものを1つだけ。',quit:'効かないからと、美白用を次々に替えること',
    days:90,look:'薄くなったかではなく、濃くなっていないか、増えていないか。',
    yes:'濃くも、増えもしていなければ｜順調です。続けます。',no:'増えているなら｜新しい炎症が続いているのかもしれません。先に、そちらの手当てを。',
    papers:['marks','pih'],pages:['fade']},
  {id:'spots-any',act:'still',buy:'日焼け止め',of:'spots',w:1,when:()=>true,seen:[['since','year']],
    last:true,title:'種類が分かるまで、美容液は決めずにおきましょう',
    why:'点が散らばるもの、ふちがはっきりしたもの、広くぼんやりしたもの、盛り上がったもの、ニキビのあと。見え方によって、向く方法が大きく変わります。どれにも共通するのは、日焼け止めです。',
    todo:'今日、明るい所で同じ場所を撮っておく。近い絵を、もう一度選ぶ。',quit:'種類が分からないまま、美白の美容液を買うこと',hold:['薬用の化粧水・クリーム'],
    days:1,look:'5つの絵のうち、どれに近いか。',yes:again('いちばん気になるシミは、どれ？'),no:'どれとも言えない、変わってきているなら｜皮膚科で見てもらうのが早道です。',
    papers:['types15'],pages:['fade']},

  // ---- 小ジワ
  {id:'lines-turn',of:'lines',w:7.4,when:c=>c.h('back','serum','peel'),seen:[['back','serum','peel'],['linesT'],['sting','often','some']],act:'rest',drop:['lotion','serum'],
    title:'合わなかったのは成分ではなく、“始め方”かもしれません',
    why:'ビタミンAの塗り薬の試験では、始める2週間前から、肌を守る力を高める保湿剤を使った側のほうが、始めの刺激の時期を越えやすくなっていました（処方薬での結果です）。化粧品のレチノールでも、変化が見えるのは8週間ほど先です。最初の赤みでやめてしまうと、合うかどうかは分からないままになります。',
    todo:'2週間、効き目をうたう美容液と、はがすケアは休む。朝と夜の保湿と、日焼け止めだけにする。',quit:'赤くなったまま、毎晩塗り続けること',
    days:14,look:'洗顔後のつっぱりと、赤みが引いたか。',
    yes:'落ち着いたら｜次は1つだけ、夜に少量、週2回から。赤くなった日の次は休みます。',no:'赤みが引かなければ｜美容液だけの話ではなさそうです。使っていたものを持って、皮膚科へ。',
    papers:['retinize','retinol8'],pages:['exfoliate','aging']},
  {id:'lines-smoke',act:'still',turn:'やめる間に肌が荒れたら｜化粧品は変えずに、禁煙外来でそのことも伝えます。',of:'lines',w:7,when:c=>c.h('habl','smoke')&&!c.h('linesT','dryday'),seen:[['habl','smoke'],['linesT']],
    title:'美容液の前に、引き算できるものがあります',
    why:'一卵性の双子186組を比べた調査では、喫煙した年数が長い人ほど、老けて見える傾向がありました。生まれ持ったものが同じでも差が出る、ということです。足すものを選ぶ前に、考える価値があります。',
    todo:'近くの禁煙外来を1件調べる。条件が合えば、保険も使えます。',quit:'吸う本数はそのままに、美容液だけを増やすこと',
    days:30,look:'相談の予約ができたか。本数が変わったか。',
    yes:'変わったら｜肌の変化はゆっくりです。3か月ごとに、同じ光の写真で比べます。',no:'難しければ｜1人で続かないのは普通です。薬局でも相談できます。',
    papers:['twins'],pages:['aging']},
  {id:'lines-dryday',act:'moist',at:'',turn:'目にしみる、まぶたが腫れるなら｜洗い流して、その保湿剤は目元に使いません。',of:'lines',w:6,when:c=>c.h('linesT','dryday'),seen:[['linesT','dryday'],['feel','tight','part'],['trig','season']],
    title:'年齢のシワではなく、今日の乾きかもしれません',
    why:'湿度70%の部屋から40%の部屋に移ると、30分で目元の小ジワが増えた、という日本人20人の実験があります。乾いて出る小ジワなら、うるおえば目立ちにくくなります。ひと晩で確かめられます。',
    todo:'今夜、片方の目元だけに保湿剤を塗る。明日の朝、同じ鏡で左右を比べる。',quit:'確かめる前に、シワ用の美容液を買うこと',
    days:1,look:'塗った側と、塗らない側の差。シワは午後のほうが目立つので、比べるのは朝にします。',
    yes:'差があれば｜乾きが関わっている見込みです。先に続けるのは、両側の朝晩の保湿です。',no:c=>'差がなければ｜乾き以外の小ジワかもしれません。'+(c.can('レチノール')?'日焼け止めと、'+(c.waits?'乾きが落ち着いてからの、':'')+'夜のレチノールの出番です。':'毎日の日焼け止めを優先します。'),
    papers:['humid','daytime'],pages:['dry']},
  {id:'lines-smile',act:'sun',buy:'日焼け止め',of:'lines',w:6.1,when:c=>c.h('linesT','smile'),seen:[['linesT','smile'],['habl','nosun'],['outside','long','work'],['feel','tight','part'],['age','t40','t50']],
    title:'笑ったときだけの線は、消すより“残さない”ほうが、手を打ちやすそうです',
    why:'女性122人を8年追った調査では、笑ったときにできる線の形が、8年後に残ったシワの形を言い当てていました。残るのが速めだったのは、肌が乾いた人や、40代、閉経を迎えた人などです。笑うのを控える必要はありません。変えられるのは、線が残りやすくなる条件のほうです。米国皮膚科学会は、毎日の日焼け止めと、まぶしい日に目を細めずに済むサングラスを挙げています。',
    todo:c=>'朝の日焼け止めを、目尻まで毎日。まぶしい日は、サングラスか、つばのある帽子で、目を細めずに済むようにする。'+(c.t.tight||c.care('dry')?'夜は、目もとにも保湿剤を薄く。':''),quit:'まだ残っていない線のために、シワ用の高い美容液を買うこと',
    days:90,look:'真顔で、同じ場所に線が残っていないか。朝の、同じ光の写真で比べます。',
    yes:'真顔では見えないままなら｜この守り方を続けます。それ以上は足しません。',no:c=>'真顔でも残ってきたなら｜細かい線の手当てに進みます。'+(c.can('レチノール')?'日焼け止めと、'+(c.waits?'乾きが落ち着いてからの、':'')+'夜のレチノールの出番です。':'毎日の日焼け止めを優先します。'),
    papers:['wrinkle8','sunscreen'],pages:['aging','apply']},
  {id:'lines-always',act:c=>c.may('レチノール')&&!c.waits?'retinol':'sun',buy:'日焼け止め',of:'lines',w:6,when:c=>c.h('linesT','always'),seen:[['linesT','always'],['tried','more'],['cost','high']],
    title:'高い保湿クリームに、お金をかける所ではないかもしれません',
    why:c=>(c.tried('lines-dryday')?'ひと晩の保湿で差が出なかったなら、乾きだけでは説明しにくい小ジワです。':c.tried('lines-smile')?'真顔でも見えるようになったなら、乾きだけでは説明しにくい小ジワです。':c.h('linesT','always')?'いつも同じくらい目立つなら、乾きだけでは説明しにくい小ジワです。':'見分けがつかなくても、試験で確かめられた方法から始められます。')+'顔の小ジワの比較試験で差が出ているのは、レチノール（0.1%、8週間から1年）でした。毎日の日焼け止めにも、老化の進みを抑えた試験があります。',
    todo:c=>'朝の日焼け止めを毎日に。'+(c.may('レチノール')?c.waits?'レチノールは、まだ足さない。始めの1〜2か月は乾きが増えやすいので、朝晩の保湿で'+c.damp+'が落ち着いてから、夜だけ週2回で。':'それができたら、夜だけ、レチノールの入ったものを1つ、週2回から。':c.skip('レチノール')+'、これ1本に絞る。'),quit:'保湿クリームを、もっと高いものに替えること',
    days:84,look:'朝の同じ時刻、同じ光で撮った写真。',
    yes:c=>'浅く見えたら｜そのまま続けます。'+(c.may('レチノール')&&!c.waits?'レチノールの1年間の試験では、続けるほど変化が進みました。':'日焼け止めを毎日塗る組は、4年半の試験で、老化の進みが遅くなっていました。'),
    no:c=>'12週間で変わらなければ｜'+(c.may('レチノール')&&c.waits?'レチノールを足したなら、足した日から12週間までは続けて比べます。それでも同じなら、':'')+'化粧品で届く範囲を超えている見込みです。気になるなら、皮膚科や美容皮膚科で相談を。',
    papers:['retinol8','retinol52','retdry','retinize','sunscreen','uvface'],pages:['aging']},
  {id:'lines-deep',act:c=>c.may('レチノール')&&!c.waits?'retinol':'sun',buy:'日焼け止め',of:'lines',w:6.2,when:c=>c.h('linesT','deep'),seen:[['linesT','deep'],['habl','nosun'],['tried','more'],['cost','high'],['age','t40','t50']],
    title:'深い線は、消す相手ではなく、“これ以上深くしない”相手かもしれません',
    why:'日本人女性57人がレチノールを26週間塗った試験では、小ジワが良くなった人は50%、深いシワでは28%でした。約7割の人の深い線は、変わらなかったことになります。女性122人を8年追った調査では、肌が乾いた人ほど、線の残るのが速めでした。毎日の日焼け止めには、4年半の試験で、老化の進みを抑えた結果があります。手間とお金は、消すことより、深くしないことへ。',
    todo:c=>'一年中、朝の日焼け止めを毎日。外に長くいる日は、帽子も足す。'+(c.may('レチノール')?c.waits?'レチノールは、まだ足さない。始めの1〜2か月は乾きが増えやすいので、朝晩の保湿で'+c.damp+'が落ち着いてから、夜だけ週2回で。':'それができたら、夜だけ、レチノールの入ったものを1つ、週2回から。見切るのは、半年たってから。':c.skip('レチノール')+'、これ1本に絞る。'),quit:'「深いシワに」とうたう高いクリームを、次々に替えること',
    days:90,look:'朝の同じ時刻、同じ光で撮った写真。線が、深くなっていないか。',
    yes:c=>'深くなっていなければ｜そのまま続けます。'+(c.may('レチノール')&&!c.waits?'レチノールの試験は26週間でした。90日は、途中の確認です。':'変化が分かりにくいことが、うまくいっている印です。'),
    no:'早く変えたいなら｜深い線に届きやすい方法は、化粧品より医療の側にあります。皮膚科や美容皮膚科で、注射や注入が合うかを相談できます。',
    papers:['retinoldeep','wrinkle8','sunscreen','retdry'],pages:['aging','aadwrinkle']},
  {id:'lines-any',act:'moist',at:'',turn:'目にしみる、まぶたが腫れるなら｜洗い流して、その保湿剤は目元に使いません。',of:'lines',w:1,when:()=>true,seen:[['feel','tight','part']],
    title:'乾きの小ジワかどうかは、ひと晩で確かめられます',
    why:'湿度70%の部屋から40%の部屋に移ると、30分で目元の小ジワが増えた、という日本人20人の実験があります。乾いて出るものと、いつもあるものでは、お金をかける所が変わります。真顔でも残る深い線は、また別に考えます。',
    todo:'今夜、片方の目元だけに保湿剤を塗る。明日の朝、同じ鏡で左右を比べる。',quit:'確かめる前に、シワ用の美容液を買うこと',
    days:1,look:'塗った側と、塗らない側の差。',yes:'差があれば｜「シワが目立つのは？」で「乾いているときだけ」を選んでください。',no:'差がなければ｜笑ったときだけか、「いつも」の細かい線か、深い線かを選んでください。仮説が変わります。',
    papers:['humid','daytime'],pages:['dry']},

  // ---- ニキビ跡
  {id:'mark-raise',act:'clinic',of:'mark',w:8.7,last:true,when:c=>c.h('markT','raise'),seen:[['markT','raise'],['since','half','year'],['habl','touch']],
    title:'盛り上がった跡は、塗るものより“押さないこと”と相談が先です',
    why:'米国皮膚科学会が、盛り上がった跡の治療に挙げているのは、レーザー、注射、処方の塗り薬です。化粧品を塗り足して待つ跡ではなさそうです。傷あとが残りやすい体質の人もいるので（日本皮膚科学会）、早めに見てもらう価値があります。',
    todo:c=>visit4(c)+family(c)+'盛り上がった所は、押さない、こすらない。大きくなる、かゆい、痛いなら、'+(seen4(c)?'次の診察':'予約')+'を待たない。',quit:'跡用と書かれた化粧品で、平らになるのを待つこと',doctor:true,
    days:14,look:'皮膚科に行けたか。大きさ、かゆみ、痛みが変わっていないか。',
    yes:'行けたら｜治療の方法と、回数、間隔、費用を聞いて決めます。',no:'まだなら｜「伝える」のシートだけ、先に作っておきましょう。当日が楽になります。',
    papers:[],pages:['aadscar','jpkeloid']},
  {id:'mark-first',act:c=>visitNow(c)?'clinic':'still',of:'mark',w:c=>c.h('markT','dent')?8.6:8.4,when:c=>c.h('markN','yes')||acne(c),seen:c=>[acne(c)?'ニキビも気になる':['markN','yes'],['markT'],['since','half','year'],['tried','otc','more']],
    title:c=>c.h('markT','dent')?'へこみを埋めるより、“次の1個”を止めるほうが先です':'跡を薄くするより、“次の1個”を止めるほうが近道です',
    why:c=>'へこんだ跡のある32人を半年追った調査では、新しいへこみの83%が、赤みや茶色の色が残った所からできていました。'+(c.h('markT','dent')?'別の試験では、処方の塗り薬でニキビを治療した側はへこみの数が減り、していない側は増えていました（67人・24週）。今のへこみは形の跡なので、塗る化粧品で元の高さに戻すのは、難しい見込みです。その治療を相談できるのも、ふつうはニキビが落ち着いてからです（米国皮膚科学会）。':
      '日本の240人の調査では、軽いニキビしか出たことのない人にも、跡が見られています。今ある跡を追いかけるあいだに、次の1個が新しい跡を残していくのかもしれません。'+(c.h('markT','rosy')?'赤い跡のほうは、ふつうは薄くなりますが、何か月も続くことがあります。':c.h('markT','brown')?'茶色い跡のほうは、薄くなるまで6〜12か月、深いものは年単位とされます（米国皮膚科学会）。':'')),
    todo:c=>(visitNow(c)?visit4(c)+family(c)+'「ニキビがまだ出ていて、跡が残り始めた」と、そのまま伝える。':'4週間、化粧品は替えずに、新しく出たニキビを週1回、顔の片側だけ数える。')+(peels(c)?'はがすケア、拭き取り、しみるものは、今日から休む。':'')+'触らない、つぶさないことも、今日から。',
    quit:c=>c.h('markT','dent')?'へこみを埋めるための化粧品を、買い足すこと':'跡を消すための美容液を、先に足すこと',doctor:c=>visitNow(c),
    days:28,look:c=>visitNow(c)?'皮膚科に行けたか。顔の片側の、新しいニキビの数。':'顔の片側の、新しいニキビの数。4回分を並べます。',
    yes:c=>visitNow(c)?'行けたら｜先にニキビを落ち着かせます。跡の治療は、そのあとに相談できます。':'減っていれば｜このまま続けます。跡のケアは、ここからが出番です。',no:c=>visitNow(c)?'まだなら｜「伝える」のシートだけ、先に作っておきましょう。当日が楽になります。':'減っていなければ｜化粧品でできることは、ここまでのようです。4回分の数を持って、皮膚科で相談します。',
    papers:['scarform','scarjp','scardrug','redmark'],pages:['aadscar','fade'],cite:{scarjp:c=>!c.h('markT','dent'),scardrug:c=>c.h('markT','dent'),redmark:c=>c.h('markT','rosy'),fade:c=>c.h('markT','brown')}},
  {id:'mark-dent',act:'clinic',of:'mark',w:8.5,last:true,when:c=>c.h('markT','dent'),seen:[['markT','dent'],['since','year'],['tried','swap','more'],['cost','high']],
    title:'へこんだ跡は、塗って“埋める”より、相談の順番で決まります',
    why:c=>'へこみは、色ではなく、形の跡です。塗る化粧品で元の高さに戻すのは、難しい見込みです。米国皮膚科学会が挙げている治療は、レーザー、針、注入、ピーリングなどで、軽い跡には塗り薬もあります。24の試験、789人をまとめた研究でも、最初にどれを選ぶとよいかは決まっていません。買うものを探すより、相談の順番を決めるほうが先です。'+(c.h('since','year')?'':'できて間もないへこみは、約3分の1が、半年のうちに目立たなくなっていた、という調査もあります（32人）。'),
    todo:c=>'跡用の化粧品は、買い足さない。暗い部屋で、横から光を当てて写真を1枚撮り、'+(seen4(c)?'次の診察で、いまの皮膚科に聞く。':'皮膚科か美容皮膚科を予約する。'+carry(c))+family(c),quit:'「跡が消える」とうたう美容液と、家での強いピーリング',doctor:true,
    days:30,look:c=>(seen4(c)?'相談できたか。':'相談の予約ができたか。')+'横からの写真を撮ったか。',
    yes:'相談できたら｜聞くのは4つです。何回か、何日休むか、茶色くなる心配はあるか、いくらか。',no:'まだなら｜「伝える」のシートだけ、先に作っておきましょう。当日が楽になります。',
    papers:['scarcare','scarform'],pages:['aadscar']},
  {id:'mark-rush',act:'rest',drop:['serum'],of:'mark',w:8.2,when:c=>c.h('habw','rub','wipe','pack')||c.h('back','peel','serum'),seen:[['habw','rub','wipe','pack'],['back','peel','serum'],['markT'],['since','half','year']],
    title:'早く消そうとした“はがすケア”が、跡を長引かせる側かもしれません',
    why:'炎症のあとの色をまとめた研究では、ケアの刺激で悪化させないよう、注意が挙げられています。米国皮膚科学会も、ニキビのあとに濃い色が残る人には、強い角質ケアを避けるよう案内しています。赤みは数か月、茶色い色は薄くなるまで6〜12か月、深いものは年単位とされます。急ぐための刺激が、その時計を巻き戻しているのかもしれません。',
    todo:'4週間、はがすケア、拭き取り、しみる美容液を休む。残すのは、やさしい洗顔、保湿、毎朝の日焼け止めの3つ。',quit:'早く薄くしようと、回数や強さを足すこと',hold:['薬用の化粧水・クリーム'],
    days:28,look:'ヒリつきと赤みが引いたか。新しい茶色が増えていないか。',
    yes:'落ち着いたら｜はがすケアは、跡には要らなかった見込みです。日焼け止めを続けて、時間の味方につきます。',no:'赤みが引かなければ｜刺激だけの話ではなさそうです。跡の種類から、皮膚科で見てもらいます。',
    papers:['pih','redmark'],pages:['exfoliate','fade']},
  {id:'mark-red',act:'sun',buy:'日焼け止め',of:'mark',w:7,when:c=>c.h('markT','rosy'),seen:[['markT','rosy'],['since','half','year'],['tried','swap']],
    title:'赤い跡に、美白の美容液は“相手違い”かもしれません',
    why:'ニキビのあとの赤みは、炎症で広がった細い血管の色と説明されています。茶色い色素に向けた美白の美容液は、相手が違うのかもしれません。多くは薄くなりますが、何か月も続くことがあります。光やレーザーで減ったという研究のまとめはあっても、標準と言える方法は、まだ決まっていません。',
    todo:c=>'毎朝の日焼け止めと、触らない・こすらないの2つに絞る。'+(c.h('since','half','year')?'半年を超えているなら、皮膚科の予約も入れる。':''),quit:'赤みを消すための美容液と、角質ケア',doctor:c=>c.h('since','half','year'),hold:['薬用の化粧水・クリーム'],
    days:90,look:'同じ光で撮った写真の、赤みの濃さと数。',
    yes:'薄くなっていれば｜順調です。足すものは、ありません。',no:'変わらなければ｜皮膚科で、赤みの治療を相談できます。光やレーザーは、方法と回数を聞いてから決めます。',
    papers:['redmark','redmark2'],pages:['aadscar','apply']},
  {id:'mark-brown',tint:true,act:'sun',buy:'日焼け止め',of:'mark',w:7,when:c=>c.h('markT','brown'),seen:[['markT','brown'],['since','half','year'],['tan','tan','both']],
    title:'茶色い跡は、美容液より先に“色つきの日焼け止め”かもしれません',
    why:'ニキビのあとに色が残った人の半数以上で、その色は1年以上続いていました（アジア7か国の、受診した人の調査）。色を濃くする側には、紫外線だけでなく、目に見える光も含まれるとされ、色つき（酸化鉄入り）の日焼け止めは、その光も防ぎます。薄くなるまで6〜12か月、深いものは年単位とされます（米国皮膚科学会）。',
    todo:c=>'日焼け止めを、色つき（成分表に「酸化鉄」）のものに替え、毎朝、跡の上にもしっかり塗る。'+tinted(c)+'触らない、つぶさないことも続ける。',quit:'日焼け止めを決める前に、美白の美容液を何本も試すこと',hold:['薬用の化粧水・クリーム'],
    days:90,look:'同じ光で撮った写真の、まわりとの色の差。',
    yes:c=>'差が縮まったら｜色つきを続けます。'+(c.may('アスコルビン酸')?'足すなら、ビタミンCのものを1つだけです。':''),no:'変わらなければ｜毎日塗れていたかを、先に確かめます。塗れていたなら、皮膚科で塗り薬を相談できます。',
    papers:['marks','tint'],pages:['fade','apply']},
  {id:'mark-any',act:'still',of:'mark',w:1,when:()=>true,seen:[['since','half','year']],
    title:'跡は、横からの光で“色”か“形”かが分かります',
    why:'へこみや盛り上がりは、横から光を当てると影ができます。赤や茶色だけなら、影はできません。色の跡は時間と日焼け止め、形の跡は皮膚科の治療と、進む道が分かれます。形の跡の治療をまとめた研究でも、化粧品ではなく、医療の方法が比べられています。',
    todo:'今夜、部屋を暗くして、スマートフォンのライトを横から当て、跡に影ができるかを見る。',quit:'色か形かが分からないまま、跡用の化粧品を買うこと',
    days:1,look:'跡に、影ができたか。',yes:again('いちばん気になる跡は、どれ？'),no:'どちらとも言えないなら｜皮膚科で見てもらうのが、早道です。',
    papers:['scarcare'],pages:['aadscar','fade']},

  // ---- くすみ
  {id:'dull-pale',act:'clinic',of:'dull',w:20,last:true,when:c=>c.h('dullT','pale'),seen:[['dullT','pale'],['habl','sleep']],
    title:'その青白さは、肌ではなく、体のほうから来ているのかもしれません',
    why:'英国の公的医療NHSは、疲れ、息切れ、動悸に、いつもより青白い肌が重なるときは受診するよう案内し、血液の検査で調べると説明しています。生理の量が多いことも、よくある理由に挙げています。化粧品で明るさを足す前に、体のほうを先に確かめる順番です。',
    todo:c=>'内科を予約する。'+carry(c)+'「いつもより青白い」「疲れやすい」「息が切れる」と、そのまま伝える。生理の量が多い人は、それも伝える。',quit:'顔色を明るくするための化粧品を、買い足すこと',doctor:true,
    days:7,look:'予約が取れたか。',
    yes:'受診できたら｜体のほうの話が済んでから、くすみを見直します。',no:'急に青白くなった、胸が苦しい、気が遠くなるなら｜予約を待たずに、119番へ電話してください。',
    papers:[],pages:['nhsiron']},
  {id:'dull-rub',act:'gentle',of:'dull',w:8,when:c=>c.h('habw','wipe','rub','pack'),seen:[['habw','wipe','rub','pack'],['dullT']],
    title:'くすみを落とそうとした“こするケア”が、くすみの側に回っているのかもしれません',
    why:'日本人女性50人の肌を専門家が見た研究では、くすみの強さに最も関わっていたのは、メラニンと黄みでした。どちらも、こすって落とせるものではありません。日本の23人の報告では、ナイロンのタオルでくり返しこすった体に、茶色い色がついていました（顔ではありません）。落とすつもりのケアが、逆に働いていないか、先に確かめます。',
    todo:c=>'4週間、'+[c.h('habw','wipe')?'拭き取りとローラー':'',c.h('habw','rub')?'こする洗い方':'',c.h('habw','pack')?'はがすケア':''].filter(Boolean).join('、')+'を休む。洗うのは泡で、化粧水は手でなじませる。メイクは、シートでこすらず、落とすものをなじませて流す。',quit:'くすみを取るために、拭き取りや角質ケアを足すこと',
    days:28,look:'同じ光の写真で、首との色の差。それと、触ったときのざらつき。',
    yes:'落ち着いてきたら｜こするケアが関わっていた見込みです。休んだまま続けます。',no:c=>'変わらなければ｜'+(c.h('dullT','tired')||c.h('trig','stress')||c.h('habl','sleep')?'次は、寝る時間を30分増やして比べます。':'次は、毎朝の日焼け止めの日数を数えます。'),
    papers:['dullness','nylon'],pages:['exfoliate']},
  {id:'dull-sleep',act:'still',of:'dull',w:7.5,when:c=>c.h('dullT','tired')||c.h('trig','stress'),seen:[['dullT','tired'],['trig','stress'],['habl','sleep']],
    title:'塗るものより、“短い睡眠の5日間”のほうが、顔色を黄色くするのかもしれません',
    why:'ひと晩寝ないだけでも、4時間睡眠を5日続けても、顔の黄みが増え、寝不足が終わったあとも続いていました（28人と10人の実験）。31時間寝ていない顔は、目の下が暗く、肌が青白く見えていました（10人の写真を40人が評価）。塗るものを足す前に、寝る時間から確かめられます。',
    todo:c=>nights(c)?'2週間、朝、同じ場所と光で顔を撮り、寝た時間を書いておく。寝る時間は、増やせる日だけでよい。':'2週間、寝る時間を1日30分だけ増やす。朝、同じ場所と光で顔を撮り、寝た時間も書いておく。',quit:'寝不足の日に、明るくする美容液を足すこと',
    days:14,look:'よく寝た日と、短い日の翌朝。顔と首の色の差。',
    yes:'差が出たら｜寝る時間のほうが、近道のようです。美容液は、そのあとで考えます。',no:'差がなければ｜寝不足ではなさそうです。次は、毎朝の日焼け止めの日数を数えます。',
    papers:['yellowsleep','tiredface'],pages:[]},
  {id:'dull-smoke',act:'still',turn:'やめる間に肌が荒れたら｜化粧品は変えずに、禁煙外来でそのことも伝えます。',of:'dull',w:7.2,when:c=>c.h('habl','smoke'),seen:[['habl','smoke'],['dullT']],
    title:'くすみのケアで、先に引き算できるのはタバコかもしれません',
    why:'岐阜の女性939人の調査では、吸う人は、吸わない人ややめた人より、額と腕のメラニンの値が高くなっていました。禁煙の治療でやめられた人は、4〜12週で、肌の明るさが上向いていました（84人）。黄みは、はっきりとは変わりませんでした。',
    todo:'近くの禁煙外来を1件調べる。条件が合えば、保険も使えます。',quit:'吸う本数はそのままに、くすみ用の美容液だけを足すこと',
    days:28,look:'相談の予約ができたか。本数が変わったか。',
    yes:'変わったら｜1か月ごとに、同じ光の写真で明るさを比べます。',no:'難しければ｜1人で続かないのは普通です。薬局でも相談できます。',
    papers:['smokecolor','quitcolor'],pages:['aging']},
  {id:'dull-sun',act:'sun',buy:'日焼け止め',of:'dull',w:7,when:c=>c.h('dullT','sunny','yellow','dark')||c.h('habl','nosun')||c.lacks('sun'),seen:[['dullT','sunny','yellow','dark'],['habl','nosun'],['outside','long','work']],
    title:'くすみの主役は、汚れではなく、メラニンと黄みかもしれません',
    why:'日本人女性50人の肌を専門家が見た研究では、くすみの強さに最も関わっていたのは、メラニンと黄みでした。どちらも、洗って落とせるものではありません。日焼け止めを毎日塗る組は、4年半で、肌の老化の進みが24%少なくなっていた試験があります（オーストラリアの903人）。',
    todo:c=>(c.owns('sun')?'今の日焼け止めを、':'日焼け止めを1本決めて、')+'毎朝、人差し指と中指の長さ分塗る。首まで、同じように。',quit:'くすみを落とすための、角質ケアや拭き取り',
    days:28,look:'28日のうち、塗れた日数。同じ光の写真で、首との色の差。',
    yes:c=>'25日以上塗れて、差が縮まったら｜そのまま続けます。'+(c.may('アスコルビン酸')?'足すなら、ビタミンCのものを1つだけです。':''),no:'塗れない日が多かったなら｜塗りやすいものに替えるのが先です。塗れていても変わらなければ、皮膚科で相談できます。',
    papers:['dullness','sunscreen'],pages:['apply']},
  {id:'dull-dry',act:'moist',buy:'保湿剤',of:'dull',w:6.5,when:c=>c.h('dullT','rough')||c.h('feel','tight','part'),seen:[['dullT','rough'],['feel','tight','part'],['tried','swap']],
    title:'ごわつくくすみは、“落とす”より“うるおす”ほうが合うかもしれません',
    why:'日本人女性50人の研究では、ざらつきも、くすみの強さに関わっていました。落としたくなりますが、米国皮膚科学会が乾いた肌にすすめているのは、やさしく洗って、すぐに保湿剤を塗ることです。片側だけで比べれば、1週間で合うかが見えてきます。',
    todo:'1週間、夜だけ、顔の右半分に、保湿剤を1回多く塗る。左は今までどおり。',quit:'ごわつきを取るための、スクラブや角質ケア',
    days:7,look:'朝、同じ鏡で、右と左の明るさとざらつきを比べる。',
    yes:'右のほうが明るく、なめらかなら｜乾きが関わっていた見込みです。両側に広げます。',no:'差がなければ｜乾きではなさそうです。次は、毎朝の日焼け止めの日数を数えます。',
    papers:['dullness','emollient'],pages:['dry']},
  {id:'dull-any',act:'still',of:'dull',w:1,when:()=>true,seen:[['since','half','year']],
    title:'くすみは、いつ暗く見えるかで、打つ手が変わります',
    why:'日本人女性50人の研究では、くすみの強さに、メラニン、黄み、赤み、ざらつき、透明感が、それぞれ違う強さで関わっていました。朝も夜も同じなのか、夕方だけなのかで、見る所が変わります。',
    todo:'明日1日だけ、朝と夜に、同じ場所と光で顔を撮る。首も、一緒に写す。',quit:'理由が分からないまま、くすみ用の美容液を買うこと',
    days:1,look:'朝と夜で、顔と首の色の差が変わったか。',yes:again('くすんで見えるのは、どんなとき？'),no:'朝も夜も同じなら｜「いつも、黄色っぽい」か「いつも、全体に暗い」を選んでください。白目まで黄色いときは、急いで内科へ。',
    papers:['dullness'],pages:['nhsjaun']},

  // ---- 目の下のクマ
  {id:'eyes-shade',act:'still',at:'',turn:'急に片側だけはれた、痛い、見えにくいなら｜クマではないかもしれません。眼科か皮膚科へ。',of:'eyes',w:8.6,last:true,when:c=>c.h('eyesT','shade'),seen:[['eyesT','shade'],['tried','swap'],['eyesR','itch','makeup','habit']],
    title:'そのクマは、色ではなく“影”かもしれません',
    why:'台湾の65人の調査では、クマの78%は、茶色い色、血管の青み、形の影が混ざったものでした。上を向いて薄くなるなら、影が主役の見込みです。治療をまとめた研究でも、影には注入や手術、塗り薬が向くのは茶色いクマ、と分けられています。',
    todo:c=>'クマ用のクリームは、買い足さない。'+(c.h('eyesR','itch','makeup','habit')?'目もとをこする回数も、減らす。':'')+'変えたいなら、美容皮膚科か形成外科で「影のクマ」と伝え、できることと費用を聞く。',quit:'クマを消すための、アイクリームの買い替え',doctor:true,
    days:14,look:'いろいろな時間に上を向いて、いつも薄くなるか。',
    yes:'いつも薄くなるなら｜塗るもので変える相手ではなさそうです。メイクか、医療の相談に切り替えます。',no:'上を向いても残るなら｜色のクマも混ざっていそうです。「茶色いまま」か「青黒い、赤紫のまま」を選び直してください。',
    papers:['circles','circlecare'],pages:[]},
  {id:'eyes-itch',act:'still',at:'',turn:'目が痛い、まぶしい、見えにくい、真っ赤になるなら｜待たずに眼科へ。',of:'eyes',w:8.5,when:c=>c.h('eyesR','itch'),seen:[['eyesR','itch'],['eyesT'],['trig','season']],
    title:'クマ用のクリームより、“かゆみ”を先に止めるほうが近道かもしれません',
    why:'目のまわりの黒ずみで皮膚科にかかった200人のうち、32.5%が、目をよくこすっていました（こすることが理由だと、確かめた研究ではありません）。かゆみが続く間は、何を塗っても、またこすってしまいます。英国の公的医療NHSは、目のかゆみに、冷たい布を数分あてることと、薬局での相談を挙げています。',
    todo:'2週間、かゆいときは、こすらずに、冷たい布を数分あてる。花粉の時期なら、薬局か眼科で、かゆみの薬を相談する。',quit:c=>c.h('tried','otc')?'市販のかゆみ止めを、自分の判断で目の下に塗ること。クマ用のものを、先に買うこと':'かゆみを放っておいたまま、クマ用のものを塗ること',doctor:true,
    days:14,look:'目もとをこする回数が、減ったか。',
    yes:'減ったら｜ここで初めて、クマの色を見直します。同じ光の写真で比べます。',no:'減らなければ｜眼科で、かゆみの理由から見てもらいます。',
    papers:['circlerub'],pages:['nhsitch']},
  {id:'eyes-brown',act:'sun',buy:'日焼け止め',of:'eyes',w:7,when:c=>c.h('eyesT','brown'),seen:[['eyesT','brown'],['eyesR','itch','makeup','habit'],['habl','nosun']],
    title:'茶色いクマは、“こすれ”と“塗り残し”から見直すほうが早そうです',
    why:'茶色と青みの混ざったクマの24人では、ビタミンC・A・Eを合わせたものを8週間塗った側で、色の測定値が良くなっていました。けれど、こすられ、日差しが当たり続ける間は、塗ったものが追いつきにくいのかもしれません。目の下は、日焼け止めを塗り残しやすい所でもあります。',
    todo:c=>'4週間、日焼け止めを目の下のキワまで塗り、落とすときは押さえるだけにする。'+(c.h('eyesR','habit')?'つい触る癖は、触った回数を数えて、気づくところから。':'')+(c.may('アスコルビン酸')?'ビタミンCを足すのは、そのあと、片側だけで。':''),quit:'クマを消すために、強い美容液を重ねること',
    days:28,look:'同じ光の写真で、目の下の色。左右で比べます。',
    yes:'薄くなっていれば｜この塗り方を続けます。',no:c=>'変わらなければ｜'+(c.may('アスコルビン酸')?'ビタミンCのものを、片側だけ8週間試します。それでも変わらなければ、':'')+'皮膚科で、色の治療を相談できます。',
    papers:['circlecream','circlecare'],pages:['apply']},
  {id:'eyes-blue',act:'still',at:'',of:'eyes',w:7,when:c=>c.h('eyesT','blue'),seen:[['eyesT','blue'],['trig','stress'],['habl','sleep']],
    title:c=>nights(c)?'青く透けるクマは、“眠れるようになってから”見直しても、遅くなさそうです':'青く透けるクマは、塗るものより“眠り”のほうが近道かもしれません',
    why:'台湾の65人の調査では、クマの14%が、皮膚の下の血管の青みが主役のものでした。31時間寝ていない顔では、目の下が暗く見えていました（10人の写真）。血管の色は、塗って薄くする相手ではないのかもしれません。治療をまとめた研究では、レーザーで、軽い〜中くらいの変化とされています。',
    todo:c=>(nights(c)?'2週間、朝の同じ光の写真と、寝た時間だけを残す。寝る時間は、増やせる日だけでよい。':'2週間、寝る時間を1日30分だけ増やし、朝の同じ光の写真で比べる。')+'隠したい日は、コンシーラーで補う。',quit:'青みを消すための、アイクリームの買い足し',
    days:14,look:'よく寝た日の翌朝と、短い日の翌朝の、目の下の色の差。',
    yes:'差が出たら｜寝る時間のほうが、近道のようです。',no:'差がなければ｜透けて見える色が主役の見込みです。変えたいなら、皮膚科か美容皮膚科で、方法と費用を聞きます。',
    papers:['circles','tiredface','circlecare'],pages:['aadwhole']},
  {id:'eyes-any',act:'still',at:'',of:'eyes',w:c=>c.h('eyesT','unk')?6.8:1,when:()=>true,seen:[['eyesT','unk'],['eyesR']],
    title:'買う前に、鏡を持って上を向いてみてください',
    why:'クマには、皮膚の茶色い色、透けた血管の青み、形の影の3つがあり、台湾の65人では、78%が混ざったものでした。上を向いて薄くなれば影、茶色いままなら色、青黒いままなら血管が主役の見込みです。どれかによって、選ぶものが変わります。',
    todo:'今夜、明るい所で手鏡を持ち、正面と、天井を見る向きで、目の下を見比べる。見分けにくいときは、同じ向きで写真を撮る。',quit:'どのクマか分からないまま、クマ用のものを買うこと',
    days:1,look:'上を向いたとき、クマが薄くなったか。残った色は、茶色か、青黒いか。',yes:again('鏡を持って上を向くと、クマは？'),no:'写真でも見分けにくいなら｜クマの種類は、皮膚科で見分けてもらえます。買い足すのは、そのあとで間に合います。',
    papers:['circles'],pages:['aadwhole']},

  // ---- ほうれい線・たるみ
  {id:'sag-smoke',act:'still',turn:'やめる間に肌が荒れたら｜化粧品は変えずに、禁煙外来でそのことも伝えます。',of:'sag',w:8.2,when:c=>c.h('habl','smoke'),seen:[['habl','smoke'],['sagT']],
    title:'たるみのケアで、先に引き算できるのはタバコかもしれません',
    why:'喫煙の長さが違う、一卵性の双子79組の写真を比べた研究では、吸う側、長く吸った側のほうが、ほうれい線、フェイスラインのもたつき、目の下のふくらみの点数が悪くなっていました。生まれ持ったものが同じでも、差が出ていたということです。',
    todo:'近くの禁煙外来を1件調べる。条件が合えば、保険も使えます。',quit:'吸う本数はそのままに、引き上げるクリームを足すこと',
    days:30,look:'相談の予約ができたか。本数が変わったか。',
    yes:'変わったら｜形の変化は、とてもゆっくりです。半年ごとに、朝の同じ光の写真で比べます。',no:'難しければ｜1人で続かないのは普通です。薬局でも相談できます。',
    papers:['smoketwin'],pages:['aging']},
  {id:'sag-lift',act:c=>c.may('レチノール')&&!c.waits?'retinol':'sun',buy:'日焼け止め',of:'sag',w:8,when:c=>c.h('sagT','fold','jaw'),seen:[['sagT','fold','jaw'],['habw','wipe'],['cost','high'],['since','year']],
    title:c=>(c.h('sagT','jaw')?'フェイスライン':c.h('sagT','fold')?'その線':'そのたるみ')+'は、肌の表面ではなく、“重さ”で動いているのかもしれません',
    why:'20〜69歳の女性60人を、座った姿勢とあおむけで測ると、頬、目の下、ほうれい線のまわりの皮膚が動き、年齢が高いほど大きく動いていました。米国皮膚科学会は、クリームで持ち上げることはできず、見た目の変化も、あってごくわずかと案内しています。レチノールの8週間の試験で良くなっていたのは、小ジワ、色むら、ハリの評価でした。',
    todo:c=>'今夜、あおむけで手鏡を見る。薄くなる分は、塗っても動かない分です。残りの、小ジワとハリのために、朝の日焼け止めを毎日。'+(c.may('レチノール')?c.waits?'レチノールは、まだ足さない。'+c.damp+'が落ち着いてから、夜だけ少量、週2回で。':'それができたら、夜だけレチノールを少量、週2回から。':c.skip('レチノール')+'、日焼け止めに絞る。')+(c.h('habw','wipe')?'強いマッサージとローラーは、休む。':''),
    quit:'「引き上げる」とうたう高いクリームや、美顔器を買い足すこと',
    days:90,look:'朝の同じ時刻に、同じ光で撮った写真。夕方は、深く見えます。',
    yes:'小ジワやハリが変わっていれば｜続けます。形が変わらないのは、ケアの失敗ではありません。',no:c=>'変わらなければ｜'+(c.may('レチノール')&&c.waits?'レチノールを足したなら、足した日から90日までは続けて比べます。それでも同じなら、':'')+'化粧品で届く範囲は、ここまでのようです。気になるなら、美容皮膚科で「何を、何回、いくらで、どのくらい持つか」を聞いて決めます。',
    papers:['lying','retinol8','sunscreen','daytime'],pages:['sagging']},
  {id:'sag-puff',act:'still',of:'sag',w:7.5,when:c=>c.h('sagT','puff'),seen:[['sagT','puff'],['since','week','month']],
    title:'朝だけなら、たるみではなく“水分の位置”かもしれません',
    why:'40人の顔と足を、朝と午後に測った研究では、顔の皮膚は朝に厚く、午後に薄くなり、太ももとふくらはぎは逆でした。昼のあいだに、顔から足へ水分が動くためと考えられています。朝だけ目立つなら、形が変わったのではないのかもしれません。',
    todo:'1週間、起きてすぐと、昼の同じ時刻に、同じ向きで顔を撮って比べる。ケアは変えない。',quit:'むくみを流すための、力を入れたマッサージやローラー',
    days:7,look:'昼の写真で、朝のむくみが引いているか。',
    yes:'引いていれば｜形が変わったのではなさそうです。引き上げるケアは、足さなくて済みます。',no:'昼も戻らない、日ごとに増えるなら｜化粧品ではなく、早めに内科へ。息苦しい、胸が痛いなら、すぐに119番へ電話してください。',
    papers:['fluid'],pages:['nhsswell']},
  {id:'sag-noon',act:'moist',at:'C',of:'sag',w:7,when:c=>c.h('sagT','noon'),seen:[['sagT','noon'],['feel','tight','part'],['trig','season']],
    title:'夕方だけ深くなる線は、まだ“戻る線”かもしれません',
    why:'日本人38人を1日のうちに何度も測ると、ほうれい線や目尻のシワは、朝より午後のほうが目立っていました。湿度の低い部屋に30分いるだけで、まぶたの細かいシワが増えた実験もあります（20人）。夕方に深くなる分は、形ではなく、その日の乾きの分かもしれません。',
    todo:'1週間、昼に1回、ほうれい線の片側だけに、保湿剤を薄く塗る。夕方、鏡で左右を比べる。',quit:'夕方の顔を見て、引き上げるクリームを買うこと',
    days:7,look:'夕方の、ほうれい線の左右の差。',
    yes:'塗った側が浅ければ｜乾きが関わっていた見込みです。昼の1回を、両側に広げます。',no:'差がなければ｜乾きではなさそうです。次は、重さで動く分と、小ジワの分を、分けて見ます。',
    papers:['daytime','humid'],pages:['sagging']},
  {id:'sag-any',act:'still',of:'sag',w:1,when:()=>true,seen:[['since','year']],
    title:'立った顔と、寝た顔。見比べると、動いている線が分かります',
    why:'あおむけになると、頬やほうれい線のまわりの皮膚が動く、という測定があります（女性60人）。朝より午後のほうが、シワは目立つという測定もあります。重さで動く分なのか、1日の中で動く分なのかで、手を打つ所が変わります。',
    todo:'今夜、明るい所で、立った顔とあおむけの顔を、手鏡で見比べる。明日の朝も、もう一度見る。',quit:'見比べる前に、引き上げるクリームを買うこと',
    days:1,look:'あおむけで、どのくらい薄くなるか。朝と夜で、違うか。',yes:again('いちばん気になるのは、どれ？'),no:'差が小さいなら｜「ほうれい線や口もとの線が、くっきりしてきた」を選んでください。',
    papers:['lying','daytime'],pages:['sagging']},

  // ---- 赤み（症状や反応があるときは、rest の計画が先）
  {id:'red-flush',act:'still',at:'F',of:'red',w:6,when:c=>c.h('redT','flush'),seen:[['redT','flush'],['redW','cheek','nose'],['sting','often','some']],
    title:'“敏感肌だから”で済ませないほうがよい赤みかもしれません',
    why:'暑さや食事で赤くなるものには、皮膚科に手当ての選択肢がある赤みが含まれます。そうした赤みの人は、肌の水分が逃げやすく、水分量も低めでした（216人と211人の比較）。乾燥肌や敏感肌だと思い込みやすいのは、そのためかもしれません。',
    todo:c=>'2週間、赤くなった場面を書く。熱い飲み物、辛いもの、お酒、入浴、日差し。'+(c.h('tried','otc')||acne(c)?'ニキビに似たブツブツを伴う赤みもあるので、ニキビ用の薬は、見分けてもらうまで休む。':''),quit:'スクラブ、収れん化粧水、赤みを消すための新しい化粧品',doctor:true,
    days:14,look:'同じ場面で、くり返していないか。',
    yes:'くり返すなら｜そのメモを持って皮膚科へ。伝えるのは「場面」と「どのくらいで引くか」です。',no:'場面と関係がなければ｜使うものを3つまでに減らして、2週間比べます。',
    papers:['flush','flushdry'],pages:['redness','acneros','aadtips']},
  {id:'red-sun',act:'sun',buy:'日焼け止め',of:'red',w:7.4,when:c=>c.h('redT','sun'),seen:[['redT','sun'],['tan','burn'],['outside','long','work'],['trig','sweat']],later:'まだ、長く外に出る日がない',
    turn:'水ぶくれ、強い腫れ、熱や寒気、めまい、吐き気、頭痛があれば｜塗るものを探さずに、その日のうちに医療機関へ相談します。',
    title:c=>c.owns('sun')?'塗っているのに赤くなるなら、足りないのは数値より“塗り直し”かもしれません':'赤みを消すものより、次の日差しを“防ぐ1本”が先かもしれません',
    why:c=>(c.owns('sun')?'ボートやカヌーのトップ選手78人への質問では、長い屋外練習の途中で、日焼け止めを塗り直す人は38.5%でした。朝に塗っても、汗をふけば落ちていきます。':'日焼けの赤みは、化粧品で早く消すより、次に焼かないほうが確かな手です。')+'日焼けの赤みは、たいてい7日以内に落ち着くとされています。それより長引く赤み、数時間から数日あとに出るかゆいブツブツは、日焼けとは別の反応のこともあります。',
    todo:c=>'赤いうちは、冷たいぬれタオルで冷やし、「無香料」の保湿剤だけ。次に外へ出る日は、出る前に人差し指と中指の長さ分、そのあとは2〜3時間おきと、汗をふいたあとに塗り直す。10〜14時は、帽子か日陰で。'+(c.care('acne')?'帰ったら、洗顔料でやさしく落とす。':''),
    quit:'赤いうちの、スクラブ、ピーリング、美白用、ワセリン。氷をじかに当てること、むけた皮をはがすこと',doctor:true,
    days:14,look:'長く外に出た日のうち、赤くなったのは何日か。',
    yes:'赤くなる日が減ったら｜塗り直しで防げる赤みだった見込みです。この間隔を続けます。',no:'塗り直しても赤くなるなら｜日焼けだけの話ではなさそうです。飲み薬や湿布の中には、日光に反応しやすくなるものがあります。薬の名前を控えて、皮膚科で確かめます。',
    papers:['reapply','sunbumps'],pages:['nhsburn','aadburn','aadsafe','nhsple','fdasun']},
  {id:'red-nose',act:'still',at:'T',of:'red',w:7.1,when:c=>c.h('trig','nose')&&c.h('redW','nose'),seen:[['trig','nose'],['redW','nose'],['redT'],['since','week','month']],
    turn:'塗った所にブツブツが出たら｜塗るものを、軽い保湿剤に替えます。やわらかい紙で押さえるのは、続けます。',
    title:'赤みを消すものより、“こすらない紙”が先かもしれません',why:WIPEWHY,todo:wipe,quit:'拭き取り化粧水、はがすケア、しみるものを、鼻のまわりに塗ること',doctor:true,
    days:14,look:'小鼻のわきと、鼻の下の、赤みと皮むけ。',
    yes:'引いたなら｜こすれが関わっていた見込みです。鼻をかむ時期だけ、この紙と、この守り方に戻します。',no:WIPENO,
    papers:['tissuewipe'],pages:['nhsnose','jelly']},
  {id:'red-season',act:'still',of:'red',w:6.5,when:c=>c.h('redT','season'),seen:[['redT','season'],['redW','eye','cheek','nose'],['sting','often','some']],later:'まだ、その時期が来ていない',
    title:'毎年同じころの赤みは、化粧品選びより“付いたものを、早く落とす”が先かもしれません',
    why:'スギ花粉で肌に症状が出ると疑われた日本の13人では、全員が、花粉の成分を使った肌の検査で反応しました。花粉症でも発疹のない人では20%、健康な人では7%です。アトピー性皮膚炎の74人では、30%が毎年春に悪くなっていました。化粧品が急に合わなくなったのではなく、その時期に肌へ付くものが関わっているのかもしれません。スギの花粉が多いのは、2〜4月ごろです（環境省）。',
    todo:'時期が来る前に、使うものを3つ（洗顔料・保湿剤・日焼け止め）に決めておく。時期に入ったら、帰ってすぐ、こすらずに顔を洗い流し、保湿剤を塗る。髪が顔に触れないようにまとめ、毛織物のマフラーは避ける。',quit:'その時期に、新しい化粧品、ピーリング、拭き取りを始めること',doctor:true,
    days:60,look:'赤くなった日と、外にいた時間。前の年より軽いか。',
    yes:'前の年より軽ければ｜次の年も、同じ順番で備えます。使うものは、変えません。',no:'変わらなければ｜付いたものだけの話ではなさそうです。赤くなった日のメモを持って、皮膚科で、花粉やかぶれの検査を相談します。',
    papers:['pollenpatch','pollenad'],pages:['pollen','redness']},
  {id:'red-always',act:'rest',drop:['lotion','serum'],of:'red',w:6,when:c=>c.h('redT','always'),seen:[['redT','always'],['redW','cheek','nose'],['since','half','year']],
    title:c=>seen4(c)?'その赤みは、隠す前に、次の診察で聞いておきたい赤みです':'隠す前に、一度見てもらう価値がある赤みです',
    why:'米国皮膚科学会は、顔の赤みの理由を10通り挙げ、2週間を超えて続くなら皮膚科で確かめるようすすめています。見た目だけでは分けられないので、化粧品で当てにいくと遠回りになりがちです。',
    todo:'2週間、使うものを「洗顔料・保湿剤・日焼け止め」の3つまでに減らす。新しいものは足さない。',quit:'赤みを隠しながら、新しいものを試し続けること',doctor:true,
    days:14,look:'朝、洗顔する前の赤みの広さ。同じ光の写真で比べます。',
    yes:'狭くなったら｜減らしたもののどれかが関わっていた見込みです。1つずつ戻して確かめます。',no:'変わらなければ｜化粧品だけの話ではなさそうです。写真を持って皮膚科へ。',
    papers:['flush','flushdry'],pages:['redness']},
  {id:'red-shave',act:'still',at:'',of:'red',w:7,when:c=>c.h('trig','shave'),seen:[['trig','shave'],['redW','chin','cheek'],['redT']],
    turn:'剃ったあとに粉をふくなら｜剃った所だけ、保湿剤を薄く塗ります。剃る回数は増やしません。',
    title:'赤み用の化粧品より、“剃る前の1分”が先かもしれません',
    why:'米国皮膚科学会は、毛の流れに逆らって剃る刺激で、ブツブツができると説明しています。タイの男性340人への質問では、剃る前に毛や肌を整えていたのは、手剃りの人の約3人に1人でした。赤くなる場所が剃る所と重なるなら、変えるのは剃り方からです。',
    todo:'2週間、剃り方だけ変える。入浴のあとか、蒸しタオルでやわらかくしてから、シェービング剤をつけて、毛の流れに沿って剃る。剃ったあとは、アルコールの入っていない保湿剤を薄く。',quit:'逆剃り、5〜7回を超えて使った刃、しみるローション',
    days:14,look:'剃った翌日の、赤みとブツブツ。剃らない所と比べます。',
    yes:'減ったら｜剃り方が関わっていた見込みです。この剃り方を続けます。',no:'変わらなければ｜剃り方だけの話ではなさそうです。2週間を超えて続くなら、皮膚科へ。',
    papers:['shave340','shavereview'],pages:['shave']},
  {id:'red-any',act:'still',at:'F',of:'red',w:c=>c.h('redT','mixed')?6.4:1,when:()=>true,seen:[['redT','mixed'],['redW']],
    title:'赤みは、いつ出るかで次の一手が決まります',
    why:'化粧品のあとならその1本、暑さや食事のあとなら体の反応、いつもなら別の理由。米国皮膚科学会は、顔の赤みの理由を10通り挙げています。見た目だけでは分けられません。',
    todo:'2週間、赤くなった日と、その直前にしたことを書く。',quit:'いつ赤くなるか分からないまま、赤み用の化粧品を足すこと',doctor:true,
    days:14,look:'赤くなる前に、いつも同じことをしていないか。',yes:again('赤くなるのはどんなとき？'),no:'2週間を超えて続くなら｜メモを持って皮膚科へ。',
    papers:['flush'],pages:['redness']},

  // ---- 一覧にない悩み
  {id:'base-other',act:'still',at:'',of:'base',w:8.5,when:c=>c.h('care','other'),seen:['一覧の悩みには、近いものがない',['since'],['trig'],['tried']],
    turn:'痛い、かゆい、赤く広がるなら｜「最初から答え直す」で、いまの症状を選んでください。大切なことから、先に出します。',
    title:'名前のない悩みは、“いつ・どこに・どんなとき”から見えてきます',
    why:'一覧の11の悩みに当てはまらないなら、足りないのは化粧品ではなく、手がかりのほうかもしれません。ここで何かを足すと、変わった理由が、かえって分からなくなります。気づいたことを書いておけば、当てはまる悩みが見えてくることも、そのまま相談に使えることもあります。',
    todo:'2週間、気になった日に、3つだけ書く。「どこが」「いつ」「その前に何をしたか」。今日のうちに、同じ場所と光で写真を1枚。手入れは今のまま、この悩みのためのものは足さない。',quit:'名前の分からない悩みに、合いそうな化粧品を次々と試すこと',hold:['保湿剤','洗顔料'],
    days:14,look:'くり返し出てくる、場所、時間、きっかけがあるか。',
    yes:'近いものが見えてきたら｜「気になるのはどれですか？」を選び直してください。提案が、その悩みのものに変わります。',no:'気にならなくなったら｜それも、1つの答えです。今の手入れを、そのまま続けます。',
    papers:['asklist'],pages:['simple']},

  // ---- 基本（気になることがない人）
  {id:'base-three',act:'still',at:'',of:'base',w:8,buy:c=>basics(c).now[0]||'',order:c=>basics(c).now,when:c=>!c.h('care','other')&&(c.lacks('wash')||c.lacks('sun')&&!c.h('itchy','both')||!c.known('have')||c.lacks('cream')&&(!c.h('age','u15','teen')||c.h('feel','tight','part'))),seen:[['have'],['habw','nocream'],['foam','rare'],['goal','find','less']],
    turn:'つっぱる、ベタつくなど、気になることが出てきたら｜数は増やさずに、「最初から答え直す」で、その悩みを選んでください。',
    title:c=>{const {now,then}=basics(c),n=now.length+then.length;return c.owns('none')?'そろえるのは、'+n+'つだけ。'+(n>1?'それも“1つずつ”です':'一式は要らなさそうです'):n>1?'足りないのは、あと'+n+'つ。足すのは“1つずつ”です':'足りないのは、あと1つだけです'},
    why:'オーストラリアの903人を4年半追った試験では、日焼け止めを毎日塗る組は、気が向いたときだけの組より、肌の老化の進みが24%少なめでした。保湿剤は、湿疹のある約6,600人の試験をまとめても、どれが優れているか、確かな差は見つかっていません。米国で売れている体用の保湿剤には、同じ量で95倍の値段の開きもありました。困っていない肌なら、一式そろえるより、手ごろなものを少ない数で切らさないほうが、理にかなっていそうです。',
    todo:c=>{const {now,then}=basics(c);return (c.known('have')?'':'もう使っているものは、そのまま。')+(now.length?'今日は、'+now[0]+'だけ。'+now.slice(1).map((x,i)=>(i?'その10日後に、':'何も起きなければ、10日後に、')+x+'。').join(''):'今日は、何も足さない。')+(then.length?'日焼け止めは、日差しの弱い時期なので、答え合わせのあとに。':'')+([...now.slice(1),...then].includes('日焼け止め')?'外に長くいる日は、日焼け止めだけ、待たずに塗る。':'')+(c.h('itchy','both')&&!c.owns('sun')?'日焼け止めは、合わない成分を皮膚科で調べてから。外では、帽子と日傘で。':'')+(c.h('sting','often')?'しみやすいので、塗ったままにするものは、先に腕で試す。':'')+'いまの顔を、写真に1枚残す。'},
    quit:'化粧水、美容液、パックまで、一式そろえること',
    days:28,look:'赤み、かゆみ、ブツブツが出ていないか。写真も、今日のものと並べます。',
    yes:c=>'何も起きていなければ｜'+(basics(c).then.length?'次は、日焼け止めを1つ足します。「使うもの」に、数値と種類の選び方が出ます。':'その数で足りている見込みです。次を足すのは、気になることが出てきてからで間に合います。'),no:'赤み、かゆみ、ブツブツが出たなら｜最後に足した1つを休みます。1つずつ始めていれば、どれが合わなかったのか、見分けがつきます。',
    papers:['sunscreen','emollient','pricerange'],pages:['facewash','test']},
  {id:'base-any',act:'still',at:'',of:'base',w:1,when:c=>!c.h('care','other')&&c.owns('wash')&&(c.owns('sun')||c.h('itchy','both'))&&(c.owns('cream')||c.h('age','u15','teen')&&!c.h('feel','tight','part')),seen:[['have'],['feel'],['goal']],
    turn:'つっぱる、ベタつくなど、気になることが出てきたら｜数は増やさずに、「最初から答え直す」で、その悩みを選んでください。',
    title:'いま何も足さないのは、手抜きではなく“足りている”からかもしれません',
    why:'基本のものがそろっていて、困っていることもない。それなら、足す理由のほうが見当たりません。米国で売れている体用の保湿剤174品では、同じ量の値段に95倍の開きがあり、効き目を比べた資料は、わずかでした。次の1本より役に立ちそうなのは、いまの肌の記録です。変わったときに、いつから、どう変わったのかを、比べられます。',
    todo:c=>'今日、窓ぎわの同じ場所で、顔の写真を1枚。使っているものの名前も、いっしょに残す。90日後に、同じ条件でもう1枚。'+(leaner(c)?'手入れに、新しいものは足さない。':'手入れは、変えない。'),quit:'困っていないのに、美容液やパックを足すこと',
    days:90,look:'2枚の写真を並べて、気になる所が出てきたか。',
    yes:c=>'変わりがなければ｜この数を続けます。使い切ったら、'+(leaner(c)?'洗顔料、保湿剤、日焼け止めだけを買えば足ります。':'同じものを買えば足ります。'),no:'気になる所が出てきたなら｜その悩みを1つ選んで、続きを答えてください。次の一手が出ます。',
    papers:['pricerange','emollient'],pages:['facewash','simple']},

  // ---- 進め方（どの悩みにも）
  {id:'way-young',act:'rest',at:'',drop:['lotion','serum'],turn:'つっぱるなら｜保湿剤を、頬だけ多めにします。ほかのものは足しません。',of:'way',w:9.5,when:c=>c.h('age','u15','teen'),seen:[['age','u15','teen'],['have','serum']],
    title:'大人向けの成分は、まだ要らなさそうです',
    why:'7〜18歳が投稿したスキンケア動画100本を調べた研究では、1回に平均6品を使い、再生の多い25本には、刺激になりうる有効成分が平均11種類入っていました。米国皮膚科学会が10代にすすめるのは、やさしい洗顔、保湿、日焼け止めの3つです。',
    todo:c=>spare(c)?'2週間、大人向けの美容液は使わない。洗顔料と日焼け止めで足りる。保湿剤は、つっぱる日だけでよい。':'2週間、洗顔料・保湿剤・日焼け止めの3つだけにする。',quit:'レチノール、ビタミンC、ピーリングなど、大人向けの美容液を使うこと',
    days:14,look:c=>'赤み、ヒリつき、皮むけが'+(c.care('base')?'出ていないか。':'減ったか。'),
    yes:c=>(c.care('base')?'出ていなければ':'落ち着いたら')+'｜今は、その数のまま続けます。',no:'しみる、ニキビが数か月たっても減らない、跡が残るときは｜保護者の方と一緒に、皮膚科へ。',
    papers:['tiktok'],pages:['teen']},
  {id:'way-recent',act:'rest',at:'',of:'way',w:9,when:c=>c.h('since','week'),seen:[['since','week']],
    title:'急に出た悩みは、足すより“さかのぼる”ほうが早そうです',
    why:'1〜2週間前からなら、体質より、最近変わったものを先に疑えます。米国皮膚科学会は、顔の赤みの理由に、石けん、毛染め、香料、薬の反応なども挙げています。長く使ってきたものでも、合わなくなることがあります。',
    todo:'この1か月に始めたもの、替えたものを書き出し、いちばん新しい化粧品を1週間休む。',quit:'急いで、新しいものを足すこと',
    days:7,look:'休んだあと、落ち着いてきたか。',
    yes:'落ち着いたら｜その1本が候補です。成分を登録しておくと、次に避けられます。',no:'変わらなければ｜次に新しいものを休みます。赤みやかゆみが出てきたら、皮膚科へ。',
    papers:[],pages:['redness','test']},
  {id:'way-patch',act:'still',turn:'試す間に、顔の調子が変わったら｜新しいもののせいではなさそうです。季節や体調、今のケアから見直します。',of:'way',w:c=>c.h('sting','often')?8:6.6,when:c=>c.h('sting','often','some'),seen:[['sting','often','some'],['past','one','many']],
    title:'新しいものは、顔の前に腕で7〜10日',
    why:'米国皮膚科学会は、二の腕の下側やひじの内側など、こすれて落ちにくい所で先に試すことをすすめています。顔で荒れてから休むより、結局は早く済むはずです。',
    todo:'次に使うものを、ひじの内側に10円玉ほど。顔に使うのと同じ厚さで、朝と夜、7〜10日塗る。',quit:'買ったその日に、顔全体へ塗ること',
    days:10,look:'赤み、かゆみ、ブツブツが出ていないか。',
    yes:'何も出なければ｜顔の目立たない所から始めます。',no:'出たら｜洗い流して、そこで終わりです。顔で起きなかった分、得をしています。',
    papers:[],pages:['test']},
  {id:'way-less',act:'still',at:c=>c.h('time','short')?'F':'',later:c=>c.h('time','short')?'':'まだ、使い切っていない',drop:c=>c.h('time','short')?[c.owns('lotion')?'lotion':'serum']:[],turn:'額は軽くなり、頬だけ乾くなら｜休むのは額と鼻だけにして、頬には戻します。',of:'way',w:7,when:c=>(c.h('goal','less')||c.h('time','short'))&&(c.owns('lotion')||c.owns('serum')),seen:[['goal','less'],['time','short'],['have','lotion','serum']],
    title:c=>c.h('time','short')?'減らすなら、'+(c.owns('lotion')?'化粧水':'美容液')+'からです':'出費を減らすなら、“次に買わない1本”は'+(c.owns('lotion')?'化粧水':'美容液')+'かもしれません',
    why:'湿疹のある約6,600人の試験をまとめた報告でも、どの保湿剤が優れているかの確かな差は見つかっていません。米国で売れている体用の保湿剤174品では、同じ量の値段に95倍の開きがあり、効き目を比べた資料は、わずかでした。本数や値段を足す前に、抜いても困らないかを確かめる価値があります。',
    todo:c=>{const x=c.owns('lotion')?'化粧水':'美容液';return c.h('time','short')?'2週間、'+x+'だけ休む。ほかは替えない。':'今の'+x+'は、使い切ってよい。なくなったら次を買わず、2週間抜いて比べる。'+(c.owns('lotion')&&c.owns('serum')?'困らなければ、次は美容液も同じように。':'')+'残すのは、洗顔料、保湿剤、日焼け止めの3つ。'},quit:c=>c.h('time','short')?'一式そろえないといけない、という思い込み':'高いものほど効くはず、という買い替え',
    days:14,look:'洗顔後に保湿剤だけを塗って、30分後のつっぱり。',
    yes:'変わらなければ｜その1本は、なくてもよさそうです。',no:'つっぱるなら｜必要な1本だったようです。戻して続けます。',
    papers:['emollient','pricerange'],pages:['simple']},
  {id:'way-turn',of:'way',w:6.7,when:c=>c.h('back','moist','gentle','strong','peel','serum'),seen:[['back','moist','gentle','strong','peel','serum']],act:'still',
    turn:'途中で別の悩みが出たら｜最後に変えた場所だけを、元に戻します。良くなった所は、そのまま残します。',
    title:'1つ良くして1つ悪くなるのは、“顔全体を一度に”変えたからかもしれません',
    why:'皮脂も、水分の逃げやすさも、顔の中で違います（女性5人・90か所の測定）。顔全体に同じことをすると、合う所と合わない所が同時に出ます。化粧品の試験では、顔の左右で別のものを使って比べます。家でも場所を分けておけば、どれが効いて、どれが裏目に出たかが見えてきます。',
    todo:'次に何かを変えるときは、場所を1つに決める。鼻の悩みなら鼻だけ、頬の悩みなら頬だけ。ほかは2週間変えない。',quit:'悪くなったときに、良かったところまで全部元に戻すこと',
    days:14,look:'変えた所と、変えていない所の差。',
    yes:'変えた所だけ良くなったら｜そこには合っていそうです。ほかの場所へ広げるのは、急ぎません。',no:'変えた所だけ悪くなったら｜戻すのは、その1か所だけです。ほかは、そのまま続けられます。',
    papers:['facemap','niacin'],pages:['pick']},
  {id:'way-sun',act:'sun',of:'way',w:6.5,when:c=>c.owns('sun')&&!c.h('habl','nosun')&&c.care('spots','lines','pores','mark','dull','sag'),seen:[['have','sun'],['cond','out'],['outside','long','work']],
    title:'塗っていても、守れているのは表示の半分以下かもしれません',
    why:'SPFは、1cm²に2mg塗って測った値です。ふだん塗られている量を調べた研究では、その2割から5割でした。続けて2回塗ると、塗り残しが20%から9%に減った実験もあります。',
    todo:'明日の朝、人差し指と中指の長さ分を出し、2回に分けて塗る。',quit:'量を増やす前に、SPFの高いものへ買い替えること',
    days:14,look:'1本の減る速さ。',
    yes:'前より早く減っていれば｜塗る量が、測定の量に近づいた印です。このまま続けます。',no:'変わらなければ｜まだ少ないのかもしれません。白くなるなら、伸びのよいものに替えます。',
    papers:['spf','twice'],pages:['apply']},
  {id:'way-filter',act:'sun',of:'way',w:8.6,when:c=>c.h('screen','itch')&&!c.h('itchy','both'),seen:[['screen','itch'],['itchy'],['sting','often','some']],
    title:'合わないのは日焼け止めではなく、その“種類”かもしれません',
    why:'603人が7か月、毎日塗った試験では、約5人に1人に肌トラブルが出ました。ただし、防止成分の入っていないクリームの組でも起きています。防止成分のほかに、香料や土台も理由になります。日焼け止めを全部あきらめる前に、1つずつ確かめられます。',
    todo:c=>(c.owns('sun')?'荒れたのが今の1本なら、塗るのを休む。替えるときは、':'')+(c.h('itchy','free')?'「無香料」で「アルコールフリー」のもの':'「紫外線吸収剤不使用」で「無香料」のもの')+'を1つ選び、ひじの内側に10円玉ほど、朝と夜、7〜10日。何も出なければ、顔に使う。',quit:'荒れた1本を、我慢して塗り続けること',
    days:10,look:'塗った所に、赤み・かゆみ・ブツブツが出ていないか。',
    yes:'何も出なければ｜顔に使います。はじめの1週間は、頬の片側だけで比べます。',no:'出たなら｜その1本はやめて、商品名を登録しておきます。くり返すときは、皮膚科で調べる番です。',
    papers:['suntrial','filterrev'],pages:['test','jpfilter','uvenv']},
  {id:'way-photo',act:'clinic',of:'way',w:8.8,doctor:true,when:c=>c.h('itchy','both'),seen:[['screen','itch'],['itchy','both'],['cond','patch']],
    title:'日焼け止めは、次を当てにいくより、調べるほうが早道です',
    why:'種類を替えても荒れたなら、吸収剤だけの話ではなさそうです。光によるかぶれが疑われた1,031人に、成分を貼って光をあてた調査では、200人で反応する成分が見つかりました。避ける名前が分かれば、選べるものは増えます。',
    todo:'荒れた日焼け止めを、2本とも捨てずに取っておく。皮膚科に持って行き、「何に反応したかを調べたい」と伝える。',quit:'3本目、4本目を、顔で試すこと',
    days:28,look:'避ける成分の名前が、分かったか。',
    yes:'分かったら｜その名前を「合わない成分」に登録します。買う前チェックが知らせます。',no:'まだなら｜帽子・日傘・日陰で過ごしながら、受診の日を決めます。',
    papers:['photopatch','filterrev'],pages:['jpfilter','jprash']},
  {id:'way-spf',act:'sun',of:'way',w:6.6,when:c=>c.h('spf','high')&&c.h('outside','in','walk')&&!c.h('tan','burn')&&!c.h('area','south'),seen:[['spf','high'],['outside','in','walk']],
    title:'毎日の買い物に、SPF50+は余っているかもしれません',
    why:'SPFは、1cm²に2mg塗って測った値です。ふだん塗られている量は、その2割から5割でした。高い数値を少なく塗るより、軽いものを2回塗るほうが、表示の値に近づきます。環境省の案内でも、買い物くらいの外出なら、それほど高い数値はいらないとされています。',
    todo:'今の1本は、2回に分けて塗って使い切る。日差しの弱い時期が来たら、軽い1本に替える。下げるのはSPFで、PAの＋は減らしすぎない。',quit:'SPFの高さを理由に、塗る量や塗り直しを減らすこと',
    days:28,look:'28日のうち、2回塗れた日は何日か。',
    yes:'25日以上なら｜軽い1本に替えても、続けられる見込みです。',no:'届かなければ｜塗り心地が重いのかもしれません。数値より先に、質感を軽くします。',
    papers:['spf','twocoat','sunoff'],pages:['uvenv','jpsun']},
  {id:'way-sleep',act:'still',of:'way',w:6.4,when:c=>c.h('trig','stress')&&!acne(c)&&!c.care('dull','eyes'),seen:[['trig','stress']],
    title:'手入れを足すより、寝る時間のほうが先かもしれません',
    why:'60人の調査では、よく眠れている人のほうが、傷めた肌を守る力の回復が30%高い結果でした。寝不足やストレスで悪くなるなら、化粧品だけで埋めるのは難しいのかもしれません。',
    todo:'2週間、寝た時間と、起きたときの肌の調子を、並べてメモする。',quit:'寝不足の日に、美容液を足して取り返そうとすること',
    days:14,look:'短い日の翌朝に、調子が落ちていないか。',
    yes:'重なっていれば｜寝不足が関わっているのかもしれません。先に、寝る時間から変えて比べます。',no:'関係がなければ｜化粧品のほうを見直します。',
    papers:['sleepskin','stress'],pages:[]},
  {id:'way-price',act:'still',turn:'替えたあとに乾くなら｜値段ではなく、濃さを1段上げて比べます。塗るのは、頬からにします。',of:'way',w:6.3,when:c=>c.h('cost','high'),seen:[['cost','high']],
    title:'高いものほど良い、という差は見つかっていません',
    why:'湿疹のある約6,600人の試験をまとめた報告では、どの保湿剤が優れているかの確かな差は見つかりませんでした。セラミド入りと比較用のクリームを比べた試験でも、はっきりした差は出ていません。',
    todo:'次の1本は、値段より「切らさず使える量か」で選ぶ。浮いた分は、日焼け止めに回す。',quit:'値段の高さで、効き目を期待すること',
    days:30,look:'朝と夜、切らさず続けられたか。',
    yes:'続いたら｜それが、合うものの第一候補です。',no:'続かなければ｜香り・ベタつき・手間のどれが理由かを、控えておきます。次に選ぶときの手がかりです。',
    papers:['emollient','ceramide','pricerange'],pages:[]},
  {id:'way-side',act:'still',of:'way',w:6.25,when:c=>c.care('base')&&!c.h('care','other')&&(c.lacks('cream')||c.lacks('sun')||!c.known('have')),seen:[['past','one','many','lost'],['sting'],['goal','find']],
    turn:'水ぶくれ、強い腫れ、息苦しさが出たら｜その場で洗い流して、待たずに医療機関へ。',
    title:'足すものは、はじめの3日だけ“頬の片側”から始めると、戻しやすくなります',
    why:'合わない化粧品は、塗ってすぐではなく、何日かたってから赤くなることがあります。米国皮膚科学会も、新しいものは、狭い所で7〜10日試してから使うようすすめています。はじめから顔全体に塗ると、合わなかったときに、全部が荒れます。',
    todo:'保湿剤と日焼け止めは、はじめの3日は頬の片側だけに。何も出なければ、4日目から顔全体へ。洗顔料は、そのまま使ってよい。',quit:'新しいものを、同じ日に2つ始めること',
    days:14,look:'塗った側だけ、赤い、かゆい、ブツブツが出ていないか。',
    yes:'左右で差がなければ｜そのまま使い続けて、次の1つへ進めます。',no:'塗った側だけ出たら｜その1つを休みます。名前を「合わなかったもの」に登録しておくと、次に選ぶときに避けられます。',
    papers:[],pages:['test']},
  {id:'way-half',act:'still',turn:'片側だけ荒れたら｜その1つをやめて、反対側と同じケアに戻します。別のものは重ねません。',of:'way',w:c=>c.h('goal','find')||c.h('tried','swap')||c.h('habw','hop')||c.h('past','one','many','lost')?6.2:2,when:()=>true,seen:[['goal','find'],['tried','swap'],['habw','hop'],['past','one','many','lost']],
    title:'合うかどうかは、顔の片側だけで試すと早く分かります',
    why:'季節や体調の影響は、顔の左右に同じようにかかります。片側だけに使えば、その分を差し引いて比べられます。レチノールやナイアシンアミドの試験でも使われている方法です。',
    todo:'次に試すものは2週間、顔の右半分だけ。左は今までどおりにする。',quit:'2つを、同時に始めること',
    days:14,look:'左右の差。朝、同じ鏡で比べます。',
    yes:'右が良ければ｜両側に広げます。',no:'差がなければ｜今の肌には、なくてもよい1本かもしれません。悪くなったら、すぐにやめます。',
    papers:['niacin','retinol8','placebo'],pages:[]},
  // ---- Only after a check: the next thing to try, and the end of what a cosmetic can settle.
  {id:'dry-rich',after:true,rich:true,act:'moist',buy:'保湿剤',of:'dry',w:0,when:()=>false,step:c=>!c.tried('dry-age')&&!c.tried('dry-season'),at:c=>cheeky(c)?'C':'F',seen:[['dryT'],['have','cream'],['tex']],
    title:'次に替えるのは、量でも回数でもなく、“濃さ”です',
    why:'米国皮膚科学会は、乾く肌には、乳液よりもクリームや軟膏をすすめています。一方で、湿疹のある人の試験77件をまとめた研究では、どの保湿剤が優れているか、信頼できる差は見つかっていません。変えるのは値段ではなく、濃さだけです。',
    todo:c=>'2週間、'+(cheeky(c)?dryAt(c)+'だけ、':'')+'保湿剤を1段濃いものにする。ジェルや乳液なら、クリームへ。もうクリームなら、乾く所にだけ、夜にもう1回重ねる'+(c.care('acne')||c.h('poor','vase')?'。':'か、ワセリンを薄くのせる。')+(c.care('acne')?'選ぶのは「ノンコメドジェニック」と書かれたもの。':'')+(cheeky(c)?'額と鼻は変えない。':''),
    quit:'化粧水や美容液を、もう1本足すこと',days:14,look:tight,
    yes:'つっぱりが軽くなったら｜足りなかったのは、濃さだったようです。暑い季節になったら、軽いものに戻して比べます。',
    no:c=>'変わらなければ｜濃さでもなさそうです。'+(soaped(c)||c.tried('dry-cleanser')?'手入れを続けても乾くなら、皮膚科で確かめる番です。':'次は、頬の洗い方を見直します。'+cheeks(c)),
    papers:['emollient'],pages:['dry']},
  {id:'dry-end',after:true,act:'clinic',of:'dry',w:0,last:true,doctor:true,when:()=>false,step:true,seen:[['since','half','year'],['dryT']],
    title:'手入れを続けても乾くなら、皮膚科で確かめる番です',
    why:c=>sofar(c)+'米国皮膚科学会は、手入れをしても乾きが続くときは、皮膚科で確かめるようすすめています。乾いているように見えても、別の手当てが要る状態のことがあるからです。',
    todo:c=>booking(c),quit:NOMORE,days:30,look:'受診できたか。',yes:VISITED,no:NOTYET,
    papers:[],pages:['dry']},
  {id:'shine-nia',after:true,act:'nia',at:'T',dial:{T:{moist:2}},of:'shine',w:0,when:()=>false,step:c=>c.may('ナイアシンアミド'),seen:[['shineT'],['oil']],
    title:'次は、落とすのではなく、“出る量”のほうを確かめます',
    why:'洗い方や塗る場所を変えても残るなら、落とし残しではなく、出る量のほうかもしれません。ナイアシンアミド2%の試験では、日本人100人で、4週間後に皮脂の出る速さが下がっていました。見た目のテカリを直接調べた試験ではないので、4週間だけ確かめます。',
    todo:'4週間、ナイアシンアミドの入った軽い保湿剤を、額と鼻にだけ、朝と夜に薄く塗る。頬は、今のまま変えない。',quit:'皮脂を取る化粧水と、昼の洗顔',
    days:28,look:'15時に、額と鼻へティッシュを5秒。透け方を、今日と比べます。',
    yes:'透け方が減ったら｜額と鼻だけ、その1本を続けます。ほかは足しません。',no:'変わらなければ｜その成分は見送りです。昼に押さえるケアを決めて、2週間比べます。',
    papers:['sebum','oilydry'],pages:['oil']},
  {id:'shine-hold',after:true,act:'press',of:'shine',w:0,when:()=>false,step:true,seen:[['shineT'],['oil']],
    title:'減らすのではなく、“昼の1分”を決める番です',
    why:'3人の額を24時間測った研究では、肌にたまっていた皮脂は、1時間に出る量の約8.5倍でした。洗って追いかけるより、たまった分を、昼に決まった1回で押さえるほうが、合っているのかもしれません。',
    todo:'2週間、昼の同じ時刻に1回、額・鼻・鼻のわきへ、ティッシュかあぶらとり紙を5秒ずつあてる。こすらない。洗顔は、朝と夜の2回のまま。',quit:'テカリのための化粧品を、もう1本足すこと',
    days:14,look:'押さえてから、また気になるまでの時間。',
    yes:'3時間もてば｜この1分を続けます。テカリのために、買い足すものはありません。',no:'すぐ戻るなら｜出る量は、持ち前に近いのかもしれません。気になるなら、皮膚科で相談できます。',
    papers:['reservoir'],pages:['oil']},
  {id:'shine-end',after:true,act:'clinic',of:'shine',w:0,last:true,doctor:true,when:()=>false,step:true,seen:[['shineT'],['since','half','year']],
    title:'テカリに、化粧品をもう1本足すのは、ここまでにします',
    why:c=>sofar(c)+'もともとの差は大きく、自分を脂性と答えた人の皮脂は、乾燥と答えた人の1.6〜2.1倍でした（女性62人）。化粧品だけで埋めるのは、難しいのかもしれません。米国皮膚科学会は、皮脂の量が気になるときは、皮膚科で相談できると案内しています。昼に押さえながら付き合う、という選び方もあります。',
    todo:c=>booking(c),quit:NOMORE,days:30,look:'相談するかどうかを、決められたか。',yes:VISITED,no:NOTYET,
    papers:['oilydry'],pages:['oil']},
  {id:'pores-acid',after:true,act:'acid',at:'T',buy:'洗顔料',of:'pores',w:0,when:()=>false,step:c=>c.can('サリチル酸')&&!cheekOnly(c)&&!c.h('poresT','droop'),seen:[['poresT'],['oil'],['back','moist','gentle']],
    title:'場所を分けても残るなら、次は“詰まり”そのものです',
    why:'角栓は、毛穴にたまった皮脂と古い角質です。34人が朝と夜に洗った4週間の試験では、角栓のある頬の毛穴が小さくなったのは、角栓をほぐす成分を入れた洗顔料の組だけでした。鼻の結果は書かれておらず、日本の化粧品のサリチル酸は0.2%までと薄めなので、4週間で見切りをつけます。',
    todo:'4週間、額と鼻だけ、夜の洗顔料を、サリチル酸の入ったものに替える。頬は、今の洗い方のまま。鼻パックと押し出しは休む。',quit:'毛穴パック、スクラブ、指での押し出し',
    days:28,look:'朝、洗う前の鼻のざらつき。指の腹でそっと触って、今日と比べます。',
    yes:'ざらつきが減ったら｜その洗顔料を、額と鼻だけで続けます。',no:'変わらなければ｜取り除くものではなく、もともとの毛穴の姿かもしれません。追いかけるのは、いったんやめてよさそうです。',
    papers:['plugwash','filament'],pages:['pores']},
  {id:'pores-calm',act:'still',of:'pores',w:5,when:c=>c.h('age','u15','teen')&&c.h('oil','little')&&!c.h('feel','oily')&&c.h('poresT','open','droop'),step:true,seen:[['poresT'],['oil','little'],['habw','pack'],['age','u15','teen']],
    title:c=>c.h('poresT','plug')?'その黒い点は、無くすものではなく、付き合うものかもしれません':'その毛穴は、直すものではなく、もともとの姿かもしれません',
    why:c=>sofar(c)+(c.h('poresT','plug')?'鼻の毛穴にたまった皮脂と古い角質は、健康な人の鼻にも普通に見られます。':'毛穴の大きさには、性別や年齢のように、化粧品では変えられないものも関わっていました（60人の調査）。'+(scant(c)?'あぶらがあまり出ない肌では、皮脂を取るケアの出番も少なめです。':''))+'鏡に顔を近づけたときだけ気になるなら、人から見えている姿とは、違うのかもしれません（ここは見立てです）。',
    todo:'30日、鼻と頬は、いつもの洗顔だけにする。鏡は、腕を伸ばした距離で見る。',quit:'毛穴パック、押し出し、拡大鏡で探すこと',
    days:30,look:'腕を伸ばした距離の鏡で、まだ気になるか。',
    yes:'気にならなければ｜この付き合い方を続けます。毛穴のために、足すものはありません。',no:c=>'まだ気になるなら｜'+(young(c)?'点が増える、赤くふくらむ、押すと痛いなら、ニキビの始まりかもしれません。悩みに「ニキビ・吹き出物」を足して、答え直してください。':'化粧品で追いかけるのは、ここまでにします。何ができるかを、皮膚科で聞けます。'),
    papers:['filament','poresize'],pages:['pores'],cite:{filament:c=>c.h('poresT','plug'),poresize:c=>!c.h('poresT','plug')}},
  {id:'pores-end',after:true,act:'clinic',of:'pores',w:0,last:true,doctor:true,when:()=>false,step:true,seen:[['poresT'],['since','half','year']],
    title:'毛穴を小さくする化粧品探しは、ここまでにします',
    why:c=>sofar(c)+'毛穴の目立ちには、皮脂、まわりの弾力、毛の根もとの大きさが関わるとまとめられていて、最後の1つは、塗るものでは動かせません。米国皮膚科学会が挙げる皮膚科での方法は、角質のケアや、肌を引き締める施術です。このまま付き合う、という選び方もあります。',
    todo:c=>booking(c)+'施術をすすめられたら、回数、間隔、費用を聞いてから決める。',quit:NOMORE,days:30,look:'相談するかどうかを、決められたか。',yes:VISITED,no:NOTYET,
    papers:['porereview'],pages:['pores']},
  {id:'acne-end',after:true,act:'clinic',of:'acne',w:0,last:true,doctor:true,when:()=>false,step:true,seen:[['since','half','year'],['acneT'],['tried','otc','more','swap']],
    title:c=>dosed(c)?'8週間の記録は、薬を見直す材料になります':c.h('acneN','n6','n21')&&c.past.filter(x=>x.of==='acne'&&x.live).length<2?'赤いニキビが6個以上なら、化粧品で粘るより、治療を先に聞く番です':'洗うもの、塗るものでできることは、ここまで。次は、治療の番です',
    why:c=>dosed(c)?'59の試験をまとめた研究では、最も早く効くとされた配合剤でも、最大の効果の半分に届くまで約5週間かかりました。8週間続けて数が下がらないなら、早すぎる見切りではありません。':sofar(c)+'英国の公的医療NHSは、自分で手当てしても良くならないニキビ、数の多いニキビ、跡になるニキビを、受診の目安に挙げています。跡のなりやすさには、重さだけでなく、続いた期間も関わっていました。',
    todo:c=>dosed(c)?'次の診察を待たずに、病院へ電話で聞く。「8週間続けて、数が下がらない」と、数の記録を見せる。それまで、今の薬は続ける。':booking(c),quit:c=>dosed(c)?'自己判断でやめることと、市販の薬を重ねること':NOMORE,days:14,look:c=>dosed(c)?'薬のことを、聞けたか。':'皮膚科に行けたか。',yes:VISITED,no:NOTYET,
    papers:['acnetime','scarrisk'],pages:['nhsacne']},
  {id:'spots-end',after:true,act:'clinic',of:'spots',w:0,last:true,doctor:true,hold:['薬用の化粧水・クリーム'],when:()=>false,step:true,seen:[['spotsT'],['since','half','year']],
    title:'塗り足すより先に、“種類”を見分けてもらう番です',
    why:c=>(c.past.some(x=>x.live&&x.r==='same'&&['spots-clear','spots-freckle'].includes(x.id))?'増やさない手入れは、できています。薄くするほうは、化粧品ではなく、治療を選ぶ番です。':sofar(c))+'シミに見えるものには種類があり、合う治療が違います。左右に広がる肝斑という種類では、レーザーや光の治療は、塗り薬と同じか、それより劣り、好ましくない反応が多めとまとめられています（113の研究）。先に見分けてもらうほうが、遠回りになりません。',
    todo:c=>booking(c)+'光やレーザーの予約は、種類が分かってから。毎朝の日焼け止めは続ける。',quit:NOMORE,days:30,look:'種類を、聞けたか。',yes:VISITED,no:NOTYET,
    papers:['types15','melasmalaser'],pages:['fade']},
  {id:'mark-end',after:true,act:'clinic',of:'mark',w:0,last:true,doctor:true,hold:['薬用の化粧水・クリーム'],when:()=>false,step:true,seen:[['markT'],['since','half','year']],
    title:'跡は、化粧品を替えるより、治療の順番を聞く番です',
    why:c=>sofar(c)+'跡の色は、薄くなるまで6〜12か月、深いものは年単位とされます。変わらないのは、ケアの失敗とは限りません。待つのがつらいとき、へこみや盛り上がりがあるときは、皮膚科に塗り薬や光の治療があります。どれを先に選ぶとよいかは、研究でもまだ決まっていません。',
    todo:c=>booking(c)+'聞くのは、方法、回数、休む日数、茶色くなる心配の4つ。毎朝の日焼け止めは続ける。',quit:NOMORE,days:30,look:'治療の順番を、聞けたか。',yes:VISITED,no:NOTYET,
    papers:['redmark2','scarcare'],pages:['aadscar','fade']},
  {id:'dull-end',after:true,act:'clinic',of:'dull',w:0,last:true,doctor:true,when:()=>false,step:true,seen:[['dullT'],['since','half','year']],
    title:'明るさを足すより、くすみの“もと”を見てもらう番です',
    why:c=>sofar(c)+'くすみの強さに最も関わっていたのは、メラニンと黄みでした（日本人女性50人）。どちらも、洗って落とせるものではありません。米国皮膚科学会は、見た目の変化が気になるときは、皮膚科で相談できると案内しています。このまま付き合う、という選び方もあります。',
    todo:c=>booking(c)+'毎朝の日焼け止めは続ける。',quit:NOMORE,days:30,look:'相談するかどうかを、決められたか。',yes:VISITED,no:NOTYET,
    papers:['dullness'],pages:['aging']},
  {id:'eyes-vitc',after:true,act:'still',at:'',turn:'しみる、赤くなるなら｜その日でやめます。目の下は、保湿と日焼け止めだけに戻します。',of:'eyes',w:0,when:()=>false,step:c=>c.may('アスコルビン酸'),seen:[['eyesT','brown'],['eyesR','itch','makeup']],
    title:'色のクマに、“1つだけ”足して確かめる番です',
    why:'茶色と青みの混ざったクマの24人が、ビタミンC・A・Eを合わせたものを顔の片側に8週間塗った試験では、塗った側の明るさとメラニンの測定値が良くなっていました。3つを合わせた結果なので、ビタミンCだけで同じになるとは限りません。だから、片側だけで確かめます。',
    todo:'8週間、ビタミンCの入ったものを、右の目の下にだけ、夜に少量塗る。目のキワには塗らない。左は、今までどおり。',quit:'クマ用のものを、同時に2つ使うこと',
    days:56,look:'同じ光の写真で、右と左の目の下の色。',
    yes:'右が明るければ｜両側に広げます。足すのは、その1つだけです。',no:'差がなければ｜目の下の色に、塗るもので届くのは、ここまでのようです。皮膚科で、色の治療を相談できます。',
    papers:['circlecream'],pages:[]},
  {id:'eyes-end',after:true,act:'clinic',of:'eyes',w:0,last:true,doctor:true,when:()=>false,step:true,seen:[['eyesT'],['since','half','year']],
    title:c=>c.past.some(x=>x.live&&x.id==='eyes-any')?'見分けにくいクマは、“どの種類か”を聞く番です':'塗って変わらないクマは、“どの治療か”を聞く番です',
    why:c=>sofar(c)+'39の研究をまとめた報告では、くぼみの影には注入、皮膚のたるみには手術、茶色いクマには塗り薬やピーリングが向くと分けられていました。質の高い研究は少ないので、急いで決める必要はありません。メイクで補いながら付き合う、という選び方もあります。',
    todo:c=>booking(c)+'聞くのは、自分のクマの種類、できること、休む日数、費用の4つ。',quit:NOMORE,days:30,look:'相談するかどうかを、決められたか。',yes:VISITED,no:NOTYET,
    papers:['circlecare'],pages:[]},
  {id:'eyes-clinic',after:true,body:true,act:'clinic',of:'eyes',w:0,last:true,doctor:true,when:()=>false,step:true,seen:[['eyesR','itch'],['trig','season']],
    title:'クマより先に、“かゆみの理由”を眼科で確かめる番です',
    why:'冷やしても、こすらずにいられないかゆみには、花粉や、目に入るものへの反応が関わることがあります。英国の公的医療NHSも、目のかゆみと充血が続くときの相談先を案内しています。目のまわりの色が濃い200人の調査では、約3人に1人が、目をよくこすっていました。先に止めたいのは、かゆみのほうです。',
    todo:c=>'眼科を予約する。'+carry(c)+'「目もとがかゆくて、こすってしまう」と、そのまま伝える。それまでは、冷たい布をあてて、こすらない。',quit:'かゆいまま、目もとに新しいものを塗ること',days:14,look:'眼科に行けたか。',
    yes:'かゆみが引いたら｜ここで初めて、クマの色を見直します。',no:NOTYET,
    papers:['circlerub'],pages:['nhsitch']},
  {id:'lines-end',after:true,act:'clinic',of:'lines',w:0,last:true,doctor:true,when:()=>false,step:true,seen:[['linesT'],['since','half','year']],
    title:c=>c.h('linesT','deep')?'深い線を変えたいなら、化粧品の棚ではなく、相談の場です':'化粧品で小ジワに届く範囲は、ここまでのようです',
    why:c=>c.h('linesT','deep')?'米国皮膚科学会がシワへの方法として挙げているのは、注射や、ふくらみを足す注入です。望む結果になりそうかは、皮膚科医が見て判断できるとしています。毎日の日焼け止めと保湿は、これからの線を深くしないために続けます。このまま付き合う、という選び方もあります。':sofar(c)+'米国皮膚科学会は、見た目の変化が気になるときは、皮膚科で相談できると案内しています。毎日の日焼け止めには、これからの進みを抑えた試験があるので、そこだけは続ける価値があります。このまま付き合う、という選び方もあります。',
    todo:c=>booking(c)+'毎朝の日焼け止めは続ける。施術をすすめられたら、何回で、いくらで、どのくらい持つかを聞く。',quit:NOMORE,days:30,look:'相談するかどうかを、決められたか。',yes:VISITED,no:NOTYET,
    papers:['sunscreen'],pages:['aging','aadwrinkle'],cite:{aadwrinkle:c=>c.h('linesT','deep')}},
  {id:'sag-end',after:true,act:'clinic',of:'sag',w:0,last:true,doctor:true,when:()=>false,step:true,seen:[['sagT'],['since','half','year']],
    title:'形の悩みは、“塗るもの”ではなく“聞くこと”を選ぶ番です',
    why:c=>sofar(c)+'米国皮膚科学会は、クリームで持ち上げることはできないと案内しています。方法を探すなら、化粧品の棚ではなく、相談の場です。形が変わらないのは、ケアの失敗ではありません。このまま付き合う、という選び方もあります。',
    todo:c=>booking(c)+'聞くのは、何を、何回、いくらで、どのくらい持つか。その日には決めない。',quit:NOMORE,days:30,look:'相談するかどうかを、決められたか。',yes:VISITED,no:NOTYET,
    papers:[],pages:['sagging']},
  {id:'sag-clinic',after:true,body:true,act:'clinic',of:'sag',w:0,last:true,doctor:true,when:()=>false,step:true,seen:[['sagT','puff']],
    title:'昼にも引かないむくみは、化粧品ではなく、内科で確かめます',
    why:'朝のむくみは、昼のあいだに引いていくのがふつうの動きと考えられています。昼になっても引かない、日ごとに増えるなら、体のほうの理由かもしれません。英国の公的医療NHSも、続くむくみは受診して確かめるよう案内しています。',
    todo:c=>'内科を予約する。'+carry(c)+'朝と昼の写真を見せて、「昼になっても引かない」と伝える。息苦しい、胸が痛いときは、すぐに119番へ電話する。',quit:'むくみを流すための、マッサージや美顔器',days:7,look:'内科に行けたか。',
    yes:'受診できたら｜聞いた理由と、言われたことを控えておきます。むくみのために、化粧品は足しません。',no:'息苦しい、胸が痛いなら｜予約を待たずに、119番へ電話してください。',
    papers:['fluid'],pages:['nhsswell']},
  {id:'red-end',after:true,act:'clinic',of:'red',w:0,last:true,doctor:true,when:()=>false,step:true,seen:[['redT'],['redW'],['since','half','year']],
    title:'その赤みの理由は、化粧品の外にあるのかもしれません',
    why:c=>sofar(c)+'米国皮膚科学会は、顔の赤みの理由を10通り挙げ、2週間を超えて続くなら皮膚科で確かめるようすすめています。手当ての選択肢がある赤みも含まれるので、我慢して付き合う前に、一度見てもらう価値があります。',
    todo:c=>booking(c)+'赤くなる場面のメモと、同じ光の写真も見せる。',quit:'赤みを消すための化粧品を、買い足すこと',days:14,look:'皮膚科に行けたか。',yes:VISITED,no:NOTYET,
    papers:['flush'],pages:['redness']},
  {id:'base-end',after:true,act:'still',at:'',of:'base',w:0,when:()=>false,step:true,seen:[['time','short'],['goal'],['have']],
    turn:'赤み、かゆみが出たら｜その日でやめて、「最初から答え直す」で、いまの症状を選んでください。',
    title:'続かないなら、そろえるのをやめて、“1つだけ”にする番です',
    why:'日焼け止めを毎日塗った組と、気が向いたときだけの組を比べた試験では、4年半で、肌の老化の進みに差が出ていました。大事なのは、そろえた数より、続けた回数のほうなのかもしれません。3つを飛び飛びに使うより、1つを切らさないほうが、いまの暮らしには合うのかもしれません。',
    todo:c=>'30日、1つだけ続ける。'+(soon(c)?'朝の日焼け止めを、玄関か、歯ブラシの隣に置く。':'夜の洗顔料を、歯ブラシの隣に置く。')+'ほかは、思い出した日だけでよい。',quit:'続かなかったものを、別の商品に買い替えること',
    days:30,look:'30日のうち、何日できたか。',
    yes:'20日以上できたら｜その1つは、習慣になりそうです。次の1つは、そのあとで足します。',no:'20日に届かなければ｜困っていない肌なら、いまは無理に続けなくてもかまいません。気になることが出てきたら、選び直してください。',
    papers:['sunscreen'],pages:[]},
  {id:'base-seen',after:true,act:'clinic',of:'base',w:0,last:true,doctor:true,when:()=>false,step:true,seen:['一覧の悩みには、近いものがない',['since','half','year']],
    title:'2週間の記録があれば、名前が分からないままでも、皮膚科で相談できます',
    why:'続いているのに名前が分からないなら、化粧品で当てにいくより、見てもらうほうが早そうです。聞きたいことを先に書いた一覧があると、診察で質問しやすくなった、という16の論文のまとめもあります（がんの診察での結果です）。',
    todo:c=>visit4(c)+family(c)+'3つを書いた記録と写真、「伝える」のシートを、そのまま見せる。',quit:'名前の分からないまま、化粧品を買い足すこと',days:30,look:'受診できたか。',yes:VISITED,no:NOTYET,
    papers:['asklist'],pages:[]},
  // Everything that was checked is settled: the way it is done now stays as it is.
  {id:'way-keep',after:true,act:'still',at:'',of:'way',w:0,when:()=>false,step:true,seen:[],
    title:c=>last4(c,'次の1本より、“何も変えない30日”を試す番です','治療のあいだは、化粧品を“変えない”ほうが、薬の働きを見分けやすくなります','いまのやり方が、合っている見込みです',told(c,0,'先に確かめることは、済みました')),
    why:c=>last4(c,'確かめた範囲では、はっきりした違いが出ていません。同じ向きのものを買い足しても、違いは出にくそうです。',
      '治療と同じころに化粧品も替えると、良くなっても荒れても、どちらの影響か分からなくなります。',
      '気になっていたことの答え合わせが、ひととおり済みました。ここで何かを足すと、合っているものまで分からなくなります。',told(c,1,(visited(c)?'受診は済んだので、化粧品は、あわてて足さなくてよくなりました。':'確かめた範囲では、化粧品を足したほうがよい理由は、見当たりません。')+'ここで何かを足すと、次に荒れたとき、理由が分からなくなります。'))+'次に変わるのは、季節です。中国の178人の額を測った研究では、皮脂と水分は春と夏に多く、水分の逃げやすさは秋と冬に高くなっていました。',
    todo:c=>last4(c,'今のケアを、このまま30日続ける。','薬は、言われたとおりに続ける。化粧品は、このまま30日変えない。','今のケアを、このまま30日続ける。',told(c,2,'')+'今のケアは、このまま30日続ける。')+'「使うもの」にないものは、足さない。',
    quit:c=>last4(c,'あてのないまま、もう1本足すこと','自己判断で薬をやめることと、もう1本足すこと','落ち着いている肌に、もう1本足すこと','同じ悩みのために、化粧品を買い足すこと'),
    days:30,look:c=>last4(c,'前より気になっていないか。','今の化粧品を続けてよいか、次の診察で聞けたか。','良くなったことが、どれも続いているか。','前より気になっていないか。'),
    yes:c=>last4(c,'前と同じなら｜'+SEASON,'聞けたら｜医師の指示を優先します。ここに書いてあることと違うときは、指示に合わせてください。','どれも続いていれば｜'+SEASON,'前と同じなら｜'+SEASON),
    no:c=>last4(c,'前より気になるなら｜'+(left(c)?'「やっぱり相談する」を選んでください。試したことと日数は、「伝える」のシートに入っています。':'「また気になってきた」を選んでください。その悩みの、次の一手が出ます。'),'赤み、かゆみ、痛みが出たら｜薬は自己判断でやめずに、出した病院へ電話で聞いてください。','戻ってきたなら｜'+BACK,'前より気になるなら｜'+BACK),
    papers:['season'],pages:[]}
  ]

  const value=(x,c)=>typeof x==='function'?x(c):x
  // ---- The day of the check.
  // did: what was done, as a plain fact. step: when a rule may follow another one although
  // its own answers are missing. mid: a third thing to say, "label｜what follows".
  // aye and nay: what yes and no lead to when it is not good or no: fix (a question is
  // answered again), skip (the days begin anew), pass (on to the next), off (settled), turn.
  // go: it helped, and the concern still goes on. say: the labels, where the text is not enough.
  // lost: what follows for those who looked and cannot tell. miss: how they say so, "label｜what follows".
  // whole: yes and no say already on how many days it was done.
  const look=c=>({plug:['pores-plug'],open:[scant(c)&&!young(c)?'pores-droop':'pores-open'],droop:[droop(c)?'pores-droop':'pores-open']})[list(c.a.poresT)[0]]||(c.known('poresT')?['pores-open']:['pores-any'])
  const smoke={did:'禁煙に取り組んだ',nay:'pass',go:true},washed=['acne-foam','acne-swap','acne-white','acne-base'],touched=['acne-touch','acne-hair',...washed]
  const tired=c=>c.h('dullT','tired')||c.h('trig','stress')||c.h('habl','sleep')
  const day={
    'dry-bare':{did:'保湿剤を、毎日塗った',next:['dry-cleanser','dry-age','dry-rich']},
    'dry-turn':{next:['dry-age','dry-rich','end']},
    'dry-strip':{next:['dry-age','dry-rich','end']},
    'dry-flake-oil':{did:'保湿剤を1つに決めて、朝と夜に塗った',next:['end']},
    'dry-seal':{did:c=>both(c)?'泡を短くして、最後にクリームを重ねた':'化粧水のあとに、クリームを重ねた',next:['dry-strip','dry-cleanser','dry-age','dry-rich']},
    'dry-air':{did:'部屋の湿度を上げて、保湿剤を濃くした',next:['dry-strip','dry-cleanser','dry-amount']},
    'dry-zone':{did:'頬に、保湿剤を重ねた',next:['dry-cleanser','dry-age','dry-rich']},
    'dry-nose':{did:'鼻をかむ紙を替えて、小鼻のまわりを守った',next:['end']},'dry-preg':{did:'品数を増やさず、夜だけ保湿剤を重ねた',next:['dry-cleanser','dry-rich','end']},
    'dry-season':{did:c=>c.cold?'寒い時期だけ、頬の保湿剤を濃くした':'暖かい時期だけ、保湿剤を軽くした',next:['dry-cleanser','dry-amount','end']},
    'dry-cleanser':{step:c=>!c.h('foam','rare'),next:c=>c.for==='shine'?['shine-nia','shine-hold']:['dry-age','dry-rich','end']},
    'dry-amount':{did:'保湿剤の量を増やした',step:true,next:['dry-age','dry-rich','end']},
    'dry-age':{did:'最後に、油分のあるクリームを塗った',next:['dry-cleanser','end']},
    'dry-flake':{did:'粉をふく所に、ワセリンかクリームを重ねた',next:['end']},
    'dry-any':{did:'乾く時間を、1日見た',aye:'fix',fix:'dryT',next:['dry-amount'],lost:['dry-amount']},
    'dry-rich':{did:'保湿剤を、濃いものにした',next:['dry-cleanser','end']},
    'shine-turn':{next:c=>stiff(c)?['dry-cleanser','shine-nia','shine-hold']:['shine-nia','shine-hold']},
    'shine-foam':{next:['shine-nia','shine-hold']},
    'shine-wash':{did:'洗顔を、1日2回までにした',say:['減った','広がった'],mid:c=>'変わらない｜3回目の洗顔は、なくてもよさそうです。次は、出る量に働きかける番です。'+niaOnly(c,'ナイアシンアミドを、額と鼻だけで試します。','昼に、ティッシュで押さえるケアを決めます。'),next:['shine-nia','shine-hold']},
    'shine-season':{did:c=>c.cold?'寒い時期だけ、頬の保湿剤を濃くした':'暖かい時期だけ、保湿剤を軽くした',next:['shine-nia','shine-hold']},
    'shine-inner':{did:'頬に、保湿剤を重ねた',go:['shine-nia','shine-hold'],next:['dry-cleanser','shine-nia','shine-hold']},
    'shine-tzone':{next:['shine-nia','shine-hold']},
    'shine-all':{next:['shine-hold']},
    'shine-nia':{did:'ナイアシンアミドを、額と鼻に使った',next:['shine-hold']},
    'shine-press':{next:['end']},'shine-hold':{next:['end']},
    'shine-any':{did:'皮脂の出る所を、紙で確かめた',aye:'fix',fix:'shineT',nay:'off',next:[],lost:['shine-nia','shine-hold']},
    'pores-turn':{next:c=>slick(c)||cheekOnly(c)?['pores-open']:droop(c)?['pores-droop']:c.t.night&&!c.h('back','gentle')?['pores-foam','pores-acid','end']:['pores-acid','end']},
    'pores-foam':{step:c=>c.h('foam','night','am','rare'),next:c=>cheekOnly(c)?['pores-open']:droop(c)?['pores-droop']:c.can('サリチル酸')?['pores-acid','end']:['pores-zone','end']},
    'pores-strong':{go:look,next:look},
    'pores-rough':{next:c=>c.h('poresT','plug')?c.can('サリチル酸')?['pores-plug']:['end']:droop(c)?['pores-droop']:scant(c)?young(c)?['pores-calm']:['pores-dry']:['pores-open']},
    'pores-zone':{did:'額と鼻、頬で、洗い方と塗り方を分けた',step:true,say:['両方とも軽くなった','ざらつきは、変わらない'],next:c=>droop(c)?['pores-droop']:c.h('poresT','open')?['pores-open']:c.t.night&&!c.h('back','gentle')?['pores-foam','pores-acid','end']:['pores-acid','end']},
    'pores-dry':{did:'頬と鼻のわきに、保湿剤を重ねた',next:look},
    'pores-plug':{did:c=>c.can('サリチル酸')?'鼻パックをやめて、サリチル酸の洗顔料を使った':'鼻パックと押し出しをやめた',next:['end']},
    'pores-open':{step:c=>!scant(c),next:['pores-droop','end']},
    'pores-calm':{did:'毛穴のケアを足さずに、洗顔だけにした',nay:c=>young(c)?'off':'no',next:['end'],found:'その毛穴とは、付き合い方が決まりました｜いつもの洗顔だけにしても気にならないなら、取り除くケアも、引き締めるものも、足さなくて済みます。｜鏡は、腕を伸ばした距離で見る。'},
    'pores-droop':{step:c=>!c.h('age','u15','teen'),next:['end']},'pores-acid':{did:'額と鼻に、サリチル酸の洗顔料を使った',next:['end']},
    'pores-any':{did:'明るい所で、毛穴の見え方を確かめた',aye:'fix',nay:'fix',fix:'poresT',next:[],lost:c=>cheekOnly(c)||scant(c)?['pores-dry','pores-open','end']:['pores-zone','end']},
    'acne-deep':{go:true},'acne-scar':{go:true},'acne-many':{go:true},'acne-late':{go:true,pass:'先に、化粧品でできることを試す',next:touched},
    'acne-clinic':{did:'前の薬の名前と期間を、確かめた',kind:'look',go:true,nay:'skip',say:['分かった','まだ、調べていない'],next:[],lost:['end'],miss:'調べたが、わからない｜名前が分からなくても、相談できます。「前に塗り薬を使ったが、名前は分からない」と、そのまま伝えます。'},
    'acne-care':{did:'処方された薬を続けた',kind:'look',next:['end']},
    'acne-turn':{did:c=>c.h('back','moist')?'保湿剤を、乾く所だけにした':c.h('back','strong','peel')?'洗顔を朝と夜の2回にして、はがすケアを休んだ':'朝も夜も、洗顔料で洗った',next:['end']},
    'acne-cycle':{did:'生理の日と、新しくできた日を記録した',go:['end'],next:['end'],found:'増える時期が、読めるようになりました｜いつ増えるかが分かっていれば、その時期に化粧品を替えて、かえって荒らすことを避けられます。｜生理の前の1週間は、新しいものを始めない。印は、そのまま続ける。'},
    'acne-shave':{did:'剃り方を変えた',next:washed},'acne-foam':{next:['end']},
    'acne-swap':{did:'同じものを、替えずに使い続けた',next:['end']},'acne-hair':{did:'整髪料の油分を減らした',say:['減った','変わらない'],next:['end']},
    'acne-touch':{did:'触った回数を数えて、減らした',next:touched.slice(1)},
    'acne-bare':{did:'軽い保湿剤を、朝と夜に塗った',mid:'変わらない｜乾きは、関わっていなさそうです。洗い方を次に確かめます。',nay:'turn',next:washed},
    'acne-stress':{did:'忙しさと、新しくできた数を記録した',go:touched,next:touched,found:'増える時期が、読めるようになりました｜忙しい時期に増えると分かっていれば、その時期に化粧品を替えて、かえって荒らすことを避けられます。｜忙しい時期は、新しいものを始めない。'},
    'acne-mask':{did:'マスクの前後に、保湿剤を塗った',next:['acne-foam','acne-white','acne-base']},
    'acne-sweat':{did:'汗を、早めに流した',next:touched},'acne-white':{next:['end']},'acne-base':{next:['end']},
    'spots-change':{go:true},'spots-raised':{found:'その盛り上がりは、急いで取らなくてよいと分かりました｜心配ないと言われたなら、そのままでもかまいません。塗って平らにするものではないので、シミ用の化粧品も、足さなくて済みます。｜形や色が変わったら、もう一度見てもらう。'},'spots-scar-acne':{next:['end']},'spots-turn':{did:'美容液と、はがすケアを休んだ',go:true,next:['end']},
    'spots-sun':{go:true,nay:'skip',say:['25日以上、塗れた','25日に届かない・数えていない'],next:[]},
    'spots-both':{did:'色つきの日焼け止めに替えた',next:['end']},'spots-haze':{did:'色つきの日焼け止めに替えた',next:['end']},
    'spots-clear':{nay:'skip',mid:'増えていないが、薄くしたい｜次は、化粧品を足さずに、皮膚科で聞く番です。',next:['end']},'spots-freckle':{nay:'skip',mid:'濃くなっていないが、薄くしたい｜次は、化粧品を足さずに、皮膚科で聞く番です。',next:['end']},'spots-scar':{next:['end']},'spots-any':{did:'写真を撮って、見え方を確かめた',aye:'fix',fix:'spotsT',next:['end']},
    'lines-turn':{did:'美容液と、はがすケアを休んだ',go:true,next:['end']},'lines-smoke':smoke,
    'lines-dryday':{did:'片方の目もとだけ、ひと晩保湿した',next:['lines-always']},'lines-smile':{did:'日焼け止めを、目尻まで毎日塗った',next:['lines-always','end']},'lines-always':{step:true,next:['end']},'lines-deep':{say:['深くなっていない','変わらないので、早く変えたい'],next:['end']},
    'lines-any':{did:'片方の目元だけ、ひと晩保湿した',aye:'fix',nay:'fix',fix:'linesT',next:[],lost:['lines-always','end']},
    'mark-raise':{},'mark-dent':{},'mark-first':{did:'新しいニキビを、週1回数えた',go:true,next:['end']},
    'mark-rush':{did:'はがすケアと、拭き取りを休んだ',go:true,next:['end']},'mark-red':{next:['end']},'mark-brown':{next:['end']},
    'mark-any':{did:'横から光を当てて、跡を見た',aye:'fix',fix:'markT',next:['end']},
    'dull-pale':{body:true,go:true},'dull-rub':{did:'こする洗い方と、拭き取りを休んだ',next:c=>tired(c)?['dull-sleep','dull-sun']:['dull-sun']},
    'dull-sleep':{did:'寝る時間を、30分増やした',step:true,next:['dull-sun']},'dull-smoke':smoke,
    'dull-sun':{step:true,nay:'skip',say:['塗れて、差が縮まった','塗れない日が多かった'],mid:'塗れたが、変わらない｜日差しだけの話では、なさそうです。くすみの“もと”を、皮膚科で見てもらう番です。',next:['end']},
    'dull-dry':{did:'顔の右半分に、保湿剤を重ねた',next:['dull-sun']},'dull-any':{did:'朝と夜に、同じ光で顔を撮った',aye:'fix',nay:'fix',fix:'dullT',next:[],lost:c=>tired(c)?['dull-sleep','dull-sun','end']:['dull-sun','end']},
    'eyes-shade':{did:'上を向いて、影の動きを見た',nay:'fix',fix:'eyesT',next:[],found:'そのクマは、塗って追いかけなくてよいと分かりました｜いつ見ても、上を向くと薄くなるなら、色ではなく、形の影が主役の見込みです。クリームを替えても、影には届きにくいので、ここで買い替えを止められます。｜気になる日は、メイクで明るさを足す。変えたくなったら、美容皮膚科か形成外科で「影のクマ」と伝え、できることと費用を聞く。'},'eyes-clinic':{go:true},'eyes-itch':{did:'こすらずに、目もとを冷やした',go:true,next:['eyes-clinic']},
    'eyes-brown':{did:'目の下のキワまで、日焼け止めを塗った',next:['eyes-vitc','end']},'eyes-blue':{did:'寝る時間を、30分増やした',next:['end']},
    'eyes-vitc':{did:'ビタミンCのものを、片側だけ塗った',next:['end']},'eyes-any':{did:'正面と上向きで、目の下を見比べた',aye:'fix',nay:'pass',fix:'eyesT',next:[],lost:['end']},
    'sag-smoke':smoke,'sag-lift':{step:true,next:['end']},'sag-puff':{did:'朝と昼の顔を、写真で比べた',next:['sag-clinic'],found:'朝のむくみは、昼には引くと分かりました｜形が変わったのではなく、寝ているあいだに顔へ寄った水分が、昼までに動いていく見え方のようです。引き上げるケアも、美顔器も、足さなくて済みます。｜たるみが気になっても、朝いちばんの顔では決めない。見比べるのは、昼の同じ時刻にする。'},
    'sag-noon':{did:'昼に、片側だけ保湿した',next:['sag-lift']},'sag-any':{did:'立った顔とあおむけの顔を、見比べた',aye:'fix',nay:'fix',fix:'sagT',next:[],lost:['sag-lift','end']},
    'red-flush':{did:'赤くなった場面を記録した',go:['end'],next:['red-always','end'],found:'赤くなる場面が、分かっています｜場面が分かっていれば、赤みを消す化粧品を探すより、その場面を減らすほうが近道です。｜メモにあった場面を、1つだけ減らしてみる。'},'red-always':{did:'使う化粧品を、3つまでに減らした',step:true,next:['end']},
    'red-sun':{did:'外に出る日に、日焼け止めを塗り直した',go:true,next:['end']},'red-nose':{did:'鼻をかむ紙を替えて、小鼻のまわりを守った',next:['end']},
    'base-other':{did:'気になった日と場面を、書きとめた',aye:'fix',fix:'care',nay:'off',mid:'続いているが、まだ分からない｜書いたものと写真が、そのまま手がかりになります。皮膚科で見てもらう番です。',next:['base-seen']},'base-seen':{},
    'base-three':{did:'基本のものを、1つずつ足した',nay:'fix',fix:'now',next:['end']},'base-any':{did:'何も足さずに、写真で見比べた',nay:'fix',fix:'care',next:['end']},'base-end':{did:'1つだけを、続けた',nay:'off',whole:true,next:[]},
    'red-season':{did:'その時期に、帰ってすぐ洗い流した',next:['end']},'red-shave':{did:'剃り方を変えた',next:['end']},'red-any':{did:'赤くなった日を記録した',aye:'fix',fix:'redT',next:['end'],lost:['red-always','end'],miss:'記録したが、わからない｜きっかけが分からなくても、使うものを減らして確かめられます。'}
  }
  for(const r of rules)Object.assign(r,day[r.id])
  const byId=Object.fromEntries(rules.map(r=>[r.id,r])),closes=id=>/-(end|seen)$/.test(id)
  // What was done, where the rule itself does not say it.
  const deeds={moist:'保湿の塗り方を変えた',gentle:'洗い方をやさしくした',cheek:'朝、頬には洗顔料を使わなかった',zone:'額と鼻だけ、朝も夜も洗った',bare:'額と鼻の保湿を減らした',foam:'朝も夜も、洗顔料で洗った',acid:'サリチル酸の洗顔料を使った',med:'薬用の洗顔料を使った',
    nia:'ナイアシンアミドの保湿剤を使った',retinol:'レチノールを、夜に使った',sun:'日焼け止めを、毎日塗った',press:'昼に、皮脂を紙で押さえた',rest:'使う化粧品を減らした',clinic:'',still:''}
  // Where a kind of change lands, unless the rule says otherwise.
  const places={moist:c=>c.t.greasy?'C':'F',gentle:'F',cheek:'C',zone:'T',bare:'T',foam:'T',acid:'T',med:'F',nia:'F',retinol:'F',sun:'',press:'',rest:'F',clinic:'',still:''}
  // The answers a rule rests on, as [question, answer] pairs or plain words.
  const clues=(rule,c)=>value(rule.seen,c).flatMap(x=>typeof x==='string'?[x]:
    (x.length>1?x.slice(1):list(c.a[x[0]])).filter(v=>v!=='none'||x[0]==='have').filter(v=>c.h(x[0],v)).map(v=>[x[0],v])).slice(0,4)
  // The condition of a card, said back as something that has happened.
  const plainly=t=>t.replace(/なければ$/,'ない').replace(/しければ$/,'しい').replace(/ければ$/,'い').replace(/れば$/,'る').replace(/もてば$/,'もった').replace(/たら$/,'た').replace(/だら$/,'だ').replace(/なら$/,'')
  function words(rule,c){
    const half=k=>value(rule[k],c).split('｜'),yes=half('yes'),no=half('no'),mid=value(rule.mid,c)
    return {yes,no,mid:mid?mid.split('｜'):null,label:{good:rule.say?.[0]||plainly(yes[0]),no:rule.say?.[1]||plainly(no[0])}}
  }
  function show(rule,base,of=rule?.of){
    if(!rule)return null
    const c={...base,for:of},{yes,no,mid,label}=words(rule,c)
    const text=Object.fromEntries(['title','why','todo','quit','look'].map(k=>[k,value(rule[k],c)]))
    const act=value(rule.act,c),turn=(value(rule.turn,c)||SkinType.turn(act,c.t)).split('｜')
    // What was tried just before, and changed nothing, is the first clue.
    const tried=(rule.id!=='way-keep'?c.past.filter(x=>x.of===of&&x.live&&vain(x)):ending(c)<2?c.past.filter(x=>x.live&&vain(x)):settledOf(c.past).filter(x=>x.r==='good')).filter(x=>x.did).slice(-2).map(x=>x.did+'：'+x.label)
    const fits=k=>!rule.cite?.[k]||rule.cite[k](c)
    return {id:rule.id,of,...text,seen:[...tried,...clues(rule,c)].slice(0,4),days:rule.days,yes,no,turn,act,at:value(rule.at??places[act],c),dial:value(rule.dial,c)||null,papers:rule.papers.filter(fits),pages:rule.pages.filter(fits),
      doctor:!!value(rule.doctor,c),buy:value(rule.buy,c)||'',hold:value(rule.hold,c)||[],drop:value(rule.drop,c)||[],last:!!rule.last,light:!!value(rule.light,c),rich:!!value(rule.rich,c),tint:!!rule.tint,later:value(rule.later,c)||'',order:value(rule.order,c)||[],start:0,
      mid,label,aye:rule.aye||'good',nay:value(rule.nay,c)||'no',fix:rule.fix||'',pass:rule.pass||'',body:!!rule.body,whole:!!rule.whole,visit:act==='clinic'&&rule.kind!=='look',end:closes(rule.id),miss:rule.lost?missed(rule):null}
  }
  const missed=rule=>(rule.miss||'見たが、わからない｜わかりました。見分けられなくても、できることから進めます。').split('｜')
  const weigh=(l,c)=>l.map(r=>({r,n:value(r.w,c)+clues(r,c).length/100})).sort((x,y)=>y.n-x.n)
  // over: ids that are finished, or were tried in vain.
  const best=(of,c,over)=>weigh(rules.filter(r=>r.of===of&&!r.after&&!over?.has(r.id)&&r.when(c)),c)[0]?.r

  // The finished checks as plain facts, oldest first. Ids of a later version are left out.
  // live: since the questions were last answered from the start. Older ones say only what
  // was tried in vain. What changed nothing counts for half a year: skin and season move on.
  const DAY=864e5,noon=t=>{const d=new Date(t);return new Date(d.getFullYear(),d.getMonth(),d.getDate()).getTime()}
  function trace(checks,c,at,walked){
    return checks.filter(x=>byId[x.id]&&(['good','off','back'].includes(x.r)||at-x.at<180*DAY)).map(x=>{
      const rule=byId[x.id],cc={...c,...season(c.a,x.at-x.d*DAY),for:x.of},w=words(rule,cc)
      return {...x,live:x.at>=walked,place:value(rule.at??places[x.act],cc)||'',dial:value(rule.dial,cc)||null,go:!!rule.go,found:rule.found||'',
        did:value(rule.did,cc)||deeds[x.act]||'',label:{good:w.label.good,back:w.label.good,same:w.mid?.[0]||'はっきりしない',no:w.label.no,turn:'途中で、別の悩みが出た',pass:rule.lost?missed(rule)[0]:''}[x.r]||'',buy:value(rule.buy,cc)||'',rich:!!value(rule.rich,cc),end:closes(x.id)}
    })
  }
  // For the sheet: what was done, for how long, and what the visitor said of it. No reading.
  function results(a,{care,barred=()=>'',checks=[]}){
    if(!checks.length)return []
    const at=Math.max(...checks.map(x=>x.at))
    return trace(checks,context(a,care,barred,at),at,0).filter(x=>x.did&&x.label).map(x=>({...x,text:x.did+'（'+x.d+'日）：'+x.label+(x.r==='back'?'。のちに、また気になってきた':'')}))
  }
  // Two changes that would undo each other on the same places. A finer one may follow a wider one.
  const against=[['foam','gentle'],['foam','cheek'],['zone','gentle'],['bare','moist']],only={bare:'T',zone:'T'}
  const covers=(p,q)=>p===q||p==='F'
  const undoes=(act,place,x)=>against.some(p=>p.includes(act)&&p.includes(x.act)&&act!==x.act)&&covers(only[act]||place,only[x.act]||x.place)

  // Three checks in vain, or eight weeks of them with acne: then the next step is to ask, whatever is left to try.
  // Six or more red pimples on one side of the face: one check in vain is enough.
  const many=c=>c.h('acneN','n6','n21'),weeks=l=>l.reduce((n,x)=>n+x.d,0)
  const enough=(tried,of,c)=>tried.length>2||of==='acne'&&(weeks(tried)>=56||tried.length>0&&many(c)&&!c.h('cond','derm'))
  const asked_={dry:'手入れを続けても乾くなら、皮膚科で確かめる番です。',shine:'出る量は、持ち前に近いのかもしれません。気になるなら、皮膚科で相談できます。',pores:'もともとの毛穴の姿かもしれません。追いかけるのは、いったんやめてよさそうです。',
    acne:c=>c.h('cond','derm')?'記録を持って、薬を見直してもらう番です。':'化粧品でできることは、ここまでです。皮膚科で、塗り薬を相談します。',spots:'種類を確かめる番です。写真を持って皮膚科へ。',mark:'跡は、治療の順番を、皮膚科で聞く番です。',dull:'くすみの“もと”を、皮膚科で見てもらう番です。',
    eyes:'クマの種類と、できることを、皮膚科で聞く番です。',lines:'化粧品で届く範囲を超えている見込みです。気になるなら、皮膚科や美容皮膚科で相談を。',sag:'次は、塗るものではなく、聞くことを選ぶ番です。',red:'理由は、化粧品の外にあるのかもしれません。皮膚科で確かめる番です。'}
  function lastTry(x,c,gone){
    const all=[...c.past.filter(y=>y.of===x.of&&y.live&&vain(y)),{d:Math.max(x.days,gone-x.start)}]
    if(x.visit||x.nay!=='no'||x.id==='pores-calm'||!enough(all,x.of,c)||all.length<3&&value(byId[x.id].next,c)?.[0]==='end')return
    const text=(all.length>2?all.length+'つ確かめたことになります。':weeks(all)>=56?'ここまでで、8週間を超えます。':'赤いニキビの数が多めなので、確かめるのは、この1つまでにします。')+value(asked_[x.of],c)
    x.no=[x.no[0],text];if(x.mid)x.mid=[x.mid[0],text]
  }

  // What to try now for one concern: null when it is settled.
  // A change that has helped rules out its opposite, and the same step at the same place.
  const blocked=(r,c)=>{
    const act=value(r.act,c),place=value(r.at??places[act],c)||''
    return c.past.some(x=>x.live&&x.r==='good'&&(undoes(act,place,x)||x.act===act&&!value(r.rich,c)&&place&&covers(x.place,place)&&!['still','rest','clinic'].includes(act)))
  }
  function step(of,base){
    const c={...base,for:of},mine=c.past.filter(x=>x.of===of),live=mine.filter(x=>x.live),last=live.at(-1)
    const over=new Set(mine.filter(x=>x.r!=='good'||x.live).map(x=>x.id))
    if(!last)return best(of,c,over)||byId[of+'-any']
    const from=byId[last.id],helped=last.r==='good',ends=byId[of==='pores'&&quiet(c)&&!over.has('pores-calm')?'pores-calm':c.h('care','other')?'base-seen':of+'-end'],tried=live.filter(vain)
    if(last.r==='off'||helped&&!from.go)return null
    if(last.r==='back'&&from===ends||!helped&&last.r!=='turn'&&enough(tried,of,c))return ends
    const fits=r=>!over.has(r.id)&&(r.when(c)||value(r.step,c))&&!blocked(r,c)
    const list=last.r==='turn'?[]:value(helped?from.go===true?[]:from.go:last.r==='pass'&&from.lost||from.next||[],c)
    for(const id of list){
      if(id==='end')return ends
      if(fits(byId[id]))return byId[id]
    }
    const known=c.known(of+'T')&&!c.h(of+'T','unk')
    return weigh(rules.filter(r=>r.of===of&&!r.after&&!(known&&/-any$/.test(r.id))&&r.when(c)&&fits(r)),c)[0]?.r||(helped?null:ends)
  }

  // What the visitor does every day bears on the concern as well, though the first card may speak of something else.
  // Each of these costs nothing, so it begins with the card, and it stays when things go well: [question, the card says
  // it already, what to do]. bears: which of them matter for a concern, the nearest first. Where a trouble sits and when
  // it shows are clues of the same kind: the hairline, right after the wash, before the period.
  const idle='(?![^,]*(?:足す|始める|そろえる|増やす|先に試す)こと$)'
  const daily={
    hot:['habw',/ぬるま湯|湯の熱さ|熱い湯/,'湯を、ぬるま湯にする。'],rub:['habw',/こす/,'洗うときも拭くときも、こすらない。'],wash3:['habw',/2回まで/,'洗顔料で洗うのは、朝と夜の2回まで。'],
    wipe:['habw',RegExp('(?:拭き取|ローラー|マッサージ)'+idle),'拭き取りやローラーに、力を入れない。'],pack:['habw',RegExp('(?:パック|はがす|(?<!レーザー、)ピーリング|角質)'+idle),of=>of==='base'?'はがすケアの回数は、増やさない。':'はがすパックとピーリングは、4週間休む。'],hop:['habw',/替えない|買い替|買い足|次々|足さない/,'次に替えるのは、答え合わせのあとにする。'],
    touch:['habl',/触ら|触った|触る癖|つぶ/,'触らない、つぶさない。'],sleep:['habl',/メイクだけは|メイクのまま/,'寝る前に、メイクだけは落とす。'],smoke:['habl',/タバコ|禁煙|喫煙/,'タバコは、本数を減らすより、やめるほうへ。'],
    season:['trig',/風|湿度|加湿/,'暖房の風を、顔に直接当てない。'],shave:['trig',/剃/,'剃るときは泡をつけて、毛の流れに沿って。'],mask:['trig',/マスク/,'こすれにくいマスクに替える。'],sweat:['trig',/汗/,'汗は、こすらずに押さえて拭く。'],nose:['trig',/紙/,'鼻は、やわらかい紙で押さえる。'],
    brow:['acneW',/整髪料|帽子/,'整髪料を、生えぎわに触れさせない。帽子と枕カバーを洗う。'],wash:['dryT',/洗|泡|湯/,'洗顔料は少なめに。頬の泡は短く、ぬるま湯で流す。'],cycle:['trig',/生理/,'増えた日と、生理の日に、印をつける。'],
    otc:['tried',/塗り薬|薬剤師|かゆみ止め/,of=>of==='eyes'?'目のまわりに塗る前に、薬剤師に聞く。':'説明書の日数を超えて、続けて塗らない。'],
    less:['goal',/使い切/,(of,c)=>(c.owns('lotion')?'化粧水':'美容液')+'は、今のものを使い切ったら、次を足さずに比べる。']
  }
  const bears={dry:'hot rub wash3 wash otc season pack wipe mask nose shave hop',shine:'wash3 rub sleep hot sweat pack wipe hop',pores:'pack sleep rub touch wash3 hot wipe hop',acne:'brow touch sleep rub pack wash3 shave mask sweat hot wipe cycle hop',
    spots:'rub wipe pack hop',lines:'smoke rub season hot wipe wash3 hop',mark:'touch pack rub wipe sleep shave hop',dull:'rub wipe pack smoke sleep hot wash3 hop',eyes:'rub otc wipe hop',sag:'smoke wipe rub hop',
    red:'rub hot otc pack wipe wash3 season sweat nose shave mask touch hop',base:'rub hot sleep wash3 pack touch wipe smoke hop'}
  // Spending less is the visitor's own wish: it stands beside the first card while the line about method is saying how.
  function beside(x,c,way){
    if(!bears[x.of]||x.end||x.id==='way-keep')return []
    const said=[x.title,x.todo,x.quit].join(),mine=bears[x.of].split(' '),near=c.concerns.flatMap(k=>(bears[k]||'').split(' '))
    const wish=way.id==='way-less'&&way.start<=0&&!c.h('time','short')&&!x.doctor?['less']:[]
    return [...new Set([...mine,...near,...wish])].filter(k=>k&&c.h(daily[k][0],k)&&!daily[k][1].test(said)&&!(k==='season'&&!c.cold)&&!(k==='otc'&&c.h('cond','derm'))&&!(k==='brow'&&list(c.a.acneW).length>2)).slice(0,2)
      .map(k=>({id:daily[k][0],v:k,to:typeof daily[k][2]==='function'?daily[k][2](x.of,c):daily[k][2],pages:(SkinProof.habits[k]||SkinProof.triggers[k])?.refs||({brow:['hair'],wash:['dry']})[k]||[]}))
  }

  // Two things begin on the same day only when they change different places. The
  // rest wait for the check, or for four weeks where the check is further off.
  // What has begun already (runs) keeps its day, whatever was answered since. The line about
  // method keeps nobody waiting.
  const clash=(p,q)=>p&&q&&(p===q||p==='F'||q==='F')
  // Acne that keeps away from the cheeks leaves them free for a moisturizer: one is counted, the other is felt.
  const aside=(x,y,c)=>x.of==='acne'&&x.act!=='moist'&&y.act==='moist'&&y.at==='C'&&c.known('acneW')&&!c.h('acneW','cheek')
  // The same step asked for by two concerns is one step: it begins once, and both are looked at from that day.
  const first=['dry-bare','dry-zone','dry-seal','dry-preg','dry-age','acne-bare','shine-inner','pores-dry']
  const twins=(x,y,c)=>x.at&&x.at===y.at&&x.act===y.act&&(x.todo===y.todo||unfed(c)&&first.includes(x.id)&&first.includes(y.id)||['zone','bare','foam','cheek'].includes(x.act)||x.act==='moist'&&['dry','shine'].includes(x.of)&&['dry','shine'].includes(y.of))
  // The same change may be under way for another concern: then its days count here as well.
  const untouched=['acne-cycle','acne-swap','sag-puff']
  function line(all,runs,asked,base,c){
    const back=t=>Math.min(0,Math.round((noon(t)-noon(asked))/DAY))
    all.forEach(x=>{
      const same=x.at&&!byId[x.id].after&&base.find(y=>y.of!==x.of&&y.act===x.act&&y.at===x.at)
      x.start=runs[x.id]?back(runs[x.id]):same?back(same.since):null;x.after=false
    })
    all.forEach((x,i)=>{
      if(x.start!==null)return
      const pair=all.find((y,j)=>j!==i&&y.start!==null&&(j<i||runs[y.id])&&twins(x,y,c))
      if(pair){x.start=pair.start;x.after=pair.after;(all.indexOf(pair)<i?x:pair).twin=all.indexOf(pair)<i?pair.of:x.of;return}
      x.start=0
      all.forEach((y,j)=>{
        // While a card says to change nothing, the jar to go without waits until its check.
        const calm=x.id==='way-less'&&untouched.includes(y.id)
        if(j===i||y.of==='way'||y.start===null||j>i&&y.start>=0&&!runs[y.id]||!calm&&(!clash(x.at,y.at)||aside(x,y,c)||aside(y,x,c)))return
        const long=y.days>28&&!calm,wait=Math.max(long?0:1,y.start+(calm?y.days:Math.min(28,y.days)))
        if(wait>x.start){x.start=wait;x.after=!long||y.after}
      })
    })
    return all
  }
  // The first concern that is under way leads. The rest wait folded, and one line is about method.
  function read(a,{care,barred=()=>'',checks=[],runs={},walked=0,asked=0,at=asked}){
    const c=context(a,care,barred,asked||at)
    if(checks.length)c.past.push(...trace(checks,c,at,walked))
    const open=care.map(k=>show(step(k,c),c,k)).filter(Boolean)
    const done=new Set(Object.keys(runs).filter(id=>byId[id]?.of==='way'&&byId[id].when(c)&&runs[id]+byId[id].days*DAY<=asked))
    const stays=standing(c.past,open),way=show(best('way',c,done)||byId['way-half'],c),all=line([...(open.length?open:[show(byId['way-keep'],c,care[0])]),way],runs,asked,stays.base,c)
    const gone=Math.round((noon(at)-noon(asked))/DAY)
    all.forEach(x=>{x.on=x.start<=0||!x.after&&x.start<=gone;x.beside=beside(x,c,way);x.freeze=untouched.includes(x.id);if(x.of!=='way'&&x.id!=='way-keep')lastTry(x,c,gone)})
    // A concern that is at its end gives way to one that still has something to try.
    const mine=all.slice(0,-1),lead=mine.find(x=>x.on&&!x.end)||mine.find(x=>x.on)||all[0]
    return {lead,others:mine.filter(x=>x!==lead),way,past:c.past,...stays,then:()=>after(lead,c)}
  }
  // What goes on as it is: every change that helped, and a way of washing or moistening that did
  // no harm, so that the next check changes one thing only. A jar without effect goes back.
  const ways=['moist','gentle','cheek','zone','bare','foam'],jars=['acid','med','nia','retinol','sun','press']
  function standing(past,open){
    const live=past.filter(x=>x.live),settled=settledOf(past)
    const base=live.filter(x=>ways.includes(x.act)&&['good','same','no','back'].includes(x.r)||jars.includes(x.act)&&['good','back'].includes(x.r))
      .map(x=>({id:x.id,of:x.of,act:x.act,at:x.place,dial:x.dial,buy:x.buy,since:x.at-x.d*DAY,drop:[],hold:[],light:false,rich:x.rich&&x.r==='good',kept:true,on:true,start:0}))
    return {base,kept:settled,done:[...new Set(settled.map(x=>x.of))].filter(k=>!open.some(x=>x.of===k))}
  }
  // The next step, should the first one change nothing.
  function after(x,c){
    if(!x||x.id==='way-keep'||x.visit||x.nay==='fix'||x.aye==='fix')return null
    const r=x.mid?'same':['no'].includes(x.nay)?'no':''
    if(!r)return null
    return show(step(x.of,{...c,past:[...c.past,{id:x.id,of:x.of,act:x.act,r,d:x.days,live:true,place:x.at,dial:x.dial,did:'',label:''}]}),c,x.of)
  }
  // The check itself. Each row is [what it means, what the visitor says, what follows].
  function asks(x){
    if(x.id==='way-keep')return [['skip',x.label.good,x.yes[1]]]
    const later='日数を、今日から数え直します。'
    if(x.visit)return [...(x.body?[['good','受診できた',x.yes[1]]]:[['derm','受診して、治療が始まった','ここからは、医師の指示を優先します。'],['good','受診して、心配ない・様子見と言われた','確かめられて、よかったです。']]),
      ...(x.no[0]==='まだなら'?[]:[['worse',x.label.no,x.no[1]]]),['skip','まだ、行けていない','「伝える」のシートだけ、先に作っておきましょう。'+later],
      ...(x.end&&x.of!=='acne'&&x.of!=='red'?[['off','相談しないことにした','それも、1つの答えです。気が変わったら、いつでもここから始められます。']]:x.pass?[['pass',x.pass,'わかりました。数が増える、痛む、跡が残るときは、待たずに皮膚科へ。']]:[])]
    // Nobody is left without a row: who looked and cannot tell goes on, who did not look may begin again.
    const watch=x.aye==='fix'||x.days<2,early=x.later?[['skip',x.later,later]]:[],lost=x.miss&&x.nay!=='pass'?[['pass',...x.miss]]:[]
    return [[x.aye,x.aye==='fix'&&x.nay==='fix'?'見分けがついた':x.label.good,x.yes[1]+(x.aye!=='fix'&&x.beside?.some(y=>y.id!=='tried')?'いっしょに変えた習慣も、続けます。':'')],...(x.mid?[['same',...x.mid]]:[]),...(x.nay==='fix'&&x.aye==='fix'?[]:[[x.nay,x.label.no,x.no[1]]]),
      ...lost,...(watch?[['skip','まだ、確かめていない',later]]:[['turn','途中で、別の悩みが出た',''],...early,...(x.nay==='skip'||x.whole?[]:[['not','できない日が多かった','']]),...(x.nay==='off'||x.nay==='skip'&&!x.mid?[]:[['unsure','わからない・見ていなかった','']])])]
  }

  // While skin is sore nothing may be added, but there is still an order to follow.
  const order=[['cream','保湿剤'],['wash','洗顔料'],['sun','日焼け止め'],['lotion','化粧水'],['serum','美容液']]
  function rest(a){
    const h=(q,v)=>list(a[q]).includes(v),signs=list(a.now).filter(x=>x!=='none')
    const urgent=SkinClinic.signs(a)
    if(urgent.includes('breath'))return {kind:'call',title:'化粧品の相談より先に、119番へ',why:'唇や舌の急な腫れ、息苦しさ、のどがしまる感じは、救急車を呼ぶ症状として、公的な案内に挙げられています。',
      steps:[[0,'すぐに119番へ電話する','処方された自己注射薬があれば、先に使います。電話のあとは立ったり歩いたりせず、横になって待ちます。息が苦しいときは、ゆっくり上体を起こします。'],['落ち着いたあとで','何が関わったかを、医師と確かめる','食べたもの、飲んだ薬、使った化粧品を、その日のうちに書き残します。合わなかったものは、確かめるために使い直さないでください。']],pages:['nhsana','pmda']}
    // Itching alone, on dry skin that has nothing on it, leaves nothing to take away.
    const onlyItch=signs.length===1&&signs[0]==='itch',nothing=!['lotion','serum','cream','sun'].some(k=>h('have',k))&&(h('have','none')||h('habw','nocream'))
    const thirsty=(h('care','dry')||['tight','part'].includes(a.feel))&&a.redT!=='after'&&!h('cond','derm')&&!h('tried','otc')
    // Red from the sun, and a nose rubbed raw, are told by the visitor's own words. A sunscreen that went wrong is the
    // first thing to look at when a cosmetic turns the skin red, but only while nothing hurts.
    const burnt=h('care','red')&&a.redT==='sun',raw=h('trig','nose')&&(h('care','red')&&h('redW','nose')||h('care','dry')&&h('dryW','nose'))
    const kind=urgent.some(v=>v!=='eyes')?'now':urgent.length?'eyes':h('now','swell')?'swell':h('now','long')?'long':h('now','other')?'other':burnt?'burn':signs.length?(h('now','rash')?'rash':raw?'rubbed':h('trig','shave')?'shave':onlyItch&&nothing&&thirsty?'bare':'sore'):a.redT==='after'?(h('trig','shave')&&(!a.redW||h('redW','chin')||h('redW','cheek'))?'shave':h('screen','itch')?'filter':'after'):'strong'
    const often=[h('habw','hot')?'湯の熱さ':'',h('habw','rub')?'こする力':'',h('habw','wash3')?'洗う回数':''].filter(Boolean),rough=kind==='sore'&&nothing&&often.length>0
    const back=order.filter(([k])=>h('have',k)).map(([,n])=>n),treated=h('cond','derm')
    const drop=(['sore','after','swell','rash'].includes(kind)?'いま顔に残っている化粧品は、ぬるま湯でやさしく流す。':'')+(h('screen','itch')&&a.redT==='after'?'荒れたことのある日焼け止めと、':'')+'この1か月に始めたもの、替えたもの'+(h('have','serum')?'、美容液':'')+'、こするケア、ピーリング、レチノールを休む。'
    // Plain petrolatum is the one thing that may be added, never where acne is or where it went wrong.
    const cover=!h('poor','vase')&&!h('care','acne')&&!treated&&!['swell','other'].includes(kind)?'足してよいのは、乾いてつらい所への、白色ワセリンだけ。':''
    const otc=h('tried','otc')&&!treated?'市販の塗り薬をまだ使っているなら、それも休み、説明書を持って薬剤師か皮膚科に聞く。':''
    const shade=h('have','sun')||h('habl','nosun')?'休む間の日差しは、帽子や日傘でよける。':''
    const keep='残すのは、ぬるま湯'+(h('have','cream')?'と、しみない保湿剤1つだけ。':'だけ。'+cover)+otc+(treated?'処方された薬は自己判断で止めず、病院に電話で聞く。':'')+shade
    const returning='戻すのは1つずつ。'+(back.length>1?back.join('、')+'の順に、':'')+'ひじの内側に10円玉ほど、朝と夜、7〜10日。何も出なければ顔へ。休んだきっかけになったものは、戻しません。'
    const [title,why,first]={
      now:['化粧品を選ぶより先に、医療機関へ','水ぶくれ、皮むけ、ただれ、急に広がる赤みや腫れ、熱。これらは、夜や休日でも待たないほうがよい症状として、公的な案内に挙げられています。','いますぐ、医療機関に連絡する。'],
      eyes:['化粧品を選ぶより先に、目を診てもらいましょう','目の痛みや見えにくさ、目のまわりの水ぶくれは、早めの受診がすすめられている症状です。','きょうのうちに、眼科か皮膚科へ。'],
      swell:['いまは選ぶより、診てもらう日です','腫れて痛い、ただれて汁や膿が出るときは、早めの受診がすすめられています。ここで1本足しても、良くなったのか悪くなったのか分からなくなります。','きょうのうちに、皮膚科へ。'],
      long:treated?['治療中でも2週間を超えて続くなら、薬の“使い方”を聞き直す番かもしれません','やめると戻るのは、薬が合っていないからとは限りません。塗り薬の研究では、顔と首を塗るのに、平均で指先2.5本分が必要でした（人差し指の先から第一関節までで1本）。塗る量、場所、続ける期間、よくなったあとの減らし方。変えられる所は、薬の種類のほかにもあります。化粧品で当てにいくと、かえって分かりにくくなります。','次の診察を待たずに、いまの皮膚科に相談する。']:
        ['2週間を超えて続く赤みは、皮膚科で確かめる目安です','米国皮膚科学会は、顔の赤みの理由を10通り挙げ、2週間を超えて続くなら皮膚科で確かめるようすすめています。見た目だけでは分けられないので、化粧品で当てにいくと遠回りになります。','皮膚科を予約する。'],
      // Nothing in the list fitted. That is said as it is, and nothing is guessed.
      other:['ここにない症状は、“選ぶ”より、診てもらうほうが早道です','この相談で聞けるのは、よくある症状だけです。当てはまるものがないときに、化粧品で当てにいくと、変わった理由が、かえって分かりにくくなります。どこが、どんなふうにつらいかを、そのまま伝えるほうが、早く済みそうです。',treated?'次の診察を待たずに、いまの皮膚科に相談する。':'皮膚科を予約する。'],
      rash:['疑う相手は、“きょう使ったもの”とは限りません','英国の公的医療NHSの案内では、かぶれは、触れてから数時間、長いと数日たって出るとされています。きっかけに挙げられているのは、香料や防腐剤、毛染め、せっけんや洗剤、金属、ゴム、植物、塗り薬です。かぶれと決まったわけではありませんが、いちばんたどりやすいのは、触れたもの。きょう塗ったものだけを疑うと、外れるかもしれません。',''],
      burn:['いまは選ぶ時期ではなく、“冷まして、守る”時期です','日焼けの赤みは、たいてい7日以内に落ち着くとされています。早く消そうとして足した化粧品が、傷んだ肌にしみて、別の荒れにつながることもあります。先に冷まして、次に焼かない備えを決めるほうが、近道になりそうです。',''],
      rubbed:['足りないのは化粧品ではなく、“こすらない工夫”かもしれません',WIPEWHY,''],
      filter:['先に休むのは、日焼け止めだけ。全部やめる必要は、なさそうです','日焼け止めで赤みやかゆみが出た、という大事な手がかりがあります。603人が7か月、毎日塗った試験では、約5人に1人に肌トラブルが出ました。防止成分の入っていないクリームの組でも起きています。合わないのは日焼け止め全部ではなく、その1本の成分や、香料、土台のほうかもしれません。1つずつなら、確かめられます。',''],
      sore:rough?['しみる理由は、塗るものより“洗い方”のほうかもしれません','顔に塗っているものは、ほとんどありません。それなら、先に疑うのは化粧品ではなく、'+often.join('と')+'です。熱い湯に触れたあとは、赤みと、肌から逃げる水分が増えた、という実験があります（健康な50人）。くり返し洗うと、そのたびに水分が逃げやすくなった、という腕の実験もあります（15人）。','']:['いまは選ぶ時期ではなく、“見つける”時期です','合わないものが残っている間は、良いものを足しても違いが分かりません。いったん減らして1つずつ戻すと、どれが合わなかったのかが見えてきます。何もしないのではなく、順番に確かめます。',''],
      bare:['引くものがないなら、“守る1つ”を足す番です','何も塗っていないなら、休んで確かめるものがありません。乾いてかゆいすねに保湿剤を塗った日本の試験では、保湿クリームでも、白色ワセリンでも、塗らない人よりかゆみの点数が低くなっていました（50〜75歳の50人・4週間）。高いものである必要は、なさそうです。',''],
      shave:['いまは選ぶ時期ではなく、“剃り方”を変える時期です','剃ると荒れる、という大事な手がかりがあります。米国皮膚科学会は、毛の流れに逆らって剃る刺激で、ブツブツができると説明しています。タイの男性340人への質問では、剃る前に毛や肌を整えていたのは、手剃りの人の約3人に1人でした。足りないのは化粧品ではなく、剃る前のひと手間かもしれません。',''],
      after:['合わない1本を、順番に見つけましょう','使ったあとに赤くなる、という大事な手がかりがあります。いったん減らして1つずつ戻すと、どれが合わなかったのかが見えてきます。何もしないのではなく、順番に確かめます。',''],
      strong:[treated?'強い赤みは、選ぶ前に、いまの皮膚科で見てもらうほうが早道です':'強い赤みは、選ぶ前に一度見てもらうほうが早道です','米国皮膚科学会は、顔の赤みの理由を10通り挙げています。乾燥に見えるもの、体質に見えるものも含まれ、見た目だけでは分けられません。',treated?'次の診察を待たずに、いまの皮膚科に相談する。':'皮膚科を予約する。']
    }[kind]
    // [days from today or a phrase, heading, text]
    // After an urgent sign nothing is tried again at home.
    if(urgent.length)return {kind,title,why,steps:[[0,first,'化粧品は、いったんすべて休む。'+(treated||h('pre','meds')?'処方された薬は自己判断で止めず、処方した医師か薬剤師にすぐ聞く。':'')],
      ['受診のとき','「伝える」のシートを見せる','いつから、何を使って、どう変わったか。この1か月に飲んだ薬も伝えます。'],
      ['落ち着いたあとで','戻してよいものを、医師に聞く','関わったかもしれないものを、確かめるために使い直さないでください。'],
      ['よいと言われたら','相談を答え直す','使うものと、朝晩の手順が出ます。']],pages:kind==='now'?['nhssjs','sjs','nhscell']:['nhseye','nhsshing']}
    if(kind==='bare')return {kind,title,why,adds:true,steps:[[0,'足すのは1つだけ','「無香料」のクリーム'+(h('poor','vase')?'':'か、白色ワセリン')+'を1つ。洗ったあと、まだ湿っているうちに、朝と夜。すねや腕にも、同じものを使えます。どちらも薬局で買えます。'],
      [0,often.length?'減らすのは、'+often.join('と'):'洗い方は、弱めに','湯はぬるく、短く。せっけんは泡だけをのせて、こすらない。拭くときは、押さえるだけ。'],
      [7,'かゆみが引いたかを見る','引いていれば、そのまま続ける。変わらない、眠れない、赤みや汁が出る、かき壊したときは、7日を待たずに皮膚科へ。「伝える」のシートが使えます。'],
      ['落ち着いたら','相談を答え直す','使うものと、朝晩の手順が出ます。新しいものを足すときは、1つずつ。']],papers:['itchdry','emollient','hot'],pages:['dry','jelly','nhscontact']}
    if(kind==='shave')return {kind,title,why,adds:!h('have','cream'),steps:[[0,'剃り方だけ、変える','剃るのは、入浴のあとか、蒸しタオルでやわらかくしてから。シェービング剤をつけ、毛の流れに沿って、力を入れずに。刃は5〜7回で替える。赤い所は、休める日は剃らない。'],
      [0,'塗るものは、減らす','アルコールの入ったローションや化粧水、こするケア、この1か月に替えたもの'+(h('have','serum')?'、美容液':'')+'を休む。剃ったあとは水で流し、'+(h('have','cream')?'しみない保湿剤1つだけを、薄く。':'「アルコールフリー」「無香料」の軽い保湿剤を1つだけ、薄く。')+otc+(treated?'処方された薬は自己判断で止めず、病院に電話で聞く。':'')],
      [7,'引いたかを見る','引いていれば、この剃り方を続ける。膿む、痛い、首まで広がるときは、7日を待たずに皮膚科へ。「伝える」のシートが使えます。へこみや盛り上がりが残るときも、皮膚科で。'],
      ['落ち着いて7日たったら','1つずつ戻す',returning.replace('戻しません。','戻しません。アルコールの入ったものも、同じです。')],
      ['全部戻せたら','相談を答え直す','使うものと、朝晩の手順が出ます。']],papers:['shave340','shavereview'],pages:['shave','nhscontact','test']}
    const drugs=treated?'処方された薬は自己判断で止めず、病院に電話で聞く。':''
    if(kind==='burn')return {kind,title,why,adds:true,steps:[[0,'冷やして、しみない保湿だけ','冷たいぬれタオルか、ぬるめのシャワーで冷やす。氷は、じかに当てない。塗るのは「無香料」の保湿剤1つだけ。水分をとり、治るまでは、帽子と服で日差しをよける。'+drugs],
      [0,'休むもの','美白用、レチノール、ピーリング、スクラブ、アルコールの入った化粧水。赤いうちは、ワセリンも塗らない。むけてきた皮は、はがさない。'],
      ['すぐ相談','水ぶくれ、強い腫れ、熱や寒気、めまい、吐き気、頭痛','1つでもあれば、7日を待たずに、その日のうちに医療機関へ。水ぶくれは、つぶさない。'],
      [7,'引いたかを見る','引いていれば、日焼けだった見込み。引かない、かゆいブツブツが出てきたときは、日焼けとは別の反応のこともあります。飲み薬と湿布の名前を控えて、皮膚科へ。「伝える」のシートが使えます。'],
      ['落ち着いたら','相談を答え直す','次に焼かないための1本を、数値と種類まで選べます。']],papers:['sunbumps'],pages:['nhsburn','aadburn','nhsple','fdasun']}
    if(kind==='rubbed')return {kind,title,why,adds:true,steps:[[0,'紙と、拭き方を替える','「保湿」や「ローション」と書かれた、やわらかい紙に。こすらずに、押さえる。'],
      [0,'しみるものを休んで、守る','化粧水、美容液、はがすケア、アルコールの入ったものは、赤い所だけ休む。洗顔は、泡をのせて流すだけ。寝る前と、かんだあとに、'+(h('poor','vase')||h('care','acne')?'「無香料」の、しみない保湿剤':'白色ワセリン')+'を、小鼻のわきと鼻の下へ薄く。'+otc+drugs],
      [0,'鼻水のほうを、手当てする','鼻炎や花粉症、かぜなら、薬局で薬剤師に相談できます。市販の鼻づまり用スプレーは、説明書の日数を超えて続けない。薬局の薬で変わらない、眠れないほどつらいときは、耳鼻科へ。'],
      [7,'引いたかを見る','引いていれば、こすれが関わっていた見込み。汁やかさぶたが出る、広がる、強くなるときは、7日を待たずに皮膚科へ。「伝える」のシートが使えます。'],
      ['落ち着いたら','相談を答え直す','使うものと、朝晩の手順が出ます。休んだものは、1つずつ戻します。']],papers:['tissuewipe'],pages:['nhsnose','jelly','nhscontact']}
    if(kind==='filter'){
      const both=a.itchy==='both',other=a.itchy==='free'?'「無香料」で「アルコールフリー」のもの':'「紫外線吸収剤不使用」で「無香料」のもの'
      return {kind,title,why,steps:[[0,'日焼け止めを、休む','洗顔料と保湿剤は、前から何ともなければ、そのまま続ける。この1か月に替えたものがあれば、それも休む。日差しは、帽子、日傘、日陰でよける。'+(h('care','spots')||h('care','mark')?'シミや跡が心配でも、休む間はこれで守れます。':'')+drugs],
        [7,'赤みが引いたかを見る','引いていれば、日焼け止めが関わっていた見込み。引かないなら、ほかの1つか、別の理由です。残りも1つずつ休み、2週間を超えて続くなら皮膚科へ。'],
        both?['赤みが引いたら','3本目は、顔で試さない','種類を替えても荒れたなら、皮膚科で調べるほうが早道です。荒れた2本を捨てずに持って行き、「何に反応したかを調べたい」と伝える。']:
          ['赤みが引いて7日たったら','“種類”を替えた1本を、腕で試す',other+'を1つ。ひじの内側に10円玉ほど、朝と夜、7〜10日。何も出なければ、頬の片側で数日。それから顔全体へ。荒れた1本には、戻しません。'],
        ['使えると分かったら','相談を答え直す','使うものと、朝晩の手順が出ます。']],papers:both?['suntrial','photopatch']:['suntrial','filterrev'],pages:['test','jpfilter','jpcaution']}
    }
    const asking=kind==='long'&&treated?'聞くのは、4つ。塗る場所と量、続ける期間、目のまわりに塗ってよいか、よくなったあとの減らし方。いつから、どう変わったかは、シートにまとまっています。':kind==='other'?'どこが、どんなふうに、いつからつらいかを、先に3行で書いておく。使っているものは、シートにまとまっています。':'いつから、何を使って、どう変わったか。短い診察でも、伝え漏れが減ります。'
    const steps=first?[[0,first,drop+keep],['受診のとき','「伝える」のシートを見せる',asking+'受診したあとは、医師の指示を優先します。'],['落ち着いて7日たったら','1つずつ戻す',returning]]:
      [rough?[0,'塗るものは、足さない',(h('have','wash')?'洗顔料も、引くまで休む。':'')+keep]:[0,'減らす',drop+keep],
        ...(kind==='rash'?[[0,'数日前まで、さかのぼって書き出す','新しく使ったもの、毛染め、触れた植物や金属、始めた薬。出た日と、場所も。受診のときにも、聞かれることです。飲み始めた薬があるなら、自分ではやめずに、出した病院か薬局へ、きょう電話で聞く。']]:[]),
        [7,'引いたかを見る',kind==='rash'?'引いていれば次へ。体にも広がる、痛む、目や口のまわりに出る、7日で引かないときは、待たずに皮膚科へ。「伝える」のシートと、書き出したものを見せる。':'引いていれば次へ。変わらない、強くなるなら、待たずに皮膚科へ。「伝える」のシートが使えます。'],['落ち着いて7日たったら','1つずつ戻す',returning]]
    if(!first&&often.length)steps.splice(rough?0:1,0,[0,often.join('と')+(rough?'を、減らす':'も、減らす'),'湯はぬるく、短く。こすらずに流し、拭くときは、押さえるだけ。'+(h('habw','wash3')?'洗顔料を戻したあとも、洗うのは朝と夜の2回まで。':'')])
    steps.push(['全部戻せたら','相談を答え直す','使うものと、朝晩の手順が出ます。'])
    return {kind,title,why,steps,papers:kind==='long'&&treated?['fingertip']:rough?['hot','towel']:!first&&h('habw','hot')?['hot']:[],pages:kind==='swell'?['nhsecz','jpcaution','test']:kind==='rash'?['nhscontact','nhscause','aadrash','jprash','test']:kind==='other'?['aadrash','jpcaution','test']:['jpcaution','nhscontact','test','redness']}
  }
  return {rules,read,rest,asks,results}
})()
