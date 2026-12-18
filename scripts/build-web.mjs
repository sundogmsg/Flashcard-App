// Copies the web app (served as-is by GitHub Pages from the repo root) into www/
// so Capacitor can bundle it into the iOS app. Nothing here changes the web version.
import {cpSync,rmSync,mkdirSync} from 'node:fs';
const FILES=['index.html','manifest.webmanifest','sw.js','icon-192.png','icon-512.png','lib'];
rmSync('www',{recursive:true,force:true});mkdirSync('www');
for(const f of FILES)cpSync(f,'www/'+f,{recursive:true});
console.log('www/ ready:',FILES.join(', '));
