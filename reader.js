// The OCR worker and all camera resources live only as long as this editor.
// The return value includes no photograph or raw file.
const LabReader=(()=>{
  const cropBox=(x0,y0,x1,y1,W,H)=>{
    const bound=(a,max)=>Math.max(0,Math.min(max,Math.round(a)))
    const x=bound(Math.min(x0,x1),W),y=bound(Math.min(y0,y1),H)
    const w=bound(Math.max(x0,x1),W)-x,h=bound(Math.max(y0,y1),H)-y
    return w>=20&&h>=12?{x,y,w,h}:null
  }
  function attach(root,{onText,onBusy,getText}){
    const find=s=>root.querySelector(s)
    const live=find('#s24live'), video=find('#s24video')
    const area=find('#s24photo'),frame=find('#s24pic'),crop=find('#s24crop')
    const msg=find('#s24readerMsg'), retry=find('#s24retry')
    const ac=new AbortController()
    const listen=(v,n,fn)=>v.addEventListener(n,fn,{signal:ac.signal})
    let stream=null,disposed=false,job=0,worker=null,timeout,selected=null,origin=null,captured=null
    let src=document.createElement('canvas')
    function cancel(){
      job++
      clearTimeout(timeout)
      if(worker)worker.terminate()
      worker=null
      onBusy(false)
    }
    function stopLive(){
      if(stream)stream.getTracks().forEach(tr=>tr.stop())
      stream=null
      video.pause();video.srcObject=null;live.hidden=true
    }
    function clearCrop(){
      selected=origin=null
      crop.hidden=true
      retry.textContent='もう一度読む'
    }
    function clear(){
      cancel();stopLive();clearCrop()
      area.hidden=true;msg.textContent=''
      frame.width=src.width=1;frame.height=src.height=1
      captured=null
    }
    function dispose(){
      if(disposed)return
      clear();disposed=true;ac.abort()
    }
    function failCamera(){
      stopLive()
      msg.textContent='ここではカメラを開けません。「端末カメラ」か「写真を選ぶ」を使うか、成分を下に入力できます。'
      find('#s24native').open=true
    }
    async function take(){
      if(!navigator.mediaDevices?.getUserMedia){failCamera();return}
      cancel();stopLive()
      const mark=job
      live.hidden=false
      msg.textContent='カメラを準備中です。成分欄だけが大きく写るようにしてください。'
      try{
        const s=await navigator.mediaDevices.getUserMedia({audio:false,video:{facingMode:{ideal:'environment'},width:{ideal:2560},height:{ideal:1920}}})
        if(mark!==job||disposed){s.getTracks().forEach(t=>t.stop());return}
        stream=s;video.srcObject=s;await video.play()
        if(mark!==job||disposed)return
        msg.textContent='横書きの成分欄だけを、正面から撮影してください。'
        live.scrollIntoView({block:'nearest'})
      }catch{if(mark===job&&!disposed)failCamera()}
    }
    function useImage(img,w,h){
      if(!(w>0&&h>0))throw Error('size')
      const z=Math.min(1,3000/Math.max(w,h))
      src.width=Math.round(w*z);src.height=Math.round(h*z)
      const ctx=src.getContext('2d',{alpha:false})
      ctx.fillStyle='#fff';ctx.fillRect(0,0,src.width,src.height)
      ctx.drawImage(img,0,0,src.width,src.height)
      stopLive()
      captured=null
      showPic();read()
    }
    function showPic(){
      clearCrop()
      area.hidden=false
      const z=Math.min(1,1100/Math.max(src.width,src.height))
      frame.width=Math.max(1,Math.round(src.width*z))
      frame.height=Math.max(1,Math.round(src.height*z))
      frame.getContext('2d').drawImage(src,0,0,frame.width,frame.height)
      frame.parentNode.style.setProperty('--pic-ratio',src.width/src.height)
    }
    async function fileLoaded(e){
      const file=e.target.files[0]
      if(!file)return
      e.target.value=''
      cancel();stopLive()
      if(file.size>32*1024*1024||file.type==='image/svg+xml'){
        msg.textContent='32MB以下のJPEG、PNGなどの写真を選んでください。';return
      }
      const mark=job
      msg.textContent='写真を開いています…'
      const url=URL.createObjectURL(file)
      try{
        const img=new Image()
        img.src=url;await img.decode()
        if(disposed||job!==mark)return
        useImage(img,img.naturalWidth,img.naturalHeight)
      }catch{if(mark===job)msg.textContent='写真を開けませんでした。JPEG、PNG、または下の文字入力をお試しください。'}
      finally{URL.revokeObjectURL(url)}
    }
    function rotate(){
      cancel()
      const c=document.createElement('canvas')
      c.width=src.height;c.height=src.width
      const ctx=c.getContext('2d')
      ctx.translate(c.width,0);ctx.rotate(Math.PI/2);ctx.drawImage(src,0,0)
      src.width=1;src.height=1;src=c
      showPic()
      msg.textContent='向きを変えました。「もう一度読む」で再照合します。'
    }
    function read(){
      cancel()
      const mark=job,before=getText()
      onBusy(true)
      const {x,y,w,h}=selected||{x:0,y:0,w:src.width,h:src.height}
      msg.textContent=(selected?'選択範囲':'写真')+'を端末内で読み取り中…'
      const fail=()=>{
        if(mark!==job||disposed)return
        cancel()
        msg.textContent='文字を読み取れませんでした。成分欄を指で囲み、選んだ範囲だけ再度読めます。貼り付けも使えます。'
      }
      try{
        const c=document.createElement('canvas'),z=Math.min(2.6,2140/Math.max(w,h))
        c.width=Math.max(1,Math.round(w*z));c.height=Math.max(1,Math.round(h*z))
        const ctx=c.getContext('2d',{willReadFrequently:true})
        ctx.imageSmoothingQuality='high'
        ctx.drawImage(src,x,y,w,h,0,0,c.width,c.height)
        const data=ctx.getImageData(0,0,c.width,c.height).data
        worker=new Worker('ocr.js')
        worker.onerror=fail
        worker.onmessage=e=>{
          if(mark!==job||disposed)return
          const t=typeof e.data==='string'?e.data.trim():''
          if(!t)return fail()
          cancel()
          // Never discard manually typed text. A second scan of exactly the
          // same untouched block replaces only that block.
          const again=captured&&before===captured.merged
          const prefix=again?captured.prefix:(before?before+'、':'')
          const merged=prefix+t
          if(merged.length>12000){
            msg.textContent='文字数が多いため反映していません。成分欄を絞って読み直してください。';return
          }
          captured={prefix,merged}
          msg.textContent=again?'この写真の読み取り分を更新しました。':prefix?'読んだ文字を末尾に追加しました。重複や誤字をご確認ください。':'読み取り完了。下の文字と照合結果を確認してください。'
          onText(merged)
        }
        timeout=setTimeout(fail,48000)
        worker.postMessage([data,c.width,c.height],[data.buffer])
      }catch{fail()}
    }
    function point(e){
      const b=frame.getBoundingClientRect()
      return [(e.clientX-b.left)*src.width/b.width,(e.clientY-b.top)*src.height/b.height]
    }
    function drag(e){
      if(!origin||origin.id!==e.pointerId)return
      selected=cropBox(...origin.xy,...point(e),src.width,src.height)
      crop.hidden=!selected
      if(!selected)return
      const {x,y,w,h}=selected
      Object.assign(crop.style,{left:100*x/src.width+'%',top:100*y/src.height+'%',width:100*w/src.width+'%',height:100*h/src.height+'%'})
      retry.textContent='囲んだ範囲を読む'
    }
    listen(frame,'pointerdown',e=>{
      if(!e.isPrimary)return
      cancel();clearCrop()
      frame.setPointerCapture?.(e.pointerId)
      origin={id:e.pointerId,xy:point(e)}
    })
    listen(frame,'pointermove',drag)
    listen(frame,'pointerup',e=>{
      if(!origin||origin.id!==e.pointerId)return
      drag(e);origin=null
      msg.textContent=selected?'成分欄を選択しました。範囲を変えるときはもう一度囲みます。':'「もう一度読む」で写真全体から読み取ります。'
    })
    listen(frame,'pointercancel',()=>{clearCrop();msg.textContent='写真をもう一度囲んでください。'})
    listen(find('#s24take'),'click',take)
    listen(find('#s24shot'),'click',()=>{
      if(!video.videoWidth){msg.textContent='カメラの準備ができてから撮影してください。';return}
      try{useImage(video,video.videoWidth,video.videoHeight)}catch{failCamera()}
    })
    listen(find('#s24stop'),'click',()=>{cancel();stopLive();msg.textContent='カメラを閉じました。'})
    listen(find('#s24clearPic'),'click',()=>{clear();msg.textContent='写真を外しました。照合済みの文字は残ります。'})
    listen(find('#s24rotate'),'click',rotate)
    listen(retry,'click',read)
    listen(find('#s24file'),'change',fileLoaded)
    listen(find('#s24camera'),'change',fileLoaded)
    listen(document,'visibilitychange',()=>{if(document.hidden&&!live.hidden){cancel();stopLive();msg.textContent='カメラを停止しました。'}})
    listen(window,'pagehide',()=>{cancel();stopLive();msg.textContent='読み取りを停止しました。'})
    return {dispose,cancel:()=>{cancel();msg.textContent='手入力を優先して写真の読み取りを止めました。'}}
  }
  return {attach,cropBox}
})()
