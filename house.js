(() => {
  const raw = window.CONTENT || CONTENT;
  const data = Versions.filterContent(raw, Versions.pickVersion(raw,location.search));
  const labels = raw.house;
  const find = id => document.getElementById(id);
  const make = (tag, parent, cls, text) => {
    const el = document.createElement(tag);
    if (cls) el.className = cls;
    if (text) el.textContent = text;
    parent?.append(el);
    return el;
  };
  const link = (parent, id, label) => {
    const a = make("a", parent, "", label);
    a.href = "#" + id;
    return a;
  };
  const quick = make("details", document.querySelector(".hero__text"), "fast-view");
  make("summary", quick, "", labels.quick);
  const nav = make("nav", quick);
  nav.setAttribute("aria-label",labels.quick);
  for (const [id,title] of labels.shortcuts) if (find(id)) link(nav,id,title);
  const house = make("div", null, "house");
  house.setAttribute("role","region");
  house.setAttribute("aria-label",labels.name);
  find("homecards").after(house);
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  function fill(panel, kind) {
    if (kind === "desk") {
      const book = make("div", panel, "floor-spread");
      const leaf = make("div",book);
      make("h3",leaf,"",raw.storyTitles[0]);
      make("p",leaf,"",data.about[0]);
      make("button",leaf,"",labels.full).onclick = () =>
        document.querySelector('[aria-controls="story-full"]').click();
    } else if (kind === "vault") {
      make("h3",panel,"",labels.library);
      const cases = make("div",panel,"collection");
      for (const item of document.querySelectorAll("#toolkit-list .display-case")) {
        const button = make("button",cases);
        button.append(item.querySelector("img").cloneNode());
        const title = item.querySelector("strong").textContent;
        make("span",button,"",title);
        button.setAttribute("aria-haspopup","dialog");
        button.onclick = () => item.click();
      }
    } else {
      const screen = make("video",panel);
      screen.controls = screen.playsInline = true;
      screen.preload = "none";
      const row = make("div",panel,"reels");
      raw.films.filter(f=>f.preview).forEach((film,i)=>{
        const btn = make("button",row);
        const thumb = make("img",btn);
        thumb.src = film.poster;
        thumb.loading = "lazy";
        thumb.alt = film.title;
        btn.title = film.title;
        btn.onclick = () => {
          screen.pause();
          screen.src = film.preview;
          screen.poster = film.poster;
          screen.setAttribute("aria-label",labels.preview+" · "+film.title+" · "+film.note);
          for (const b of row.children) b.setAttribute("aria-pressed",String(b===btn));
        };
        if (!i) btn.click();
      });
    }
  }
  for (const [kind,first,last,action,id,direct] of labels.floors) {
    if (!find(id) || find(id).hidden) continue;
    const stage = make("section",house,"floor "+kind);
    stage.setAttribute("aria-label",first+" "+last);
    stage.id = "floor-"+kind;
    const card = document.querySelector('.hcard[href="#'+(kind==="cinema"?"media":id)+'"]');
    if (card) card.href = "#"+stage.id;
    make("div",stage,"conduit").setAttribute("aria-hidden","true");
    const scene = make("div",stage,"room");
    const art = make("img",scene,"scenery");
    art.loading="lazy";
    art.alt="";
    art.src="assets/art/house-"+kind+".webp";
    for (const side of ["left","right"]) make("i",scene,side);
    if (kind==="desk") {
      const pen=make("img",scene,"house-pen");
      pen.loading="lazy";
      pen.alt="";
      pen.src="assets/art/journal-pen.webp";
    }
    const trigger = make("button",stage,"enter");
    const title = make("span",trigger,"floor-title",first+" ");
    make("em",title,"",last);
    make("span",trigger,"invitation",action+" →");
    const panel = make("div",stage,"interior");
    panel.id="inside-"+kind;
    trigger.setAttribute("aria-controls",panel.id);
    trigger.setAttribute("aria-expanded","false");
    panel.inert=true;
    const close=make("button",panel,"exit","×");
    close.setAttribute("aria-label",labels.close);
    fill(panel,kind);
    link(panel,id,direct+" →");
    let timer;
    function change(open) {
      clearTimeout(timer);
      stage.dispatchEvent(new CustomEvent("mechanism",{detail:open}));
      stage.dataset.state=open?"opening":"closing";
      stage.classList.toggle("active",open);
      trigger.setAttribute("aria-expanded",String(open));
      trigger.inert=open;
      panel.inert=!open;
      if (!open) panel.querySelector("video")?.pause();
      (open?close:trigger).focus({preventScroll:true});
      timer=setTimeout(()=>stage.dataset.state=open?"open":"rest",motion.matches?0:950);
    }
    trigger.onclick=()=>change(true);
    close.onclick=()=>change(false);
    stage.onkeydown=e=>{if(e.key==="Escape" && stage.classList.contains("active")) change(false)};
  }
  // Secondary doors link into the original sections, including tailored versions.
  const wings=make("nav",house,"wings");
  wings.setAttribute("aria-label",labels.name);
  for (const [id,title,style,asset,more,caption] of labels.wings) {
    const destination=find(id);
    if (!destination || destination.closest("[hidden]")) continue;
    const door=make("details",wings,style);
    const summary=make("summary",door);
    const object=make("img",summary);
    object.alt="";
    object.loading="lazy";
    object.src="assets/art/"+asset+".webp";
    if(style==="iris"){
      const iris=make("span",summary,"shutter");
      iris.setAttribute("aria-hidden","true");
      for(let n=0;n<8;n++)make("i",iris).style.setProperty("--blade",n*45+"deg");
    }
    make("span",summary,"",title);
    const links=make("div",door);
    link(links,id,title+" →");
    if (find(more)) link(links,more,caption+" →");
    door.ontoggle=()=>{
      if (door.open) for (const sibling of wings.children) if (sibling!==door) sibling.open=false;
    };
  }
  for(const section of document.querySelectorAll("main > section:not(#home,#homecards), #kisumu")){
    const frame=make("div",section,"house-trim");
    frame.setAttribute("aria-hidden","true");
    if (getComputedStyle(section).position==="static") section.style.position="relative";
  }
  const gallery=document.querySelector(".ren__gallery");
  if (gallery) {
    const compare=make("figure",null,"compare");
    gallery.before(compare);
    for(const i of [0,2]){
      const photo=raw.renovation.photos[i];
      const img=make("img",compare);
      img.loading="lazy"; img.src=photo.src; img.alt=photo.caption;
    }
    const slider=make("input",compare);
    slider.type="range";
    slider.setAttribute("aria-label",labels.compare);
    slider.oninput=()=>compare.style.setProperty("--cut",slider.value+"%");
    const cap=make("figcaption",compare);
    make("span",cap,"",labels.before);
    make("span",cap,"",labels.after);
  }
})();
