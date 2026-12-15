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
          ownedRiders:['manta','dart'], campaign:{completed:['first-light'],unlockedLevel:2}
        }));}""")
        p.reload()
        p.wait_for_function("typeof state!=='undefined' && state.selectedRider==='dart'")
        assert p.evaluate("state.stars===88 && state.best===900 && state.ascensionBest===0")
        with p.expect_response(lambda r: r.url.endswith('airmail.mp3') and r.ok):
            p.tap('#openIslands')
        for w,h in ((320,568),(390,760),(390,844),(430,932)):
            p.set_viewport_size(dict(width=w,height=h))
            p.wait_for_function(f'width==={w} && height==={h}')
            assert p.locator('.lit-fold.on').count()==1
            assert p.locator('.ember-island').is_disabled()
            assert p.locator('.void-island').get_attribute('aria-disabled')=='true'
            assert p.evaluate("""() => {
              const box = s => document.querySelector(s).getBoundingClientRect();
              return box('.void-island').bottom <= box('#ascension').top &&
                     box('.bloom-island .explore').right <= innerWidth;
            }""")
        p.tap('#ascension')
        assert p.evaluate("state.mode==='run' && isAscension() && !reviewRandom")
        p.evaluate('state.score=123; finishRun()')
        p.reload()
        p.wait_for_function('typeof state!=="undefined" && state.ascensionBest===123')
        assert p.evaluate('state.best===900')
        p.tap('#openIslands')
        assert p.locator('#ascensionBest').inner_text().endswith('123')
        assert not errors, errors
        p.close()
        print("PASS", root, "persistent saves, map, score separation and Airmail")
    browser.close()
