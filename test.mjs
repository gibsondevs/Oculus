import test from 'node:test'
import assert from 'node:assert/strict'
import {Dwell,measure} from './gestures.js'
test('neutral required before each action, no repeats or interrupted holds',()=>{
 const d=new Dwell()
 let t=0
 function hold(name,n){
  const events=[]
  for(let i=0;i<n;i++){
   const a=d.step(name,t+=100)
   if(a)events.push(a)
  }
  return events
 }
 assert.deepEqual(hold('review',30),[])
 hold('neutral',7)
 assert.deepEqual(hold('review',30),['review'])
 assert.deepEqual(hold('confirm',30),[])
 hold('neutral',7)
 hold('confirm',14)
 t+=500
 assert.deepEqual(hold('confirm',30),[])
 hold('neutral',7)
 assert.deepEqual(hold('confirm',40),['confirm'])
})
test('reject absent and multiple faces',()=>{
 for(const faceBlendshapes of [[],[{},{}]])assert.equal(measure({faceBlendshapes}),null)
})
