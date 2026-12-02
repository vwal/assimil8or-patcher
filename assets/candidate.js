/* Original interface by vwal; LICENSE.txt. Patching engine: Brandon Tallent, MIT. */
(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  const input=$('firmware-file'), zone=$('file-zone'), selected=$('selected-file');
  const apply=$('apply-patch'), clear=$('clear-file'), status=$('status-message');
  const result=$('download-result'), download=$('download-file');
  const stages=['stage-input','stage-patch','stage-output'].map($);
  const engine=globalThis.A8Patcher, bundle=globalThis.A8_BUNDLE;
  let file=null, url=null, busy=false, available=false, generation=0, active=-1;
  const message=(text,tone='info')=>{status.textContent=text;status.dataset.tone=tone;};
  const stage=(n,state)=>{
    stages[n].dataset.state=state;
    stages[n].querySelector('.step-state').textContent={pending:'Waiting',active:'Working',done:n===1?'Applied':'Verified',error:'Stopped'}[state];
    stages[n].querySelector('.step-marker').textContent=state==='done'?'✓':String(n+1);
  };
  function progress(n,text){ active=n;stages.forEach((_,i)=>stage(i,i<n?'done':i===n?'active':'pending'));message(text); }
  function setBusy(value){busy=value;input.disabled=value||!available;clear.disabled=value||selected.hidden;apply.disabled=value||!available||!file;zone.classList.toggle('is-disabled',value||!available);zone.setAttribute('aria-busy',String(value));apply.textContent=value?'Verifying & patching…':'Apply patch →';}
  function clearOutput(){result.hidden=true;download.removeAttribute('href');if(url)URL.revokeObjectURL(url);url=null;apply.hidden=false;}
  function reset(){generation++;file=null;input.value='';selected.hidden=true;$('selected-name').textContent='';$('selected-size').textContent='';zone.classList.remove('is-dragging');clearOutput();active=-1;stages.forEach((_,i)=>stage(i,'pending'));setBusy(false);message('Choose a file to begin. Its contents, not its filename, determine whether it is compatible.');}
  function select(files){
    reset();if(!available||!files.length)return;
    if(files.length!==1){message('Choose one official ZIP or extracted app file at a time.','error');return;}
    const candidate=files[0];selected.hidden=false;$('selected-name').textContent=candidate.name;$('selected-size').textContent=`${candidate.size.toLocaleString('en-US')} bytes · stays in this browser`;
    if(candidate.size<22||candidate.size>4000000){message('Choose official Assimil8or 3.04: its ZIP, or the 637,648-byte app inside. This file is outside the supported size range.','error');setBusy(false);return;}
    file=candidate;setBusy(false);message('File selected. Apply the patch to verify official 3.04 and create the matching firmware pair.');
  }
  input.addEventListener('change',()=>select(Array.from(input.files||[])));
  clear.addEventListener('click',reset);
  for(const name of ['dragenter','dragover'])zone.addEventListener(name,event=>{event.preventDefault();if(!busy&&available)zone.classList.add('is-dragging');if(event.dataTransfer)event.dataTransfer.dropEffect=busy||!available?'none':'copy';});
  zone.addEventListener('dragleave',event=>{if(!zone.contains(event.relatedTarget))zone.classList.remove('is-dragging');});
  zone.addEventListener('drop',event=>{event.preventDefault();zone.classList.remove('is-dragging');if(!busy&&available)select(Array.from(event.dataTransfer?.files||[]));});
  for(const name of ['dragover','drop'])document.addEventListener(name,event=>event.preventDefault());
  apply.addEventListener('click',async()=>{
    if(busy||!available||!file)return;
    const current=++generation, source=file;clearOutput();setBusy(true);
    try{
      progress(0,'Verifying your local file against official 3.04…');
      let bytes=new Uint8Array(await source.arrayBuffer());if(current!==generation)return;
      if(bytes[0]===0x50&&bytes[1]===0x4b)bytes=await engine.unzipApp(bytes);
      if(bytes.length!==bundle.layout.firmware.app_bytes||await engine.sha256(bytes)!==bundle.layout.firmware.app_sha256)throw new Error('This is not the unmodified official 3.04 app. Choose Rossum’s 3.04 ZIP or its app file; already patched files cannot be used.');
      if(current!==generation)return;
      progress(1,'Official file verified. Creating app and the matching extension locally…');
      const pair=await engine.patchFirmware(bytes,bundle);if(current!==generation)return;
      progress(2,'Checking both output hashes and their shared build ID…');
      const expected=bundle.patch.result;
      const [appHash,extHash]=await Promise.all([engine.sha256(pair.app),engine.sha256(pair.extension)]);
      if(appHash!==expected.app_sha256||extHash!==expected.extension_sha256||pair.buildId!==expected.build_id)throw new Error('The output pair failed verification. No download was created.');
      const enc=new TextEncoder();
      const entries=[{name:'app',data:pair.app},{name:pair.extensionName,data:pair.extension},...Object.entries(globalThis.A8_NOTICES).map(([name,text])=>({name,data:enc.encode(text)}))];
      const zipped=engine.zipFiles(entries);if(current!==generation)return;
      url=URL.createObjectURL(new Blob([zipped],{type:'application/zip'}));download.href=url;download.download=`assimil8or-3.04+c1-${pair.buildId}.zip`;
      stages.forEach((_,i)=>stage(i,'done'));result.hidden=false;apply.hidden=true;message('Official input and both output hashes verified. Download your matching firmware pair.','success');
    }catch(error){if(current!==generation)return;clearOutput();if(active>=0)stage(active,'error');message(error?.message||'The patch could not be completed. No download was created.','error');}
    finally{if(current===generation)setBusy(false);}
  });
  window.addEventListener('pagehide',reset);
  reset();
  try{
    if(!engine||!bundle||!globalThis.A8_NOTICES)throw new Error('The patcher could not load all its files. Reopen the complete page and retry.');
    if(!globalThis.crypto?.subtle)throw new Error('This browser cannot verify files here. Use a current browser over HTTPS or a local preview server.');
    engine.decodePatch(bundle);available=true;setBusy(false);
  }catch(error){message(error.message,'error');setBusy(false);}
})();
