import * as T from 'three';
const canvas=document.querySelector('#ceramic');
async function init(){
 const renderer=new T.WebGLRenderer({canvas,alpha:true,antialias:true});
 const scene=new T.Scene(),camera=new T.PerspectiveCamera(27,1,.1,40);
 const loader=new T.TextureLoader();
 const [latte,seal,room]=await Promise.all(['foam','seal','cafe'].map(x=>loader.loadAsync('/'+x+'.webp')));
 for(let t of [latte,seal,room]) t.colorSpace=T.SRGBColorSpace;
 room.mapping=T.EquirectangularReflectionMapping;
 scene.environment=room;
 scene.environmentIntensity=.6;
 const paint=document.createElement('canvas');paint.width=2048;paint.height=512;
 const ctx=paint.getContext('2d');ctx.fillStyle='#102622';ctx.fillRect(0,0,2048,512);
 ctx.drawImage(seal.image,652,250,744,744,856,40,336,336);
 const glaze=new T.CanvasTexture(paint);glaze.colorSpace=T.SRGBColorSpace;
 const material=new T.MeshStandardMaterial({map:glaze,roughness:.28});
 const profile=[[0,-.72],[.47,-.72],[.49,-.71],[.5,-.66],[.56,-.64],[.68,-.56],[.77,-.46],[.86,-.31],[.93,-.12],[.97,.12],[.99,.39],[1,.7],[.998,.72],[.986,.735],[.953,.735],[.939,.72],[.937,.64],[.92,.45],[0,.45]];
 const shape=new T.LatheGeometry(profile.map(([x,y])=>new T.Vector2(x,y)),160);
 const uv=shape.attributes.uv;
 for(let i=0;i<uv.count;i++)uv.setY(i,(shape.attributes.position.getY(i)+.72)/1.455);
 const bowl=new T.Mesh(shape,material);bowl.rotation.y=Math.PI;scene.add(bowl);
 const curve=new T.CatmullRomCurve3([[.97,.42],[1.24,.54],[1.47,.45],[1.51,.19],[1.41,-.04],[1.17,-.22],[.86,-.3]].map(([x,y])=>new T.Vector3(x,y,0)));
 scene.add(new T.Mesh(new T.TubeGeometry(curve,96,.086,24,false),new T.MeshStandardMaterial({color:0x102622,roughness:.27})));
 const coffee=new T.Mesh(new T.CircleGeometry(.945,144),new T.MeshBasicMaterial({map:latte}));
 coffee.rotation.x=-Math.PI/2;coffee.position.y=.68;latte.repeat.set(.91,.91);latte.offset.set(.035,.045);scene.add(coffee);
 function light(c,p,x,y,z){const l=new T.DirectionalLight(c,p);l.position.set(x,y,z);scene.add(l)}
 light(0xffe4bd,3,-4,4,3);light(0xffdfa3,4,-4,2,-3);light(0xffe8c4,.6,2,0,3);
 scene.add(new T.AmbientLight(0xfff2ea,.74));
 let last=-1;
 function draw(){
 const t=Number(canvas.dataset.turn||0);
 if(t===last)return;last=t;
 const a=.16+1.36*t;
 camera.position.set(.08,7*Math.sin(a),7*Math.cos(a));camera.lookAt(0,0,0);
 scene.rotation.y=-.14*t;renderer.render(scene,camera);
 }
 function size(){let n=Math.min(1320,Math.ceil(canvas.clientWidth*Math.max(1.5,devicePixelRatio)));renderer.setSize(n,n,false);last=-1;draw()}
 size();window.addEventListener('resize',size);canvas.addEventListener('turn',draw);
 canvas.parentElement.classList.add('ready');
 canvas.addEventListener('webglcontextlost',()=>canvas.parentElement.classList.remove('ready'));
}
if(document.createElement("canvas").getContext("webgl2"))init().catch(()=>canvas.hidden=true);
