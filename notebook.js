// Data for the single-bottle swap. Saved plans own copies of their labels. No
// image, unmatched text, product lookup, personal diagnosis or account ID.
const LabNotebook=(()=>{
  const key='basi.skinlab.labels.24'
  const choices=['候補を選ぶ','手持ちを続ける','まだ迷う']
  const fresh=()=>({version:1,items:[],board:{a:null,b:null,extra:[]},stars:[],notes:[],solved:[]})
  const clone=x=>JSON.parse(JSON.stringify(x))
  const unique=a=>Array.isArray(a)&&new Set(a).size===a.length
  const only=(o,keys)=>o&&typeof o==='object'&&!Array.isArray(o)&&Object.keys(o).every(k=>keys.includes(k))
  const id=()=> 'm'+Array.from(crypto.getRandomValues(new Uint32Array(3)),v=>v.toString(36)).join('')
  function make(dict){
    const goodBottle=b=>RoutineLab.validBottle(b,dict.keySet)
    function sample(id,title,kind,tone,price,days,raw){
      const {all,unknown}=dict.parse(raw)
      if(unknown.length)throw Error('Unrecognized sample: '+unknown.join('、'))
      return {id,title,kind,tone,price,days,keys:all,omitted:0}
    }
    const examples=[
      sample('a','水色の化粧水',0,2,1400,35,'水、BG、グリセリン、ヒアルロン酸Na、パンテノール、クエン酸、フェノキシエタノール'),
      sample('b','琥珀の化粧水',0,1,1980,66,'水、BG、グリセリン、ヒアルロン酸Na、ナイアシンアミド、トレハロース、クエン酸、フェノキシエタノール'),
      sample('c','朝の美容液',1,0,2200,55,'水、グリセリン、ナイアシンアミド、DPG、ベタイン'),
      sample('d','白の化粧水',0,3,900,20,'水、グリセリン、パンテノール、トレハロース、エタノール、フェノキシエタノール'),
      sample('e','夜の乳液',2,5,1700,50,'水、グリセリン、BG、スクワラン、ジメチコン、トレハロース、フェノキシエタノール'),
      sample('f','桃色のクリーム',3,4,1800,45,'水、グリセリン、ワセリン、スクワラン、シア脂、セラミドNP、パンテノール'),
      sample('g','若葉の化粧水',0,0,1980,60,'水、グリセリン、加水分解ヒアルロン酸、ナイアシンアミド、パンテノール、クエン酸Na')
    ]
    const exampleBoard=()=>({a:'a',b:'b',extra:['c']})
    // Answers are short option codes, never free text. Unknown codes are ignored
    // by the consultation, so an older copy of the app can still open the notebook.
    const code=v=>typeof v==='string'&&/^[a-zA-Z0-9]{1,16}$/.test(v)
    const plain=o=>!!o&&typeof o==='object'&&!Array.isArray(o)
    const time=t=>Number.isSafeInteger(t)&&t>0&&t<9e12
    const levels=o=>plain(o)&&Object.keys(o).length<=11&&Object.entries(o).every(([q,v])=>code(q)&&/^[0-3]$/.test(v)&&typeof v==='string')
    // What was checked, one line each: which suggestion, for which concern, when, and what came of it.
    const name=v=>typeof v==='string'&&/^[a-z]+(-[a-z]+)+$/.test(v)&&v.length<=24
    const check=x=>only(x,['id','of','act','at','r','d'])&&name(x.id)&&code(x.of)&&code(x.act)&&time(x.at)&&['good','same','no','pass','back','turn','off'].includes(x.r)&&Number.isInteger(x.d)&&x.d>=0&&x.d<=400
    function validSkin(k,ids){
      return only(k,['answers','verdicts','ng','plan','log','asked','checks','runs','walked'])&&['asked','walked'].every(t=>k[t]===undefined||time(k[t]))&&
        (k.checks===undefined||Array.isArray(k.checks)&&k.checks.length<=40&&k.checks.every(check))&&
        (k.runs===undefined||plain(k.runs)&&Object.keys(k.runs).length<=40&&Object.entries(k.runs).every(([id,t])=>name(id)&&time(t)))&&plain(k.answers)&&plain(k.verdicts)&&
        Object.keys(k.answers).length<=90&&Object.entries(k.answers).every(([q,v])=>code(q)&&(code(v)||unique(v)&&v.length<=12&&v.every(code)))&&
        Object.entries(k.verdicts).every(([id,v])=>ids.includes(id)&&only(v,['v','r'])&&['good','ok','bad'].includes(v.v)&&unique(v.r)&&v.r.length<=12&&v.r.every(code))&&
        unique(k.ng)&&k.ng.length<=30&&k.ng.every(x=>dict.keySet.has(x))&&
        (k.plan===undefined?k.log===undefined:only(k.plan,['at','what','lv'])&&time(k.plan.at)&&code(k.plan.what)&&levels(k.plan.lv)&&Object.keys(k.plan.lv).length>0&&
          Array.isArray(k.log)&&k.log.length<=60&&unique(k.log.map(x=>x?.at))&&k.log.every(x=>only(x,['at','lv','use','bad'])&&time(x.at)&&x.at>=k.plan.at&&levels(x.lv)&&code(x.use)&&unique(x.bad)&&x.bad.length<=12&&x.bad.every(code)))
    }
    function validState(s){
      if(!only(s,['version','items','board','stars','notes','solved','skin'])||s.version!==1||!Array.isArray(s.items)||s.items.length>40||!s.items.every(goodBottle))return false
      const ids=s.items.map(x=>x.id)
      if(!unique(ids)||!ids.every(x=>x.startsWith('m')))return false
      if(!unique(s.stars)||s.stars.length>30||!s.stars.every(k=>dict.keySet.has(k)))return false
      if(!unique(s.solved)||!s.solved.every(n=>[0,1,2].includes(n)))return false
      if(s.skin!==undefined&&!validSkin(s.skin,ids))return false
      const t=s.board
      if(!only(t,['a','b','extra'])||!Array.isArray(t.extra)||t.extra.length>3||!t.extra.every(x=>ids.includes(x)))return false
      const active=[t.a,t.b,...t.extra].filter(x=>x!==null)
      if(!unique(active)||!active.every(x=>ids.includes(x)))return false
      return Array.isArray(s.notes)&&s.notes.length<=40&&s.notes.every(note=>
        only(note,['when','decision','a','b','extra','memo'])&&Number.isSafeInteger(note.when)&&note.when>0&&note.when<9e12&&
        choices[note.decision]&&Number.isInteger(note.decision)&&
        (note.a===null||goodBottle(note.a))&&goodBottle(note.b)&&
        Array.isArray(note.extra)&&note.extra.length<=3&&note.extra.every(goodBottle)&&
        unique([note.a,note.b,...note.extra].filter(Boolean).map(b=>b.id))&&
        typeof note.memo==='string'&&note.memo.length<=240)
    }
    function resolve(board,pool){
      const from=id=>pool.find(b=>b.id===id)||null
      return {a:from(board.a),b:from(board.b),extra:board.extra.map(from).filter(Boolean)}
    }
    function use(board,slot,id){
      if(slot==='extra'){
        if(id===board.a||id===board.b)return false
        if(board.extra.includes(id))board.extra=board.extra.filter(x=>x!==id)
        else if(board.extra.length<3)board.extra.push(id)
        else return false
      }else if(slot==='a'||slot==='b'){
        const other=slot==='a'?'b':'a'
        if(id && board[other]===id)board[other]=board[slot]
        board.extra=board.extra.filter(x=>x!==id)
        board[slot]=id
      }else return false
      return true
    }
    function remove(state,id){
      state.items=state.items.filter(x=>x.id!==id)
      const t=state.board
      if(t.a===id)t.a=null
      if(t.b===id)t.b=null
      t.extra=t.extra.filter(i=>i!==id)
      if(state.skin)delete state.skin.verdicts[id]
    }
    function makePlan(items){
      const ids=[[],[],[],[]],memo=[[],[],[],[]]
      for(const b of items.filter(Boolean))for(const k of b.keys){
        const code=dict.idByName.get(k)
        const target=(code===undefined?memo:ids)[b.kind]
        // A cleanser is rinsed off and a sunscreen is chosen by its label: neither is drawn.
        if(!target)continue
        const value=code===undefined?k:code
        if(!target.includes(value))target.push(value)
      }
      return {ids,memo}
    }
    // A backup is a plain file the owner keeps. It holds exactly what the device
    // storage holds, so nothing new is collected and old checks still apply.
    const pack=(state,when)=>JSON.stringify({app:'skin-lab',format:1,when,notebook:state})
    function unpack(text){
      let box
      try{box=JSON.parse(String(text).replace(/^\uFEFF/,''))}catch{return {error:'控えのファイルとして読み取れませんでした。'}}
      if(!only(box,['app','format','when','notebook'])||box.app!=='skin-lab')return {error:'SKIN LAB の控えではないようです。'}
      if(!Number.isInteger(box.format)||box.format>1)return {error:'新しい版で作られた控えです。アプリを更新してからお試しください。'}
      if(box.format!==1||!validState(box.notebook))return {error:'控えの内容が壊れているため、復元できません。'}
      return {state:box.notebook,when:Number.isSafeInteger(box.when)&&box.when>0&&box.when<9e12?box.when:null}
    }
    return {examples,exampleBoard,validState,resolve,use,remove,makePlan,pack,unpack}
  }
  return {key,choices,fresh,clone,id,make}
})()
