(async function(){
  'use strict';
  const status=document.querySelector('#status');
  const fail=message=>{status.textContent=message;window.BracesPollUI.state(message);};
  if(!window.BRACES_CONFIG?.firebase){fail('Live voting is not configured · show of hands');return;}
  const script=document.createElement('script');script.src='firebase-client.js';document.head.append(script);
  await new Promise(resolve=>{script.onload=resolve;script.onerror=resolve;});
  try{
    const {db,room}=await window.BracesFirebase.connect();let state=null,unsubscribe=null,connected=false,readable=false;
    const update=()=>{const text=!connected?'Offline · cached results':!readable?'Waiting for poll access':'Live · '+(state?.open?'voting open':'voting closed');status.textContent=text;window.BracesPollUI.state(text,connected&&readable);};
    db.ref('.info/connected').on('value',snap=>{connected=snap.val()===true;update();});
    room.child('state').on('value',snap=>{state=snap.val();readable=true;if(unsubscribe)unsubscribe();const epoch=state?.epoch??0,ref=room.child('rounds/'+epoch);const handler=s=>{const data=s.val()||{};for(const id of ['p1','p2']){const el=document.querySelector(`[data-poll="${id}"]`);window.BracesPollUI.draw(el,id,data[id]);}update();};ref.on('value',handler,()=>{readable=false;update();});unsubscribe=()=>ref.off('value',handler);update();},()=>fail('Poll access denied · show of hands'));
  }catch(e){fail(e.message);}
})();
