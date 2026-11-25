import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
const require=createRequire(import.meta.url),F=require('../renoweet-progress-pdf.js');
const {Window}=await import(process.env.DOM_TEST_MODULE||'happy-dom');
const w=new Window({url:'https://renoweet.test',settings:{enableJavaScriptEvaluation:true,suppressInsecureJavaScriptEnvironmentWarning:true,disableJavaScriptFileLoading:true}});
const d=w.document;
vm.runInContext(fs.readFileSync(new URL('../renoweet-progress-pdf.js',import.meta.url),'utf8'),w);
const photos=[
 {source:[1600,900],box:[310,204],expected:[310,174.375,0,14.8125]},
 {source:[900,1600],box:[310,204],expected:[114.75,204,97.625,0]},
 {source:[1000,1000],box:[310,204],expected:[204,204,53,0]},
 {source:[2000,400],box:[310,204],expected:[310,62,0,71]},
 {source:[600,1600],box:[310,204],expected:[76.5,204,116.75,0]}
];
for(const p of photos){
 const f=F.fitContain(...p.source,...p.box);
 assert.deepEqual([f.width,f.height,f.left,f.top],p.expected);
 assert(Math.abs(f.width/f.height-p.source[0]/p.source[1])<1e-12);
 assert(f.width<=p.box[0]&&f.height<=p.box[1]);
}
for(const dims of [[0,2,4,5],[1,NaN,2,3],[Infinity,2,3,4],[1,1,-1,3]])assert.throws(()=>F.fitContain(...dims),/invalid dimensions/);
d.body.innerHTML='<main id="printArea"><div class="report-brand"><img src="data:logo" alt="Company"></div><div class="report-photo-grid">'+photos.map((_,i)=>'<figure class="report-photo"><img class="photo-image" src="data:photo-'+i+'" alt="Photo '+i+'"><figcaption>Caption '+i+'</figcaption></figure>').join('')+'</div></main>';
function dimensions(img,size,box){
 Object.defineProperty(img,'naturalWidth',{configurable:true,value:size[0]});
 Object.defineProperty(img,'naturalHeight',{configurable:true,value:size[1]});
 Object.defineProperty(img,'complete',{configurable:true,value:true});img.decode=async()=>{};
 img.getBoundingClientRect=()=>({width:box[0],height:box[1]});
}
dimensions(d.querySelector('.report-brand img'),[100,100],[49,60]);
[...d.querySelectorAll('.photo-image')].forEach((img,i)=>dimensions(img,photos[i].source,photos[i].box));
const previous=d.querySelector('#printArea').outerHTML;
await F.waitForImages(d.querySelector('#printArea'));assert.equal(d.querySelector('#printArea').outerHTML,previous);
await w.RenoweetProgressPDF.prepareClone(d);
assert.equal(d.querySelectorAll('[data-pdf-image-frame]').length,6);
for(const [i,frame] of [...d.querySelectorAll('.report-photo .photo-image')].entries()){
 const img=frame.querySelector('img'),p=photos[i];
 assert.equal(img.alt,'Photo '+i);assert.equal(img.src,'data:photo-'+i);
 assert.deepEqual([parseFloat(img.style.width),parseFloat(img.style.height),parseFloat(img.style.left),parseFloat(img.style.top)],p.expected);
 assert.equal(frame.style.width,p.box[0]+'px');assert.equal(frame.style.height,p.box[1]+'px');
 assert.equal(img.style.getPropertyPriority('width'),'important');
 assert.equal(img.style.objectFit,'fill');assert(!img.classList.contains('photo-image'));
 assert.equal(frame.nextElementSibling.textContent,'Caption '+i);
}
const logo=d.querySelector('.report-brand img');assert.equal(parseFloat(logo.style.width),49);assert.equal(parseFloat(logo.style.height),49);
assert.equal(parseFloat(logo.style.top),5.5);
// A failed image must abort, rather than producing a misleading empty PDF.
const bad=d.createElement('div');bad.innerHTML='<img src="data:broken">';bad.firstChild.decode=async()=>{throw Error('Failed')};
await assert.rejects(()=>F.waitForImages(bad),/could not load/);
const report=fs.readFileSync(new URL('../Renoweet-Progress-Reports.html',import.meta.url),'utf8');
assert.match(report,/onclone:async doc=>/);assert.match(report,/await RenoweetProgressPDF.prepareClone\(doc\)/);
assert.match(report,/await RenoweetProgressPDF.waitForImages\(\$\('#printArea'\)\)/);
assert.match(report,/renoweet-progress-pdf\.js/);
const home=fs.readFileSync(new URL('../index.html',import.meta.url),'utf8');
assert(!home.includes('MONEY LEAK'));assert(!home.includes('€124'));assert(!home.includes('2026 Q3 legacy migration'));
assert(!home.includes('Renoweet-Legacy-Import-2026-Q3.html'));assert(home.includes('id="todayAction"'));assert(home.includes('id="expenses"'));
assert(fs.existsSync(new URL('../Renoweet-Legacy-Import-2026-Q3.html',import.meta.url)));
console.log('Report photo export passed: portrait, landscape, square, panoramic and narrow image ratios; centered containment, company logo, captions, failed-image guard and export-clone wiring. Home removes only the outdated cards.');
await w.happyDOM.close();
