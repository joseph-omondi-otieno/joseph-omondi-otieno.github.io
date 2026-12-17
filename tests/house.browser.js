// Run against a loaded local portfolio with a Playwright Page.
async function checkHouse(page) {
  const assert=(ok,message)=>{if(!ok) throw Error(message)};
  for(const floor of await page.locator(".floor").all()){
    const trigger=floor.locator(".enter");
    for(let n=0;n<2;n++){
      await trigger.press("Enter");
      assert(await trigger.getAttribute("aria-expanded")==="true","open");
      await page.keyboard.press("Escape");
      assert(await trigger.getAttribute("aria-expanded")==="false","close");
    }
  }
  assert(await page.locator(".collection button").count()===await page.locator("#toolkit-list .display-case").count(),"inventory");
  await page.locator(".desk .enter").press("Enter");
  await page.locator(".spread button").press("Enter");
  assert(await page.locator("#story-full").isVisible(),"full story");
  await page.keyboard.press("Escape");
  await page.locator(".desk .exit").press("Enter");
  await page.locator(".vault .enter").press("Enter");
  await page.locator(".collection button").first().press("Enter");
  assert(await page.locator("#control-room").isVisible(),"case study");
  await page.keyboard.press("Escape");
  await page.locator(".vault .exit").press("Enter");
  await page.locator(".cinema .enter").press("Enter");
  for(const film of await page.locator(".reels button").all()){
    await film.press("Enter");
    assert(await page.locator(".cinema video").evaluate(async v=>{
      v.muted=true;
      await v.play();
      await new Promise(r=>setTimeout(r,400));
      v.pause();
      return v.currentTime>0 && v.videoWidth>0;
    }),"film playback");
  }
  await page.locator(".cinema .exit").press("Enter");
  const slider=page.locator(".compare input");
  await slider.press("Home");
  await slider.press("ArrowRight");
  assert(await slider.inputValue()==="1","comparison");
  assert(await page.locator("#to-top").count()===1,"one scroll control");
  for(const a of await page.locator("#downloads a").all())
    assert(await a.evaluate(async e=>(await fetch(e.href,{method:"HEAD"})).ok),"CV unavailable");
  for(const width of [320,360,390,768,1024,1440,1920]){
    await page.setViewportSize({width,height:900});
    assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),"overflow "+width);
  }
  return "passed";
}
