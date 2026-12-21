import {FaceLandmarker} from '@mediapipe/tasks-vision'
import {Dwell,measure} from './gestures.js'
const $=id=>document.getElementById(id)
const video=document.querySelector('video'), bar=document.querySelector('progress')
const tab=Number(new URL(location.href).searchParams.get('tab'))
const send=(op,args={})=>chrome.tabs.sendMessage(tab,{op,...args})
const dwell=new Dwell()
let data,index=0,tracker,session=0,running=false,armed,busy=false,deadline,frameTime,center,calibration=[],points=[],lastFrame
for(const id of ['review','confirm']){
 for(const name of ['Smile','Open mouth','Raise brows'])$(id).add(new Option(name,name))
}
$('confirm').selectedIndex=1
function render(){
 document.body.classList.toggle('armed',!!armed)
 $('site').textContent=data.site+($("live").checked?' / LIVE':' / TRAINING')
 $('path').textContent=data.url
 $('count').textContent=armed=== 'training'?'TRAINING • NO CLICK':armed?'REVIEW • MAY EXECUTE IMMEDIATELY':data.names.length?'CONTROL '+(index+1)+' / '+data.names.length:'NO CONTROLS'
 $('target').textContent=data.names[index]||'Check terminal'
 $('values').textContent=data.fields.length?'Visible numeric inputs · '+data.fields.join(' / '):'Check amounts on the terminal'
 $('help').textContent=armed?'Relax first. '+$('confirm').value+' for 1.7 seconds to activate. Look left or right to cancel.':'Look left or right to browse. Relax between gestures. '+$('review').value+' to review.'
}
function cancel(message){
 armed=null;dwell.reset();bar.value=0
 if(data)render()
 $('status').textContent=message
}
function stop(message){
 running=false;session++;busy=false
 video.srcObject?.getTracks().forEach(t=>t.stop());video.srcObject=null
 $("live").disabled=$('review').disabled=$('confirm').disabled=false
 $('start').disabled=!data?.names.length
 cancel(message)
}
$('stop').onclick=()=>stop('Tracking stopped')
onkeydown=e=>{if(e.key==='Escape')stop('Tracking stopped')}
onblur=()=>{if(running)stop('Focus lost · tracking stopped')}
onpagehide=()=>stop('Stopped')
async function refresh(){
 data=await send('list')
 index=0;render()
 if(!data.valid||!data.names.length)throw Error('Show Buy or Sell on a token page and reopen Gazeport.')
}
$('start').disabled=true
refresh().then(()=>$('start').disabled=false).catch(e=>$('status').textContent=data?e.message:'Open Gazeport from Axiom or GMGN. Reload the terminal after installation.')
async function act(action){
 if(action==='cancel')return cancel('Cancelled')
 if(action==='left'||action==='right'){
  index=(index+data.names.length+(action==='left'?-1:1))%data.names.length
  return render()
 }
 const current=session
 busy=true
 try{
  if(action==='review'){
   if(!$("live").checked){armed="training";deadline=performance.now()+10500;render();return}
   const res=await send('arm',{data,index})
   if(current!==session)return
   if(!res.id){await refresh();cancel('Duplicate or changed control · list refreshed');return}
   armed=res.id;deadline=performance.now()+10500;render()
  }else if(action==='confirm'&&armed){
   if(!$("live").checked)return cancel("Training complete · no click sent")
   const id=armed
   cancel('Sending one click…')
   const res=await send('fire',{id})
   if(current!==session)return
   if(!res.sent)return stop('Control changed or expired · no click sent')
   $('status').textContent='Click sent · verify result on terminal'
   await new Promise(resolve=>setTimeout(resolve,1600))
   if(current===session)await refresh()
  }
 }catch{if(current===session)stop('Check terminal and order history before retrying.')}
 finally{if(current===session){busy=false;dwell.reset()}}
}
function processFace(f,t){
 if(!f||busy){
  dwell.reset();bar.value=0
  if(!busy){points=[];cancel('Need one face with eyes open')}
  return
 }
 if(calibration.length<3){
  const i=calibration.length
  $('status').textContent=['Look straight ahead','← Look far left','Look far right →'][i]+' · keep head still'
  if(!points.length||t-points.at(-1).t>350)points=[]
  points.push({t,x:f.x})
  if(t-points[0].t>2000){
   const samples=points.filter(p=>t-p.t<900).map(p=>p.x).sort((a,b)=>a-b)
   calibration.push(samples[Math.floor(samples.length/2)]);points=[]
   if(i===2){
    const [c,l,r]=calibration
    if((l-c)*(r-c)>=0||Math.min(Math.abs(l-c),Math.abs(r-c))<.075)return stop('Retry calibration · move eyes further')
    center=c
   }
  }
  return
 }
 if(armed&&t>=deadline)return cancel('Review expired')
 const dx=f.x-center
 const left=dx/(calibration[1]-center),right=dx/(calibration[2]-center)
 const a=f[$('review').value],b=f[$('confirm').value]
 let signal='idle'
 if(Math.max(left,right)>.62)signal=armed?'cancel':left>right?'left':'right'
 else if(Math.max(left,right)<.42){
  if(a<.3&&b<.3)signal='neutral'
  else if(!armed&&a>.58&&b<.4)signal='review'
  else if(armed&&b>.58&&a<.4)signal='confirm'
 }
 const action=dwell.step(signal,t)
 $('status').textContent=(dwell.ready?(signal==='neutral'?'Ready':signal==='idle'?'Center gaze':signal.toUpperCase()):'Relax and look ahead')+(armed?' · '+Math.ceil((deadline-t)/1000)+'s':'')
 bar.value=dwell.progress
 if(action)void act(action)
}
function loop(id){
 if(id!==session)return
 const t=performance.now()
 if(!document.hasFocus()||document.hidden||t-frameTime>1000)return stop('Tracking interrupted')
 if(t-frameTime>350&&armed)cancel('Camera delayed · cancelled')
 if(video.currentTime!==lastFrame){
  frameTime=t;lastFrame=video.currentTime
  try{processFace(measure(tracker.detectForVideo(video,t)),t)}
  catch{return stop('Camera processing failed')}
 }
 requestAnimationFrame(()=>loop(id))
}
$('start').onclick=async()=>{
 if($('review').value===$('confirm').value)return cancel('Choose two different expressions')
 const id=++session
 $('start').disabled=$("live").disabled=$('review').disabled=$('confirm').disabled=true
 cancel('Loading local tracker…')
 try{
  await refresh()
  tracker??=await FaceLandmarker.createFromOptions({wasmLoaderPath:'vision_wasm_internal.js',wasmBinaryPath:'vision_wasm_internal.wasm'},
   {baseOptions:{modelAssetPath:'face.task'},runningMode:'VIDEO',numFaces:2,outputFaceBlendshapes:true})
  if(id!==session)return
  const stream=await navigator.mediaDevices.getUserMedia({video:true,audio:false})
  if(id!==session)return stream.getTracks().forEach(t=>t.stop())
  video.srcObject=stream;await video.play()
  if(id!==session)return
  running=true;points=[];calibration=[];frameTime=performance.now();lastFrame=-1
  loop(id)
 }catch(e){if(id===session)stop(e.message)}
}

$("live").onchange=()=>{if(data)render()}

