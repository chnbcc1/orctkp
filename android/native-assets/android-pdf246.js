(function(){
 'use strict';
 if(!window.MualliMateAndroidNative)return;
 const root=new URL('./',document.currentScript.src), worker=new URL('pdf.worker.min.js',root).href;
 let pending=null;
 function ensure(){
  if(window.pdfjsLib){window.pdfjsLib.GlobalWorkerOptions.workerSrc=worker;return Promise.resolve(true);}
  if(pending)return pending;
  pending=new Promise((resolve,reject)=>{
   const script=document.createElement('script');
   script.src=new URL('pdf.min.js',root).href;
   script.onload=()=>{
    if(!window.pdfjsLib){script.remove();pending=null;reject(new Error('PDF motoru başlatılamadı. APK paketini yeniden oluşturun.'));return;}
    window.pdfjsLib.GlobalWorkerOptions.workerSrc=worker;resolve(true);
   };
   script.onerror=()=>{script.remove();pending=null;reject(new Error('Yerel PDF motoru yüklenemedi. APK paketini yeniden oluşturun.'));};
   document.head.appendChild(script);
  });
  return pending;
 }
 window.MualliMatePDF246={ensure};
 window.ensurePDFEngine=ensure;
})();
