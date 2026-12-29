// Original, brand-free glassware for the shelf. Every inline SVG owns its paints.
const LabGlass=(()=>{
  let seq=0
  const swatches=[
    ['#ebf6f0','#a6ccbf','#477b70','#234e45'],
    ['#fff2d7','#edb877','#b45c2c','#743a26'],
    ['#f5faff','#b7d4e0','#5382a1','#294965'],
    ['#fff9ef','#eee5ce','#b3a482','#75674a'],
    ['#fff2ed','#edbcb2','#bd705b','#853f34'],
    ['#f7f3ff','#c8bdd8','#8370a3','#564774']
  ]
  const legend=['LOTION','SERUM','MILK','CREAM','WASH','SUN']
  const mark=(size=28)=>`<svg width="${size}" height="${size}" viewBox="0 0 40 40" fill="none" aria-hidden="true"><g stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M20 3C18 10 6 17 6 25a14 14 0 0 0 28 0C34 17 22 10 20 3Z"/><path d="M16.6 28.6q3.4 3 6.8 0"/></g><g fill="currentColor"><ellipse cx="14.6" cy="24" rx="1.7" ry="2.3"/><ellipse cx="25.4" cy="24" rx="1.7" ry="2.3"/></g></svg>`
  function bottle(kind,tone) {
    const id='gl'+(++seq),[pale,soft,deep,ink]=swatches[tone]
    const u=n=>'url(#'+id+n+')'
    const gradient=(n,values,vertical=false)=>`<linearGradient id="${id+n}" ${vertical?'x2="0%" y2="100%"':''}>${values.map(([offset,color,opacity=1])=>`<stop offset="${offset}%" stop-color="${color}" stop-opacity="${opacity}"/>`).join('')}</linearGradient>`
    const [w,top,r,cap]=[[96,72,15,69],[108,115,22,72],[106,85,28,57],[151,157,16,146],[122,92,34,50],[80,96,24,58]][kind]
    const x=90-w/2,base=237,h=base-top, neck=90-cap/2
    const capY=[15,70,47,116,52,48][kind]
    const pill=kind===1
    const gls=gradient('g',[[0,ink,.77],[2,deep],[5,pale],[11,soft],[19,pale,.98],[28,pale,.95],[55,soft,.85],[76,soft],[90,deep,.84],[95,soft],[99,deep],[100,ink,.8]])
    const rim=gradient('r',[[0,deep,.8],[10,pale],[23,'#fff'],[56,soft],[87,deep],[97,pale],[100,ink]])
    const lvl=gradient('l',[[0,pale,.15],[29,soft,.33],[86,deep,.47],[95,ink,.64],[100,pale,.72]],true)
    const light=gradient('h',[[0,'#ffffff',0],[17,'#ffffff',.87],[34,'#fff',.18],[100,'#fff',.02]])
    const brass=gradient('b',[[0,'#695238'],[4,'#cdb698'],[9,'#897a5e'],[19,'#fffbe8'],[33,'#e7dcc3'],[52,'#ae9473'],[66,'#c4ad91'],[78,'#887257'],[86,'#503e2a'],[95,'#eee3cb'],[100,'#918060']])
    const cork=gradient('c',[[0,'#978e7d'],[5,'#d3cbbb'],[12,'#f6f0df'],[26,'#fffef7'],[57,'#f2eede'],[84,'#c6bda9'],[96,'#a69f8d'],[100,'#d6cdbe']])
    const labelY=top+h*(kind===3?.53:.57)
    const labelH=kind===3?52:kind===1?78:94
    const lidH=top-capY-3, seal=kind===3?.16:.21
    const glass=`<rect x="${x}" y="${top}" width="${w}" height="${h}" rx="${r}"/>`
    return `<svg xmlns="http://www.w3.org/2000/svg" class="slBottle" aria-hidden="true" viewBox="0 0 180 262">
    <defs>${gls+rim+lvl+light+brass+cork}
      <clipPath id="${id}p">${glass}</clipPath>
      <radialGradient id="${id}s"><stop stop-color="#422d17" stop-opacity=".65"/><stop offset="100%" stop-color="#584335" stop-opacity="0"/></radialGradient>
    </defs>
    <ellipse cx="90" cy="236" rx="${w*.59}" ry="10" fill="${u('s')}"/>
    <rect x="${neck+7}" y="${top-9}" width="${cap-14}" height="18" fill="${u('r')}"/>
    <g clip-path="${u('p')}">
      <g fill="${u('g')}">${glass}</g>
      <path d="M${x} ${top+21} q${w*.5} 4 ${w} 0 V237 H${x}Z" fill="${u('l')}"/>
      <ellipse cx="90" cy="${top+20}" rx="${w/2-4}" ry="2" fill="${pale}" opacity=".6"/>
      <ellipse cx="90" cy="${top+3}" rx="${w/2-4}" ry="5" fill="#fff" opacity=".6"/>
      <rect x="${x+3}" y="${top+4}" width="${w-6}" height="${h-14}" rx="${r}" fill="none" stroke="${ink}" opacity=".24"/>
      <ellipse cx="90" cy="228" rx="${w/2-4}" ry="3" fill="${ink}" opacity=".33"/>
      <ellipse cx="90" cy="233" rx="${w/2-8}" ry="3" fill="${u('r')}"/>
      ${pill?`<path d="M86 118v92l4 9 4-9v-92" fill="#fff" opacity=".19"/>`:''}
      <rect x="${x}" y="${labelY-labelH/2}" width="${w}" height="${labelH}" fill="#fffdf3" opacity="${kind===1?.83:.53}"/>
      <rect x="${x+7}" y="${top+6}" width="${w*.25}" height="${h-20}" rx="9" fill="${u('h')}" opacity=".55"/>
      <rect x="${x+w-8}" y="${top+9}" width="2" height="${h-25}" rx="2" fill="#fff" opacity=".67"/>
      <g fill="${ink}" text-anchor="middle" font-family="Georgia,serif">
        <path transform="translate(${90-50*seal} ${labelY+(kind===3?0:-5)-98*seal}) scale(${seal})" d="M50 6C44 22 18 44 18 66a32 32 0 0 0 64 0C82 44 56 22 50 6Z"/>
        <path d="M79 ${labelY+(kind===3?5:3)} h22" stroke="${ink}" stroke-width=".6"/>
        <text x="91" y="${labelY+16}" font-family="sans-serif" font-size="7" letter-spacing="2.2">${legend[kind]}</text>
      </g>
    </g>
    <g fill="none" stroke="${ink}" stroke-width=".75" opacity=".41">${glass}</g>
    ${pill?`<rect x="72" y="13" width="36" height="76" rx="18" fill="${u('c')}"/><ellipse cx="90" cy="71" rx="29" ry="4" fill="${u('b')}"/>`:''}
    ${kind===2?`<rect x="80" y="24" width="20" height="26" fill="${u('c')}"/><path d="M45 27q0-9 6-9h58q4 0 4 5v11H68l-23 3Z" fill="${u('c')}"/><path d="M47 22h61" stroke="#fff9e5" stroke-width="2"/>`:''}
    <rect x="${neck}" y="${capY}" width="${cap}" height="${lidH}" rx="4" fill="${u(pill?'b':'c')}" stroke="#655742" stroke-opacity=".23" stroke-width=".65"/>
    <rect x="${neck+2}" y="${capY+1}" width="${cap-4}" height="1.5" rx="1" fill="#fff9ed" opacity=".94"/>
    <rect x="${neck}" y="${top-9}" width="${cap}" height="6" rx="1" fill="${u('b')}"/>
    <path d="M${neck+1} ${top-4}h${cap-2}" stroke="#473929" stroke-opacity=".57"/>
    </svg>`
  }
  return {mark,swatches,bottle}
})()
