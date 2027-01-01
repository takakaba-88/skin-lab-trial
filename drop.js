'use strict'
// The listener: one drop of jelly that takes the colour of what the visitor
// says and nods at every answer. Drawn on the GPU from a formula, with a still
// picture where that is not possible. It decides nothing.
const SkinDrop=(()=>{
  // field: the page behind it. pale/deep: thin and thick jelly. ink: text on white.
  const tones={
    dry:{field:'#bfeef6',pale:'#dcfbff',deep:'#1fa7d2',ink:'#0b6386'},
    shine:{field:'#ffe07d',pale:'#fff3c0',deep:'#f59b14',ink:'#8a5000'},
    pores:{field:'#c4f0cf',pale:'#e6fde9',deep:'#27ab72',ink:'#0d6641'},
    acne:{field:'#ffc6cf',pale:'#ffe6ec',deep:'#f5497a',ink:'#a8184a'},
    spots:{field:'#f8d5b4',pale:'#fff0de',deep:'#cc7236',ink:'#874011'},
    lines:{field:'#dccffb',pale:'#f3edff',deep:'#8a63e6',ink:'#5932b0'},
    mark:{field:'#f3c9e0',pale:'#fdeaf4',deep:'#c44f93',ink:'#8a2563'},
    dull:{field:'#e4e0c4',pale:'#f7f5e4',deep:'#a39a4a',ink:'#5f5717'},
    sag:{field:'#bfe6df',pale:'#e3f8f4',deep:'#1d9a8a',ink:'#0c5f55'},
    eyes:{field:'#c6d0f7',pale:'#eaeefe',deep:'#4d6be0',ink:'#2c43a3'},
    red:{field:'#ffcab4',pale:'#ffece3',deep:'#f1603a',ink:'#a53311'}
  }
  const rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255)
  const outline='M50 6C44 22 18 44 18 66a32 32 0 0 0 64 0C82 44 56 22 50 6Z'
  let n=0
  // The same character without a GPU, for print, small marks and older phones. On the stage it
  // leaves the same room around itself as the drawn one, so the words below never cover its chin.
  const stage='-9.4 -6.5 118.8 118.8'
  const still=(tone='dry',size=96,face=true,view='0 0 100 100')=>{
    const t=tones[tone]||tones.dry,id='dr'+(++n)
    return `<svg class="drop31" width="${size}" height="${size}" viewBox="${view}" aria-hidden="true"><defs><linearGradient id="${id}" x1=".2" y1="0" x2=".75" y2="1"><stop stop-color="${t.pale}"/><stop offset=".45" stop-color="${t.deep}"/><stop offset="1" stop-color="${t.pale}"/></linearGradient></defs>
      <path d="${outline}" fill="url(#${id})"/><path d="M33 52c2-8 7-14 11-19 3-3 6-1 4 3-4 7-8 12-9 18-1 5-7 4-6-2Z" fill="#fff" opacity=".85"/>${face?'<g fill="#1b1840"><ellipse cx="41" cy="66" rx="3.6" ry="5"/><ellipse cx="59" cy="66" rx="3.6" ry="5"/></g><path d="M46 74q4 3.4 8 0" fill="none" stroke="#1b1840" stroke-width="2" stroke-linecap="round"/>':''}</svg>`
  }
  const vertex='attribute vec2 a;varying vec2 v;void main(){v=a;gl_Position=vec4(a,0.,1.);}'
  const fragment=`precision highp float;varying vec2 v;uniform float t,px,squash,lean,blink,smile,calm;uniform vec2 gaze;uniform vec3 pale,deep,feed,ink;uniform vec4 more[3];
float melt(float a,float b,float k){float h=clamp(.5+.5*(b-a)/k,0.,1.);return mix(b,a,h)-k*h*(1.-h);}
vec2 body(vec2 p){p.y+=.16;p.y/=1.+squash;p.x*=1.+squash*.7;p.x-=lean*p.y*p.y*.55*sign(p.y+.3);return p;}
float shape(vec2 q){vec2 p=body(q);
 float a=atan(p.x,p.y);float w=.006*sin(a*3.+t*1.7)+.0035*sin(a*5.-t*2.3);
 p.x=sqrt(p.x*p.x+.011*smoothstep(-.3,.4,p.y));float r1=.52,r2=.085,h=.84,b=(r1-r2)/h,c=sqrt(1.-b*b),k=dot(p,vec2(-b,c)),d;
 if(k<0.)d=length(p)-r1;else if(k>c*h)d=length(p-vec2(0.,h))-r2;else d=dot(p,vec2(c,b))-r1;
 float neck=smoothstep(.12,.5,p.y)*smoothstep(.95,.55,p.y)*.035;d+=neck+w*calm;
 for(int i=0;i<3;i++)if(more[i].z>0.)d=melt(d,length(q-more[i].xy)-more[i].z,.13);
 return d;}
float high(vec2 p){float s=clamp(-shape(p)/.48,0.,1.);s=1.-s;return sqrt(max(0.,1.-s*s+.0004))*.42;}
float lamp(vec3 n,vec2 c,vec2 s,float e){vec2 r=vec2(2.*n.z*n.x,-2.*n.z*n.y);vec2 q=1.-smoothstep(s-e,s+e,abs(r-c));return q.x*q.y;}
void main(){vec2 p=v*.93;p.y+=.03;float d=shape(p),a=1.-smoothstep(-px,px,d);
 vec2 g=p-vec2(.03,-.09);float sh=(1.-smoothstep(-.22,.2,shape(g)))*.26;
 vec3 col=vec3(0.);
 if(a>0.){vec2 e=vec2(.006,0.);float h=high(p);vec3 m=normalize(vec3(high(p-e.xy)-high(p+e.xy),high(p-e.yx)-high(p+e.yx),.0145));
  float thick=h/.42;vec2 o=vec2(m.x,-m.y);
  float f=0.;for(int i=0;i<3;i++)if(more[i].w>0.)f=max(f,more[i].w*(1.-smoothstep(more[i].z*.7,more[i].z*2.4,length(p-more[i].xy))));
  vec3 dp=mix(deep,feed,f);
  col=mix(pale,dp,clamp(.14+thick*.66-.12*o.x-.16*o.y,0.,1.));
  float glow=pow(clamp(o.x*.55+o.y*.75,0.,1.),1.6)*smoothstep(0.,.35,thick);col+=glow*(1.-dp*.35)*.55;
  col*=1.-pow(max(0.,1.-m.z),2.2)*.35*clamp(-(o.x*.5+o.y*.7),0.,1.);
  for(int i=0;i<5;i++){float fi=float(i);float life=fract(t*(.05+.013*fi)+fi*.37);vec2 c=vec2(sin(fi*2.4)*.3+sin(t*.6+fi)*.02,-.5+life*.72);float r=.016+.007*mod(fi,3.);float q=length(p-c)/r;
   float u=(q-.86)/.2,z=length(p-c+vec2(r*.35,-r*.4))/(r*.25);float ring=exp(-u*u)*.5+exp(-z*z);col+=ring*.55*smoothstep(0.,.15,life)*smoothstep(1.,.8,life)*smoothstep(.3,.6,thick);}
  vec2 b=body(p)-vec2(gaze.x*.05,gaze.y*.04-.02);
  vec2 l=(b-vec2(-.165,0.))/vec2(.05,.07*blink+.006),r=(b-vec2(.165,0.))/vec2(.05,.07*blink+.006);
  float s=px*22.;float eye=max(1.-smoothstep(1.-s,1.+s,length(l)),1.-smoothstep(1.-s,1.+s,length(r)));
  vec2 k=b-vec2(0.,-.075);float mk=clamp(abs(k.x),0.,.05);vec2 mp=vec2(abs(k.x)-mk,k.y-(-.022+mk*mk*7.5));float mouth=(1.-smoothstep(.0125,.0125+px*2.,length(mp)))*smile;
  col=mix(col,ink,max(eye,mouth)*.94);
  float dot1=1.-smoothstep(.013,.013+px*2.,length(b-vec2(-.15,.03))),dot2=1.-smoothstep(.013,.013+px*2.,length(b-vec2(.18,.03)));col+=max(dot1,dot2)*step(.6,blink)*.9;
  col+=(lamp(m,vec2(-.56,-.66),vec2(.24,.15),.06)+lamp(m,vec2(-.18,-.88),vec2(.05,.05),.04)*.8)*(1.-eye);
 }
 col=clamp(col,0.,1.);float o=a+sh*(1.-a);gl_FragColor=vec4(col*a+deep*.35*sh*(1.-a),o);}`

  let canvas=null,gl=null,at={},failed=false,host=null,frame=0,last=0,clock=0,seen=true
  const still_=()=>matchMedia('(prefers-reduced-motion:reduce)').matches
  const now={pale:rgb(tones.dry.pale),deep:rgb(tones.dry.deep),squash:0,push:0,lean:0,tilt:0,blink:1,smile:.0,gx:0,gy:0}
  const goal={pale:now.pale,deep:now.deep,smile:0,gx:0,gy:0}
  let drops=[],blinkAt=2,look=null
  function build(){
    if(gl||failed)return !failed
    canvas=document.createElement('canvas');canvas.className='drop31';canvas.setAttribute('aria-hidden','true')
    gl=canvas.getContext('webgl',{alpha:true,premultipliedAlpha:true,antialias:false,powerPreference:'low-power'})
    if(!gl){failed=true;return false}
    const compile=(type,text)=>{const s=gl.createShader(type);gl.shaderSource(s,text);gl.compileShader(s);return s}
    const p=gl.createProgram()
    gl.attachShader(p,compile(gl.VERTEX_SHADER,vertex));gl.attachShader(p,compile(gl.FRAGMENT_SHADER,fragment));gl.linkProgram(p)
    if(!gl.getProgramParameter(p,gl.LINK_STATUS)){failed=true;gl=null;return false}
    gl.useProgram(p)
    gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW)
    const a=gl.getAttribLocation(p,'a');gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,2,gl.FLOAT,false,0,0)
    for(const k of ['t','px','squash','lean','blink','smile','calm','gaze','pale','deep','feed','ink','more'])at[k]=gl.getUniformLocation(p,k)
    canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();failed=true;gl=null;cancelAnimationFrame(frame);if(host?.isConnected)host.innerHTML=still(host.dataset.tone,size(),true,stage)})
    return true
  }
  const size=()=>Math.round(host?.clientWidth||96)
  function paint(dt){
    const box=size(),dpr=Math.min(devicePixelRatio||1,2.5),w=Math.max(48,Math.min(720,Math.round(box*dpr)))
    if(canvas.width!==w){canvas.width=canvas.height=w;gl.viewport(0,0,w,w)}
    const ease=1-Math.exp(-dt*5)
    for(const k of ['pale','deep'])now[k]=now[k].map((x,i)=>x+(goal[k][i]-x)*ease)
    for(const k of ['smile','gx','gy'])now[k]+=(goal[k]-now[k])*ease
    // A damped spring, so a nod overshoots a little and settles.
    now.push+=(-now.squash*190-now.push*8.5)*dt;now.squash+=now.push*dt
    now.tilt+=(-now.lean*120-now.tilt*6.5)*dt;now.lean+=now.tilt*dt
    drops=drops.filter(d=>{d.v+=5.4*dt;d.y-=d.v*dt;if(d.y<.12){now.push+=-1.5;now.tilt+=d.x*3;return false}return true})
    if(clock>blinkAt){const p=(clock-blinkAt)/.17;now.blink=Math.abs(1-Math.min(2,p*2));if(p>1){now.blink=1;blinkAt=clock+2.2+Math.random()*3.4}}
    const more=new Float32Array(12)
    drops.slice(0,3).forEach((d,i)=>more.set([d.x,d.y,d.r,1],i*4))
    gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT)
    gl.uniform1f(at.t,clock);gl.uniform1f(at.px,1.6/w*.93);gl.uniform1f(at.squash,now.squash);gl.uniform1f(at.lean,now.lean)
    gl.uniform1f(at.blink,now.blink);gl.uniform1f(at.smile,now.smile);gl.uniform1f(at.calm,1);gl.uniform2f(at.gaze,now.gx,now.gy)
    gl.uniform3fv(at.pale,now.pale);gl.uniform3fv(at.deep,now.deep);gl.uniform3fv(at.feed,drops[0]?.c||now.deep);gl.uniform3f(at.ink,.106,.094,.251)
    gl.uniform4fv(at.more,more);gl.drawArrays(gl.TRIANGLES,0,3)
  }
  function loop(ms){
    frame=0
    if(!host?.isConnected||document.hidden||!seen||!gl)return
    const dt=Math.min(.034,last?(ms-last)/1000:.016)
    // Half the frames are enough while nothing is happening.
    const busy=drops.length||Math.abs(now.push)>.02||Math.abs(now.tilt)>.02
    if(!busy&&last&&ms-last<30){frame=requestAnimationFrame(loop);return}
    last=ms;clock+=dt;paint(dt)
    frame=requestAnimationFrame(loop)
  }
  const watch=typeof IntersectionObserver==='undefined'?null:new IntersectionObserver(l=>{for(const e of l)if(e.target===host){seen=e.isIntersecting;wake()}})
  function wake(){
    if(!gl||!host?.isConnected)return
    if(still_()){now.pale=goal.pale;now.deep=goal.deep;now.smile=goal.smile;now.squash=now.push=now.lean=now.tilt=0;drops=[];blinkAt=1e9;paint(.016);return}
    if(!frame){last=0;frame=requestAnimationFrame(loop)}
  }
  // root: any part of the page. The first [data-drop] in it becomes the stage.
  function mount(root,{tone,smile}={}){
    const next=root?.matches?.('[data-drop]')?root:root?.querySelector('[data-drop]')
    if(!next)return
    if(host&&host!==next)watch?.unobserve(host)
    host=next;host.dataset.tone=tone||host.dataset.drop||'dry'
    const t=tones[host.dataset.tone]||tones.dry
    goal.pale=rgb(t.pale);goal.deep=rgb(t.deep);goal.smile=smile??Number(host.dataset.smile||0)
    if(!build()){host.innerHTML=still(host.dataset.tone,size(),true,stage);return}
    if(canvas.parentNode!==host)host.replaceChildren(canvas)
    seen=true;watch?.observe(host);wake()
  }
  const nod=(force=1)=>{if(!gl||still_())return;now.push-=1.25*force;wake()}
  function feed(tone,x=0){
    if(!gl||still_())return
    drops.push({x:x||(Math.random()-.5)*.34,y:1.25,v:.4,r:.085,c:rgb((tones[tone]||tones.dry).deep)});wake()
  }
  if(typeof document!=='undefined'){
    document.addEventListener('visibilitychange',()=>{if(!document.hidden)wake()})
    addEventListener('pointermove',e=>{
      if(!host?.isConnected||!gl)return
      const b=host.getBoundingClientRect(),x=(e.clientX-b.left-b.width/2)/innerWidth*3,y=-(e.clientY-b.top-b.height/2)/innerHeight*3
      goal.gx=Math.max(-1,Math.min(1,x));goal.gy=Math.max(-1,Math.min(1,y))
      clearTimeout(look);look=setTimeout(()=>{goal.gx=goal.gy=0},1600)
    },{passive:true})
  }
  return {tones,still,mount,nod,feed}
})()
