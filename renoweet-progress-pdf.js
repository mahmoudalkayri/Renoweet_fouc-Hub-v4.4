/* Preserve contained image geometry in the PDF renderer's private document. */
(function(root,factory){
 const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;
 root.RenoweetProgressPDF=api;
})(globalThis,function(){
 'use strict';
 function fitContain(sourceWidth,sourceHeight,boxWidth,boxHeight){
  if(![sourceWidth,sourceHeight,boxWidth,boxHeight].every(n=>Number.isFinite(n)&&n>0))throw Error('A report image has invalid dimensions. Reopen the preview and try again.');
  const scale=Math.min(boxWidth/sourceWidth,boxHeight/sourceHeight),width=sourceWidth*scale,height=sourceHeight*scale;
  return {width,height,left:(boxWidth-width)/2,top:(boxHeight-height)/2};
 }
 async function waitForImages(scope){
  await Promise.all([...scope.querySelectorAll('img')].map(async img=>{
   try{
    if(img.decode)await img.decode();
    else if(!img.complete)await new Promise((resolve,reject)=>{
     const done=err=>{clearTimeout(timer);img.removeEventListener('load',loaded);img.removeEventListener('error',failed);err?reject(err):resolve()};
     const loaded=()=>done(),failed=()=>done(Error('Image failed to load'));
     const timer=setTimeout(()=>done(Error('Image load timed out')),15000);
     img.addEventListener('load',loaded,{once:true});img.addEventListener('error',failed,{once:true});
    });
    if(!(img.naturalWidth>0&&img.naturalHeight>0))throw Error('Empty image');
   }catch{throw Error('A report photo or logo could not load. Reopen the preview and try again before downloading the PDF.')}
  }));
 }
 async function prepareClone(doc){
  const scope=doc.querySelector('#printArea')||doc;
  await waitForImages(scope);
  const images=[...scope.querySelectorAll('.photo-image,.report-brand img')].filter(img=>img.tagName==='IMG');
  for(const img of images){
   const box=img.getBoundingClientRect(),fit=fitContain(img.naturalWidth,img.naturalHeight,box.width,box.height);
   const css=doc.defaultView.getComputedStyle(img),frame=doc.createElement('span');
   frame.className=img.className;
   frame.dataset.pdfImageFrame='true';
   for(const [key,value] of Object.entries({display:'block',position:'relative',width:box.width+'px',height:box.height+'px',minWidth:box.width+'px',minHeight:box.height+'px',maxWidth:'none',maxHeight:'none',overflow:'hidden',flexShrink:'0',backgroundColor:css.backgroundColor||'transparent',padding:'0',border:'0',boxSizing:'border-box'}))frame.style[key]=value;
   img.replaceWith(frame);frame.append(img);img.removeAttribute('class');
   for(const [key,value] of Object.entries({position:'absolute',display:'block',width:fit.width+'px',height:fit.height+'px',left:fit.left+'px',top:fit.top+'px',margin:'0',padding:'0',border:'0','max-width':'none','max-height':'none','min-width':'0','min-height':'0','object-fit':'fill','box-sizing':'border-box'}))img.style.setProperty(key,value,'important');
  }
 }
 return {fitContain,waitForImages,prepareClone};
});
