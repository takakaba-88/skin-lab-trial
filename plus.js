'use strict'
// One-time purchase. The server signs a code after the payment is confirmed and
// this file checks the signature on the device, so a purchase works offline.
// While PUBLIC_KEY is empty nothing is for sale and nothing is limited.
const LabPlus=(()=>{
  const PUBLIC_KEY=''
  const PRODUCT='skin-lab-plus',FREE=3,FULL=40
  const CODE='basi.skinlab.plus.1',PENDING='basi.skinlab.plus.pending.1'
  const SESSION=/^cs_\w{8,200}$/
  const bytes=s=>Uint8Array.from(atob(s.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0))
  const clean=s=>String(s).replace(/\s+/g,'')
  async function verify(code,key){
    try{
      const text=clean(code),[head,body,sign,...rest]=text.split('.')
      if(head!=='SL1'||!body||!sign||rest.length||text.length>2000)return false
      const pub=await crypto.subtle.importKey('spki',bytes(key),{name:'ECDSA',namedCurve:'P-256'},false,['verify'])
      if(!await crypto.subtle.verify({name:'ECDSA',hash:'SHA-256'},pub,bytes(sign),new TextEncoder().encode(head+'.'+body)))return false
      const data=JSON.parse(new TextDecoder().decode(bytes(body)))
      return data.v===1&&data.p===PRODUCT
    }catch{return false}
  }
  function create({key=PUBLIC_KEY,storage,request=(...a)=>fetch(...a),onChange=()=>{}}={}){
    const selling=!!key
    let code=null,remembered=true
    const box=()=>storage||localStorage
    const get=k=>{try{return box().getItem(k)}catch{return null}}
    const put=(k,v)=>{try{v===null?box().removeItem(k):box().setItem(k,v);return true}catch{return false}}
    const pending=()=>{try{const a=JSON.parse(get(PENDING));return Array.isArray(a)?a.filter(x=>typeof x==='string'&&SESSION.test(x)).slice(-5):[]}catch{return []}}
    const setPending=a=>put(PENDING,a.length?JSON.stringify(a.slice(-5)):null)
    // Remembered before leaving for the payment page: closing the browser right
    // after paying must not lose the purchase.
    const watch=id=>{if(SESSION.test(id))setPending([...pending().filter(x=>x!==id),id])}
    async function accept(text){
      const value=clean(text)
      if(!selling||!await verify(value,key))return false
      code=value;remembered=put(CODE,value)
      onChange()
      return true
    }
    async function call(path,data){
      const answer=await request(path,data?{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(data)}:{cache:'no-store'})
      const type=answer.headers.get('content-type')||''
      return {status:answer.status,data:type.includes('json')?await answer.json():{}}
    }
    // 'done', 'waiting' (not paid yet), 'none', or 'retry' (could not ask).
    async function settle(){
      if(!selling)return 'none'
      let result='none'
      for(const id of pending().reverse()){
        let got
        try{got=await call('api/claim',{session:id})}catch{result='retry';continue}
        if(got.status===200&&await accept(got.data.code)){setPending([]);return 'done'}
        if(got.status===410)setPending(pending().filter(x=>x!==id))
        else if(got.status===402){if(result==='none')result='waiting'}
        else result='retry'
      }
      return result
    }
    async function start(){
      if(!selling)return
      const saved=get(CODE)
      if(saved&&await verify(saved,key)){code=clean(saved);onChange()}
    }
    return {selling,start,accept,settle,watch,
      active:()=>!!code,code:()=>code,remembered:()=>remembered,
      limited:()=>selling&&!code,
      capacity:()=>selling&&!code?FREE:FULL,
      hasPending:()=>pending().length>0,
      async offer(){
        const {status,data}=await call('api/offer')
        return status===200&&data.open===true&&Number.isSafeInteger(data.amount)&&data.amount>0?data:null
      },
      async checkout(){
        const {status,data}=await call('api/checkout',{})
        if(status!==200||!SESSION.test(data.id)||!/^(?:https:\/\/|http:\/\/(?:localhost|127\.0\.0\.1):)/.test(data.url))throw Error('checkout')
        watch(data.id)
        return data.url
      },
      changedElsewhere(e){if(e.key===CODE&&e.newValue&&!code)return start()}}
  }
  return {create,verify,FREE,FULL}
})()
