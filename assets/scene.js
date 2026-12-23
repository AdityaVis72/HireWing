/* Three.js background. <canvas data-mode="hero|calm"> */
(function(){
const canvas=document.getElementById('scene');
if(!canvas||!window.THREE)return;
let renderer;
try{renderer=new THREE.WebGLRenderer({canvas,antialias:true,alpha:true});}catch(e){return;}
const hero=canvas.dataset.mode==='hero';
const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
const scene=new THREE.Scene(),camera=new THREE.PerspectiveCamera(50,1,.1,100);
camera.position.z=14;
renderer.setPixelRatio(Math.min(devicePixelRatio,2));

// particle field
const n=hero?900:450,pos=new Float32Array(n*3);
for(let i=0;i<n;i++){pos[i*3]=(Math.random()-.5)*44;pos[i*3+1]=(Math.random()-.5)*24;pos[i*3+2]=(Math.random()-.5)*20-4;}
const pg=new THREE.BufferGeometry();pg.setAttribute('position',new THREE.BufferAttribute(pos,3));
const stars=new THREE.Points(pg,new THREE.PointsMaterial({color:0x2dd4bf,size:.07,transparent:true,opacity:.75}));
scene.add(stars);

const rig=new THREE.Group(),cards=[];scene.add(rig);
let inbox,ring;
if(hero){
  // job-card textures drawn on a 2D canvas
  const jobs=[['Frontend Engineer','Remote'],['Product Designer','Bengaluru'],['Data Analyst','Hybrid'],['Marketing Lead','London'],['Backend Developer','Remote'],['QA Engineer','Pune']];
  function tex([title,place]){
    const c=document.createElement('canvas');c.width=512;c.height=300;const x=c.getContext('2d');
    x.fillStyle='#123342';x.fillRect(0,0,512,300);
    x.fillStyle='#c6f04d';x.fillRect(36,36,62,62);
    x.fillStyle='#eef7f6';x.font='bold 40px system-ui,sans-serif';x.fillText(title,36,165);
    x.fillStyle='#9dbbbf';x.font='30px system-ui,sans-serif';x.fillText(place,36,212);
    x.fillStyle='#2dd4bf';x.fillRect(36,242,170,16);
    return new THREE.CanvasTexture(c);
  }
  for(let i=0;i<12;i++){
    const m=new THREE.Mesh(new THREE.PlaneGeometry(2.6,1.52),new THREE.MeshBasicMaterial({map:tex(jobs[i%6]),transparent:true,side:THREE.DoubleSide}));
    m.userData.t=i/12;rig.add(m);cards.push(m);
  }
  inbox=new THREE.Mesh(new THREE.IcosahedronGeometry(1.25,1),new THREE.MeshBasicMaterial({color:0xc6f04d,wireframe:true}));
  ring=new THREE.Mesh(new THREE.TorusGeometry(2,.03,8,90),new THREE.MeshBasicMaterial({color:0x2dd4bf}));
  rig.add(inbox,ring);
}else{
  const k=new THREE.Mesh(new THREE.TorusKnotGeometry(2.6,.55,120,14),new THREE.MeshBasicMaterial({color:0x2dd4bf,wireframe:true,transparent:true,opacity:.18}));
  rig.add(k);inbox=k;
}

function resize(){
  const w=canvas.clientWidth,h=canvas.clientHeight;
  renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix();
  const narrow=w<860;
  rig.position.set(narrow?0:(hero?6.2:6),narrow&&hero?-3:0,0);
  rig.scale.setScalar(narrow?.45:(hero?Math.min(.8,w/1800):1));
}
addEventListener('resize',resize);resize();
let mx=0,my=0;
addEventListener('pointermove',e=>{mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5;});

let visible=true;
new IntersectionObserver(e=>visible=e[0].isIntersecting).observe(canvas);

function frame(ms){
  if(!still)requestAnimationFrame(frame);
  if(!visible&&!still)return;
  const s=still?4:ms/1000;
  stars.rotation.y=s*.015;
  cards.forEach(m=>{ // spiral in towards the inbox, then restart
    const p=(m.userData.t+s*.045)%1,a=p*Math.PI*4,r=6.2*(1-p)+.3;
    m.position.set(Math.cos(a)*r,Math.sin(a)*r*.62,Math.sin(a*.5)*1.5);
    m.rotation.set(Math.sin(a)*.2,Math.cos(a)*.45,0);
    m.scale.setScalar(Math.min(1,p*8)*(1-p*.75));
    m.material.opacity=Math.min(1,p*8,(1-p)*5);
  });
  inbox.rotation.x=s*.2;inbox.rotation.y=s*.3;
  if(ring){ring.rotation.x=1.2+Math.sin(s*.5)*.3;ring.rotation.z=s*.25;}
  camera.position.x+=(mx*1.6-camera.position.x)*.04;
  camera.position.y+=(-my*1.2-camera.position.y)*.04;
  camera.lookAt(0,0,0);
  renderer.render(scene,camera);
}
requestAnimationFrame(frame);
})();
