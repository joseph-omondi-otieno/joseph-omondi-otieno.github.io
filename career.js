(()=>{
 const track=document.querySelector(".frames__track");
 if(!track)return;
 const photos=[...track.querySelectorAll(".frame")], motion=matchMedia("(prefers-reduced-motion: reduce)");
 function move(i,focus){
   const el=photos[(i+photos.length)%photos.length];
   if(focus)el.focus({preventScroll:true});
   track.scrollTo({left:el.offsetLeft,behavior:motion.matches?"instant":"smooth"});
 }
 document.querySelectorAll(".walk button").forEach((b,i)=>b.onclick=()=>{
   const at=Math.round(track.scrollLeft/photos[0].offsetWidth);
   move(i?track.scrollLeft+track.clientWidth>=track.scrollWidth-2?0:at+1:at-1);
 });
 photos.forEach((el,i)=>{
   el.onkeydown=e=>{if(["ArrowRight","ArrowLeft"].includes(e.key)){e.preventDefault();move(i+(e.key==="ArrowRight"?1:-1),true)}};
   const rig=el.querySelector(".sling");
   let x=0,y=0,u=0,v=0,a=0,b=0,z=0,t=0,id=0;
   function spring(){
     u=(u+(a-x)*.105)*.76;v=(v+(b-y)*.105)*.76;x+=u;y+=v;z+=(t-z)*.18;
     const limit=n=>Math.max(-1,Math.min(1,n)),p=limit(x);
     rig.style.transform=`perspective(1100px) rotateZ(${p*3}deg) rotateY(${p*4}deg) rotateX(${limit(y)*3}deg) scale(${1+z*.04})`;
     rig.style.setProperty("--shine",50+p*48+"%");
     rig.style.filter=z>.02?`drop-shadow(${p*8}px ${z*8}px 6px #0006)`:"";
     id=Math.abs(a-x)+Math.abs(b-y)+Math.abs(u)+Math.abs(v)+Math.abs(t-z)>.002?requestAnimationFrame(spring):0;
     if(!id&&!t)rig.style.transform="";
   }
   el.onpointermove=e=>{
     if(e.pointerType!=="mouse"||motion.matches||innerWidth<901||e.buttons)return;
     const r=el.getBoundingClientRect();a=2*(e.clientX-r.left)/r.width-1;b=1-2*(e.clientY-r.top)/r.height;t=1;if(!id)spring();
   };
   el.onpointerdown=el.onpointerleave=()=>{a=b=t=0;if(!id&&z)spring()};
 });
})();
