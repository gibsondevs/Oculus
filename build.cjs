const fs=require('node:fs')
fs.cpSync('src','dist',{recursive:true})
fs.copyFileSync('face.task','dist/face.task')
for(const ext of ['js','wasm']){
 const name='vision_wasm_internal.'+ext
 fs.copyFileSync('node_modules/@mediapipe/tasks-vision/wasm/'+name,'dist/'+name)
}
require('esbuild').buildSync({entryPoints:['panel.js'],bundle:true,outfile:'dist/panel.js'})
for(const file of ['LICENSE','NOTICE']) fs.copyFileSync('node_modules/@mediapipe/tasks-vision/'+file,'dist/MediaPipe-'+file+'.txt')
