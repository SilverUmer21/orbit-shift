"""Run with Python Playwright and the game served on localhost:3000."""
from playwright.sync_api import sync_playwright
import shutil, sys

# Recreate gameplay time for the same planned inputs as the normal route tests.
routes = """fps => {
  const clock = performance.now;
  const random = Math.random;
  performance.now=()=>1000+state.elapsed*1000;
  Math.random=seededRandom(73);
  state.muted=true;
  state.campaign.completed=campaignLevels.map(l=>l.id);
  state.campaign.unlockedLevel=4;
  try {
    for(const level of [...campaignLevels,null]) {
      startRun(level?'campaign':'endless',level?.id);
      const duration=level?.duration||120;
      let scheduled=0;
      for(let frame=0;frame<fps*duration+2 && state.mode==='run' && state.elapsed<duration;frame++){
        let remaining=1/fps;
        while(remaining>1e-8 && state.mode==='run'){
          while(plannedTurns.length && plannedTurns[0]<=state.elapsed+1e-8){plannedTurns.shift();reverse();}
          const dt=Math.min(remaining,1/60,plannedTurns.length?plannedTurns[0]-state.elapsed:Infinity);
          const count=gateCount;
          update(dt);
          if (gateCount>count) {
            scheduled+=1+Number(gates.at(-1).pair);
            for(const g of gates.filter(g=>g.age===0 && !g.pair)){
              const landing=g.gap+g.rotation*gateTravelTime(g,g.radius-orbitRadius);
              if(angleDistance(landing,g.target)>1e-6) throw Error('Landing mismatch');
            }
          }
          remaining-=dt;
        }
      }
      if(state.elapsed<duration-.001 || (level && (!state.levelComplete ||
         state.gatesPassed!==scheduled || campaignGateIndex!==level.gateTimes.length))) {
        throw Error(JSON.stringify([width,fps,level?.id,state.mode,state.elapsed,state.gatesPassed,scheduled]));
      }
    }
  } finally {performance.now=clock;Math.random=random;}
}"""

with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=shutil.which('chromium'), args=['--enable-unsafe-swiftshader'])
    p = browser.new_page(is_mobile=True,has_touch=True)
    errors = []
    p.on('pageerror', lambda e: errors.append(str(e)))
    p.on('console', lambda m: errors.append(m.text) if m.type=='assert' else None)
    p.goto((sys.argv[1] if len(sys.argv)>1 else 'http://localhost:3000').rstrip('/')+'/review.html')
    p.evaluate("localStorage.setItem('orbit-shift-save','sentinel')")
    p.tap('#old')
    frame=p.frames[-1]
    frame.wait_for_function("typeof state!=='undefined' && !nightFlight")
    assert frame.evaluate('campaignLevels[0].gateTimes.length')==8
    p.tap('#new')
    frame.wait_for_function("typeof state!=='undefined' && nightFlight")
    p.tap('#full')
    p.set_viewport_size(dict(width=390,height=760))
    assert frame.evaluate("typeof OrbitReview.music === 'function'")
    frame.tap('#openSettings')
    frame.tap('#settings .back')
    frame.tap('#openIslands')
    assert frame.locator('.bloom-island .explore').is_visible()
    assert frame.locator('.ember-island').is_disabled()
    frame.tap('.bloom-island .explore')
    assert frame.locator('#chapterPlay').get_attribute('data-level')=='first-light'
    frame.tap('#bloomChapter .back')
    frame.tap('#campaign .back')
    print('PASS settings, islands, chapter and return',flush=True)
    frame.tap('#play')
    frame.tap('#guideIntro')
    frame.wait_for_function('guide?.stage==="fly"')
    frame.tap('#game')
    frame.wait_for_function('player.direction===-1')
    frame.evaluate('startTutorial()')
    frame.tap('#game')
    frame.wait_for_function('tutorialSession?.step===1')
    frame.evaluate('tutorialSession.step=4;setupTutorialStep()')
    p.mouse.move(195,360)
    p.mouse.down()
    frame.wait_for_function('player.fold>.95',timeout=3000)
    assert frame.evaluate('player.direction===-1')
    p.mouse.up()
    frame.wait_for_function('state.mode==="campaign"',timeout=3000)
    assert frame.evaluate('state.runStars===0 && state.score===0')
    frame.evaluate('showScreen("home")')
    print('PASS launch, turn, hold, release and practice',flush=True)
    for w,h in [(320,568),(390,760),(390,844),(430,932)]:
        p.set_viewport_size(dict(width=w,height=h))
        frame.wait_for_function(f'width==={w} && height==={h}')
        assert frame.evaluate("campaignLevels.slice(0,4).map(l=>l.gateTimes.length)")==[7,10,12,14]
        frame.evaluate('showScreen("campaign")')
        frame.tap('[aria-label="Previous island"]')
        assert frame.locator(".void-island").is_visible()
        assert frame.evaluate("""() => {
          const end = document.querySelector('#ascension');
          const art = document.querySelector('.harbor-scene canvas');
          return end.scrollWidth <= end.clientWidth && art.getBoundingClientRect().bottom <= end.getBoundingClientRect().top;
        }""")
        frame.tap('[aria-label="Next island"]')
        frame.tap('#ascension')
        assert frame.evaluate('state.runType==="endless" && state.mode==="run"')
        frame.evaluate('startRun("campaign","first-light");spawnGate();orbitHandleBack()')
        frame.get_by_text("Return home",exact=True).tap()
        assert frame.evaluate('state.mode==="home" && !gates.length && !ui.campaignRun.classList.contains("active")')
        frame.evaluate('startRun("campaign","first-light");state.paused=true;updateHud()')
        assert not frame.locator('.hud').is_visible()
        assert frame.evaluate('document.querySelector("#journeyLine b").getBoundingClientRect().right < ui.campaignRun.getBoundingClientRect().left')
        for fps in (20,30,60,120):
            frame.evaluate(routes,fps)
        print('PASS',w,h,flush=True)
    assert p.evaluate("localStorage.getItem('orbit-shift-save')")=='sentinel'
    assert not errors,errors
    browser.close()
