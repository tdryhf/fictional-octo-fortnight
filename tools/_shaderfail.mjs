// Fault test: a shader that won't build must hide just its object, and a broken grade pass must fall back
// to drawing straight to the screen (not a black slide).
import puppeteer from 'puppeteer-core';
const CHROME='/tmp/rt/node_modules/.remotion/chrome-headless-shell/linux64/chrome-headless-shell-linux64/chrome-headless-shell';
const PORT=process.env.PORT||8831, S=process.env.SEC||'anthem';
const b=await puppeteer.launch({executablePath:CHROME,headless:true,protocolTimeout:600000,args:['--use-angle=swiftshader','--enable-unsafe-swiftshader','--use-gl=angle','--no-sandbox']});
const p=await b.newPage(); await p.setViewport({width:960,height:540});
const logs=[]; p.on('console',m=>logs.push(m.type()+': '+m.text().slice(0,160))); p.on('pageerror',e=>logs.push('pageerror: '+e.message));
await p.goto(`http://127.0.0.1:${PORT}/?s=${S}`,{waitUntil:'load',timeout:300000});
await p.waitForFunction('window.READY===true',{timeout:500000});
await new Promise(r=>setTimeout(r,1500));
const r1=await p.evaluate(async()=>{
  const T=window.SHOW.cur.scene.children[0].constructor; // any Object3D ctor not needed
  const S=window.SHOW; const sc=S.cur.scene;
  const THREE={}; // build from existing classes
  const mesh=sc.getObjectByProperty('isMesh',true);
  const m=mesh.material.clone(); m.isShaderMaterial; 
  const bad=new (S.post.grade.material.constructor)({vertexShader:'void main(){gl_Position=vec4(0.);}',fragmentShader:'void main(){ this is not glsl }'});
  const o=new mesh.constructor(mesh.geometry,bad); o.name='INJECTED'; sc.add(o);
  await new Promise(r=>setTimeout(r,2500));
  return {mask:o.layers.mask, flagged:!!o.userData.brokenShader, fails:S.shaderFail};
});
await p.screenshot({path:'/tmp/sf1.jpg',type:'jpeg',quality:70});
const r2=await p.evaluate(async()=>{
  const S=window.SHOW; const g=S.post.grade.material;
  g.fragmentShader='void main(){ broken }'; g.needsUpdate=true;
  await new Promise(r=>setTimeout(r,3000));
  return {direct:S.post.direct, noBloom:S.post.noBloom, fails:S.shaderFail};
});
await p.screenshot({path:'/tmp/sf2.jpg',type:'jpeg',quality:70});
console.log(JSON.stringify({r1,r2}));
console.log(logs.filter(l=>!/Program Info|GPU stall|ReadPixels/.test(l)).slice(-12).join('\n'));
await b.close();
