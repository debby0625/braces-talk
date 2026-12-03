(async function(){
  'use strict';
  const $=s=>document.querySelector(s);let client,state=null,authorized=false,online=false,busy=false,offState=null,authGeneration=0,authReady=Promise.resolve();
  const error=text=>$('#admin-error').textContent=text;
  function enable(){document.querySelectorAll('#controls button').forEach(b=>b.disabled=!authorized||!online||busy);$('#reset').disabled=!authorized||!online||busy||!$('#confirm-reset').checked;}
  async function action(fn){if(!authorized||!online||busy)return;busy=true;error('');enable();try{await fn();}catch(e){error('Action failed: '+e.message);}finally{busy=false;enable();}}
  function setPoll(poll,open){return action(()=>client.room.child('state').set({poll,open:open&&poll!=='none',epoch:state?.epoch??0}));}
  $('#open-poll').onclick=()=>setPoll($('#active-poll').value,true);$('#close-poll').onclick=()=>setPoll(state?.poll||'none',false);$('#confirm-reset').onchange=enable;
  $('#reset').onclick=()=>action(async()=>{if(!$('#confirm-reset').checked)return;await client.room.update({state:{poll:'none',open:false,epoch:(state?.epoch??0)+1},rounds:null});$('#confirm-reset').checked=false;});
  $('#logout').onclick=async()=>{await client.auth.signOut();$('#controls').hidden=true;};
  $('#login').onsubmit=async e=>{e.preventDefault();error('');try{await client.auth.signInWithEmailAndPassword($('#email').value,$('#password').value);$('#password').value='';}catch{error('Sign-in failed. Check your email and password.');}};
  const channel=typeof BroadcastChannel!=='undefined'?new BroadcastChannel('braces-presenter'):null;
  if(channel){channel.onmessage=e=>{const poll=e.data?.poll;if($('#follow').checked&&authorized&&['none','p1','p2'].includes(poll))setPoll(poll,poll!=='none');};$('#follow').onchange=()=>{if($('#follow').checked)channel.postMessage({request:true});};}
  try{client=await window.BracesFirebase.connect(true);$('#login').hidden=false;client.db.ref('.info/connected').on('value',s=>{online=s.val()===true;enable();if(!online)$('#admin-status').textContent='Offline · controls paused';});client.auth.onAuthStateChanged(user=>{
    const gen=++authGeneration;authorized=false;enable();$('#controls').hidden=true;$('#logout').hidden=!user;$('#login').hidden=!!user;if(offState){offState();offState=null;}if(!user){$('#admin-status').textContent='Sign in with the authorized presenter account.';return;}
    authReady=(async()=>{try{const snap=await client.db.ref('admins/'+user.uid).once('value');if(gen!==authGeneration)return;authorized=snap.val()===true;if(!authorized){$('#admin-status').textContent='Signed in, but this account is not an administrator.';return;}$('#admin-status').textContent='Administrator verified · '+user.email;$('#controls').hidden=false;const ref=client.room.child('state'),handler=s=>{state=s.val();$('#state-label').textContent=state?`Round ${state.epoch+1} · ${state.poll} · ${state.open?'Open':'Closed'}`:'No round yet. Open a poll to begin.';enable();};ref.on('value',handler,e=>error(e.message));offState=()=>ref.off('value',handler);enable();}catch(e){if(gen===authGeneration)error('Cannot verify admin permissions: '+e.message);}})();
    });}
  catch(e){$('#admin-status').textContent=e.message;}
})();
