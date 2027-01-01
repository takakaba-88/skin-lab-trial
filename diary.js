'use strict'
// The visitor's own record: what they started, and the same pictures answered
// again later. It compares answers, not photographs, and never claims a cause.
const SkinDiary=(()=>{
  const DAY=864e5,marks=[30,60,90],most=60
  const midnight=t=>{const d=new Date(t);d.setHours(0,0,0,0);return d.getTime()}
  // Rounded so that a clock change never adds or loses a day.
  const dayOf=(from,to)=>Math.max(0,Math.round((midnight(to)-midnight(from))/DAY))
  const zero=['0','ほとんど気にならない']
  const uses=[['most','ほぼ毎日'],['half','半分くらい'],['stop','途中でやめた・ほとんどできなかった']]
  const troubles=[['none','なかった'],['sting','しみた・痛い'],['red','赤くなった'],['itch','かゆい'],['acne','吹き出物が増えた'],['oily','ベタつき・角栓が増えた'],['dry','つっぱる・粉をふく'],['tone','色が抜けた・黒ずんだ'],['other','そのほか']]
  const starts={wash:'洗顔料',cream:'保湿剤',sun:'日焼け止め',care:'薬用の化粧水・クリーム',serum:'気になる成分の入ったもの',habit:'普段の習慣の見直し',other:'そのほかのもの',keep:'今のケアのまま'}
  // One thing better and another worse: what helped stays, and only the place that
  // suffered goes back. By what was started and which trouble came.
  const sides={
    cream:{oily:'保湿剤は、額と鼻だけ塗るのをやめて、頬は続けます。洗う力は強めません。',dry:'増やす前に、頬だけ濃いものに替えて比べます。額と鼻は、今のままです。'},
    wash:{oily:'額・鼻・鼻のわきは、朝も夜も洗顔料の泡で先に洗います。頬の洗い方は、今のままです。',dry:'頬だけ、泡を短くします。額と鼻の洗顔料は減らしません。'},
    sun:{oily:'日焼け止めはやめずに、軽いジェルに替えます。夜は、洗顔料で落とします。',dry:'頬だけ、先に保湿剤を塗ってから重ねます。'},
    care:{oily:'額と鼻には休み、頬だけ続けます。',dry:'1週間休みます。落ち着いたら、週2回から戻します。'},
    habit:{oily:'見直した習慣は残して、額と鼻だけ、泡を先にのせて洗います。',dry:'見直した習慣は残して、頬だけ保湿剤を重ねます。'},
    other:{oily:'始めたものは、額と鼻だけ休みます。頬は、続けてかまいません。',dry:'始めたものは、1週間休みます。落ち着いたら、1日おきから戻します。'},
    keep:{oily:'ケアは変えていないので、季節や体調のほうを先に疑えます。足さずに、2週間後にもう一度記録します。',dry:'ケアは変えていないので、季節や体調のほうを先に疑えます。頬だけ保湿剤を重ねて、2週間後にもう一度記録します。'}
  }
  sides.serum=sides.care
  // The same trouble in the words of the consultation, so it is not suggested again.
  const lessons={cream:{oily:'moist',acne:'moist'},wash:{oily:'gentle',dry:'strong'},care:{dry:'serum',sting:'serum',red:'serum',itch:'serum'}}
  lessons.serum=lessons.care
  const lesson=(plan,entry)=>entry.bad.map(x=>lessons[plan.what]?.[x]).find(Boolean)||''
  const changes=(plan,entry)=>Object.keys(plan.lv).filter(k=>entry.lv[k]!==undefined).map(k=>({k,from:Number(plan.lv[k]),to:Number(entry.lv[k])}))
  // One plain recommendation from the latest answers.
  function judge(plan,entry,names){
    const day=dayOf(plan.at,entry.at),list=changes(plan,entry),called=l=>l.map(x=>names[x.k]).join('、')
    const worse=list.filter(x=>x.to>x.from),better=list.filter(x=>x.to<x.from),same=list.filter(x=>x.to===x.from&&x.to>0)
    const out=(tone,title,...text)=>({tone,title,text:text.filter(Boolean),day,worse,better,same})
    const has=k=>same.some(x=>x.k===k)
    // The caution every cosmetic carries in Japan: stop, and ask a dermatologist.
    if(entry.bad.includes('tone'))return out('stop','使うのをやめて、皮膚科に相談しましょう','色が抜ける、黒ずむという変化は、化粧品の注意書きで、使うのをやめて皮膚科に相談するようすすめられているものです。使っていた商品を、そのまま持っていきましょう。')
    if(entry.bad.some(x=>['sting','red','itch'].includes(x)))return out('stop','始めたものは、いったんやめましょう','刺激やかゆみが出ています。落ち着くまで新しいものを足さず、続くときや強いときは皮膚科に相談してください。','水ぶくれ、皮むけ、急な腫れ、熱、息苦しさがあるときは、待たずに医療機関へ。')
    if(entry.use==='stop')return out('wait','続けられるものに替えましょう','途中でやめたため、合うかどうかはまだわかりません。使い心地や手間が理由なら、もっと軽いもの、手順の少ないものを選び直せます。')
    if(worse.length||entry.bad.includes('acne'))return out('stop','足したものをやめて、様子を見ましょう',(called(worse)||'吹き出物')+'が、始めたときより強くなっています。季節や体調の影響もありますが、いったん元のケアに戻すと見分けやすくなります。','戻しても続くときは、皮膚科に相談してください。')
    const side=['oily','dry'].filter(x=>entry.bad.includes(x)).map(x=>sides[plan.what][x]),odd=entry.bad.includes('other'),calm=['keep','habit'].includes(plan.what)
    if(side.length)return out('wait',better.length?'良くなった所は残して、1か所だけ戻しましょう':'全部はやめずに、1か所だけ直しましょう',better.length?called(better)+'は、始めたときより軽くなっています。':'',...side,odd?'そのほかの困りごとは、日付と様子を書きとめておきます。':'','2週間たったら、もう一度記録しましょう。続くときや、つらいときは皮膚科に相談してください。')
    // A trouble outside the list cannot be read, so only the newest thing is taken away.
    if(odd)return out('wait',calm?'日付と様子を、書きとめておきましょう':'始めたものだけ、2週間休んでみましょう',better.length?called(better)+'は、始めたときより軽くなっています。':'',calm?'ケアは大きく変えていないので、季節や体調、飲んでいる薬が関わることもあります。':'ほかは、今のままにします。休んで引くなら、それが合わなかったのかもしれません。','続くときや、つらいときは、皮膚科に相談してください。')
    if(day<28)return out('wait','まだ判断する時期ではありません',better.length?called(better)+'は軽くなっています。このまま続けてみましょう。':'変化が出るには早い時期です。刺激がなければ続けましょう。')
    const half=entry.use==='half'?'使えた日が半分くらいなので、はっきりとは言えません。':''
    const longer=has('spots')||has('mark')?(has('spots')?'シミ':'跡の色')+'は、薄くなるまで6〜12か月、深いものは年単位とされます。日焼け止めを続けましょう。':''
    const doctor=has('acne')&&day>=56?'ニキビは8週間たっても変わらなければ、皮膚科の治療も選択肢です。':has('red')?'続く赤みは、化粧品を替える前に皮膚科で確かめましょう。':''
    if(better.length)return out('good','このまま続けましょう',called(better)+'が、始めたときより軽くなっています。'+half,longer,doctor)
    if(!same.length)return out('good','今のケアを続けましょう','気になることは落ち着いています。買い足す必要はありません。')
    const adjust=same.some(x=>['dry','lines','shine'].includes(x.k))?'塗る量や質感を1つだけ見直してみましょう。変えるのは一度に1つです。':''
    return out('wait','変わっていません',half,adjust,longer,doctor||(has('pores')?'毛穴の形は、化粧品では変わりにくいものです。詰まりや刺激が増えていなければ十分です。':has('sag')||has('eyes')?'影や、重さで動く線は、化粧品では変わりにくいものです。変わらないのは、ケアの失敗ではありません。':''))
  }
  const nextMark=(plan,log)=>marks.find(m=>!log.some(x=>dayOf(plan.at,x.at)>=m-3))||null
  // Lines of a calendar file hold 75 bytes; a longer one goes on after a space.
  const fold=line=>{
    let out='',size=0
    for(const c of line){const n=encodeURIComponent(c).replace(/%../g,'_').length;if(size+n>74){out+='\r\n ';size=1}out+=c;size+=n}
    return out
  }
  // check: the day the first suggestion is to be checked, when it is still ahead.
  // url or note: how to come back on the day.
  const entries=(plan,check)=>[...(check?[[dayOf(plan.at,check),'答え合わせの日']]:[]),...marks.map(n=>[n,n+'日目の記録'])]
  const dayAt=(plan,n)=>{const d=new Date(midnight(plan.at));return new Date(d.getFullYear(),d.getMonth(),d.getDate()+n)}
  function calendar(plan,check=0,{url='',note=''}={}){
    const stamp=t=>{const d=new Date(t);return ''+d.getFullYear()+String(d.getMonth()+1).padStart(2,'0')+String(d.getDate()).padStart(2,'0')}
    // Titles carry no skin details, because calendars are often shared.
    const days=entries(plan,check)
    const way=[...(note||url?[fold('DESCRIPTION:'+(note||url))]:[]),...(url?[fold('URL:'+url)]:[])]
    return ['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//SKIN LAB//Record//JA',...days.flatMap(([n,title],i)=>['BEGIN:VEVENT','UID:skinlab-'+plan.at+'-'+(check&&!i?'c':'')+n,'DTSTAMP:'+stamp(plan.at)+'T000000Z',
      'DTSTART;VALUE=DATE:'+stamp(dayAt(plan,n)),'DTEND;VALUE=DATE:'+stamp(dayAt(plan,n+1)),'SUMMARY:SKIN LAB '+title,...way,'END:VEVENT']),'END:VCALENDAR',''].join('\r\n')
  }

  function create({btn,icon,esc,state,karte,date,now=Date.now}){
    const names=Object.fromEntries(Object.entries(SkinKarte.concerns).map(([k,c])=>[k,c.name]))
    const skin=()=>state().skin||{answers:{},verdicts:{},ng:[]}
    const log=()=>skin().log||[]
    let draft=null
    const picture=(k,v)=>SkinKarte.picture(k+'L',String(v))
    const word=v=>v==='0'?zero[1]:SkinKarte.questions.dryL.o.find(([k])=>k===v)?.[1]||''
    function options(){
      const r=karte.result(),map={洗顔料:'wash',保湿剤:'cream',日焼け止め:'sun','薬用の化粧水・クリーム':'care'}
      const kinds=r.products.map(p=>map[p.kind]).filter(Boolean)
      return [...new Set([...kinds,...(r.keys.length?['serum']:[]),...(r.habits.length?['habit']:[]),...(r.stop?[]:['other']),'keep'])]
    }
    function begin(what){
      if(!karte.done()||!options().includes(what))return false
      const a=skin().answers,lv={}
      // Without a concern there is no level to compare: the record asks how it went, and what went wrong.
      for(const k of karte.result().care)lv[k]=k==='base'?'0':a[k+'L']||'2'
      state().skin.plan={at:now(),what,lv};state().skin.log=[]
      return true
    }
    function open(){draft={step:0,lv:{},use:'',bad:[]}}
    const order=()=>Object.keys(skin().plan.lv).filter(k=>k!=='base')
    function pick(v){
      const keys=order()
      if(draft.step<keys.length){if(!['0','1','2','3'].includes(v))return;draft.lv[keys[draft.step]]=v;draft.step++}
      else if(draft.step===keys.length){if(!uses.some(([k])=>k===v))return;draft.use=v;draft.step++}
      else if(troubles.some(([k])=>k===v)){
        if(v==='none')draft.bad=['none']
        else{draft.bad=draft.bad.filter(x=>x!=='none');draft.bad=draft.bad.includes(v)?draft.bad.filter(x=>x!==v):[...draft.bad,v]}
        return 'stay'
      }
    }
    const previous=()=>draft.step>0?(draft.step--,true):false
    function save(){
      if(!draft?.use||!draft.bad.length)return false
      const at=now(),s=state().skin,rest=log().filter(x=>dayOf(x.at,at)!==0||midnight(x.at)!==midnight(at))
      s.log=[...rest,{at,lv:draft.lv,use:draft.use,bad:draft.bad.filter(x=>x!=='none')}].sort((a,b)=>a.at-b.at).slice(-most)
      draft=null
      return true
    }
    function check(){
      const keys=order(),n=draft.step,total=keys.length+2,say=n===0?'おかえりなさい。今日の肌を、見せてください。':n<keys.length?'ありがとうございます。次はこちら。':n===keys.length?'続けてみて、どうでしたか？':'最後の質問です。'
      const open_=`<div class="ask27"><div class="talk31"><div data-drop="${tone()}" data-smile=".8"></div><p class="say31" role="status">${say}</p></div><div class="card31"><p class="chapter28"><b>今日の肌</b><span>${n+1} / ${total}</span></p><div class="bar27"><progress max="${total}" value="${n+1}" aria-label="記録の進み具合"></progress></div><div class="step31" data-q="${n}">`
      const prev='</div><div class="foot31">'+(n?btn('prev28','前の質問','link24'):'')+'</div></div></div>'
      if(n<keys.length){
        const k=keys[n]
        return `${open_}<h3 tabindex="-1">${names[k]}は、今どのくらい？</h3><p class="meta">いちばん近い絵を選んでください。始めたときの答えは、記録した後に見比べられます。</p>
          <div class="pics27">${[zero,...SkinKarte.questions[k+'L'].o].map(([v,t])=>btn('pick28',picture(k,v)+'<span>'+t+'</span>','pic27',v,'aria-pressed="'+(draft.lv[k]===v)+'"')).join('')}</div>${prev}`
      }
      if(n===keys.length)return `${open_}<h3 tabindex="-1">「${starts[skin().plan.what]}」は続けられましたか？</h3><div class="opts27">${uses.map(([v,t])=>btn('pick28',t,'opt27',v,'aria-pressed="'+(draft.use===v)+'"')).join('')}</div>${prev}`
      return `${open_}<h3 tabindex="-1">困ったことはありましたか？</h3><div class="opts27">${troubles.map(([v,t])=>btn('pick28',t,'opt27',v,'aria-pressed="'+draft.bad.includes(v)+'"')).join('')}</div>
        </div><div class="go31">${btn('save28','記録する','main24 full','',draft.bad.length?'':'disabled')}</div>${prev.slice(6)}`
    }
    // The pictures of the next pages, so that they are at hand when their turn comes.
    const ahead=()=>skin().plan?order().slice(draft?draft.step+1:0).flatMap(k=>['0','1','2','3'].map(v=>SkinKarte.pictureFile(k+'L',v))):[]
    const tone=()=>draft?order()[draft.step]||'pores':'pores'
    // The day the first suggestion is to be checked, while it is still ahead.
    const checkDay=()=>{const at=karte.checkAt();return at>now()?at:0}
    function learned(){
      const plan=skin().plan,last=log().at(-1),v=plan&&last?lesson(plan,last):''
      return v&&!karte.knows(v)?v:''
    }
    const pair=(plan,entry)=>changes(plan,entry).map(({k,from,to})=>`<div class="item26 pair28"><p class="itemHead27"><b>${names[k]}</b><small class="${to<from?'':to>from?'up28':'even28'}">${to<from?(from-to)+'段階 軽い':to>from?(to-from)+'段階 強い':'同じ'}</small></p>
      <div class="duo27">${[['はじめ',from],[dayOf(plan.at,entry.at)+'日目',to]].map(([t,v])=>'<figure>'+picture(k,v)+'<figcaption>'+t+'<small>'+word(String(v))+'</small></figcaption></figure>').join('')}</div></div>`).join('')
    function view(){
      if(!karte.done())return `<div class="first24">${icon('note',40)}<h3>まず、今の肌を残しましょう</h3><p>肌の相談に答えると、それが「はじめの記録」になります。30日、60日、90日に同じ絵で答えると、変化を見比べられます。</p>${btn('ask27','肌の相談をはじめる','main24 full')}</div>`
      const plan=skin().plan
      if(!plan){
        const stop=karte.result().stop
        return `<div class="guidePath26"><div class="opening26"><h3>何を始めますか？</h3><p>${stop?'いまは症状があるため、新しいものは足さずに記録だけ始めましょう。':'1つだけ選びます。一度にいくつも変えると、何が合ったのかわからなくなるためです。'}</p></div>
          <div class="opts27">${options().map(k=>btn('begin28',starts[k],'opt27',k)).join('')}</div><p class="meta">選んだ日から数えます。はじめの記録には、相談の答えを使います。</p></div>`
      }
      const day=dayOf(plan.at,now()),l=log(),last=l[l.length-1],mark=nextMark(plan,l),v=last&&judge(plan,last,names),done=last&&dayOf(last.at,now())===0
      return `<div class="guidePath26"><div class="opening26"><p class="day28"><b>${day}</b>日目</p><p>${starts[plan.what]}　／　${date(plan.at)}から</p>
          <ol class="track28">${marks.map(m=>'<li class="'+(l.some(x=>dayOf(plan.at,x.at)>=m-3)?'on28':'')+'">'+m+'日</li>').join('')}</ol>
          <p class="meta">${mark?(mark>day?'次の目安は'+mark+'日目、あと'+(mark-day)+'日です。気になる変化があれば、いつでも記録できます。':mark+'日目の記録をつけましょう。'):'90日の記録がそろいました。続けて記録することもできます。'}</p>
          ${checkDay()?'<p class="meta">提案の答え合わせは、'+date(checkDay())+'です。</p>':''}
          ${btn('check28',icon('pen',18)+(done?'今日の記録をつけ直す':'今日の肌を記録する'),'main24 full')}</div>
        ${v?`<div class="verdict28 ${v.tone}28"><small>${v.day}日目の記録から</small><b>${v.title}</b>${v.text.map(t=>'<p>'+t+'</p>').join('')}${learned()?btn('lesson33','裏目に出たことを、提案に反映する','main24 full'):''}${v.tone==='stop'?btn('learn27','合わなかったものを登録する','minor full'):''}</div>
          ${changes(plan,last).length?'<h3>はじめと見比べる</h3>'+pair(plan,last)+'<p class="meta">選んだ絵の比較です。季節、体調、ほかの化粧品も影響するため、始めたもののおかげ、せいとは限りません。</p>':''}`:''}
        ${l.length?'<details class="more27"><summary>これまでの記録　'+l.length+'件</summary>'+l.slice().reverse().map(x=>'<div class="row28"><span><b>'+dayOf(plan.at,x.at)+'日目</b>　'+date(x.at)+'<br><small>'+Object.entries(x.lv).map(([k,n])=>names[k]+'：'+word(n)).join('、')+(x.bad.length?'　困ったことあり':'')+'</small></span>'+btn('drop28','削除','danger24',x.at)+'</div>').join('')+'</details>':''}
        ${mark&&mark>day?btn('ics28',icon('download',18)+'30・60・90日をカレンダーに入れる','minor full'):''}
        ${btn('renew28','新しく始め直す','link24 full')}</div>`
    }
    return {view,check,ahead,tone,open,pick,previous,save,begin,learned,drafting:()=>!!draft,forget:()=>{draft=null},
      drop:at=>{state().skin.log=log().filter(x=>x.at!==at)},renew:()=>{delete state().skin.plan;delete state().skin.log},ics:way=>calendar(skin().plan,checkDay(),way),
      // The days still to come, for someone who writes them down.
      days:()=>entries(skin().plan,checkDay()).map(([n,title])=>[dayAt(skin().plan,n).getTime(),title]).filter(([t])=>t>now()).sort((a,b)=>a[0]-b[0])}
  }
  return {dayOf,judge,nextMark,calendar,starts,troubles,sides,lesson,create}
})()
