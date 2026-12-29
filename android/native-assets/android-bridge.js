(function(){
 'use strict';
 const native=window.MualliMateAndroidNative;if(!native)return;
 const MAX=30*1024*1024,waiting=new Map();let serial=0,queue=Promise.resolve();
 window.mmAndroidSaveComplete=function(id,status,message){
   const job=waiting.get(String(id));if(!job)return;waiting.delete(String(id));
   if(status==='saved')job.resolve(true);
   else if(status==='cancelled')job.resolve(false);
   else job.reject(new Error(message||'Dosya kaydedilemedi.'));
 };
 function exportFile(blob,name,type){
   const job=queue.then(()=>new Promise((resolve,reject)=>{
     if(!(blob instanceof Blob))return reject(new Error('Dosya verisi geçersiz.'));
     if(blob.size>MAX)return reject(new Error('Bu test paketinde tek dosya kaydı en çok 30 MB olabilir.'));
     const id=String(++serial),reader=new FileReader();
     reader.onerror=()=>reject(new Error('Dosya verisi okunamadı.'));
     reader.onload=()=>{waiting.set(id,{resolve,reject});try{native.saveFile(id,String(name||'MualliMate_dosya'),String(type||blob.type||'application/octet-stream'),String(reader.result))}catch(error){waiting.delete(id);reject(error)}};
     reader.readAsDataURL(blob);
   }));
   queue=job.catch(()=>{});return job;
 }
 window.saveOutputBlob=exportFile;
 window.downloadBlob=(content,name,type)=>exportFile(new Blob([content],{type}),name,type).catch(error=>{alert('Dosya kaydı başarısız: '+error.message);return false});
 const oldClick=HTMLAnchorElement.prototype.click;
 HTMLAnchorElement.prototype.click=function(){
   const href=this.href||'',name=this.download;
   if(name&&/^(blob:|data:|https:\/\/appassets\.androidplatform\.net\/assets\/)/i.test(href)){
     fetch(href).then(r=>{if(!r.ok)throw new Error('Dosya bulunamadı.');return r.blob()})
       .then(blob=>exportFile(blob,name,blob.type)).catch(error=>alert('Dosya kaydı başarısız: '+error.message));return;
   }
   return oldClick.apply(this,arguments);
 };
 window.print=()=>native.printPage();
 // The platform camera is opened by Android's own FileUploadController, not by a website.
 window.mualliMateNativeOpticalCapture=function(){
   const nav=window._omrNav362;
   if(!nav||!window.omrNavActive362?.())return;
   document.getElementById('mmAndroidCapture366')?.remove();
   const run=nav.run,input=document.createElement('input');
   input.id='mmAndroidCapture366';input.type='file';input.accept='image/*';
   input.multiple=true;input.setAttribute('capture','environment');input.hidden=true;
   input.addEventListener('change',()=>{
     try{if(window._omrNav362===nav&&nav.run===run&&window.omrNavActive362?.()&&input.files?.length)
       window.omrAddSelectedFiles795({target:{files:Array.from(input.files)}},'camera');
     }finally{input.remove()}
   },{once:true});
   input.addEventListener('cancel',()=>input.remove(),{once:true});
   document.body.appendChild(input);input.click();
 };
 window.mmAndroidHandleBack=function(){
   const dialog=[...document.querySelectorAll('dialog[open]')].pop();if(dialog){const btn=dialog.querySelector('#close363');if(btn)btn.click();else dialog.close();return true}
   if(document.getElementById('omrImageReview795')&&typeof closeOpticalImage795==='function'){closeOpticalImage795();return true}
   const preview=document.getElementById('omrPreview795');if(preview){preview.remove();window._omrPreview795=null;return true}
   if(window._omrNav362&&window.omrNavActive362?.()&&window.omrGoBack362?.())return true;
   if(document.getElementById('outputPickerOverlay')&&typeof closeOutputPicker==='function'){closeOutputPicker();return true}
   if(document.getElementById('modal')?.classList.contains('open')){
     if(typeof modalHistory!=='undefined'&&modalHistory.length&&typeof modalGoBack==='function')modalGoBack();
     else if(typeof closeModal==='function')closeModal();return true;
   }
   if(document.getElementById('mmDrawerBackdrop')?.classList.contains('open')&&typeof closeMobileDrawer==='function'){closeMobileDrawer();return true}
   return false;
 };
})();
