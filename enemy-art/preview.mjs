// Puts this branch's built game on the play site at an address of its own, playtest-zombies/, without touching the real game.
// npm run build, then: node 3-art-ux/enemies/preview.mjs   (expects tiny-last-camp-play cloned beside this repo; commit and push there after)
import fs from 'node:fs'
import path from 'node:path'
import {fileURLToPath} from 'node:url'
const root=path.join(path.dirname(fileURLToPath(import.meta.url)),'../..'),from=path.join(root,'dist/play'),to=path.resolve(root,'../tiny-last-camp-play/playtest-zombies')
const KEEP=['index.html','img','character-art','characters.json','enemies.json','tuning.json','tuning-versions.json','version.json','manifest.webmanifest','sw.js','icon.svg','icon-192.png','icon-512.png','icon-maskable-512.png','apple-touch-icon.png','tlc-portrait-v2.webp','tlc-portrait-v5.webp','music','sfx']
fs.mkdirSync(to,{recursive:true});for(const f of KEEP)if(fs.existsSync(path.join(from,f)))fs.cpSync(path.join(from,f),path.join(to,f),{recursive:true})
// not for search engines, no install offer, and its own title, so nobody takes it for the real game
const page=path.join(to,'index.html');fs.writeFileSync(page,fs.readFileSync(page,'utf8').replace(/<title>[^<]*<\/title>/,'<title>Tiny Last Camp · Zombies in steps (preview)</title><meta name="robots" content="noindex,nofollow"><style>#inst{display:none!important}</style>'));console.log('written to',to)
