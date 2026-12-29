// ==UserScript==
// @name Fox Faces for X
// @namespace mofoxxies.local
// @author MoFoxxies
// @description Choose a private profile picture for each X handle.
// @version 1.0
// @match https://x.com/*
// @match https://twitter.com/*
// @grant GM_getValue
// @grant GM_setValue
// @grant GM_deleteValue
// ==/UserScript==
(()=>{
const script=typeof GM_getValue==='function';
const selector='[data-testid^="UserAvatar-Container-"],a[href$="/photo"]';
const handle=e=>{
 const link=e.closest('a[href]')||e.querySelector('a[href]');
 const id=link?.getAttribute('href')?.match(/^\/([\w]{1,15})(?:\/photo)?\/?$/)?.[1] ||
 e.dataset.testid?.match(/^UserAvatar-Container-(\w{1,15})$/)?.[1];
 return id?.toLowerCase();
};
const cache=new Map(), layers=new Map();
let queued=false;
function schedule(){
 if(!queued){queued=true;requestAnimationFrame(render)}
}
function render(){
 queued=false;
 const active=new Set();
 for(const e of document.querySelectorAll(selector)){
  if(e.parentElement?.closest(selector))continue;
  const id=handle(e);
  if(!id)continue;
  const key='face_'+id;
  if(script&&!cache.has(key))cache.set(key,GM_getValue(key,null));
  const data=cache.get(key);
  if(!data)continue;
  active.add(e);
  const old=layers.get(e);
  if(old?.data===data&&old.host.parentNode===e)continue;
  old?.host.remove();
  const host=document.createElement('span');
  host.style.cssText='position:absolute;inset:0;pointer-events:none;z-index:2;border-radius:50%;overflow:hidden;background:white';
  const picture=new Image();
  picture.style.cssText='width:100%;height:100%;display:block';
  picture.src=data;
  host.attachShadow({mode:'closed'}).append(picture);
  e.append(host);
  layers.set(e,{host,data});
 }
 for(const [e,item] of layers)if(!active.has(e)){item.host.remove();layers.delete(e)}
}
async function save(key,data){
 if(script){if(data)GM_setValue(key,data);else GM_deleteValue(key)}
 else if(data)await browser.storage.local.set({[key]:data});
 else await browser.storage.local.remove(key);
 cache.set(key,data);schedule();
}
let close=()=>{};
document.addEventListener('contextmenu',event=>{
 close();
 const e=event.target.closest?.(selector);
 const id=e&&handle(e);
 if(!id||event.shiftKey||!event.isTrusted)return;
 event.preventDefault();event.stopImmediatePropagation();
 const key='face_'+id;
 const host=document.createElement('div');
 host.style.cssText='all:initial;position:fixed;z-index:2147483647;left:'+Math.max(0,Math.min(innerWidth-266,event.clientX))+'px;top:'+Math.max(0,Math.min(innerHeight-230,event.clientY))+'px';
 const root=host.attachShadow({mode:'closed'});
 const box=document.createElement('section');
 box.style.cssText='width:220px;background:#191c30;color:white;padding:17px;border-radius:18px;box-shadow:0 6px 32px #0006;font:15px system-ui';
 root.append(box);
 const title=document.createElement('strong');
 title.textContent='@'+id;
 const note=document.createElement('div');
 note.style.cssText='font-size:13px;color:#bfc8df;margin:5px 0 14px';
 note.textContent='Fox Faces · Only on this browser';
 box.append(title,note);
 function button(label,action,primary=false){
  const b=document.createElement('button');
  b.style.cssText='display:block;width:100%;padding:10px;border:0;border-radius:10px;margin-top:6px;cursor:pointer;font:600 14px system-ui;background:'+(primary?'#98edd3;color:#12302c':'#313751;color:white');
  b.textContent=label;b.onclick=action;box.append(b);
 }
 const outside=ev=>{if(!ev.composedPath().includes(host))dismiss()};
 const escape=ev=>{if(ev.key==='Escape')dismiss()};
 function dismiss(){host.remove();document.removeEventListener('pointerdown',outside,true);document.removeEventListener('keydown',escape,true)}
 close=dismiss;
 const file=document.createElement('input');
 file.type='file';file.accept='image/png,image/jpeg,image/webp,image/gif';file.hidden=true;box.append(file);
 file.onchange=async()=>{
  const f=file.files[0];if(!f)return;
  try{
   if(f.size>20000000||!/^image\/(png|jpeg|webp|gif)$/.test(f.type))throw Error();
   const img=await createImageBitmap(f);
   const c=document.createElement('canvas');c.width=c.height=384;
   const s=Math.min(img.width,img.height);
   const ctx=c.getContext('2d');
   ctx.fillStyle='white';ctx.fillRect(0,0,384,384);
   ctx.drawImage(img,(img.width-s)/2,(img.height-s)/2,s,s,0,0,384,384);
   img.close();
   await save(key,c.toDataURL('image/jpeg',.9));dismiss();
  }catch{note.textContent='Could not save. Try a smaller PNG or JPG under 20 MB.'}
 };
 button('Choose picture…',()=>file.click(),true);
 if(cache.get(key))button('Restore original',async()=>{try{await save(key,null);dismiss()}catch{note.textContent='Unable to restore. Reload and retry.'}});
 button('Cancel',dismiss);
 document.documentElement.append(host);
 document.addEventListener('pointerdown',outside,true);document.addEventListener('keydown',escape,true);
},true);
if(!script){
 browser.storage.onChanged.addListener((changes,area)=>{
  if(area==='local'){for(const [k,v] of Object.entries(changes))cache.set(k,v.newValue);schedule()}
 });
 browser.storage.local.get(null).then(items=>{for(const [k,v] of Object.entries(items))if(!cache.has(k))cache.set(k,v);schedule()});
}else window.addEventListener('focus',()=>{cache.clear();schedule()});
new MutationObserver(schedule).observe(document.documentElement,{subtree:true,childList:true,attributes:true,attributeFilter:['href','data-testid']});
schedule();
})();
