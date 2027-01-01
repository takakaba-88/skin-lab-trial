'use strict'
// Where this page is open, and what that means for the records. Safari forgets a site that
// is not opened for a while, and the browser inside LINE or Instagram keeps a store of its
// own. Visitors carry their answers over by copying them; nothing goes to a server.
const SkinPlace=(()=>{
  const apps=[['LINE',/\bLine\//],['Instagram',/Instagram/],['Facebook',/FBA[NV]|FB_IAB/],['X',/Twitter/],['Threads',/Barcelona/],
    ['TikTok',/TikTok|musical_ly|Bytedance/i],['Yahoo!のアプリ',/YJApp/],['Googleのアプリ',/\bGSA\//]]
  // alone: opened from the home screen. touch tells an iPad from a Mac, which give the same name.
  // own: that home screen shares nothing with the browser it was added from, as on Apple's devices.
  // sealed: there, saving a file can leave the app on a page without a way back, and printing may do nothing.
  // stuck: LINE was asked for the phone's own browser, and this is still LINE.
  function look({ua='',alone=false,touch=0,search=''}={}){
    const pad=/iPad/.test(ua)||/Macintosh/.test(ua)&&touch>1,apple=pad||/iPhone|iPod/.test(ua)
    const mac=!apple&&/Macintosh.*Version\/[\d.]+ Safari\//.test(ua)
    const app=alone?'':(apps.find(([,re])=>re.test(ua))||[])[0]||(/; wv\)/.test(ua)||apple&&!/Safari\//.test(ua)?'ほかのアプリ':'')
    return {alone,app,apple:apple&&!app&&!alone?pad?'iPad':'iPhone':'',fades:!alone&&(apple||mac),own:alone&&(apple||mac),sealed:alone&&apple,stuck:app==='LINE'&&/[?&]openExternalBrowser=/.test(search)}
  }
  // In the address this only says that something was copied, never what.
  const mark='tsuzuki',lead='SKIN LAB の続きです。アプリの「続きを貼り付ける」に使います。'
  const wrap=text=>lead+'\n'+text
  // Notes and messages may put words around what was copied.
  const unwrap=text=>{const s=String(text),a=s.indexOf('{'),b=s.lastIndexOf('}');return a<0||b<a?'':s.slice(a,b+1)}

  // Said when the answers are about to be kept, and beside the switch afterwards.
  function keep(at){
    if(at.app)return {note:`いま、${at.app}の中で開いています。ここに残した記録は、SafariやChromeからは見えません。`,go:'ブラウザに移して残す',stay:'このまま、ここに残す',later:'ブラウザに移す'}
    if(at.apple)return {note:`${at.apple}では、1週間ほど開かないと、記録が消えることがあります。答え合わせの日まで残すなら、ホーム画面に入れてください。`,go:'ホーム画面に入れて残す',stay:'このまま、この端末に残す',later:'ホーム画面に入れる'}
    if(at.fades)return {note:'Safariでは、1週間ほど開かないと、記録が消えることがあります。控えも保存しておくと安心です。'}
    return null
  }
  const strip=(at,moved)=>moved?['新しいアドレスに移りました','続きを持っていく']:at.app?[`いま、${at.app}の中で開いています`,'ブラウザで開く']:null

  // The way to another browser, to the home screen or to a new address, one step at a time.
  // has: there is something to carry. print: a sheet is to be printed from where that may not work.
  function move(at,{btn,esc,has=false,home='',moved='',print=false}){
    const step=(title,text='',more='')=>({title,text,more})
    const open=(url,label)=>`<a class="main24 full" href="${esc(url)}">${label}</a>`
    const copy=has&&step('続きをコピーする','いまの答えと記録を、次の画面へ持っていきます。',btn('copy35','続きをコピー','main24 full')+'<p class="meta" id="copied35" role="status"></p>')
    const where='見当たらないときは、「使い方」の中にあります。',paste=has&&step('開いた画面で、「続きを貼り付ける」を押す',where),find=step('「使い方」の中の「続きを貼り付ける」を押す'),address=`<p class="addr35">${esc(home)}</p>`
    const out=(title,intro,...steps)=>{
      const list=steps.filter(Boolean),one=s=>(s.text?`<p>${s.text}</p>`:'')+s.more
      return {title,html:`<p>${intro}</p>${list.length>1?'<ol class="steps35">'+list.map(s=>`<li><b>${s.title}</b>${one(s)}</li>`).join('')+'</ol>':list.map(one).join('')}${has?'<p class="meta">コピーには、相談の答えが入ります。ほかの人には送らないでください。</p>':''}`}
    }
    if(moved)return out('新しいアドレスに移りました',has?'記録はアドレスごとに残るので、次の順で持っていってください。':'これからは、新しいほうをお使いください。',
      copy,step('新しいアドレスを開く','',open(moved+(has?'?'+mark+'=1':''),'新しいアドレスを開く')),paste)
    if(at.app){
      const why=`${at.app}の中では、印刷や控えの保存ができないことがあります。ここで残した記録は、SafariやChromeからは見えません。相談だけなら、このままでも使えます。`
      if(at.app==='LINE'&&!at.stuck)return out('ブラウザで開く',why,copy,step('SafariやChromeで開く','',open('./?openExternalBrowser=1'+(has?'&'+mark+'=1':''),'ブラウザで開く')),paste)
      return out('ブラウザで開く',why,copy,step('「…」や共有のボタンから、ブラウザで開く',
        '画面の「…」や共有のボタンを押して、「ブラウザで開く」「Safariで開く」「外部ブラウザで開く」などを選びます。見つからないときは、SafariやChromeで、次のアドレスを開いてください。',
        address+(has?'':btn('addr35','アドレスをコピー','minor full')+'<p class="meta" id="copied35" role="status"></p>')),paste)
    }
    if(at.apple)return out('ホーム画面に入れる',has?'ホーム画面のアプリは、ブラウザとは別に記録を持ちます。次の順で、いまの続きを移してください。':`ホーム画面から開くと、${at.apple}でも記録が残ります。相談の前に入れておくと、あとで移す手間がありません。`,
      copy,step('「ホーム画面に追加」を選ぶ','画面の「…」か、共有ボタン（四角に上向きの矢印）から選べます。「ウェブアプリとして開く」は、オンのままで。見つからないときは、Safariで開き直してください。'),
      has?step('できたアイコンから開き、「続きを貼り付ける」を押す',where):step('できたアイコンから開いて、相談をはじめる'))
    if(at.sealed&&print)return out('印刷するとき','ホーム画面のアプリからは、印刷できないことがあります。この画面のまま見せるか、次の順でSafariに移して、そこから印刷してください。',copy,step('Safariで、このアプリを開く','',address),find)
    return out('続きを移す','同じ端末の、別のブラウザやホーム画面へ移せます。機種変更のときは、「控えを保存」のファイルを使ってください。',copy,step('移したい先で、このアプリを開く','',address),find)
  }
  const take=(at,{btn})=>`<p>先にコピーした続きを、この画面に入れます。${at.fades||at.own?'「ペースト」と出たら、押してください。':''}</p>
    <div id="hand35" hidden><p></p><textarea id="text35" rows="3" aria-label="コピーした続き"></textarea></div>${btn('take35','貼り付ける','main24 full')}`
  // The days by hand, where a calendar file cannot be handed over. days: [time, what]
  const agenda=(days,{date})=>`<p>次の日を、カレンダーやリマインダーに入れておいてください。予定の名前に肌のことは書かないでおくと、人に見られても困りません。</p><ul class="days35">${days.map(([t,title])=>`<li><b>${date(t)}</b>${title}</li>`).join('')}</ul>`
  // A shared tablet: nothing of a visitor is ever copied, so there is only the way to start anew.
  const shop='<p>ホーム画面のアイコンや、ほかのアプリの中から開くと、印刷できないことがあります。店頭では、SafariやChromeで開いて使ってください。</p><p>いまの答えは、この画面のまま見せられます。もう一度「印刷・PDF」を押すと、印刷をためします。</p>'
  const copied=what=>what==='addr35'?'コピーしました。SafariやChromeの、アドレスの欄に貼り付けてください。':'コピーしました。次へ進んでください。'
  // What is said when nothing usable arrived.
  const missed=text=>String(text).trim()?'コピーした続きではないようです。前の画面で「続きをコピー」を押し直してください。':'うまく読み取れませんでした。下の欄を長押しして「ペースト」を選んでから、もう一度「貼り付ける」を押してください。'
  return {look,mark,wrap,unwrap,keep,strip,move,take,agenda,shop,copied,missed}
})()
