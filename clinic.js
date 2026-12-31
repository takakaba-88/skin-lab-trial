'use strict'
// What a clinic or a salon needs first: when to be seen, what to say before a
// treatment, one page to hand over, and a mode for a shared tablet. The guidance
// is the same for every visitor; a line is marked only because the visitor chose
// the same words. It never names a disease, grades it, or decides for anyone.
const SkinClinic=(()=>{
  // The day every page and paper behind this file was last opened.
  const checked='2026年12月23〜27日'
  const list=v=>Array.isArray(v)?v:v===undefined?[]:[v]
  const has=(a,q,...v)=>v.some(x=>list(a[q]).includes(x))
  // Urgent signs are asked, and count, only beside a present symptom.
  const sore=a=>list(a.now).some(v=>v!=='none')
  const signs=a=>sore(a)?list(a.alarm).filter(v=>v!=='none'):[]
  const told=(...v)=>a=>signs(a).some(x=>v.includes(x))
  const acne=a=>list(a.care).includes('acne'),mark=a=>list(a.care).includes('mark')
  const alarm={q:'次のどれかはありますか？',note:'急いだほうがよい症状がないか、先に確かめます。かさかさの粉や、こすれて薄くむけただけのときは、選ばなくてかまいません。',multi:true,o:[
    ['breath','息苦しい、のどがしまる感じ、唇や舌が急に腫れた'],['blister','水ぶくれができる、皮がべろりとむける、口・唇・目がただれる'],
    ['spread','赤みや腫れが急に広がる、さわると熱い、熱や寒気がある'],['eyes','目が痛い、見えにくい、目や鼻のまわりに水ぶくれがある'],['none','どれもない']]}

  // ---- When to be seen. [words, does the visitor's own answer say the same]
  const hurry=[
    {when:'すぐに119番',css:'today31',rows:[
      ['唇・口・のどが急に腫れた。息苦しい、のどがしまる感じがする',told('breath')],
      ['顔色が急に青白くなった。意識がぼんやりする、気を失った']],pages:['nhsana','pmda']},
    {when:'いますぐ医療機関へ',css:'today31',note:'夜や休日も待たないでください。薬を飲んでいる方は、処方した医師か薬剤師にもすぐ連絡を。',rows:[
      ['水ぶくれができる、皮がべろりとむける、口・唇・目がただれる',told('blister')],
      ['赤みや腫れが急に広がる、さわると熱い。熱や寒気がある',told('spread')],
      ['薬（市販の薬も）を飲んでいて、38℃以上の熱、目の充血、のどの痛み、皮膚の広い範囲の赤みが出た']],pages:['sjs','nhssjs','nhscell','aadrash']},
    {when:'きょうのうちに受診',css:'soon31',rows:[
      ['目が痛い、見えにくい、まぶしい。目や鼻のまわりに水ぶくれがある（眼科か皮膚科）',told('eyes')],
      ['顔や体の片側だけに、痛みのあるブツブツや水ぶくれが出た（薬は、出てから3日以内に始めるのがよいとされます）'],
      ['腫れて痛い。ただれて、汁や膿（うみ）が出る',a=>has(a,'now','swell')],
      ['白目や肌が黄色くなった。尿の色が濃い、体がかゆいこともある（内科）'],
      ['顔や足のむくみが急に出た、強くなっていく（内科。息苦しい、胸が痛いときは119番）']],pages:['nhseye','nhsshing','nhsecz','nhsjaun','nhsswell']},
    {when:'近いうちに皮膚科へ',css:'',rows:[
      ['赤みが2週間を超えて続く',a=>has(a,'now','long')],
      ['かゆみやヒリヒリ、急に出た赤みやブツブツが続く、くり返す',a=>has(a,'now','itch','pain','rash')],
      ['化粧品を使った所の色が、白く抜けた、黒ずんだ（使うのをやめて相談）'],
      ['シミやほくろの形・色・大きさが変わった。左右の形が違う、ふちがギザギザ、色にむらがある、直径6mm以上',a=>list(a.care).includes('spots')&&a.spotsC==='yes'],
      ['4週間を超えて、痛む、かゆい、血が出る、かさぶたになる、という所がある'],
      ['ニキビの数が多い、深くて痛い、へこみや盛り上がりの跡が残っている',a=>acne(a)&&(a.acneT==='deep'||a.acneN==='n21'||a.acneS==='dent')||mark(a)&&['dent','raise'].includes(a.markT)],
      ['ニキビの手当てを続けても、良くならない',a=>(acne(a)||mark(a)&&a.markN==='yes')&&has(a,'since','half','year')&&list(a.tried).some(v=>v!=='none')],
      ['疲れやすい、息が切れる、いつもより青白い（内科）',a=>list(a.care).includes('dull')&&a.dullT==='pale'],
      ['肌のことで気持ちがふさぐ、人に会うのがつらい'],
      ['この表にない症状が、つらい、気になる',a=>has(a,'now','other')]],pages:['redness','nhscontact','jpcaution','jpmole','nhsskin','nhsacne','jpacne16','aadscar','nhsiron']}
  ]
  const near=a=>hurry.flatMap(g=>g.rows.filter(([,fits])=>fits?.(a)).map(([text])=>({when:g.when,text})))
  const table=a=>'<ul class="hurry31">'+hurry.map(g=>'<li class="'+g.css+'"><b>'+g.when+'</b><ul>'+g.rows.map(([text,fits])=>
    fits?.(a)?'<li class="on31">'+text+'<em>あなたが選んだ答えと同じです</em></li>':'<li>'+text+'</li>').join('')+'</ul>'+(g.note?'<p>'+g.note+'</p>':'')+'</li>').join('')+'</ul>'
  const phones=`<ul class="phones31"><li><a href="tel:119">119</a><span>命に関わると感じたら、迷わずに</span></li><li><a href="tel:%237119">#7119</a><span>救急車を呼ぶか、病院に行くか迷うとき（使えない地域もあります）</span></li><li><a href="tel:%238000">#8000</a><span>15歳未満の、夜や休日の急な症状</span></li></ul>`
  const guide=a=>`<div class="use26"><h3>受診の目安</h3><p class="meta">どなたにも同じ、一般的な目安です。選んだ答えと同じ言葉の所にだけ、印を付けています。診断ではありません。</p>${table(a)}
    <p class="meta">当てはまらなくても、心配なとき、よくならないときは受診してください。</p>${phones}${SkinProof.fold([],[...new Set(hurry.flatMap(g=>g.pages)),'tel7119','tel8000','qsuke'],'この目安のもと')}</div>`

  // Shown the moment an urgent sign is chosen, before any other question.
  function urgent(a,{btn,guest=false}){
    const call=told('breath')(a),fast=told('blister','spread')(a),show=guest?'<p class="staff31">この画面を、スタッフに見せてください。</p>':''
    const group=hurry[call?0:fast?1:2]
    const wrong=btn('back',call||fast?'まちがえて選んだので、戻る':'戻って選び直す','link24 full')
    if(call)return `<div class="urgent31 call31"><h3 tabindex="-1">すぐに119番へ<br>電話してください</h3>${show}<p>唇や舌の急な腫れ、息苦しさ、のどがしまる感じは、救急車を呼ぶ症状として、公的な案内に挙げられています。</p>
      <p><b>処方された自己注射薬があれば、先に使ってください。</b></p><a class="dial31" href="tel:119">119番に電話する</a><ul><li>ひとりなら、近くの人を呼ぶ</li><li>立ったり歩いたりせず、横になって待つ。息が苦しいときは、ゆっくり上体を起こす。妊娠中は、左を下にする</li><li>5分たっても良くならず、2本目の自己注射薬があれば使う</li></ul>
      ${SkinProof.fold([],group.pages,'この案内のもと')}${wrong}</div>`
    return `<div class="urgent31"><h3 tabindex="-1">${fast?'いますぐ、医療機関に<br>連絡してください':'きょうのうちに、<br>眼科か皮膚科へ'}</h3>${show}
      <p>${fast?'夜や休日でも、待たないほうがよい症状として、公的な案内に挙げられているものです。':'目のまわりの痛みや見えにくさは、早めの受診がすすめられている症状です。'}化粧品は、いったんすべて休んでください。</p>
      ${fast?'<p class="staff31">ぐったりする、息や脈が速い、意識がぼんやりするときは、119番へ。</p>':''}
      <h4>伝えること</h4><ul><li>いつから、体のどこに出て、どう広がったか</li><li>熱があるか</li><li>この1か月に飲んだ薬と、新しく使った化粧品。始めた日</li></ul>
      ${fast?'<p>薬を飲んでいる方は、処方した医師か薬剤師にも、すぐに連絡してください。</p>':''}${phones}${SkinProof.fold([],[...group.pages,'tel7119','tel8000','qsuke'],'この案内のもと')}
      ${btn('goOn31','続きを答えて、伝えるシートを作る','main24 full')}${wrong}</div>`
  }

  // ---- Before a treatment. [words to tap, words on the sheet, why, pages, papers]
  const before={
    meds:['飲み薬・塗り薬・サプリを使っている','薬・サプリを使用中','市販のものも含めて、名前を伝えてください。受けられる施術や、出せる薬が変わることがあります。',['aadpeel','fda'],[]],
    strong:['レチノールやピーリング剤を、顔に使っている','レチノール・ピーリング剤を使用中','顔のワックス脱毛では、2〜5日前から休むようすすめられています。',['aadwax'],[]],
    iso:['イソトレチノインを、この半年以内に飲んだ','半年以内にイソトレチノインを服用','ワックス脱毛は、6か月たつまで避けるようすすめられています。ほかの施術は種類で扱いが違うため、担当者が判断します。',['aadwax','aadpeel'],['isotret']],
    rash:['薬・化粧品・金属・食べ物・ゴム手袋で、かぶれやアレルギーが出たことがある','かぶれ・アレルギーの経験あり','何で、どうなったかを伝えてください。使うものや器具を変えることがあります。',['este','jprash'],[]],
    keloid:['傷あとが、盛り上がって残りやすい','傷あとが盛り上がりやすい','跡が残りやすい体質があるとされています。',['jpkeloid','aadlaser'],[]],
    herpes:['唇や口のまわりに、水ぶくれをくり返す','口まわりの水ぶくれをくり返す','顔のレーザーのあとに、ぶり返した人が報告されています。',['aadpeel','aadlaser'],['herpes']],
    sun:['最近、強く日焼けした','最近、強く日焼けした','日焼けした肌への光の施術では、副作用が多かったと報告されています。',['aadlaser','aadwax'],['hairlaser','layerror']],
    done:['最近、脱毛・ピーリング・レーザーなどを受けた','最近、美容の施術を受けた','いつ、何を受けたかを伝えてください。',['aadpeel'],[]],
    harm:['前に受けた施術で、かぶれ・やけど・色の変化が出た','過去の施術で肌のトラブルあり','同じことをくり返さないための、大事な手がかりです。',['este'],[]],
    ill:['治療中の病気がある（糖尿病、免疫の病気、血が止まりにくいなど）','治療中の病気あり','受けられる施術が変わることがあります。病名は、言える範囲で大丈夫です。',['fda','este'],[]],
    metal:['体に、医療機器や金属が入っている（ペースメーカーなど）','体内に医療機器・金属あり','高周波、超音波、磁気の機器には、使えないものがあります。',['fda'],[]],
    // Something to say that has no line here: "none of these" on the sheet would tell the staff the opposite.
    talk:['この中にないが、伝えたいことがある','このほか、口頭で伝えたいことあり','スタッフに、そのまま話してください。薬や病気の名前が分からなくても、分かる範囲で大丈夫です。',['este'],[]]
  }
  const pre={q:'施術や診察の前に、伝えておきたいことは？',note:'当てはまるものを選ぶと、下のシートに入ります。',multi:true,o:[...Object.entries(before).map(([k,x])=>[k,x[0]]),['none','どれもない']]}
  const picks=a=>list(a.pre).filter(k=>Object.hasOwn(before,k))
  const ready=(a,{btn})=>`<div class="use26"><h3>${pre.q}</h3><p class="meta">${pre.note}</p>
    <div class="pre31" role="group" aria-label="${pre.q}">${pre.o.map(([k,t])=>btn('pre31',t,'',k,'aria-pressed="'+list(a.pre).includes(k)+'"')).join('')}</div>
    ${picks(a).length?'<ul class="reason31">'+picks(a).map(k=>'<li><b>'+before[k][1]+'</b>'+before[k][2]+'</li>').join('')+'</ul>'+SkinProof.fold([...new Set(picks(a).flatMap(k=>before[k][4]))],[...new Set(picks(a).flatMap(k=>before[k][3]))],'伝えておく理由のもと'):''}</div>`

  // Why the newer questions are asked, for the list of sources under a result.
  const grounds={tan:{papers:['jst','peelrisk'],pages:['jptan','jpsun']},area:{papers:['latitude'],pages:['uvsap','uvjma','uvnaha']},outside:{papers:['window'],pages:['uvenv','jpsun','jcia']},screen:{papers:['suntrial','sunoff'],pages:['uvenv','aadsun']},itchy:{papers:['filterrev','photopatch'],pages:['jpfilter']},spf:{papers:['spf','uvaweak'],pages:['uvwho']},age:{papers:[],pages:['teen','forties','sixties']},acneN:{papers:['count'],pages:['nhsacne']},acneS:{papers:['scarjp'],pages:['aadscar']},
    markT:{papers:['redmark','scarcare'],pages:['aadscar']},markN:{papers:['scarform'],pages:['aadscar']},spotsB:{papers:['hidden'],pages:['melboth']},dullT:{papers:['dullness'],pages:['nhsiron','nhsjaun']},eyesT:{papers:['circles'],pages:[]},eyesR:{papers:['circlerub'],pages:['nhsitch']},sagT:{papers:['lying','fluid'],pages:['sagging']},
    ask:{papers:['asklist'],pages:[]},
    feel:{papers:['symptomtype'],pages:['simple']},oil:{papers:['film','agree60'],pages:['pick']},foam:{papers:['washing','plugwash'],pages:['facewash','jpwash']},back:{papers:['creamdose','rebound'],pages:['pick','exfoliate']}}

  // ---- One page to hand over: the visitor's answers, and nothing the app thinks.
  const spots={brow:[[100,56]],eye:[[50,104],[150,104]],nose:[[100,126]],cheek:[[60,140],[140,140]],chin:[[100,184]]}
  // Marks for two concerns at the same place stand side by side.
  const face=marks=>{
    const total={},seen={}
    for(const {places} of marks)for(const p of places)total[p]=(total[p]||0)+1
    const dots=marks.flatMap(({n,places})=>places.filter(p=>Object.hasOwn(spots,p)).flatMap(p=>{
      seen[p]=(seen[p]||0)+1
      const shift=(seen[p]-(total[p]+1)/2)*23
      return spots[p].map(([x,y])=>`<g transform="translate(${x===100?x+shift:x} ${x===100?y:y+shift})"><circle r="10" fill="#fff" stroke="currentColor" stroke-width="2"/><text y="4.6" text-anchor="middle" font-size="13" font-weight="700" fill="currentColor">${n}</text></g>`)
    })).join('')
    return `<svg class="face31" viewBox="0 0 200 222" role="img" aria-label="気になる場所の図"><g fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" opacity=".55"><path d="M38 92C36 44 62 16 100 16s64 28 62 76c-2 58-28 112-62 112S40 150 38 92Z"/><path d="M38 96c-10-6-15 4-12 15 2 9 8 15 15 14M162 96c10-6 15 4 12 15-2 9-8 15-15 14M40 82c14-6 22-18 26-34 18 16 62 22 92 30"/><path d="M64 96c6-5 16-5 22-1M114 95c6-4 16-4 22 1M66 109c5 5 13 5 18 0M116 109c5 5 13 5 18 0M100 112l-5 22c2 3 8 3 10 0M84 162c10 7 22 7 32 0"/></g>${dots}</svg>`
  }
  const number=n=>['①','②','③'][n-1]||''
  // Questions to bring along. They ask; they never suggest an answer.
  // unnamed: the trouble has no name on the list, so that is the first thing to ask.
  const asks=(care,stop,unnamed)=>(stop?['いま使っているものが、関わっていないか','休むものと、続けてよいもの','どのくらいで落ち着くか。どうなったら、また受診するか']:[
    ...(care.includes('acne')?['いまの状態に使える治療と、効いたと分かるまでの期間','跡を残さないために、いまできること']:[]),
    ...(care.includes('mark')?['この跡に使える治療と、始める時期','かかる回数、休む日数、茶色くなる心配、費用']:[]),...(care.includes('dull')?['くすみの理由として考えられることと、体の検査が要るか']:[]),
    ...(care.includes('spots')?['このシミの種類と、先に確かめておくことがあるか']:[]),...(care.includes('red')?['赤みの理由として考えられることと、治療の選択肢']:[]),
    ...(unnamed?['この悩みを、何と呼ぶのか。考えられる理由と、先に確かめておくこと','どうなったら、もう一度見てもらうのがよいか']:care.includes('base')?['いまの肌に、足したほうがよいものがあるか','気をつけて見ておくとよい変化']:[]),...(care.some(k=>['dry','shine','pores','lines','eyes','sag'].includes(k))?['この悩みに、治療や施術でできることと、できないこと']:[]),'市販の化粧品は、何を続けてよいか']).slice(0,4)
  // rows, care: from the consultation. checks: every line, so a blank is not read as "no".
  function page({esc,no='',day,care,rows,a,asks,trend=[],name='SKIN LAB'}){
    const urgentWords=alarm.o.filter(([v])=>v!=='none'),hit=signs(a),asked=sore(a)&&list(a.alarm).length
    const tick=(on,text)=>'<li class="'+(on?'on':'')+'"><i>'+(on?'■':'□')+'</i>'+text+'</li>'
    return `<div class="pHead"><b>肌の相談シート</b><span>受付番号　${esc(no)||'＿＿＿＿＿＿'}</span><span>記入日　${esc(day)}</span></div>
      <p class="pNote">本人が画面で選んだ答えを、そのまま並べたものです。診断、重症度の判定、提案は含みません。</p>
      <div class="pTop">${face(care.map(({n,places})=>({n,places})))}<ol>${care.map(x=>'<li><b>'+number(x.n)+'　'+esc(x.name)+'</b>'+(x.n===1&&care.length>1?'（いちばん気になる）':'')+'<br>'+esc(x.text||'くわしい答えなし')+'</li>').join('')}</ol>
        <div class="pSign"><b>急いだほうがよい症状</b><ul>${urgentWords.map(([v,t])=>tick(hit.includes(v),t)).join('')}</ul><p>${!sore(a)?'つらい症状は「ない」と回答':asked?hit.length?'':'「どれもない」と回答':'未回答'}</p></div></div>
      <dl class="pRows">${rows.map(([t,v])=>'<div><dt>'+esc(t)+'</dt><dd>'+esc(v)+'</dd></div>').join('')}</dl>
      <div class="pPre"><b>施術・診察の前に</b><ul>${Object.entries(before).map(([k,x])=>tick(list(a.pre).includes(k),x[1])).join('')}</ul><p>${list(a.pre).includes('none')?'「どれもない」と回答':list(a.pre).length?'□は選ばれなかった項目です。「ない」と確かめたものではありません。':'未回答'}</p></div>
      <div class="pTwo">${trend.length?'<div class="pTrend"><b>肌の記録（本人が絵で選んだ段階）</b><table>'+trend.map((r,i)=>'<tr>'+r.map(c=>(i?'<td>':'<th>')+esc(c)+(i?'</td>':'</th>')).join('')+'</tr>').join('')+'</table></div>':''}
      <div class="pAsk"><b>聞きたいこと</b><ul>${asks.map(x=>'<li>'+esc(x)+'</li>').join('')}<li class="blank"></li></ul></div></div>
      <div class="pStaff"><b>担当者記入欄</b><span>確認した人</span><span>薬・商品の名前</span><span>メモ</span></div>
      <p class="pFoot">${esc(name)}で作成。氏名、連絡先、写真は含みません。答えは作成した端末の外へ送っていません。</p>`
  }

  // ---- A shared tablet. Answers stay in memory only and leave with the visitor.
  const idle={ask:300e3,read:600e3,last:30e3}
  const modes=[['sheet','シートだけ','医療機関向け。答えをまとめた1枚だけを出し、提案は出しません'],['full','提案も見せる','サロン・店舗向け。朝と夜の手順や、使うものの候補も出します']]
  const cleanNo=v=>String(v||'').replace(/[^0-9A-Za-z-]/g,'').slice(0,12)
  const nextNo=v=>/^\d{1,11}$/.test(v)?String(Number(v)+1).padStart(v.length,'0'):''
  const setup=({btn,mode='sheet',no='',own=false})=>`<div class="guidePath26 counter31"><div class="opening26"><h3>待ち時間に、答えてもらう</h3><p>受付のタブレットを渡すだけ。答えはこの端末に保存せず、終わると消えます。</p></div>
      <ol class="stages31"><li><b>押してから、渡す</b><p>この下の「はじめる」を押して、質問の画面を渡します。</p></li><li><b>お客さまが答える</b><p>絵を選ぶだけ。急いだほうがよい症状は、その場で知らせます。</p></li><li><b>シートを見る・印刷する</b><p>1枚にまとまります。「終了して消す」で、次の方へ。</p></li></ol>
      <h3>何を見せますか？</h3><div class="opts27" role="group" aria-label="見せるもの">${modes.map(([v,t,note])=>btn('counterMode31','<span><b>'+t+'</b><small>'+note+'</small></span>','opt27',v,'aria-pressed="'+(v===mode)+'"')).join('')}</div>
      <label for="counterNo31">受付番号（なくても使えます）</label><input id="counterNo31" autocomplete="off" inputmode="numeric" maxlength="12" value="${no}" placeholder="例　12"><p class="meta">数字と英字だけです。名前や電話番号は入れないでください。</p>${own?'<p class="meta">この端末にある相談の答えやコスメは、店頭モードの間は見えません。終えると元に戻ります。</p>':''}
      ${btn('counterGo31','はじめる','main24 full')}<p class="meta"><a href="pro.html" target="_blank" rel="noopener">医療機関・サロンの方へ（データの扱い、根拠、できないこと）</a></p></div>`
  const over=({btn,no='',lost=false})=>`<div class="guidePath26 counter31 over31"><div data-drop="pores" data-smile="1"></div><h3 tabindex="-1">${lost?'画面が読み直されたため、<br>答えは消えました':'ありがとうございました。<br>答えは消しました'}</h3><p>端末を、スタッフにお返しください。</p>
      <label for="counterNo31">次の受付番号（なくても使えます）</label><input id="counterNo31" autocomplete="off" inputmode="numeric" maxlength="12" value="${no}">${btn('counterGo31','次の方をはじめる','main24 full')}${btn('counterOff31','店頭モードを終える（スタッフ）','link24 full')}</div>`

  return {checked,alarm,hurry,near,table,guide,urgent,signs,sore,before,pre,picks,ready,grounds,asks,face,number,page,idle,modes,cleanNo,nextNo,setup,over}
})()
