// Compare what the label actually says. No concentrations, contraindications or
// predicted outcomes enter this module. A "key" is a dictionary name, never OCR.
const RoutineLab = (() => {
  const unique = list => [...new Set(list)]
  function dictionary(names, aliases, normalize) {
    const byLabel = new Map()
    for(const [k,value] of aliases){
      const label = typeof value === 'number' ? names[value] : value
      if(label && value!==20) byLabel.set(k,label)
    }
    // Names with a comma inside, swapped for the short one before a list is split.
    const chains=[]
    // Common display names on international and Japanese ingredient lists.
    // Deliberately keep different salts, vitamin derivatives and ceramides apart.
    for(const [jp,en] of [
      ['セラミドAP','ceramide ap'],['セラミドEOP','ceramide eop'],['セラミドNG','ceramide ng'],
      ['セラミドNS','ceramide ns'],['セラミドEOS','ceramide eos'],['セラミドAS','ceramide as'],
      ['フィトスフィンゴシン','phytosphingosine'],['コレステロール','cholesterol'],
      ['コメヌカ油','oryza sativa (rice) bran oil'],['シリカ','silica'],['酸化亜鉛','zinc oxide'],
      ['トコフェロール','tocopherol'],['酢酸トコフェロール','tocopheryl acetate'],
      ['加水分解ヒアルロン酸','hydrolyzed hyaluronic acid'],['ヒアルロン酸','hyaluronic acid'],
      ['アセチルヒアルロン酸Na','sodium acetylated hyaluronate'],
      ['サリチル酸','salicylic acid'],['乳酸','lactic acid'],['グリコール酸','glycolic acid'],
      ['アラントイン','allantoin'],['ツボクサエキス','centella asiatica extract'],['アデノシン','adenosine'],
      ['マデカッソシド','madecassoside'],['トラネキサム酸','tranexamic acid'],
      ['バクチオール','bakuchiol'],['レチナール','retinal'],['パルミチン酸レチノール','retinyl palmitate'],
      ['アゼライン酸','azelaic acid'],['アルブチン','arbutin'],['α-アルブチン','alpha-arbutin'],
      ['グリチルリチン酸2K','dipotassium glycyrrhizate|グリチルリチン酸ジカリウム'],
      ['リン酸アスコルビルMg','magnesium ascorbyl phosphate'],['アスコルビルグルコシド','ascorbyl glucoside'],
      ['グルコノラクトン','gluconolactone'],['カフェイン','caffeine'],['EDTA-2Na','disodium edta'],
      ['グルタチオン','glutathione'],['アラニン','alanine'],['アルギニン','arginine'],
      ['グリシン','glycine'],['セリン','serine'],['プロリン','proline'],['リシン','lysine'],
      ['キサンタンガム','xanthan gum'],['カルボマー','carbomer'],['クエン酸Na','sodium citrate'],
      ['水酸化Na','sodium hydroxide'],['塩化Na','sodium chloride'],['リン酸2Na','disodium phosphate'],
      ['トロメタミン','tromethamine'],['安息香酸Na','sodium benzoate'],
      ['セタノール','cetyl alcohol'],['ステアリン酸','stearic acid'],['ポリソルベート20','polysorbate 20'],
      ['カプリリルグリコール','caprylyl glycol'],['1,2-ヘキサンジオール','1,2-hexanediol'],
      ['エチルヘキシルグリセリン','ethylhexylglycerin'],['香料','parfum|fragrance'],
      ['フェノキシエタノール','phenoxyethanol'],['メチルパラベン','methylparaben'],
      ['プロピルパラベン','propylparaben'],['エチルパラベン','ethylparaben'],
      ['リモネン','limonene'],['リナロール','linalool'],['ゲラニオール','geraniol'],
      ['水','water|aqua|water (aqua)|aqua (water)|water/aqua|精製水'],
      // Sunscreen filters. The long names are those of the Japanese cosmetics standard,
      // as printed on quasi-drugs.
      ['メトキシケイヒ酸エチルヘキシル','ethylhexyl methoxycinnamate|octinoxate|メトキシケイヒ酸オクチル|パラメトキシケイ皮酸2-エチルヘキシル'],
      ['オクトクリレン','octocrylene|2-シアノ-3,3-ジフェニルプロパ-2-エン酸2-エチルヘキシルエステル'],
      ['t-ブチルメトキシジベンゾイルメタン',"butyl methoxydibenzoylmethane|avobenzone|4-tert-ブチル-4'-メトキシジベンゾイルメタン"],
      ['エチルヘキシルトリアゾン','ethylhexyl triazone|2,4,6-トリス[4-(2-エチルヘキシルオキシカルボニル)アニリノ]-1,3,5-トリアジン'],
      ['ジエチルアミノヒドロキシベンゾイル安息香酸ヘキシル','diethylamino hydroxybenzoyl hexyl benzoate|2-[4-(ジエチルアミノ)-2-ヒドロキシベンゾイル]安息香酸ヘキシルエステル'],
      ['ビスエチルヘキシルオキシフェノールメトキシフェニルトリアジン','bis-ethylhexyloxyphenol methoxyphenyl triazine|2,4-ビス-[{4-(2-エチルヘキシルオキシ)-2-ヒドロキシ}-フェニル]-6-(4-メトキシフェニル)-1,3,5-トリアジン'],
      ['メチレンビスベンゾトリアゾリルテトラメチルブチルフェノール',"methylene bis-benzotriazolyl tetramethylbutylphenol|2,2'-メチレンビス(6-(2H-ベンゾトリアゾール-2-イル)-4-(1,1,3,3-テトラメチルブチル)フェノール)|2,2'-メチレンビス(6-(2Hベンゾトリアゾール-2-イル)-4-(1,1,3,3-テトラメチルブチル)フェノール)"],
      ['ポリシリコーン-15','polysilicone-15|ジメチコジエチルベンザルマロネート'],['トリスビフェニルトリアジン','tris-biphenyl triazine'],
      ['サリチル酸エチルヘキシル','ethylhexyl salicylate|octisalate|サリチル酸オクチル'],['ホモサレート','homosalate|サリチル酸ホモメンチル'],
      ['オキシベンゾン-3','benzophenone-3|oxybenzone|オキシベンゾン|2-ヒドロキシ-4-メトキシベンゾフェノン'],
      ['オキシベンゾン-1','benzophenone-1'],['オキシベンゾン-4','benzophenone-4'],['オキシベンゾン-5','benzophenone-5'],['オキシベンゾン-9','benzophenone-9'],
      ['フェニルベンズイミダゾールスルホン酸','phenylbenzimidazole sulfonic acid'],['テレフタリリデンジカンフルスルホン酸','terephthalylidene dicamphor sulfonic acid'],
      ['ドロメトリゾールトリシロキサン','drometrizole trisiloxane'],['ジメチルPABAエチルヘキシル','ethylhexyl dimethyl paba|パラジメチルアミノ安息香酸2-エチルヘキシル'],
      ['ジメトキシベンジリデンジオキソイミダゾリジンプロピオン酸エチルヘキシル','ethylhexyl dimethoxybenzylidene dioxoimidazolidine propionate|ジメトキシベンジリデンジオキソイミダゾリジンプロピオン酸2-エチルヘキシル'],
      ['酸化亜鉛','微粒子酸化亜鉛|低温焼成酸化亜鉛'],['酸化チタン','titanium dioxide|微粒子酸化チタン'],['酸化鉄','iron oxides|黄酸化鉄|ベンガラ|黒酸化鉄'],
      // What a cleanser washes with
      ['石ケン素地','薬用石ケン素地'],['カリ石ケン素地','薬用カリ石ケン素地'],['カリ含有石ケン素地','カリウム含有石ケン素地'],['ヤシ脂肪酸K','potassium cocoate'],
      ['ラウリン酸K','potassium laurate'],['ミリスチン酸K','potassium myristate'],['パルミチン酸K','potassium palmitate'],['ステアリン酸K','potassium stearate'],
      ['ラウリン酸','lauric acid'],['ミリスチン酸','myristic acid'],['パルミチン酸','palmitic acid'],['水酸化K','potassium hydroxide'],
      ['ココイルグリシンK','potassium cocoyl glycinate'],['ココイルグリシンNa','sodium cocoyl glycinate'],['ココイルグルタミン酸Na','sodium cocoyl glutamate'],
      ['ココイルグルタミン酸2Na','disodium cocoyl glutamate'],['ココイルグルタミン酸K','potassium cocoyl glutamate'],['ココイルグルタミン酸TEA','tea-cocoyl glutamate'],
      ['ラウロイルグルタミン酸Na','sodium lauroyl glutamate'],['ラウロイルメチルアラニンNa','sodium lauroyl methylaminopropionate'],['ラウロイルアスパラギン酸Na','sodium lauroyl aspartate'],
      ['ココイルメチルタウリンNa','sodium methyl cocoyl taurate'],['コカミドプロピルベタイン','cocamidopropyl betaine'],['ラウリル硫酸Na','sodium lauryl sulfate'],['オレフィン(C14-16)スルホン酸Na','sodium c14-16 olefin sulfonate']
    ]){
      const canonical = byLabel.get(normalize(jp)) || jp
      for(const a of [jp,...en.split('|')]){
        byLabel.set(normalize(a),canonical)
        if(a.includes(','))chains.push([new RegExp(a.replace(/[^\w\s]/g,c=>c.charCodeAt()<128?'\\'+c:c),'gi'),canonical])
      }
    }
    const keys=unique([...byLabel.values()])
    const idByName = new Map(names.map((n,i)=>[n,i]).filter(([,i])=>i!==20))
    // A match requires a complete name. Splitting unrecognised chemical names on
    // every slash or middle dot would turn copolymers into their constituents.
    function parse(text) {
      const terms=[], seen=new Set(), hits=new Map(), unknown=[]
      const tidy=s=>s.trim().replace(/(?:\s*[*★☆※]\s*\d{1,3})+$/u,'')
        .replace(/\s*\((?:有効成分|その他の成分|保湿成分|保湿剤|保湿|基剤)\)\s*$/u,'').trim()
      function remember(item,key,label) {
        if(!key || seen.has(key))return
        seen.add(key)
        terms.push(item)
        if(!label){unknown.push(item);return}
        if(!hits.has(label))hits.set(label,[])
        hits.get(label).push(item)
      }
      function add(raw,splitLines=true) {
        const item=tidy(raw)
        const key=normalize(item)
        if(!key||seen.has(key))return
        const label=byLabel.get(key)
        if(label){remember(item,key,label);return}
        if(splitLines&&/[\r\n]/.test(item)){
          item.split(/[\r\n]+/).forEach(p=>add(p,false))
          return
        }
        // An OCR line may be separated by spaces, or the user may type a
        // slash-delimited list. Only split if every chunk can be identified.
        const parts=item.split(/[・/\s]+/u).filter(Boolean)
        if(parts.length>=2&&parts.length<=150){
          const path=new Map([[parts.length,[]]])
          for(let i=parts.length-1;i>=0;i--){
            for(let j=Math.min(parts.length,i+8);j>i;j--){
              if(!path.has(j))continue
              const piece=tidy(parts.slice(i,j).join(' '))
              const k=normalize(piece),found=byLabel.get(k)
              if(found){path.set(i,[[piece,k,found],...path.get(j)]);break}
            }
          }
          if(path.has(0)){for(const x of path.get(0))remember(...x);return}
        }
        remember(item,key,null)
      }
      const whole=String(text).slice(0,12000).normalize('NFKC').replace(/[−‒‐–]/g,'-')
      const source=chains.reduce((t,[long,short])=>t.replace(long,()=>short),whole)
        .replace(/(?:^|[【\[\n、,;])\s*(?:その他の成分|有効成分|全成分|配合成分|成分|ingredients)\s*[:】\]]?/gi,'、')
        .replace(/[−‒‐–]/g,'-')
        .replace(/\b1,\s*(?=[234]\s*-)|N,\s*(?=N-)|C13,\s*(?=14\))/gi,m=>m.split(',')[0]+'，')
        .replace(/(?:^|[\n、,;])\s*[・●•]\s*/g,'、')
      source.split(/[、,;。【】•●]/u).forEach(part=>add(part))
      const all=[...hits.keys()]
      const ids=all.filter(k=>idByName.has(k)).map(k=>idByName.get(k))
      return {ids,memo:all.filter(k=>!idByName.has(k)),unknown,total:terms.length,all,hits}
    }
    function search(q){
      const term=normalize(q)
      if(!term)return []
      const result=unique([...byLabel].filter(([k])=>k.includes(term)).map(([,v])=>v))
      const exact=byLabel.get(term)
      return exact?[exact,...result.filter(x=>x!==exact)]:result
    }
    // A one-character difference is a prompt to check the label, not a match.
    // An unfamiliar salt, number or suffix must not silently change to another.
    const near=[...byLabel].filter(([k])=>k.length>=5&&k.length<=50)
    function similar(term){
      const q=normalize(term)
      if(q.length<5||q.length>50||byLabel.has(q))return []
      const identifiers=t=>(t.match(/[0-9a-zα-ω]+/g)||[]).join(' ')
      const signature=identifiers(q)
      const close=k=>{
        if(Math.abs(k.length-q.length)>1||identifiers(k)!==signature)return false
        let i=0
        while(i<Math.min(k.length,q.length)&&k[i]===q[i])i++
        return k.slice(i+Number(k.length>=q.length))===q.slice(i+Number(q.length>=k.length))
      }
      const choices=unique(near.filter(([k])=>close(k)).map(([,label])=>label))
      if(choices.length||q.length<7||!/^[ァ-ヺー]+$/u.test(q))return choices.slice(0,3)
      // A scan sometimes inserts a repeated syllable (パンテデテノール).
      // Only offer a unique kana suggestion. Never add it to parsed labels.
      const possible=new Set()
      for(let i=1;i+2<q.length;i++){
        if(q[i-1]!==q[i+1]&&q[i]!==q[i+2])continue
        const label=byLabel.get(q.slice(0,i)+q.slice(i+2))
        if(label)possible.add(label)
      }
      return possible.size===1?[...possible]:[]
    }
    // Only offer a replacement if it preserves every other parsed name. This
    // also protects repeated fragments inside a longer chemical name.
    function correction(raw,missing,label){
      if(!keys.includes(label)||!missing||raw.length>12000)return null
      const checked=parse(raw)
      if(!checked.unknown.includes(missing))return null
      const normalized=String(raw).normalize('NFKC').replace(/[−‒‐–]/g,'-')
      const at=normalized.indexOf(missing)
      if(at<0||normalized.indexOf(missing,at+1)!==-1)return null
      const candidate=normalized.slice(0,at)+label+normalized.slice(at+missing.length)
      if(candidate.length>12000)return null
      const after=parse(candidate)
      const kept=checked.unknown.filter(x=>x!==missing)
      const wanted=new Set([...checked.all,label])
      return after.all.length===wanted.size&&after.all.every(k=>wanted.has(k))&&
        kept.length===after.unknown.length&&kept.every((s,i)=>after.unknown[i]===s)?candidate:null
    }
    return {keys,keySet:new Set(keys),idByName,parse,search,similar,correction,aliases:byLabel}
  }
  const monthly = b => b===null ? 0 : Number.isInteger(b.price) && b.price>=0 && Number.isInteger(b.days) && b.days>0
    ? 30*b.price/b.days : null
  // Number of whole days the new bottle must last for its daily cost to be
  // no greater than the present bottle's. Uses unrounded amounts.
  function breakEvenDays(a,b){
    if(!a||!b||!Number.isInteger(a.price)||a.price<=0||!Number.isInteger(a.days)||a.days<=0||
      !Number.isInteger(b.price)||b.price<=0)return null
    return Math.ceil(b.price*a.days/a.price)
  }
  function compare(a,b,kept=[]) {
    // "Only A / only B" is always calculated across the entire two routines.
    // An unchanged bottle cancels out of the difference in cost, even if unpriced.
    const before=a?.keys||[], next=b.keys
    const base=unique(kept.flatMap(o=>o.keys))
    const left=new Set([...before,...base]),right=new Set([...next,...base])
    const common=next.filter(x=>left.has(x))
    const added=next.filter(x=>!left.has(x))
    const lost=before.filter(x=>!right.has(x))
    const shared=next.filter(x=>base.includes(x))
    const rescued=before.filter(x=>base.includes(x)&&!next.includes(x))
    const beforeCost=monthly(a),afterCost=monthly(b)
    const delta=beforeCost===null||afterCost===null?null:afterCost-beforeCost
    const full=kept.every(x=>monthly(x)!==null)?kept.reduce((total,x)=>total+monthly(x),0):null
    const totals=[beforeCost,afterCost].map(c=>c===null||full===null?null:c+full)
    const omissions=[...kept,a,b].reduce((sum,x)=>sum+(x?.omitted||0),0)
    return {added,lost,common,shared,rescued,base,beforeCost,afterCost,delta,totals,omissions,
      labels: unique([...added,...common,...lost,...base]),left,right}
  }
  function matrix(a,b,kept=[]){
    const r=compare(a,b,kept)
    const columns=[a&&{item:a,title:'手持ち'}, {item:b,title:'候補'},
      ...kept.map((item,i)=>({item,title:'継続'+(i+1)}))].filter(Boolean)
    const sets=columns.map(({item})=>new Set(item.keys))
    const groups=new Map()
    for(const g of ['added','lost','common','base'])for(const key of r[g])if(!groups.has(key))groups.set(key,g)
    const rows=[...groups].map(([key,group])=>({key,group,values:sets.map(s=>s.has(key))}))
    // The summary and matrix must use exactly the same comparison, even when
    // there are no omissions and the UI shows the added/lost counts.
    return {columns,rows,omissions:r.omissions,added:r.added,lost:r.lost}
  }
  // Never accept arbitrary strings as ingredients or any stored source photo.
  function validBottle(x,allowed){
    return !!x && Object.keys(x).every(k=>['id','title','kind','tone','price','days','omitted','keys'].includes(k)) &&
      typeof x.id==='string' && /^[a-zA-Z0-9_-]{1,40}$/.test(x.id) &&
      typeof x.title==='string' && x.title.trim().length>0 && x.title.length<=36 &&
      Number.isInteger(x.kind) && x.kind>=0 && x.kind<=5 &&
      Number.isInteger(x.tone) && x.tone>=0 && x.tone<=5 &&
      (x.price===null || Number.isInteger(x.price)&&x.price>=0&&x.price<=9999999) &&
      (x.days===null || Number.isInteger(x.days)&&x.days>=1&&x.days<=3650) &&
      Number.isInteger(x.omitted) && x.omitted>=0 && x.omitted<=12000 &&
      Array.isArray(x.keys) && x.keys.length>0 && x.keys.length<=allowed.size &&
      x.keys.length===new Set(x.keys).size && x.keys.every(key=>allowed.has(key))
  }
  // Use the same wording for the live comparison, frozen notes and PNG.
  // Absence of a match is not evidence of absence from a product.
  function comparisonText(r){
    const pending=r.omissions>0
    return {
      pending,
      labels:pending?{added:'候補側のみ',common:'共通',lost:'手持ち側のみ'}:
        {added:'加わる',common:'共通',lost:'外れる'},
      captions:pending?{
        added:'候補側でだけ確認。手持ち側に含まれるかは未確定です。',
        common:'候補と、今使うコスメの両方で確認できた名前です。',
        lost:'手持ち側でだけ確認。候補側に含まれるかは未確定です。'
      }:{
        added:'今の組み合わせになく、候補で加わる表示名',
        common:'候補と、今使うコスメに共通する表示名',
        lost:'入れ替え後の組み合わせで見当たらない表示名'
      },
      summary:pending?'未照合 '+r.omissions+'件・成分差は要確認':
        '加わる '+r.added.length+'種・外れる '+r.lost.length+'種'
    }
  }
  return {dictionary, monthly, breakEvenDays, compare, matrix, validBottle, comparisonText}
})()
