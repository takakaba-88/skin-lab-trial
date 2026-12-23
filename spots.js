// A shared, fictional timeline in the portrait's 600 × 600 coordinate space.
// No clock, random stream, recipe or medical parameters enter this model.
const SkinSpots = (() => {
  const regions = ['左頬', '右頬', '額', '鼻', 'あご']
  // The first two locations per zone are available for close observation.
  // x, y, onset, peak, flat, faded, relative size, brown tint, slider threshold
  const layout = [
    [
      [217, 331, 0, 4, 12, 44, 1.10, .25, 0],
      [185, 349, 37, 43, 54, 91, 1.04, .88, 0],
      [188, 321, -6, -1, 9, 30, .81, .65, 12],
      [209, 360, -17, -11, -4, 19, .78, .46, 20],
      [231, 350, 18, 21, 30, 61, .88, .32, 17],
      [200, 312, 66, 71, 82, 119, .78, .48, 26],
      [196, 336, -4, 2, 13, 46, 1.13, .18, 43],
      [170, 333, 12, 17, 24, 52, .72, .68, 51],
      [210, 346, 50, 54, 63, 95, .96, .41, 39],
      [224, 317, 70, 74, 84, 124, .91, .84, 62],
      [182, 364, -2, 4, 12, 29, .88, .79, 70],
      [239, 335, 31, 37, 46, 72, .83, .23, 76]
    ],
    [
      [383, 344, -2, 3, 14, 51, 1.04, .73, 0],
      [411, 322, 42, 48, 56, 99, .98, .28, 0],
      [414, 353, -10, -5, 5, 40, .94, .89, 8],
      [397, 321, -20, -14, -6, 21, .87, .58, 17],
      [377, 325, 22, 28, 35, 57, .85, .53, 23],
      [401, 364, 61, 66, 76, 106, .84, .61, 14],
      [435, 342, 30, 35, 46, 81, .88, .34, 36],
      [395, 338, -5, 0, 10, 35, .89, .38, 41],
      [423, 329, 8, 12, 19, 54, 1, .21, 54],
      [382, 358, 53, 58, 70, 107, .91, .55, 57],
      [370, 345, -2, 3, 14, 35, .78, .25, 66],
      [406, 343, 76, 80, 88, 126, .83, .87, 71]
    ],
    [
      [279, 151, -1, 5, 15, 47, .93, .46, 0],
      [329, 140, 33, 39, 52, 92, .91, .54, 0],
      [321, 162, -12, -8, 2, 23, .88, .47, 23],
      [296, 131, 15, 21, 32, 70, .72, .23, 24],
      [260, 139, 56, 62, 72, 102, .68, .74, 30],
      [311, 148, -3, 1, 12, 29, .79, .66, 51],
      [303, 169, 29, 35, 45, 64, .83, .23, 61],
      [346, 154, 78, 82, 89, 121, .8, .54, 68]
    ],
    [
      [314, 327, 0, 5, 11, 46, .81, .26, 0],
      [289, 321, 41, 45, 55, 94, .86, .77, 0],
      [298, 312, 14, 19, 25, 44, .73, .63, 46],
      [300, 332, 72, 77, 85, 118, .74, .51, 58]
    ],
    [
      [286, 471, -2, 2, 10, 43, 1.04, .59, 0],
      [316, 464, 35, 41, 50, 93, .96, .34, 0],
      [305, 480, -10, -6, 2, 33, .8, .29, 16],
      [302, 461, 15, 20, 31, 51, .83, .62, 33],
      [276, 460, 55, 60, 70, 107, 1.06, .86, 42],
      [326, 477, -1, 4, 12, 41, .88, .74, 54],
      [291, 485, 70, 74, 84, 111, .84, .32, 68]
    ]
  ]
  const sites = layout.map((rows, zone) => rows.map(([x,y,start,peak,flat,end,size,tint,threshold],index) =>
    ({x,y,start,peak,flat,end,size,tint,threshold,zone,index})))
  const clamp = x => Math.max(0, Math.min(1,x))
  function smooth(x) {
    x=clamp(x)
    return x*x*(3-2*x)
  }
  function at(site,day,amount) {
    const {start,peak,flat,end,threshold}=site
    if (amount<=threshold || day<start || day>=end) return {lift:0,mark:0}
    const level=clamp((amount-threshold)/36)
    const strength=(.14+.86*Math.sqrt(level))*(.81+.19*amount/100)
    const rise=.2+.8*smooth((day-start+1)/(peak-start+1))
    const lift=rise*(1-smooth((day-peak)/(flat-peak)))*strength
    const mark=smooth((day-peak)/(flat-peak))*(1-smooth((day-flat)/(end-flat)))*strength
    return {lift,mark}
  }
  function count(day,amount,zone=-1) {
    let raised=0, marks=0
    for (const row of (zone<0?sites:[sites[zone]])) for (const site of row) {
      const {lift,mark}=at(site,day,amount)
      if (Math.max(lift,mark)<.055) continue
      if (day<site.flat) raised++
      else marks++
    }
    return {raised,marks}
  }
  function draw(ctx,glow,zone,day,amount) {
    if (!amount) return
    for (const site of sites[zone]) {
      const {lift,mark}=at(site,day,amount)
      if (lift+mark<.002) continue
      const {x,y,size,tint}=site
      ctx.save()
      ctx.translate(x,y)
      ctx.rotate((tint-.5)*.9)
      ctx.scale(size,size*(.85+tint*.24))
      if (mark>0) {
        // A flat, uneven wash, with no white specular spot or cast shadow.
        const brown=mark*tint, rose=mark*(1-tint)
        glow(-.5,.5,8.1,'166,69,48',mark*.15)
        glow(.5,-.6,5.9,'169,55,60',rose*.53)
        glow(-.4,.2,5.4,'115,68,39',brown*.48)
        glow(1.5,.6,3.4,'133,69,50',mark*.15)
        glow(-1.8,-1.1,2.8,'160,69,45',mark*.13)
      }
      if (lift>0) {
        const sizeNow=1.7+2.5*lift
        glow(.5,.5,sizeNow*3.1,'177,45,40',lift*.49)
        glow(-1,.3,sizeNow*1.9,'182,61,52',lift*.38)
        glow(0,1.2,sizeNow*1.25,'122,45,34',lift*.79)
        glow(-.1,-.4,sizeNow,'223,107,83',lift*.9)
        glow(-.8,-1.4,sizeNow*.48,'255,223,205',lift*.61)
        glow(-.75,-1.15,sizeNow*.17,'255,243,215',lift*.41)
      }
      ctx.restore()
    }
  }
  return {regions,sites,at,count,draw}
})()

// This view has its own playhead. Closing it leaves the experiment untouched.
function setupSpotStudy() {
  const {regions,sites,count}=SkinSpots
  const dialog=el('study23'), scrub=el('scrub23'), lens=el('lens23')
  let area=0, episode=0, day=0, side=1, site, path, tZone, interval=null, pinDate=null
  const filmDays=[],photos=[],zoneButtons=[]
  const labels=['はじめ','赤み','色の跡','その後']
  const dayLabel=d=>d===0?'初日':d+'日目'
  const first=()=>Math.max(site.start,0)
  const last=()=>Math.min(site.end,90)
  const phaseIndex=()=>day<site.peak-1?0:day<site.flat?1:day<Math.round(site.flat+(site.end-site.flat)*.48)?2:3

  function spotLabel(d,amount,zone,compare=false) {
    const before=compare?count(0,amount,zone):null
    const after=count(d,amount,zone)
    const number=key=>(before?before[key]+' → ':'')+after[key]
    return 'ふくらみ '+number('raised')+'　跡 '+number('marks')
  }
  function updateHome(d) {
    const amount=active15()[5], zone=zoomed?region14:-1
    el('follow23').hidden=amount===0
    el('count23').textContent=spotLabel(d,amount,zone)
    el('follow23').setAttribute('aria-label',(regions[zone]||'顔全体')+'の吹き出物を追う。'+el('count23').textContent)
    if(!pinDate || pinDate.day!==d || zone!==pinDate.area) {
      el('spotPin23').hidden=true
      pinDate=null
    }
  }
  function pinpoint() {
    const [x,y]=regions14[area]
    const pin=el('spotPin23')
    pin.style.left=(50+(site.x-x)/1.5)+'%'
    pin.style.top=(50+(site.y-y)/1.5)+'%'
    pin.hidden=false
    pinDate={day,area,episode}
  }
  function stopPlaying() {
    clearTimeout(interval)
    interval=null
    el('play23').querySelector('span').textContent=site && day===last()?'もう一度':'再生'
    el('play23').querySelector('path').setAttribute('d','M3 1L15 8 3 15Z')
  }
  function paintCloseUp(c,d) {
    paint(c,path[d],d,area,active15(),tZone[d],{point:site,scale:8})
  }
  function showFrame(d) {
    day=Math.max(first(),Math.min(d,last()))
    paintCloseUp(lens,day)
    scrub.value=day
    scrub.setAttribute('aria-valuetext',dayLabel(day))
    el('day23').textContent='DAY '+String(day).padStart(2,'0')
    const phase=phaseIndex()
    const descriptions=[
      ['ふくらみ始め','中央の小さなふくらみに注目。縁にうっすらと赤みがあります。'],
      day<=site.peak+1
        ? ['赤いふくらみ','中心には光が当たり、下側に小さな影が見えます。']
        : ['落ち着く途中','ふくらみと影が小さくなり、肌の表面に色が残ります。'],
      ['平らな跡','ふくらみは引き、'+(site.tint>.5?'茶色がかった':'赤みのある')+'跡が残っています。'],
      day>=site.end-2
        ? ['目立たなくなった頃','同じ場所を「赤み」の日と見比べてみましょう。']
        : ['薄くなる跡','残っていた色が少しずつ周りの肌になじんでいきます。']
    ]
    const [title,caption]=descriptions[phase]
    el('stage23').textContent=title
    el('desc23').textContent=caption
    lens.setAttribute('aria-label',regions[area]+'・'+dayLabel(day)+'、'+title)
    el('context23').textContent=regions[area]+' ／ ケア '+(side&&(!branching||day>=10)?'B':'A')
    el('return23').textContent=dayLabel(day)+'の'+regions[area]+'を比較画面で見る'
    photos.forEach(({button},i)=>button.setAttribute('aria-pressed',i===phase))
    if (!interval || day===last()) stopPlaying()
  }
  function selectSite(zone,part,d) {
    stopPlaying()
    area=zone
    episode=part
    site=sites[area][episode]
    zoneButtons.forEach((btn,i)=>btn.setAttribute('aria-pressed',area===i))
    scrub.min=first()
    scrub.max=last()
    el('chapter23').textContent=dayLabel(first())+'から'+dayLabel(last())+'まで'
    el('other23').textContent=(episode?'前半':'後半')+'の場所へ'
    const loc=el('locator23').querySelector('span')
    loc.style.left=site.x/6+'%'
    loc.style.top=site.y/6+'%'
    filmDays.splice(0,4,first(),site.peak,site.flat,last())
    photos.forEach(({c,button,time},i)=>{
      const t=filmDays[i]
      paintCloseUp(c,t)
      time.textContent=dayLabel(t)
      button.setAttribute('aria-label',labels[i]+'、'+dayLabel(t)+'を表示')
    })
    showFrame(d)
  }
  regions.forEach((label,i)=>{
    const btn=document.createElement('button')
    btn.textContent=label
    btn.onclick=()=>selectSite(i,episode,day)
    el('areas23').append(btn)
    zoneButtons.push(btn)
  })
  labels.forEach((label,i)=>{
    const button=document.createElement('button'),c=document.createElement('canvas'),time=document.createElement('span')
    c.width=c.height=200
    c.setAttribute('aria-hidden','true')
    button.append(c,label,time)
    button.onclick=()=>{stopPlaying();showFrame(filmDays[i])}
    el('film23').append(button)
    photos.push({button,c,time})
  })
  function marker(visible) {
    el('pointer23').hidden=!visible
    el('mark23').textContent=visible?'印を隠す':'印を表示'
    el('mark23').setAttribute('aria-pressed',visible)
  }
  el('mark23').onclick=lens.onclick=()=>marker(el('pointer23').hidden)
  el('other23').onclick=()=>selectSite(area,1-episode,0)
  scrub.oninput=()=>{stopPlaying();showFrame(+scrub.value)}
  // Give the shorter early stages time on screen, then compress the long fade.
  function advance() {
    const delay=day===site.peak || day===site.flat ? 1300
      : day<site.peak ? 2150/(site.peak-first())
      : day<site.flat ? 2700/(site.flat-site.peak)
      : 4800/(last()-site.flat)
    interval=setTimeout(()=>{
      showFrame(day+1)
      if(interval!==null)advance()
    },delay)
  }
  el('play23').onclick=()=>{
    if(interval) return stopPlaying()
    if(day>=last()) showFrame(first())
    el('play23').querySelector('span').textContent='停止'
    el('play23').querySelector('path').setAttribute('d','M2 1h4v14H2ZM10 1h4v14h-4Z')
    advance()
  }
  function close() {stopPlaying();dialog.close()}
  el('close23').onclick=close
  dialog.onclose=stopPlaying
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stopPlaying()})
  el('follow23').onclick=()=>{
    if(!active15()[5])return
    pause()
    const t=+el('time').value,z=zoomed?region14:0
    side=mode17===1?0:1
    path=journey(side)
    tZone=journey(side,true)
    marker(true)
    el('learn23').open=false
    selectSite(z,pinDate?.episode??(t>=sites[z][1].start?1:0),t)
    dialog.showModal()
    dialog.scrollTop=0
  }
  el('return23').onclick=()=>{
    close()
    zoomed=true
    region14=area
    seek(day)
    slide13(18)
    pinpoint()
    el('focus13').scrollIntoView({block:'start'})
  }
  // A slow mobile connection can finish loading the portrait mid-observation.
  function refreshPortrait() {
    if(!dialog.open)return
    photos.forEach(({c},i)=>paintCloseUp(c,filmDays[i]))
    paintCloseUp(lens,day)
  }
  return {updateHome,spotLabel,refreshPortrait}
}
