(async function(){
  'use strict';
  const $=s=>document.querySelector(s);let client,state,nickname='',online=false,pending=false,ownVote=null,offVote=null,lastKey='',savedKey='';
  const message=text=>$('#vote-message').textContent=text;
  function render(){
    const joined=!!nickname,poll=window.BracesContent.polls[state?.poll],ready=joined&&!!poll;
    $('#join-form').hidden=joined||!online;$('#waiting').hidden=!joined||ready;$('#ballot').hidden=!ready;$('#your-name').textContent=nickname;
    if(!ready)return;
    const key=`${state.epoch}/${state.poll}`;
    $('#poll-label').textContent=state.poll==='p1'?'Poll 01':'Poll 02';$('#question').textContent=poll.question;
    if(lastKey!==key){lastKey=key;savedKey='';ownVote=null;message('');$('#options').replaceChildren();poll.options.forEach((name,option)=>{const b=document.createElement('button');b.type='button';b.textContent=name;b.setAttribute('aria-pressed','false');b.onclick=()=>vote(option);$('#options').append(b);});if(offVote)offVote();const ref=client.room.child('rounds/'+key+'/'+client.auth.currentUser.uid),handler=s=>{ownVote=s.val();render();};ref.on('value',handler,e=>$('#page-error').textContent=e.message);offVote=()=>ref.off('value',handler);}
    $('#options').querySelectorAll('button').forEach((b,i)=>{b.disabled=!online||!state.open||pending;b.setAttribute('aria-pressed',String(ownVote?.option===i));});
    if(!online)message('Connection lost. Reconnect before voting.');else if(pending)message('Saving your vote…');else if(!state.open)message(ownVote?'Voting is closed. Your vote is saved.':'Voting is closed.');else if(ownVote)message('Vote saved. You can change your choice.');else if(savedKey!==key)message('Choose an option above.');
  }
  async function vote(option){
    if(!online||pending||!state?.open)return;
    pending=true;const target={epoch:state.epoch,poll:state.poll};render();
    try{await client.room.child(`rounds/${target.epoch}/${target.poll}/${client.auth.currentUser.uid}`).set({name:nickname,option,at:client.timestamp});savedKey=`${target.epoch}/${target.poll}`;}
    catch{message('Vote was not accepted. Check whether voting is still open.');$('#page-error').textContent='Your vote could not be saved. Please try again when voting is open.';}
    finally{pending=false;render();}
  }
  $('#join-form').onsubmit=e=>{e.preventDefault();nickname=window.BracesFirebase.normalize($('#nickname').value);if(!nickname)return;try{localStorage.setItem('braces-nickname',nickname);}catch{}render();};
  try{client=await window.BracesFirebase.connect();try{nickname=window.BracesFirebase.normalize(localStorage.getItem('braces-nickname'));}catch{}client.db.ref('.info/connected').on('value',s=>{online=s.val()===true;$('#connection').textContent=online?'Connected · waiting for the presenter':'Connection lost · votes are paused';render();});client.room.child('state').on('value',s=>{state=s.val();$('#connection').textContent=online?(state?.open?'Connected · voting is open':'Connected · waiting for the presenter'):'Connection lost · votes are paused';render();},()=>{$('#connection').textContent='Voting access denied. Ask the presenter to check Firebase rules.';online=false;render();});}
  catch(e){$('#connection').textContent=e.message;$('#connection').classList.add('error');}
})();
