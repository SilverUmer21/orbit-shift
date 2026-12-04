// Copies only the production game files into www/ for Capacitor (no labs, tests, docs, design or trailer).
import { cpSync, rmSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
const files = ["index.html", "game.js", "native.js", "release-ui.js", "release.css", "pip.js", "post-art.js", "art-renderers.js", "campaign-map.js", "archipelago-map.js", "styles.css", "journey.css", "remake.css"];
const dirs = ["fonts", "vendor", "assets/archipelago", "legal"];
rmSync("www", { recursive: true, force: true });
mkdirSync("www", { recursive: true });
for (const f of files) cpSync(f, `www/${f}`);
for (const d of dirs) cpSync(d, `www/${d}`, { recursive: true, filter: src => !src.endsWith(".md") });
cpSync("node_modules/@capacitor/core/dist/index.js", "www/vendor/capacitor-core.js");
let html = readFileSync("www/index.html", "utf8");
// Playtest tools remain available to developers; every distributable disables them before game startup.
html = html.replace('<script src="game.js">', '<script src="release-config.js"></script><script src="game.js">');
html = html.replace(/<button id="showReport"[\s\S]*?<\/pre><button id="copyReport"[\s\S]*?<\/button>/, "");
writeFileSync("www/index.html", html);
writeFileSync("www/release-config.js", "window.OrbitRelease = true;\n");
console.log("www/ ready:", files.length, "files +", dirs.join(", "));
