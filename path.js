'use strict'
// A visitor can learn how to shop before they have a product or any measurements.
// No personal data, scoring, or external lookup is necessary for this guide.
const SkinPath26=(()=>{
  const sources={
    dry:['米国皮膚科学会｜乾燥肌のケア','https://www.aad.org/public/everyday-care/skin-care-basics/dry/dermatologists-tips-relieve-dry-skin'],
    pick:['米国皮膚科学会｜肌質と保湿剤','https://www.aad.org/public/everyday-care/skin-care-basics/dry/pick-moisturizer'],
    oil:['米国皮膚科学会｜脂性肌のケア','https://www.aad.org/public/everyday-care/skin-care-basics/dry/oily-skin'],
    trial:['皮脂を調べた保湿剤の試験｜PubMed','https://pubmed.ncbi.nlm.nih.gov/16766489/'],
    pores:['米国皮膚科学会｜毛穴が気になるとき','https://www.aad.org/public/everyday-care/skin-care-secrets/face/treat-large-pores'],
    acne:['米国皮膚科学会｜ニキビと保湿','https://www.aad.org/public/diseases/acne/skin-care/moisturizer'],
    painful:['米国皮膚科学会｜深く痛い吹き出物','https://www.aad.org/news/how-to-treat-painful-pimple-home'],
    redness:['米国皮膚科学会｜顔の赤み','https://www.aad.org/public/everyday-care/skin-care-secrets/face/facial-redness'],
    safety:['国民生活センター｜化粧品を安全に選ぶには（PDF）','https://www.kokusen.go.jp/wko/pdf/wko-202509_04.pdf'],
    wrinkles:['厚生労働省｜乾燥による小ジワの表示','https://www.mhlw.go.jp/web/t_doc?dataId=00tb7519&dataType=1&pageNo=1'],
    sun:['日本化粧品工業会｜紫外線防止用化粧品の選び方（PDF）','https://www.jcia.org/user/common/download/approach/news_release/JCIA-release20221107_water_resistance_2021.pdf'],
    simple:['米国皮膚科学会｜日々のスキンケア','https://www.aad.org/public/everyday-care/skin-care-secrets/routine/healthier-looking-skin'],
    film:['米国皮膚科学会｜ワセリンの使い方と注意点','https://www.aad.org/public/everyday-care/skin-care-secrets/routine/petroleum-jelly'],
    fade:['米国皮膚科学会｜シミのケア','https://www.aad.org/public/everyday-care/skin-care-secrets/routine/fade-dark-spots'],
    quasi:['枚方市｜医薬部外品の効能・効果の範囲（PDF）','https://www.city.hirakata.osaka.jp/cmsfiles/contents/0000002/2816/66888.pdf']
  }
  // Kept in step with the pages listed above. No product or brand is recommended.
  const wash=(pick,look,use='朝と夜、ぬるま湯で。こすらずに洗い、タオルで押さえるように拭きます。')=>({kind:'洗顔料',pick,look,use})
  const cream=(pick,look,use='朝と夜、洗顔後の肌が少し湿っているうちに塗ります。')=>({kind:'保湿剤',pick,look,use})
  const block=(look=[],use='朝の保湿のあと、外出前に塗ります。')=>({kind:'日焼け止め',pick:'毎日使い続けやすい質感のもの',look:['SPF30以上','PA+++以上',...look],use})
  const water=['グリセリン','ヒアルロン酸Na'],surface=['ジメチコン','ワセリン']
  const purposes={
    'グリセリン':'水分を保つ成分',
    'ヒアルロン酸Na':'水分を保つ成分',
    'ジメチコン':'肌表面を保護する成分の例',
    'ワセリン':'油膜で水分の蒸発を抑える成分',
    'ナイアシンアミド':'皮脂に関する研究がある成分'
  }
  const themes={
    dry:{name:'乾燥・つっぱり',sub:'洗顔後にカサつく',symbol:'drop',lead:'洗顔後の保湿から見直す',
      first:'洗顔後、肌が少し湿っているうちに保湿剤を。乾きやすい部分には、ローションよりもクリームのような濃い質感が選択肢になります。',
      products:[cream('クリームなど、濃い質感のもの',['無香料','顔用']),wash('やさしく洗えるもの',['無香料']),block(['無香料'])],
      skip:'香料やアルコールの入ったもの、レチノール配合のもの。乾燥が気になる間は、刺激になることがあります。',
      keys:[...water,...surface],why:'水分を保つ役割と、肌表面を覆う役割があります。すべてをそろえる必要はありません。',
      check:['顔用の保湿剤か、使い方を確認する','刺激が気になるときは「無香料」の表示を探す'],
      limit:'ニキビができやすい人は、顔へのワセリンの使用を避けましょう。しみたり、乾燥が長引いたりする場合は皮膚科に相談してください。',
      refs:['dry','pick','film','sun'],model:[0,0,0]},
    shine:{name:'テカリ・ベタつき',sub:'時間がたつと脂っぽい',symbol:'spark',lead:'皮脂を落としすぎず、軽く保湿',
      first:'強く洗ったり、こすったりせず、やさしく洗える洗顔料を選びましょう。保湿剤は軽いジェルなど、使い続けやすい質感から。',
      products:[wash('泡立つ、やさしい洗い心地のもの',['オイルフリー','ノンコメドジェニック'],'朝と夜、汗をかいたあとに。1日2回までを目安に、こすらず洗います。'),
        cream('ジェルなど、軽い質感のもの',['オイルフリー','ノンコメドジェニック']),block(['オイルフリー','無香料'])],
      skip:'油分やアルコールが主体の洗顔料、何度も洗い直すこと。日中のテカリは、あぶらとり紙でそっと押さえるだけでも構いません。',
      keys:['ナイアシンアミド','グリセリン'],why:'皮脂に着目した候補と、保湿の候補です。ナイアシンアミドの試験では、集団によって変化した皮脂の指標が異なりました。',
      check:['「オイルフリー」などの表示を探す','ベタつきが気になりにくい質感か確かめる'],
      limit:'肌表面のツヤと皮脂の分泌量は別です。成分名からテカリが減るかどうかは予測できません。',
      refs:['oil','pick','trial','sun'],model:[1,0,2]},
    mixed:{name:'乾燥とテカリ',sub:'頬は乾くのに鼻はテカる',symbol:'split',lead:'頬と額を分けて考える',
      first:'乾く頬にはうるおいを保つ保湿剤を。額や鼻には、重さが気にならない質感を選びます。顔全体に同じ量を塗る必要はありません。',
      products:[cream('頬に使う、うるおいを保つもの',['無香料','顔用'],'朝と夜、洗顔後に。頬にはしっかり、額や鼻には薄くのばします。'),
        wash('やさしく洗えるもの',['ノンコメドジェニック']),block(['オイルフリー'])],
      skip:'部位ごとに何本もそろえること。まず1本を、塗る量で調整してみましょう。',
      keys:[...water,'ナイアシンアミド'],why:'頬の乾燥には保湿成分、額や鼻のテカリには皮脂の研究がある成分を例にしています。',
      check:['頬に使う保湿剤の質感を確認する','額・鼻は、軽いジェルなども候補にする'],
      limit:'部位ごとの使い心地が目安です。成分が多く一致しても、その商品が合うとは限りません。',
      refs:['pick','oil','trial','sun'],model:[2,0,0]},
    sensitive:{name:'赤み・刺激',sub:'ピリピリする、しみる',symbol:'leaf',lead:'新しい成分を足す前に',
      first:'化粧品を使って赤みや痛み、かゆみが出たときは、その製品の使用を中止してください。赤みが続く、悪化する、原因がわからない場合は皮膚科に相談しましょう。',
      keys:[],check:['症状が出た時期と、使った商品をメモする','相談時に見せられるよう、容器や箱を手元に残す'],
      limit:'成分表から刺激の原因やアレルギーは特定できません。この項目では、新しい成分や組み合わせは提案しません。',
      refs:['safety','redness']},
    pores:{name:'毛穴の目立ち',sub:'鼻や頬の毛穴が気になる',symbol:'dots',lead:'こすらず洗えるものを選ぶ',
      first:'毛穴が気になっても、強くこするのは避けましょう。肌をやさしく洗える洗顔料や、毛穴を詰まらせにくい設計の製品が候補です。',
      products:[wash('やさしく洗えるもの',['ノンコメドジェニック','オイルフリー']),
        cream('毛穴を詰まらせにくい設計のもの',['ノンコメドジェニック','オイルフリー']),block(['ノンコメドジェニック'])],
      skip:'強くこする洗顔や、毛穴を押し出すケア。',
      later:'レチノールを含む製品も選択肢です。夜に使い、刺激を感じたら中止してください。妊娠中・授乳中は避けましょう。',
      keys:[],limit:'毛穴の目立ち方は成分名だけではわかりません。ノンコメドジェニックは、毛穴を詰まらせにくいことを指します。個人差があります。',refs:['pores','oil','sun']},
    acne:{name:'ニキビ・吹き出物',sub:'繰り返しできやすい',symbol:'circle',lead:'保湿剤は、容器の表示も手がかりに',
      first:'乾燥が気になるなら、オイルフリーやノンコメドジェニックと表示された保湿剤を選択肢に。深く痛い吹き出物が続く、繰り返す場合は皮膚科に相談してください。',
      products:[wash('ニキビを防ぐ薬用（医薬部外品）か、やさしく洗えるもの',['ニキビを防ぐ','ノンコメドジェニック'],'朝と夜、汗をかいたあとに。こすらず洗います。'),
        cream('軽い質感のもの',['オイルフリー','ノンコメドジェニック']),block(['ノンコメドジェニック'])],
      skip:'顔へのワセリン、強くこする洗顔、つぶすケア。',
      keys:[],limit:'テスト済みでも、すべての人にニキビができないわけではありません。化粧品の成分表から治療効果は判断できません。',refs:['acne','painful','quasi']},
    lines:{name:'乾燥による小ジワ',sub:'乾いたときの目元や口元',symbol:'wave',lead:'商品の説明で、対象となる小ジワを確認',
      first:'保湿剤を探すときは、箱や容器の説明も見てみましょう。「乾燥による小ジワを目立たなくする」という表示があるかが手がかりです。',
      products:[cream('目元にも使えるクリームなど',['乾燥による小ジワを目立たなくする','効能評価試験済み'],'朝と夜、洗顔後に。目元は、こすらず軽く押さえるように塗ります。'),
        block(),wash('やさしく洗えるもの',['無香料'])],
      skip:'「シワが消える」とうたうもの。化粧品の表示として認められた言い方ではありません。',
      keys:water,why:'ここで探すのは水分を保つ成分です。この表示に関する試験を行ったかは、成分名だけではわかりません。',
      check:['「乾燥による小ジワ」と書かれているか見る','「効能評価試験済み」などの注記を確認する'],
      limit:'深いシワが消えることや予防を意味する表示ではありません。目元には、その部位に使用できる製品を選んでください。',refs:['wrinkles','dry','sun']},
    spots:{name:'シミ・そばかす',sub:'これ以上増やしたくない',symbol:'mark',lead:'まず日差しを防ぐ。次に薬用の表示を見る',
      first:'最初に見直したいのは日焼け止めです。そのうえで「シミ・そばかすを防ぐ」と表示された薬用化粧品（医薬部外品）を選択肢にします。',
      products:[block(),{kind:'薬用の化粧水・クリーム',pick:'今の保湿剤と置き換えられる1本',look:['医薬部外品','シミ・そばかすを防ぐ'],use:'朝と夜、洗顔後に。使い方は製品の表示に従ってください。'},
        wash('やさしく洗えるもの',['無香料'])],
      skip:'成分や販売元がはっきりしない海外品。申告のない薬や水銀が含まれる例があると、米国皮膚科学会が注意しています。',
      keys:[],limit:'「防ぐ」は、今あるシミが消えるという意味ではありません。形や色、大きさが変わるシミは、化粧品を試す前に皮膚科に相談してください。',refs:['fade','quasi','sun']},
    uv:{name:'日焼け対策',sub:'外出時の紫外線が気になる',symbol:'sun',lead:'使う場面に合わせて日焼け止めを選ぶ',
      first:'普段の外出か、水に入る日かを考えます。日焼け止めは、個々の成分名よりも製品として測った紫外線防止の表示を見比べましょう。',
      // From measured sunlight at Tsukuba. In Okinawa no month is weak; in Hokkaido October to March are.
      products:[{kind:'日焼け止め（日差しの弱い11〜1月）',pick:'軽くて、落としやすいもの。SPFとPAの表示がある、日中用の乳液でも',look:['SPF15〜30','PA++以上'],use:'朝、外出前に。北海道では10〜3月が目安です。沖縄には、弱い時期がありません。'},
        {kind:'日焼け止め（日差しの強い2〜10月）',pick:'必要な量を塗りやすい、乳液やジェル',look:['SPF30以上','PA+++以上'],use:'朝、外出前に2回に分けて。屋外にいる日は、2〜3時間おきに塗り直します。'},
        {kind:'日焼け止め（海・山・スポーツの日）',pick:'水に強いもの',look:['SPF50以上','PA++++','UV耐水性★★'],use:'水や汗のあとは塗り直します。夜は、オイルなどのメイク落としで落とします。'}],
      skip:'使い切れない数をそろえること。水に入る予定がなければ、ふだん用の1本からで十分です。',
      keys:[],limit:'成分名からSPF・PAや耐水性を計算することはできません。塗り直すタイミングは製品の説明も確認してください。',refs:['sun','simple','fade']},
    start:{name:'何から始めればいい？',sub:'スキンケアの基本を知る',symbol:'leaf',lead:'洗う・保湿する・日差しから守る',
      first:'やさしく洗える洗顔料、乾燥しやすい部分に使う保湿剤、外出時の日焼け止め。まずは手持ちの中で、この3つを担う商品を確かめてみましょう。',
      products:[cream('自分の肌で心地よく使える質感のもの',['無香料','顔用']),wash('やさしく洗えるもの',['無香料']),block()],
      skip:'美容液やパックを最初から足すこと。まず基本の3つで様子を見てみましょう。',
      keys:water,why:'保湿剤を見直すときに、表示で見つけやすい成分の例です。今使っているものに入っているか確認できます。',
      check:['手持ちの保湿剤が、顔に使えるか確認する','日中の紫外線対策に使う商品の表示を確認する'],
      limit:'すべてを買い足す必要はありません。刺激や赤みがあるときは「赤み・刺激」を先に確認してください。',refs:['simple','dry','sun']}
  }
  function inspect(theme,item){
    const keys=new Set(item.keys)
    return themes[theme].keys.map(key=>({key,match:keys.has(key)?'found':item.omitted?'uncertain':'unmatched'}))
  }
  const glyphs={
    drop:'M12 2C9 6 4.7 11 4.7 15a7.3 7.3 0 0 0 14.6 0C19.3 11 15 6 12 2ZM8.4 15a3.5 3.5 0 0 0 3.5 3.5',
    spark:'M10 3c0 5-3 8-8 9 5 0 8 3 8 9 1-6 4-9 9-9-5-1-8-4-9-9ZM19 2v6M16 5h6',
    split:'M12 2A10 10 0 1 0 12 22A10 10 0 1 0 12 2M12 2v20M15 7l1-1M15 12l4-4M15 17l5-5',
    leaf:'M3 21l12-12M5 16C2 8 10 5 21 3c-1 13-5 19-14 15M10 14h5M10 14V9',
    dots:'M4 8a6 6 0 1 1 12 0 6 6 0 1 1-12 0M15 12l6 6M8 7h.1M11 10h.1M12 6h.1M4 18h.1M9 19h.1M19 9h.1',
    circle:'M4 16a8.8 8.8 0 1 1 13-9M11 11h.1M12 17a4.5 4.5 0 1 0 9 0 4.5 4.5 0 1 0-9 0M16.5 17h.1',
    mark:'M12 2A10 10 0 1 0 12 22A10 10 0 1 0 12 2M8 9h.1M11 12h.1M9 15h.1M14 9l2 2M14 15h1.5',
    wave:'M2 6q5-5 10 0t10 0M2 12q5-5 10 0t10 0M2 18q5-5 10 0t10 0',
    sun:'M12 7a5 5 0 1 1 0 10 5 5 0 1 1 0-10M12 1v3M12 20v3M1 12h3M20 12h3M4 4l2 2M18 18l2 2M4 20l2-2M18 6l2-2'
  }
  const glyph=t=>`<svg class="glyph26" aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round"><path d="${glyphs[t.symbol]}"/></svg>`
  // Views use only fixed guide text and the host's escaped labels.
  function create({btn,icon,esc,bottle,items}){
    let topic='start',product=null,demo=false,marks=new Set(),owned=new Set()
    function reset(){topic='start';product=null;demo=false;marks.clear();owned.clear()}
    function choose(key){
      if(!Object.hasOwn(themes,key))return false
      reset();topic=key;return true
    }
    function use(item,sample=false){product=item;demo=sample;marks.clear()}
    const title=()=>themes[topic].name
    function goals(){
      const tile=([key,t])=>btn('goal26',glyph(t)+'<span><b>'+t.name+'</b><small>'+t.sub+'</small></span>','tile26 '+key,key)
      return `<div class="guidePath26">
        <div class="intro26"><h3>悩みごとの基本を読む</h3>
        <p>相談をしなくても、悩みを選ぶと使うものと使い方を確かめられます。</p></div>
        <div class="tiles26">${Object.entries(themes).map(tile).join('')}</div>
        <p class="meta tail26">一般的なスキンケアの情報です。診断やアレルギーの判定はできません。選んだ悩みは保存しません。</p>
      </div>`
    }
    // What to look for next follows only from the order above and what is at hand.
    const missing=()=>themes[topic].products.filter((_,i)=>!owned.has(i))
    function nextStep(){
      const left=missing()
      if(!left.length)return `<small>次の一歩</small><b>買い足さなくて大丈夫です</b><p>まずは今あるもので、使い方と表示を見直してみましょう。</p>`
      const p=left[0]
      return `<small>次の一歩</small><b>${owned.size?'次に探すなら':'最初の1本は'}、${p.kind}</b><p>${p.pick}。表示は「${p.look.join('」「')}」が手がかりです。</p>
        ${btn('memo26',icon('note',18)+'買い物メモをコピー','minor full')}`
    }
    function memo(){
      const t=themes[topic]
      return ['【'+t.name+'】買い物メモ',...missing().map(p=>'□ '+p.kind+'：'+p.pick+'\n　表示　'+p.look.join('、')),
        ...(t.keys.length?['成分名の例　'+t.keys.join('、')]:[]),'避けたいこと　'+t.skip].join('\n')
    }
    function shopping(t){
      return `<div class="use26"><h3>使うもの</h3><p class="meta">優先したい順です。手持ちにあるものは印を付けてください。</p>
        ${t.products.map((p,i)=>`<div class="item26"><label><input type="checkbox" data-own26="${i}" ${owned.has(i)?'checked':''}><span><b>${i+1}. ${p.kind}</b><small>持っている</small></span></label>
          <p>${p.pick}</p><p class="look26" aria-label="探す表示">${p.look.map(x=>'<span>'+x+'</span>').join('')}</p><p class="how26">${p.use}</p></div>`).join('')}
        <div class="next26" id="next26" role="status">${nextStep()}</div>
        <p class="skip26"><b>今は避けたいこと</b>${t.skip}</p>
        ${t.later?`<p class="skip26"><b>慣れてきたら</b>${t.later}</p>`:''}</div>`
    }
    function list(t){
      return `<div class="list26"><h3>${topic==='sensitive'?'相談するときの準備':'手元で確認すること'}</h3>
        ${t.check.map((c,i)=>`<label><input type="checkbox" data-mark26="${i}" ${marks.has(i)?'checked':''}><span>${c}</span></label>`).join('')}
        <p class="meta">確認用のメモです。チェックは保存されません。</p></div>`
    }
    function notes(t){
      return `<p class="guard26">${t.limit}</p>
        <details class="refs26"><summary>参考にした資料</summary>${t.refs.map(k=>`<a rel="noopener noreferrer" target="_blank" href="${esc(sources[k][1])}">${sources[k][0]} <span aria-hidden="true">↗</span></a>`).join('')}</details>`
    }
    function tracker(t){
      const all=items()
      return `<div class="paths26">
        ${btn('scan26',icon('camera',21)+'商品の成分を確認する','main24 full')}
        <p class="meta">写真でも文字入力でも。1本から、登録なしで確認できます。</p>
        <div class="subpath26">${btn('sample26','見本の成分表で試す','link24')+
        (all.length?btn('pick26','マイ棚から選ぶ','link24'):'')}</div>
      </div>`
    }
    function advice(){
      const t=themes[topic]
      return `<div class="guidePath26">
        <div class="opening26 ${topic==='sensitive'?'gentle26':''}"><div>${glyph(t)}<span>まずできること</span></div><h3>${t.lead}</h3><p>${t.first}</p></div>
        ${t.products?btn('alert26','痛み・かゆみ・赤みがある方は、先にこちら','link24 full')+shopping(t):list(t)}
        ${t.keys.length?`<div class="focus26"><h3>成分表示で探す名前</h3>
          <div class="keyList26">${t.keys.map(k=>btn('info',esc(k),'chip',k)).join('')}</div>
          <p>${t.why}</p></div>${tracker(t)}`:''}
        ${t.model?btn('see26',icon('lab',22)+'<span><b>成分による変化を見てみる</b><small>架空の肌で2通りを比較</small></span><span aria-hidden="true">›</span>','see26'):''}
        ${notes(t)}
        ${btn('back','別の悩みを選ぶ','link24 full')}
      </div>`
    }
    function checked(){
      const t=themes[topic],rows=inspect(topic,product)
      const have=rows.some(r=>r.match==='found')
      const status={found:'表示にあり',uncertain:'要確認',unmatched:'一致なし'}
      const inShelf=items().some(x=>x.id===product.id)
      const header=product.omitted?'読み取れない名前があります':have?'表示名の一致を確認しました':'探していた名前は見つかりません'
      return `<div class="guidePath26">
        <div class="readout26"><div class="matchHead26">${bottle(product.kind,product.tone)}
          <div><span>${demo?'見本　／　':''}${t.name}の確認</span><h3>${esc(product.title)}</h3></div></div>
          <p><b>${header}</b></p>
          ${product.omitted?`<p class="attention26">未照合 ${product.omitted}件。表記が読み取れなかった場合もあります。現物で確かめてください。</p>`:''}
          ${rows.map(r=>`<div class="resultKey26">${btn('info',esc(r.key)+'<small>'+purposes[r.key]+'</small>','keyButton26',r.key)}
            <span class="${r.match}26">${status[r.match]}</span></div>`).join('')}
          <p class="meta">「一致なし」は無配合を意味しません。成分名の一致数から、効果や肌との相性は判断できません。</p>
        </div>
        ${list(t)}
        ${notes(t)}
        ${!demo&&!inShelf?btn('keep26',icon('save',18)+'この商品をマイ棚に追加','minor full'):''}
        ${btn('rescan26',icon('camera',18)+(demo?'自分の商品で確認する':'別の商品を確認する'),'main24 full')}
        ${btn('back','選び方に戻る','link24 full')}
      </div>`
    }
    return {reset,choose,title,goals,advice,checked,use,nextStep,memo,
      own:(n,on)=>on?owned.add(n):owned.delete(n),
      item:()=>demo?null:product,
      mark:(n,checked)=>checked?marks.add(n):marks.delete(n),
      sample:()=>use({title:'保湿ローション',kind:0,tone:2,omitted:0,keys:['水','グリセリン','BG','ヒアルロン酸Na','ジメチコン']},true),
      model:()=>themes[topic].model,
      searchNames:()=>themes[topic].keys.join('、')}
  }
  return {create,themes,inspect,sources}
})()
