# Orbit Shift Android release

Prepared December 4, 2026 from `complete-remake-orbit-shift` (`89a1e6a`).

| Setting | Value |
| --- | --- |
| Publisher | TRUCK BUDDIES LLC |
| Package | `com.truckbuddiesllc.orbitshift` |
| Support | `Info@blitzedo.com` |
| Version | 1.0.0 / code 1 |
| Android | Minimum API 24 (Android 7.0); target/compile API 36 |
| Intended audience | 9+, including children aged 9–12; Families policies apply |
| Model | Free; no ads, login, analytics or purchases |
| Public privacy | https://blitzedo.vercel.app/privacy-policy |
| Public terms | https://blitzedo.vercel.app/terms-of-use |

## Changes

The native shell bundles the latest game, fonts, art and legal pages locally. No Internet, advertising-ID or sensitive permissions. Android backup and device transfer are disabled. Back closes overlays, returns through menus, pauses flights or confirms exit from Home. Settings includes Exit, privacy, terms, licenses and a confirmed progress reset. Background interruptions pause the flight until the player resumes.

`npm run build:www` creates a production package: it removes Playtest report controls and disables collection/persistence of diagnostics. Existing `stats` save data is erased on the next save, including sessions, runs, exact play times, deaths, biome visits and date histories. Scores, stars, unlocks, campaign, preferences, daily deliveries and lantern reward progress stay local. Only two survival achievement milestones remain from the old longest-run metric. Development source retains its playtest tools for the unchanged regression suite; the APK disables them.

Support and sharing use a local grown-up check; it stores no age/identity and is not a parental-consent service. The game sends no personal data from children. Source legal pages and the website replacement use the same company, support address and data practices.

## Rebuild and signing

Install Node 20+, JDK 21, Android SDK Platform 36 and build tools. Run `npm ci`, then `npm run android:apk`. The test APK appears at `android/app/build/outputs/apk/debug/app-debug.apk`.

The owner already has an upload/signing key and requested a test APK first. No replacement production key has been generated. The APK uses a development certificate. It cannot update installations signed with another key. Uninstalling an old installation erases its local save; do not do that if its progress must be retained.

For the store, use Android Studio Generate Signed Bundle with the existing upload key, or set local environment variables `ORBIT_KEYSTORE` (absolute path), `ORBIT_STORE_PASSWORD`, `ORBIT_KEY_ALIAS` and, if different, `ORBIT_KEY_PASSWORD`, then run `npm run android:release`. Keep the key/passwords out of Git and chat.

Upload a signed AAB, not the test APK or the unsigned reference AAB. Enroll in Play App Signing. If this package already exists in Console, confirm version code 1 is unused and the existing upload certificate matches; increase the code for subsequent uploads.

## Play Console and remaining work

1. Complete organizational verification for TRUCK BUDDIES LLC, including identity, D-U-N-S, contact and website checks shown in Console. Verify that Info@blitzedo.com receives mail. The account owner handles account agreements and final submission.
2. Create the game listing with the permanent package and free pricing. Choose distribution countries deliberately; a US organization account does not itself mean US-only distribution. Enter the public privacy URL after the corrected website is deployed.
3. Ads: No. App access: no login, all features available. Data safety: no data collected or shared by this offline build. On-device saves are not off-device collection. Voluntary external email and score sharing are described in the policy. Recheck if any SDK, ads or analytics are added. No accounts means no account-deletion web flow is required.
4. Intended age 9+: select the supported Console groups (9–12, 13–15, 16–17, 18+ if all are intentionally supported). Complete Families questions. Complete the IARC content-rating questionnaire; the store determines the regional rating. Do not claim a guaranteed rating.
5. Prepare title, short/full description, 512×512 icon, 1024×500 feature graphic and at least two real screenshots. The existing 512 icon is included. Capture final screenshots from the signed game; no synthetic screenshot is presented as device evidence.
6. Test the APK on real Android: offline cold launch, icon/splash, cutouts, gesture/three-button Back, exit, background/phone interruptions, audio, every chapter/endless mode, settings scrolling at 320×568/390×760/390×844, legal scrolling, parent checks, reset cancel/confirm, persistence and same-key upgrades. Check low-end phones and a tablet; Android 16 can ignore portrait locks on large screens.
7. Start with internal testing and inspect the Play pre-launch report. The mandatory 12-testers/14-days gate applies to applicable new personal accounts, not organizational accounts. Device testing is still necessary for this organizational release.
8. This build contains no native `.so` libraries; Java/JavaScript does not add native 16 KB page-alignment work. Recheck if a new SDK introduces native code.

## Validation

Original gameplay/progression suites passed at 390×844, 320×568 and 430×932, at 20/30/60/120 FPS. `node tests/android-release.cjs` checks production diagnostic purge, save migration, achievements, Back and lifecycle pause/resume. Android assembly and release lint pass with zero app lint errors. Remaining warnings concern deliberate portrait orientation, generated resources and icon analysis.

Browser rendering and Android installation remain unverified: the available preview connection could not reach the workspace. No physical-device test or new screenshot is claimed. Public store readiness requires the signed AAB, matching published policies, final assets and device/pre-launch testing.

## Official references checked

- API 36: https://support.google.com/googleplay/android-developer/answer/11926878
- App Bundles and setup: https://support.google.com/googleplay/android-developer/answer/9859152
- Review declarations/privacy: https://support.google.com/googleplay/android-developer/answer/9859455
- Data safety: https://support.google.com/googleplay/android-developer/answer/10787469
- Families: https://support.google.com/googleplay/android-developer/answer/9893335
- Audience: https://support.google.com/googleplay/android-developer/answer/9867159
- Personal-account testing: https://support.google.com/googleplay/android-developer/answer/14151465
- Store assets: https://support.google.com/googleplay/android-developer/answer/9866151
- 16 KB: https://developer.android.com/guide/practices/page-sizes
