"""Run after npm run build:www with the repository served at the given base URL."""
import sys
import shutil
from playwright.sync_api import sync_playwright

base = (sys.argv[1] if len(sys.argv)>1 else "http://localhost:3000").rstrip("/")
with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=shutil.which('chromium'))
    for root in ('/', '/www/'):
        p = browser.new_page(is_mobile=True, has_touch=True)
        p.set_default_timeout(6000)
        errors = []
        p.on('pageerror', lambda e: errors.append(str(e)))
        p.on('response', lambda r: errors.append(r.url) if r.status>=400 else None)
        p.goto(base+root)
        p.wait_for_function('typeof state!=="undefined" && nightFlight')
        assert p.evaluate('!night.isolated && !night.preview && !reviewRandom')
        assert p.evaluate("typeof night.music==='function' && !!document.querySelector('#pip .mitten')")
        assert p.evaluate("!document.querySelector('[src*=radio],[href*=radio]')")
        # A legacy combined record has no evidence of an Ascension run.
        p.add_init_script("""if (!sessionStorage.seeded) {sessionStorage.seeded=1;localStorage.setItem('orbit-shift-save', JSON.stringify({
          version:5, best:900, stars:88, tutorialSeen:true, selectedRider:'dart',
          ownedRiders:['manta','dart'], campaign:{completed:['first-light'],ratings:{'first-light':2},unlockedLevel:2}
        }));}""")
        p.reload()
        p.wait_for_function("typeof state!=='undefined' && state.selectedRider==='dart'")
        assert p.evaluate("state.stars===88 && state.best===900 && state.ascensionBest===0")
        with p.expect_response(lambda r: r.url.endswith('airmail.mp3') and r.ok):
            p.tap('#openIslands')
        for w,h in ((320,568),(390,760),(390,844),(430,932)):
            p.set_viewport_size(dict(width=w,height=h))
            p.wait_for_function(f'width==={w} && height==={h}')
            assert p.locator('.harbor-heading h3').get_attribute('data-restored')=='1'
            assert p.locator('#campaignStars').inner_text()=='2/24'
            assert '2/12' in p.locator('.harbor-stars').inner_text()
            for name in ('bloom','ember','void'):
                action = p.locator('.'+name+'-island')
                assert action.is_visible()
                if name=='ember':
                    assert action.is_disabled() and 'Crown of Petals' in action.text_content()
                if name=='void':
                    assert action.get_attribute('aria-disabled')=='true'
                assert p.evaluate("""() => {
                  const box = s => document.querySelector(s).getBoundingClientRect();
                  const button = box('.harbor-action:not([hidden])');
                  return box('.harbor-scene').height > 200 &&
                         box('.harbor-scene').bottom <= box('.harbor-nav').top + 1 &&
                         button.bottom < box('#ascension').top && button.right <= innerWidth &&
                         box('#ascension').bottom <= innerHeight;
                }""")
                p.tap('[aria-label="Next island"]')
        p.tap('.harbor-scene')
        assert p.evaluate("state.mode==='campaign'")
        p.tap('.bloom-island')
        assert p.locator('#chapterPlay').get_attribute('data-level')=='pollen-path'
        p.tap('#bloomChapter .back')
        p.mouse.move(325,320)
        p.mouse.down()
        p.mouse.move(115,320,steps=5)
        p.mouse.up()
        assert p.locator('.ember-island').is_visible()
        p.keyboard.press('ArrowLeft')
        assert p.locator('.bloom-island').is_visible()
        p.emulate_media(reduced_motion='reduce')
        p.tap('[aria-label="Next island"]')
        p.tap('[aria-label="Next island"]')
        assert p.locator('.void-island').is_visible()
        p.emulate_media(reduced_motion='no-preference')
        p.tap('#ascension')
        assert p.evaluate("state.mode==='run' && isAscension() && !reviewRandom")
        p.evaluate('state.score=123; finishRun()')
        p.reload()
        p.wait_for_function('typeof state!=="undefined" && state.ascensionBest===123')
        assert p.evaluate('state.best===900')
        p.tap('#openIslands')
        assert p.locator('#ascensionBest').inner_text().endswith('123')
        p.evaluate("""() => {
          state.campaign.completed.push("crown-of-petals");
          state.campaign.unlockedLevel=4;
          showScreen("campaign");
        }""")
        p.tap('[aria-label="Next island"]')
        assert p.locator('.ember-island').is_enabled()
        p.tap('.ember-island')
        assert p.locator('#chapterPlay').get_attribute('data-level')=='kindling'
        p.tap('#bloomChapter .back')
        assert p.locator('.ember-island').is_visible()
        requested = p.evaluate("performance.getEntriesByType('resource').map(e=>e.name)")
        assert any(url.endswith('harbor/indigo.png') for url in requested)
        assert not errors, errors
        p.close()
        print("PASS", root, "persistent saves, map, score separation and Airmail")
    browser.close()
