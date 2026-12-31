'use strict'
// A reading of the visitor's skin type from two answers: how the skin feels 30
// minutes after washing, and where oil shows by mid-afternoon. It is a place to
// start, to be checked at home, and never a finding or a disease.
// The forehead and nose are kept apart from the cheeks. One change made to the
// whole face can help one place and start trouble in another, so every step says
// where it belongs, what going wrong looks like, and the one step back.
const SkinType=(()=>{
  const list=v=>Array.isArray(v)?v:v===undefined?[]:[v]
  // name, common name, what the two answers say, the usual way it goes wrong, the way round it.
  const types={
    inner:{name:'テカるのに、つっぱる肌',aka:'いわゆるインナードライ',
      why:'あぶらは出ているのに、洗うとつっぱる。あぶらの多さと、うるおいの多さは別もの、という肌です。',
      trap:'つっぱるからと、保湿を顔全体に増やし、洗い方まで弱めること。頬は楽になっても、額と鼻には皮脂が残りやすくなります。',
      key:'保湿を強めるのは、頬だけ。額と鼻の洗い方は、弱めない。'},
    mixed:{name:'額と鼻はあぶら、頬は乾く肌',aka:'混合肌',
      why:'1つの顔に、2つの肌がある状態です。額と鼻、頬で、合うケアが逆になりやすい肌です。',
      trap:'顔全体を、同じ1本・同じ量でそろえること。頬に合わせると鼻が詰まりやすく、鼻に合わせると頬が乾きやすくなります。',
      key:'塗り始めは、頬から。額と鼻は、手に残った分まで。'},
    oily:{name:'顔全体に、あぶらが出る肌',aka:'脂性肌',
      why:'顔全体にあぶらが出て、洗ってもつっぱりにくい肌です。',
      trap:'テカるたびに洗って、保湿も省くこと。くり返し洗うほど肌の水分は逃げやすくなり、テカリに乾きが加わることがあります。',
      key:'洗うのは、朝と夜の2回まで。保湿は省かず、軽いものを薄く。'},
    tzone:{name:'額と鼻だけ、あぶらが出る肌',aka:'',
      why:'あぶらが出るのは額と鼻だけ。頬は、つっぱりもベタつきもない状態です。',
      trap:'顔全体を「さっぱり用」でそろえること。困っていない頬まで、乾かしてしまいます。',
      key:'変えるのは、額と鼻だけ。頬は、今のままにしておく。'},
    dry:{name:'あぶらが少なく、乾く肌',aka:'乾燥肌',
      why:'あぶらがあまり出ず、洗うとつっぱる肌です。',
      trap:'塗るものだけを増やして、熱い湯やこする洗い方を残すこと。足しているのに、逃げていく所が残ります。',
      key:'足す前に、逃がさない。湯はぬるく、こすらずに。'},
    calm:{name:'かたよりの少ない肌',aka:'普通肌',
      why:'つっぱりもテカリも目立たない、つり合いのとれた肌です。',
      trap:'困っていないのに、悩み用のケアを足すこと。今のつり合いを、自分でくずしてしまうことがあります。',
      key:'今の洗い方と塗り方は、変えない。足すなら、気になる所に1つだけ。'},
    unsure:{name:'まだ、決めきれない肌',aka:'',
      why:'あぶらは少ないのに、洗うとベタつく。2つの答えが、別の向きを指しています。',
      trap:'決めつけて、その肌用で一式をそろえること。自分で答えた肌タイプと、測った皮脂のタイプが一致したのは60%でした。',
      key:'分かるまでは、額と鼻、頬を、別々に見ておく。'}
  }
  const zones={T:'額・鼻・鼻のわき',C:'頬・口もと'}
  const grid={tzone:{tight:'inner',part:'mixed',fine:'tzone',oily:'tzone'},all:{tight:'inner',part:'inner',fine:'oily',oily:'oily'},little:{tight:'dry',part:'dry',fine:'calm'}}

  // Two dials for each place. wash: 3 with a cleanser morning and night, 2 the same
  // but short, 1 a cleanser at night only. moist: 0 none, 1 what is left on the
  // hands, 2 thin, 3 plenty. One wash a day belongs to the evening, whenever it is
  // done now; oily skin gets it back twice. They start from what the visitor does now, because
  // every needless change is another chance of trouble.
  function read(a){
    const care=list(a.care).slice(0,3),on=(...k)=>k.some(x=>care.includes(x)),has=(q,...v)=>v.some(x=>list(a[q]).includes(x))
    const shine=on('shine')?a.shineT:'',oil=['tzone','all'].includes(shine)?shine:a.oil||''
    const tight=['tight','part'].includes(a.feel)||shine==='inner',feel=shine==='inner'&&a.feel!=='part'?'tight':a.feel
    const id=grid[oil]?.[feel]||(!oil&&shine==='inner'?'inner':'unsure')
    // Dry now, with or without oil on top. Retinol does not begin here, and alcohol is looked for.
    const parched=on('dry')||['dry','inner'].includes(id)||feel==='tight'
    const greasy=['inner','mixed','oily','tzone'].includes(id)||!oil&&feel==='oily',once=has('foam','am'),night=has('foam','night','rare')||once&&!greasy,back=v=>has('back',v)
    const T={wash:night?1:greasy?3:2,moist:greasy||on('pores','shine','acne')&&id!=='dry'?1:2}
    const C={wash:night?1:id==='oily'?3:2,moist:tight||on('dry')?3:2}
    // What worked before stays, on the cheeks or on the nose, wherever it worked.
    if(a.best==='moist')C.moist=3
    if(a.best==='clean')T.wash=3
    // With acne the morning wash stays: one wash a day had more red pimples.
    if(on('acne')){T.wash=Math.max(2,T.wash);C.wash=Math.max(2,C.wash)}
    // What went wrong before is not repeated.
    if(back('gentle'))T.wash=3
    if(back('strong')){if(!back('gentle'))T.wash=Math.min(2,T.wash);C.wash=Math.min(2,C.wash)}
    if(back('moist'))T.moist=id==='dry'?1:0
    return {id,...types[id],oil,feel:a.feel||'',greasy,tight,parched,night,T,C,missing:id==='unsure'?[...(a.feel?[]:['feel']),...(oil?[]:['oil'])]:[],oilFrom:oil&&oil===shine?'shineT':'oil'}
  }
  // The change to begin with moves its own dial, so the steps never say otherwise.
  const adjust=(t,dial)=>dial?{...t,T:{...t.T,...dial.T},C:{...t.C,...dial.C}}:t

  // ---- The dials in words.
  const words={
    wash:{3:'朝も夜も、洗顔料で洗う',2:'朝も夜も。泡は短く',1:'洗顔料は夜だけ。朝はぬるま湯'},
    T:{0:'塗らない',1:'額は手に残った分。鼻はなし',2:'薄く',3:'しっかり'},C:{0:'塗らない',1:'ごく薄く',2:'薄く',3:'しっかり'}}
  const order=({T,C})=>T.wash>Math.max(1,C.wash)?'額と鼻から先に、こすらず。頬は最後に、短く':T.wash>2?'額と鼻から先に、こすらず流す':'泡は短く、こすらずに流す'
  function morning(t){
    if(t.C.wash<2)return t.T.wash<2?{name:'ぬるま湯',how:'洗顔料は使わず、こすらずに流す'}:{name:'洗顔料',how:'額・鼻・鼻のわきだけ。頬は、ぬるま湯で流す'}
    return {name:'洗顔料',how:order(t)}
  }
  const evening=t=>({name:'洗顔料',how:t.T.wash<2?'湯はぬるく、泡は短く。こすらずに流す':order(t)})
  function apply({T,C}){
    if(T.moist>1)return C.moist>T.moist?'頬と口もとはしっかり、額と鼻は薄く':'顔全体に、薄く'
    return (C.moist>2?'頬と口もとに、しっかり。':'頬と口もとに、薄く。')+(T.moist?'額は手に残った分だけ、鼻には塗らない':'額と鼻には塗らない')
  }
  const line=t=>t.id==='unsure'?'':'“'+t.name+'”のようですね。'

  // ---- Going wrong, and the one step back. "sign｜step", by the kind of change.
  const turns={
    moist:t=>t.greasy?'額や鼻がベタつく、ざらつくなら｜減らすのは量ではなく、塗る場所です。頬だけ続けて、洗う力は強めません。':'ベタつく、ざらつくなら｜そこだけ塗るのを休み、乾く所だけ続けます。洗う力は強めません。',
    gentle:()=>'鼻がざらつく、角栓が増えるなら｜額と鼻だけ、泡を先にのせて、朝も夜も洗います。こする力は戻しません。',
    cheek:()=>'頬までざらつくなら｜頬にも、短く泡をのせます。額と鼻は変えません。',
    bare:t=>'額がつっぱる、粉をふくなら｜'+(t.T.moist?'額だけ、薄く塗ります。':'手に残った分だけ、額にも塗ります。')+'鼻と頬は、そのまま変えません。',
    zone:()=>'鼻が粉をふく、しみるなら｜額と鼻の洗顔料を、夜だけにします。頬は変えません。',
    foam:()=>'つっぱりが増えるなら｜朝の泡は、鼻と鼻のわきだけにします。頬は、ぬるま湯のままです。',
    acid:()=>'つっぱる、しみるなら｜2日に1回に減らします。続くなら、前の洗顔料に戻します。',
    med:()=>'つっぱる、皮がむけるなら｜夜だけにして、朝は前の洗顔料に戻します。',
    nia:()=>'赤くなる、ベタつくなら｜前の保湿剤に戻します。代わりのものも、すぐには足しません。',
    retinol:()=>'赤くなる、皮がむけるなら｜1週間休み、保湿だけにします。落ち着いたら、週1回からやり直します。',
    sun:()=>'ベタつく、ざらつくなら｜やめずに、軽いジェルに替えます。夜は、洗顔料で落とします。',
    press:()=>'押さえた所が赤くなるなら｜昼の1回だけに減らします。こすらず、あてるだけにします。',
    rest:()=>'休む間に乾くなら｜足すのは、いつもの保湿剤だけにします。代わりの美容液は使いません。',
    clinic:()=>'待つ間に乾く、しみるなら｜新しいものは足さず、洗顔料・保湿剤・日焼け止めの3つに戻します。',
    still:()=>'途中で別の悩みが出たら｜ケアは変えていないので、季節や体調を先に疑えます。慌てて足さずに、日付だけ控えます。'
  }
  const turn=(act,t)=>turns[act](t)
  // Which answer to 「別の悩みが出たことは？」 a new trouble means, after that kind of change.
  const flips={moist:{oily:'moist',acne:'moist'},gentle:{oily:'gentle',acne:'gentle'},cheek:{oily:'gentle',acne:'gentle'},zone:{dry:'strong'},foam:{dry:'strong'},med:{dry:'strong'},acid:{dry:'peel'},nia:{dry:'serum'},retinol:{dry:'serum'}}
  const flip=(act,trouble)=>flips[act]?.[trouble]||''
  const troubles=[['oily','ベタつき・ざらつき・角栓'],['acne','吹き出物が増えた'],['dry','つっぱり・粉ふき'],['red','赤み・ヒリつき・かゆみ']]

  // ---- The card.
  const papers=['facemap','symptomtype','agree60','film','oilydry','same','season'],pages=['pick','simple']
  // Skin moves with the seasons, so the reading has a date to be looked at again.
  const review=at=>{const m=new Date(at).getMonth()+1;return ([3,6,9,12,15].find(x=>x>=m+2)-1)%12+1}
  const map=()=>'<svg viewBox="0 0 200 208" aria-hidden="true"><path class="skin33" d="M36 92C34 42 62 14 100 14s66 28 64 78c-2 60-29 110-64 110S38 152 36 92Z"/><path class="cheek33" d="M45 112c-2 38 20 74 55 74s57-36 55-74c-7-8-25-5-29 8-3 16-9 26-26 26s-23-10-26-26c-4-13-22-16-29-8Z"/><path class="oil33" d="M55 58c5-22 23-30 45-30s40 8 45 30c1 12-13 18-26 20-5 13-3 30 2 44 3 12-7 19-21 19s-24-7-21-19c5-14 7-31 2-44-13-2-27-8-26-20Z"/><path class="line33" d="M58 96c5 5 13 5 18 0M124 96c5 5 13 5 18 0M86 164c8 7 20 7 28 0"/></svg>'
  const dots=(n,max)=>'<span class="dots33" aria-hidden="true">'+Array.from({length:max},(_,i)=>'<i'+(i<n?' class="on33"':'')+'></i>').join('')+'</span>'
  const dial=(z,{wash,moist})=>`<div class="zone33 ${z}33"><b>${zones[z]}</b><dl><div><dt>洗う</dt><dd>${dots(wash,3)}<span>${words.wash[wash]}</span></dd></div><div><dt>塗る</dt><dd>${dots(moist,3)}<span>${words[z][moist]}</span></dd></div></dl></div>`
  const steps=[['夜','洗って30分、何も塗らずに待つ','つっぱるのは頬だけか、顔全体か。ベタつくのはどこかを見ます。'],['次の日の15時','ティッシュを、5秒ずつあてる','額・鼻・頬に1枚ずつ、押さえるだけ。透けた所が、あぶらの出る所です。'],['ちがっていたら','答えを直す','見立ても、朝と夜の手順も、その場で組み直します。']]
  function card(t,{btn,phrase=x=>x,at=Date.now()}){
    const ask=t.missing[0]||'',fix=(id,label)=>btn('fix28',label,'link24',id)
    const check=`<ol class="check33">${steps.map(([when,head,text])=>'<li><small>'+when+'</small><b>'+head+'</b><p>'+text+'</p></li>').join('')}</ol>
        <p class="fix33">${fix('feel','洗顔後の答えを直す')}${fix(t.oilFrom,'あぶらの答えを直す')}</p>`
    const notes=`${t.id==='inner'?'<p class="meta">「インナードライ」は化粧品の世界の呼び方です。病名でも、測り方が決まっている言葉でもありません。</p>':''}
        <p class="meta">あごは、人によって分かれます。ざらつくなら額と鼻の側、つっぱるなら頬の側で考えます。</p>
        <p class="meta">肌は、季節と年齢で動きます。次に確かめる目安は、${review(at)}月ごろです。</p>
        <p class="meta">塗り分けや洗い分けそのものを比べた試験は、探した範囲では見つかりませんでした。顔の場所ごとの測定と、学会の案内から組み立てた見立てです。</p>`
    return `<div class="type33"><div class="head33"><div><p class="label33">肌タイプの見立て</p><h3>${phrase(t.name)}</h3>${t.aka?'<p class="aka33">'+t.aka+'</p>':''}</div>${map()}</div>
      <p class="why33">${ask?'あと'+t.missing.length+'問で、あなたの肌タイプが分かります。それまでは、額と鼻、頬を分けて考えておきます。':t.why}</p>
      ${ask?btn('fix28',(ask==='oil'?'「昼すぎのあぶら」':'「洗顔後の肌」')+'に答える','main24 full',ask):''}
      <div class="zones33">${dial('T',t.T)}${dial('C',t.C)}</div>
      <dl class="trap33"><div><dt>落とし穴</dt><dd>${t.trap}</dd></div><div><dt>裏目に出さないコツ</dt><dd>${t.key}</dd></div></dl>
      <details class="how33" ${t.id==='unsure'?'open':''}><summary>1日で確かめる方法</summary>${check}${notes}</details>${SkinProof.fold(papers,pages,'この見立ての根拠')}</div>`
  }
  return {types,zones,grid,read,adjust,morning,evening,apply,line,turns,turn,flip,troubles,papers,pages,review,card}
})()
