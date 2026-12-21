export class Dwell {
 reset(){this.ready=false;this.last='';this.progress=0}
 constructor(){this.reset()}
 step(signal,t){
  if(t-this.time>350)this.reset()
  this.time=t
  if(signal!==this.last){this.last=signal;this.start=t}
  this.progress=0
  if(signal==='neutral'){
   if(t-this.start>=550)this.ready=true
  }else if(this.ready && signal!=='idle'){
   this.progress=Math.min(1,(t-this.start)/({confirm:1700,review:1100,cancel:550}[signal]||750))
   if(this.progress===1){this.reset();return signal}
  }
 }
}
export function measure(result){
 if(result.faceBlendshapes.length!==1)return null
 const b=Object.fromEntries(result.faceBlendshapes[0].categories.map(c=>[c.categoryName,c.score]))
 if(Math.max(b.eyeBlinkLeft,b.eyeBlinkRight)>.58)return null
 return {x:(b.eyeLookOutLeft+b.eyeLookInRight-b.eyeLookOutRight-b.eyeLookInLeft)/2,
 Smile:Math.min(b.mouthSmileLeft,b.mouthSmileRight),'Open mouth':b.jawOpen,'Raise brows':b.browInnerUp}
}
