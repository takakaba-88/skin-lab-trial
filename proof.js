'use strict'
// Papers and habits behind the suggestions. Every entry was read on PubMed on
// 2026-12-23; the summary states what was measured and what it cannot tell.
// Nothing here is converted into a score or a chance of improvement.
const SkinProof=(()=>{
  // [PMID, DOI, kind, who and how long, finding, limit]
  const papers={
    emollient:[28166390,'10.1002/14651858.CD012119.pub2','まとめ研究','湿疹のある人の試験77件・6,603人','保湿剤を使うと、湿疹の程度や再発が減る傾向がありました。','どの保湿剤が優れているかは、信頼できる差が見つかっていません。湿疹のない肌での結果でもありません。'],
    glycerin:[18025807,'10.1159/000111134','比較試験','アトピー性皮膚炎の24人・4週間','グリセリン20%配合クリームで、角層の水分量が増えました。','赤みや重症度に、はっきりした差はありませんでした。'],
    hyaluron:[24688623,'','使用試験','平均45歳の女性33人・8週間','ナノ化した低分子のヒアルロン酸で、目のまわりの水分量とシワの深さに改善がみられました。','特別な加工をした新製品の試験です。要旨からは、使わない場合との比較を確認できません。'],
    petrolatum:[1564142,'10.1016/0190-9622(92)70060-s','比較試験','健康な人の肌をわざと傷めた実験','ワセリンを塗った所は、塗らない所より肌のバリアの回復が早まりました。','実験で傷めた肌での結果です。ふだんの乾燥がどれだけ良くなるかは調べていません。'],
    sebum:[16766489,'10.1080/14764170600717704','比較試験','日本人100人・4週間と、白人30人・6週間','ナイアシンアミド2%で、日本人では皮脂の出る速さが下がりました。白人では肌表面の皮脂量が減りました。','2つの試験で、変化した指標が違います。見た目のテカリを直接調べたものではありません。'],
    niacin:[16029679,'10.1111/j.1524-4725.2005.31732','比較試験','白人女性50人・12週間・顔の左右で比較','ナイアシンアミド5%を塗った側で、小ジワ、シミ、赤みなどの見た目に改善がみられました。','化粧品会社の研究者による試験で、日本人の結果ではありません。'],
    retinol:[17515510,'10.1001/archderm.143.5.606','比較試験','平均87歳の36人・24週間・左右の腕で比較','レチノール0.4%で、細かいシワの評価に改善がみられました。','腕での結果です。若い人の顔や、毛穴への効果は示していません。'],
    pore:[27050699,'','比較試験','女性20人・4週間','サリチル酸30%のピーリング後にレチノールかトレチノインを塗り、毛穴や肌ざわりの評価が使用前より良くなりました。','医療機関などで行う強い処置と組み合わせた結果です。市販のレチノールだけの効果ではありません。'],
    vitaminc:[12823436,'10.1034/j.1600-0625.2003.00008.x','比較試験','日焼けで老化した肌の女性・6か月・胸元と腕','ビタミンC 5%クリームを塗った側で、肌表面の見た目に改善がみられました。','顔のシミを調べた試験ではありません。別の種類のビタミンCにも当てはまりません。'],
    melasma:[35642229,'','まとめ研究','肝斑（かんぱん）の塗り薬の論文80件','ビタミンC、アゼライン酸、ナイアシンアミドなどは、補助的なケアとして有効とまとめられました。','中心となるのは処方薬です。人数の少ない研究も含まれ、ふつうのシミの結果とは限りません。'],
    azelaic:[37457606,'10.7759/cureus.41796','まとめ研究','肝斑の試験6件・673人','アゼライン酸は、シミの薬ハイドロキノンと比べて、肝斑の点数が同じか、やや良い結果でした。','治療としての試験です。長期間を調べた大きな試験が必要とされています。'],
    acne:[32356369,'10.1002/14651858.CD011368.pub2','まとめ研究','ニキビの試験49件・3,880人','アゼライン酸は処方薬のトレチノインと差が小さい可能性、サリチル酸も同じくらいの可能性が示されました。','サリチル酸などの根拠の質は低い、または非常に低いと評価されています。'],
    washing:[17014635,'10.1111/j.1525-1470.2006.00276.x','比較試験','軽い〜中くらいのニキビの男性・6週間','1日1回・2回・4回の洗顔で、はっきりした差は出ませんでした。2回の組では詰まりが減り、1回の組では赤いニキビが増えました。','洗いすぎの害は、思われているほど大きくない可能性もあります。乾燥肌の人の結果ではありません。'],
    sunscreen:[23732711,'10.7326/0003-4819-158-11-201306040-00002','比較試験','オーストラリアの55歳未満903人・4年半','日焼け止めを毎日塗る組は、気が向いたときだけの組より、肌の老化の進みが24%少なくなりました。','日差しの強い地域で、数年かけた結果です。90日でシミが薄くなることは示していません。'],
    cycle:[15096370,'10.1001/archderm.140.4.423','観察研究','18〜44歳の女性・生理2周期','63%の人で、生理前に赤いニキビが25%増えていました。','治療を受けていない人の記録です。生理だけが原因とは限りません。'],
    mask:[35789503,'10.1111/srt.13196','観察研究','日本人女性18人・夏と冬','マスクの当たる頬では、冬に水分が逃げやすく、赤みも強めでした。','人数が少なく、化粧品会社の研究です。'],
    hot:[35053992,'10.3390/jcm11020298','実験','健康な50人','熱い湯に触れたあとは、肌から逃げる水分と赤みが増えました。冷たい水より影響が大きい結果でした。','主に手洗いを考えた実験で、洗顔を調べたものではありません。'],
    twins:[19337100,'10.1097/PRS.0b013e31819c4d42','観察研究','一卵性の双子186組','喫煙した年数や日光を浴びた量が多い人ほど、老けて見える傾向がありました。','写真とアンケートの比較で、原因を確定するものではありません。'],
    fragrance:[30370565,'10.1111/cod.13119','まとめ研究','一般の人を調べた28件・約2万人','パッチテストで、香料の混合物に反応した人は約3.5%でした。','香料が合わない人は一部です。反応があっても症状が出るとは限りません。'],
    ceramide:[42868105,'10.1159/spp/aetag011','比較試験','中くらいのアトピー性皮膚炎の60人・42日','セラミドNP配合クリームも比較用のクリームも、肌の状態は良くなりました。','2つのクリームの間に、はっきりした差はありませんでした。']
  }
  const names={
    グリセリン:['glycerin','emollient'],ヒアルロン酸Na:['hyaluron'],ワセリン:['petrolatum'],ナイアシンアミド:['sebum','niacin','melasma'],
    レチノール:['retinol','pore'],アスコルビン酸:['vitaminc','melasma'],アゼライン酸:['azelaic','acne'],サリチル酸:['acne','pore'],
    セラミドNP:['ceramide'],香料:['fragrance']
  }
  const kinds={洗顔料:['washing'],保湿剤:['emollient'],日焼け止め:['sunscreen']}
  const guides={
    habits:['米国皮膚科学会｜ニキビを悪化させる習慣','https://www.aad.org/public/diseases/acne/skin-care/habits-stop'],
    aging:['米国皮膚科学会｜肌の老化を早めない習慣','https://www.aad.org/public/everyday-care/skin-care-secrets/anti-aging/reduce-premature-aging-skin'],
    shave:['米国皮膚科学会｜カミソリ負けの防ぎ方','https://www.aad.org/public/everyday-care/skin-care-basics/hair/razor-bump-prevention'],
    mask:['米国皮膚科学会｜マスクの肌トラブルを防ぐ','https://www.aad.org/public/everyday-care/skin-care-secrets/face/prevent-face-mask-skin-problems'],
    adult:['米国皮膚科学会｜大人のニキビ','https://www.aad.org/public/diseases/acne/really-acne/adult-acne'],
    workout:['米国皮膚科学会｜運動とニキビ','https://www.aad.org/public/diseases/acne/causes/workouts'],
    order:['米国皮膚科学会｜スキンケアを塗る順番','https://www.aad.org/public/everyday-care/skin-care-basics/care/apply-skin-care-certain-order'],
    simple:['米国皮膚科学会｜日々のスキンケア','https://www.aad.org/public/everyday-care/skin-care-secrets/routine/healthier-looking-skin'],
    dry:['米国皮膚科学会｜乾燥肌のケア','https://www.aad.org/public/everyday-care/skin-care-basics/dry/dermatologists-tips-relieve-dry-skin']
  }
  // stop, instead, why, pages, papers. urgent: worth saying even while skin is sore.
  const habits={
    rub:{label:'洗顔やタオルでこする',stop:'こすって洗う、ゴシゴシ拭く',todo:'指先でやさしく洗い、タオルは押し当てるだけにする',why:'こする刺激は、ニキビなどの肌の不調を悪化させることがあるとされています。',refs:['habits','simple'],papers:[],urgent:true},
    hot:{label:'熱いお湯で顔を洗う',stop:'熱いお湯での洗顔',todo:'ぬるま湯に変える。シャワーを直接顔に当てない',why:'熱い湯は肌の油分を落とし、水分が逃げやすくなります。',refs:['dry'],papers:['hot'],urgent:true},
    wash3:{label:'1日3回以上、顔を洗う',stop:'何度も洗顔料で洗い直す',todo:'朝と夜の2回。汗をかいたときは、その後にも洗う',why:'1日2回と、汗をかいた後が目安とされています。ただし、回数だけで悪化するとは言い切れません。',refs:['habits'],papers:['washing'],urgent:true},
    nocream:{label:'洗顔後、何も塗らないことが多い',stop:'洗ったまま乾かす',todo:'まず保湿剤を1つだけ、洗顔後すぐに塗る',why:'肌が少し湿っているうちに塗ると、水分を保ちやすくなります。',refs:['dry'],papers:['emollient']},
    touch:{label:'ニキビや肌を触る・つぶす',stop:'触る、つぶす、しぼり出す',todo:'気になる所は触らない。前髪や手が当たる癖も見直す',why:'つぶすと炎症が強くなり、跡が残りやすくなるとされています。',refs:['habits'],papers:[],urgent:true},
    sleep:{label:'メイクを落とさず寝ることがある',stop:'メイクをしたまま寝る',todo:'疲れた日でも、落とすことだけは済ませる。落とすものを枕元に置くのも手です',why:'毛穴につまりにくいメイクでも、寝る前に落とすことがすすめられています。',refs:['habits'],papers:[]},
    nosun:{label:'日焼け止めは、晴れた日や夏だけ',stop:'季節や天気で日焼け止めをやめる',todo:'朝の最後に塗るのを毎日の習慣にする',why:'毎日塗った人は、気が向いたときだけの人より肌の老化が進みにくかった試験があります。',refs:['aging'],papers:['sunscreen']},
    hop:{label:'合うか分かる前に、次々と替える',stop:'1〜2週間で次の化粧品に替える',todo:'刺激がなければ6〜8週間は続け、替えるのは一度に1つだけ',why:'ニキビのケアでは、変化が見えるまで6〜8週間かかるとされています。次々に替えると、何が合わないかも分からなくなります。',refs:['habits'],papers:[]},
    smoke:{label:'タバコを吸う',stop:'喫煙',todo:'本数を減らすより、やめるほうへ。難しいときは禁煙外来も使えます',why:'喫煙は、シワやくすみにつながるとされています。',refs:['aging'],papers:['twins'],urgent:true}
  }
  const triggers={
    season:{label:'季節の変わり目・冬',todo:'乾く時期だけ、保湿剤を濃い質感に替えるか、重ねる量を増やす',refs:['dry'],papers:['mask']},
    cycle:{label:'生理の前',todo:'生理前に増えるかを、肌の記録で2周期ほど確かめる。毎月くり返すニキビは、皮膚科の治療も選択肢です',refs:['adult'],papers:['cycle']},
    shave:{label:'ひげ剃り・顔そり',todo:'ぬるま湯で毛をやわらげ、シェービング剤を使い、毛の流れに沿って剃る。剃った後はすぐ保湿する',refs:['shave'],papers:[]},
    mask:{label:'マスク',todo:'着ける前と外した後に保湿する。きつすぎず、こすれにくいものを選ぶ',refs:['mask'],papers:['mask']},
    sweat:{label:'汗・運動',todo:'タオルでこすらず、押さえて拭く。運動の後は早めにやさしく洗う',refs:['workout'],papers:[]},
    stress:{label:'寝不足・ストレス',todo:'忙しい時期は新しいものを足さず、洗う・保湿・日焼け止めだけにする',refs:['adult'],papers:[]}
  }
  const ext='target="_blank" rel="noopener noreferrer"'
  const url=id=>'https://pubmed.ncbi.nlm.nih.gov/'+papers[id][0]+'/'
  const card=id=>{
    const [pmid,doi,kind,who,found,limit]=papers[id]
    return `<div class="proof28"><p class="meta"><b>${kind}</b>　${who}</p><p>${found}</p><p><b>わからないこと</b>　${limit}</p>
      <p class="link28"><a href="${url(id)}" ${ext}>PubMedで要旨を読む（${pmid}）↗</a>${doi?`<a href="https://doi.org/${encodeURI(doi)}" ${ext}>論文のページ ↗</a>`:''}</p></div>`
  }
  const pages=keys=>keys.map(k=>`<a class="page28" href="${guides[k][1]}" ${ext}>${guides[k][0]} ↗</a>`).join('')
  // A fold-out with the papers first and the public guidance after them.
  const fold=(ids,keys=[],title='根拠')=>ids.length+keys.length?`<details class="fold28"><summary>${title}　${[ids.length?'論文'+ids.length+'件':'',keys.length?'公的な資料'+keys.length+'件':''].filter(Boolean).join('・')}</summary>${ids.map(card).join('')}${pages(keys)}</details>`:''
  const forName=(name,skip=0)=>(names[name]||[]).filter(id=>papers[id][0]!==skip)
  const all=()=>Object.keys(papers).map(card).join('')
  return {papers,names,kinds,guides,habits,triggers,card,fold,forName,all,url}
})()
