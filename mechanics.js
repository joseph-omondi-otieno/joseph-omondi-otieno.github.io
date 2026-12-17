document.addEventListener("DOMContentLoaded",()=>{
// A single short-lived drawing surface follows the most recently operated door.
const floors = [...document.querySelectorAll(".floor")];
const quiet = matchMedia("(prefers-reduced-motion: reduce)");
const small = matchMedia("(max-width: 740px)");
let engine, task, frame, current;
async function build(){
  const [T,{GLTFLoader}] = await Promise.all([
    import("three"),import("https://unpkg.com/three@0.169.0/examples/jsm/loaders/GLTFLoader.js")
  ]);
  const {scene,animations}=await new GLTFLoader().loadAsync("assets/art/house-II.glb?v=2");
  const renderer=new T.WebGLRenderer({alpha:true,antialias:true});
  renderer.setPixelRatio(Math.min(1.25,devicePixelRatio));
  const canvas=renderer.domElement;
  canvas.className="mechanism";
  canvas.setAttribute("aria-hidden","true");
  const camera=new T.PerspectiveCamera(34,1,.05,60);
  const mixer=new T.AnimationMixer(scene);
  animations.forEach(clip=>{
    const action=mixer.clipAction(clip);
    action.clampWhenFinished=true;
    action.setLoop(T.LoopOnce,1).play();
  });
  const light=new T.DirectionalLight(0xffe0a8,3.2);
  light.position.set(-3,5,4);
  const rim=new T.DirectionalLight(0xffcca0,3);
  rim.position.set(4,3,-2);
  scene.add(light,rim,new T.HemisphereLight(0xffecd4,0x654460,1.4));
  renderer.toneMapping=T.ACESFilmicToneMapping;
  renderer.toneMappingExposure=.86;
  const textures=new T.TextureLoader();
  const env=textures.load("assets/art/journal-vista.webp");
  env.colorSpace=T.SRGBColorSpace;
  env.mapping=T.EquirectangularReflectionMapping;
  scene.environment=env;
  scene.environmentIntensity=1.35;
  const screen=scene.getObjectByName("Screen");
  const still=textures.load((window.CONTENT||CONTENT).films[0].poster);
  still.colorSpace=T.SRGBColorSpace;
  const picture=new T.Mesh(new T.PlaneGeometry(3.96,2.19),new T.MeshBasicMaterial({map:still}));
  picture.position.z=.016;
  screen.parent.add(picture);
  const crystal=[];
  scene.traverse(o=>{
    if(!o.isMesh)return;
    const mat=o.material;
    mat.side=T.DoubleSide;
    if(!mat.isMeshStandardMaterial)return;
    mat.metalness=Math.min(.8,mat.metalness);
    if(mat.name.startsWith("Beryl")){
      mat.transparent=true;mat.opacity=.78;mat.roughness=.065;mat.metalness=.48;
      mat.emissive.copy(mat.color);
      crystal.push(mat);
    }
  });
  const roots=["Codex","Vault","Cinema"].map(n=>scene.getObjectByName(n));
  return function start(stage,idx){
    const w=Math.min(1400,stage.clientWidth), h=Math.round(w*stage.clientHeight/stage.clientWidth);
    renderer.setSize(w,h,false);
    camera.aspect=w/h;
    camera.updateProjectionMatrix();
    roots.forEach((r,i)=>r.visible=i===idx);
    stage.append(canvas);
    return p=>{
      // Seek all actions in the same authored timeline, including reverse playback.
      for(const clip of animations){
        const action=mixer.clipAction(clip);
        action.paused=true;
        action.time=Math.min(clip.duration,p*1.6);
      }
      mixer.update(0);
      const root=roots[idx];
      const sweep=Math.min(1,p*1.6);
      if(idx===0){
        root.position.set(.46*(1-sweep),-.32*(1-sweep),0);
        camera.position.set(0,5.85,5.15);
        camera.lookAt(0,0,0);
      }else if(idx===1){
        root.position.x=1.44*(1-sweep);
        camera.position.set(0,2.65,7.25);
        camera.lookAt(0,1.55,0);
        crystal.forEach(m=>m.emissiveIntensity=.15+1.5*Math.sin(p*Math.PI));
      }else{
        root.position.set(1.1*(1-p),.16*(1-p),0);
        camera.position.set(0,0,4.85);
        camera.lookAt(0,0,0);
      }
      canvas.style.opacity=String(Math.max(0,Math.min(1,p*9,(1-p)*8)));
      renderer.render(scene,camera);
    };
  };
}
function prepare(){
  if(quiet.matches||small.matches||navigator.connection?.saveData)return;
  task ??= build().then(fn=>engine=fn).catch(()=>{document.documentElement.dataset.mechanics="fallback"});
}
function stop(){
  cancelAnimationFrame(frame);
  current?.classList.remove("moving");
  current?.querySelector(".mechanism")?.remove();
  current=null;
}
const observer=new IntersectionObserver(entries=>{
  for(const entry of entries){
    if(entry.isIntersecting)prepare();
    else if(entry.target===current)stop();
  }
},{rootMargin:"200px"});
for(const stage of floors){
  observer.observe(stage);
  stage.addEventListener("mechanism",({detail:open})=>{
    stop();
    if(!engine||quiet.matches||small.matches)return;
    const idx=["desk","vault","cinema"].findIndex(k=>stage.classList.contains(k));
    current=stage;
    const draw=engine(stage,idx);
    stage.classList.add("moving");
    const start=performance.now();
    function advance(now){
      const t=Math.max(0,Math.min(1,(now-start)/(open?1550:850)));
      draw(open?t:1-t);
      if(t<1)frame=requestAnimationFrame(advance);
      else stop();
    }
    frame=requestAnimationFrame(advance);
  });
}
quiet.addEventListener("change",stop);
document.addEventListener("visibilitychange",()=>{if(document.hidden)stop()});

// Borrow the live writing desk, retaining the original nodes, hand and listeners.
const desk=document.querySelector(".desk.floor"), writing=document.querySelector("#profile .story-desk");
if(desk&&writing){
  const original=writing.parentElement;
  const mark=document.createComment("journal home");
  original.insertBefore(mark,writing);
  const host=document.createElement("div");
  host.className="mounted";
  desk.querySelector(".floor-spread").after(host);
  function mount(open){
    if(open)host.append(writing);
    else mark.after(writing);
    writing.querySelector(".journal").dispatchEvent(new Event("journal-layout"));
  }
  desk.addEventListener("mechanism",e=>mount(e.detail));
  const restore=()=>{if(host.contains(writing))desk.querySelector(".exit").click()};
  window.addEventListener("hashchange",()=>{if(location.hash==="#profile")restore()});
  document.addEventListener("click",e=>{if(e.target.closest('a[href="#profile"]'))restore()},true);
  new IntersectionObserver(([entry])=>{
    if(entry.isIntersecting && host.contains(writing))mount(false);
  }).observe(original);
}

});
