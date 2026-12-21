const site=location.hostname==='axiom.trade'?'Axiom':'GMGN'
const tokenPage=()=>site==='Axiom'? /^\/meme\/[^/]+/.test(location.pathname): /\/token\/[^/]+/.test(location.pathname)
const label=e=>(e.innerText||e.getAttribute('aria-label')||'').trim().replace(/\s+/g,' ')
function visible(e){
 const r=e.getBoundingClientRect()
 return r.width>8 && r.height>8 && e.checkVisibility({checkOpacity:true,checkVisibilityCSS:true}) &&
 e.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2))
}
function scan(){
 if(!tokenPage())return []
 const controls=[]
 for(const e of document.querySelectorAll('button,[role=button],div.cursor-pointer,span.cursor-pointer')){
  if(e.closest('a,[disabled],[aria-disabled=true],[inert]')||e.querySelector('button,[role=button]'))continue
  const s=label(e)
  if(s.length>64||!(/^(?:(?:quick |instant |market )?(?:buy|sell)(?:\s.*)?|market|max|half|\d*\.?\d+\s*(?:%|SOL|BNB|ETH|USDC|USD)?)$/i.test(s)))continue
  if(/withdraw|transfer|approve|deposit|auto|limit|settings|enable|wallet|strategy/i.test(s)||!visible(e))continue
  if(!controls.some(c=>c.contains(e)&&label(c)===s))controls.push(e)
 }
 return controls
}
function state(){
 const nodes=scan()
 const names=nodes.map(label)
 const fields=[...document.querySelectorAll('input')].filter(e=>['text','number','tel'].includes(e.type)&&visible(e)&&/^\d*\.?\d+$/.test(e.value)).map(e=>e.value)
 const selected=nodes.map(e=>[e.className,e.getAttribute('aria-selected'),e.getAttribute('aria-pressed')])
 const data={site,url:location.href,names,fields,valid:tokenPage()}
 return {nodes,data,key:JSON.stringify([data,selected])}
}
let pending
chrome.runtime.onMessage.addListener((msg,sender,reply)=>{
 if(!sender.url?.startsWith(chrome.runtime.getURL('panel.html?')))return
 const s=state()
 if(msg.op==='list')return void reply(s.data)
 const previous=pending
 pending=null
 if(msg.op==='arm'&&JSON.stringify(s.data)===JSON.stringify(msg.data)&&s.nodes[msg.index]&&s.data.names.filter(n=>n===s.data.names[msg.index]).length===1){
  pending={id:crypto.randomUUID(),key:s.key,node:s.nodes[msg.index],time:performance.now(),index:msg.index}
  reply({id:pending.id})
 }else if(msg.op==='fire'&&previous&&previous.id===msg.id&&performance.now()-previous.time<12000&&
 performance.now()-previous.time>=1800&&previous.key===s.key&&previous.node===s.nodes[previous.index]&&!document.hidden){
  previous.node.click()
  reply({sent:true})
 }else reply({sent:false})
})
