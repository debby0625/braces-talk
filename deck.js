(function () {
  'use strict';
  const C=window.BracesContent,A=window.BracesArt,$=s=>document.querySelector(s);
  const kit=[['toothbrush','Orthodontic toothbrush','V-shaped bristles'],['interdental','Interdental brush','Small spaces'],['floss','Super floss','Under the wire'],['water','Water flosser','Rinse around braces'],['pick','Orthodontic floss pick','A slim arm'],['wax','Orthodontic wax','Cover rubbing spots']];
  const qr='<div class="qr" aria-label="QR code to join both polls"></div>';
  const poll=id=>`<div class="poll-heading"><h2>${C.polls[id].question}</h2></div><div class="poll-results" data-poll="${id}"></div><div class="poll-help"><span>One nickname. Two quick polls.</span><a href="vote.html" target="_blank" rel="noopener">Join on your phone</a>${qr}</div>`;
  const bodies=[
    `<div class="two"><div><h1>My Braces<br><em>Journey.</em></h1><div class="fine-rule"></div><p class="hero-sub">A little discomfort.<br>A new way to see progress.</p><p class="small">One month in · A personal experience</p></div><div><div class="art cover-art">${A.smile()}</div><div class="cover-join">${qr}<div><b>Join our two quick polls.</b><a href="vote.html" target="_blank" rel="noopener">debby0625.github.io/braces-talk/vote.html</a><p class="small">Scan now. Keep this page open.</p></div></div></div></div>`,
    poll('p1'),
    `<h2>Why I got <em>braces.</em></h2><div class="two"><div><p class="large">Crooked teeth.<br>A bite that didn’t fit.</p><div class="fine-rule"></div><p>My choice:<br><strong>Self-ligating braces</strong></p><p data-reveal="1">A small clip holds the wire.</p></div><div class="art clip-open" id="bracket-art">${A.clip}<p class="small">Self-ligating bracket · simplified illustration</p></div></div>`,
    `<h2>I thought I was <em>ready.</em></h2><div class="kit">${kit.map(([id,name,sub],i)=>`<figure data-reveal="${i+1}">${A.tools[id]}<figcaption>${name}<span>${sub}</span></figcaption></figure>`).join('')}</div>`,
    poll('p2'),
    `<div class="two"><div><h2>I didn’t expect<br><em>this much pain.</em></h2><div class="fine-rule"></div><p class="large">Sore teeth.<br>Difficult bites.</p><p data-reveal="1" class="large">Even a <span class="underline">normal meal.</span></p><p class="small">My first days with braces</p></div><div class="art">${A.bowl}</div></div>`,
    `<h2>A <em>deeper</em> bite.</h2><div class="compare"><figure>${A.side('normal')}<figcaption>Typical overlap</figcaption></figure><figure data-reveal="1">${A.side('deep')}<figcaption class="deep-caption">Deep bite · too much overlap</figcaption></figure></div><p class="small">Upper front teeth may hit the lower brackets.</p>`,
    `<h2>A small block.<br><em>A big difference.</em></h2><div class="block-story"><div data-reveal="1">${A.side('block')}</div><div><div class="cause" data-reveal="1">Bite blocks<br><strong>keep braces apart.</strong></div><div class="cause" data-reveal="2">Fewer teeth touch.<br><strong>Food is harder to chew.</strong></div><p class="small">Posterior block shown as an example.<br>Placement varies by treatment.</p></div></div>`,
    `<h2>Small changes are still <em>progress.</em></h2><div class="two"><div><p class="large">A little over one month.</p><div class="fine-rule"></div><p>A crooked tooth<br>is becoming straighter.</p><p data-reveal="1" class="large"><em>I can see a difference.</em></p><p class="small">Illustration only · not a treatment record<br>Timing and results vary.</p></div><div class="art" id="alignment-art">${A.smile(true)}<div class="progress-label"><span>At the start</span><span data-reveal="1">One month later</span></div></div></div>`,
    `<h2>More than <em>straighter teeth.</em></h2><div class="reflection"><div><article data-reveal="1"><h3>Appreciate the little things.</h3><p>A comfortable meal is worth being thankful for.</p></article><article data-reveal="2"><h3>Good results take time.</h3><p>Braces. English. Weight training.<br>Keep showing up.</p></article></div><div>${A.growth}</div></div>`,
    `<div class="art">${A.smile()}</div><h2>Thank <em>you.</em></h2><p>Small steps. A little patience.</p>`
  ];
  $('#deck').innerHTML=C.slides.map((s,i)=>`<section class="slide ${i===10?'thanks':''}" data-index="${i}" aria-label="Slide ${i+1}: ${s.title}" aria-hidden="true"><div class="eyebrow">${s.section}</div>${bodies[i]}<footer><span>MY BRACES JOURNEY</span><span>${String(i+1).padStart(2,'0')} / 11</span></footer></section>`).join('');
  document.querySelectorAll('[data-poll]').forEach(el=>window.BracesPollUI.init(el,el.dataset.poll));
  const slides=[...document.querySelectorAll('.slide')],steps=slides.map(s=>Math.max(0,...[...s.querySelectorAll('[data-reveal]')].map(x=>+x.dataset.reveal)));
  let index=0,step=0,notes=false,timerStart=0,elapsed=0;
  const channel=typeof BroadcastChannel!=='undefined'?new BroadcastChannel('braces-presenter'):null;
  if(channel)channel.onmessage=e=>{if(e.data?.request)channel.postMessage({poll:C.slides[index].poll||'none'});};
  function scale(){const s=$('#stage');$('#deck').style.transform=`scale(${Math.min(s.clientWidth/1280,s.clientHeight/720)})`;}
  function render(){
    slides.forEach((s,i)=>{const active=i===index;s.classList.toggle('active',active);s.setAttribute('aria-hidden',String(!active));s.inert=!active;});
    slides[index].querySelectorAll('[data-reveal]').forEach(el=>el.classList.toggle('shown',+el.dataset.reveal<=step));
    $('#bracket-art').classList.toggle('clip-open',!(index===2&&step>0));
    $('#alignment-art').classList.toggle('aligned',index===8&&step>0);
    $('#position').textContent=`${index+1} / 11${steps[index]?` · ${step}/${steps[index]}`:''}`;
    $('#previous').disabled=index===0&&step===0;$('#next').disabled=index===10;$('#reveal').disabled=step===steps[index];
    $('#progress').style.width=`${(index+1)/11*100}%`;
    $('#notes').innerHTML=`<h2>${index+1}. ${C.slides[index].title} · ${C.slides[index].seconds}s</h2><p>${C.slides[index].en}</p><p class="cue">${C.slides[index].cue}</p>`;
    history.replaceState(null,'',`#${index+1}`);
    document.dispatchEvent(new CustomEvent('braces-slide',{detail:{index,poll:C.slides[index].poll||'none'}}));
    if(channel)channel.postMessage({poll:C.slides[index].poll||'none'});
  }
  function jump(i,st=0){index=Math.min(10,Math.max(0,i));step=Math.min(steps[index],st);render();}
  function next(){if(step<steps[index]){step++;render();}else if(index<10)jump(index+1);}
  function previous(){if(step>0){step--;render();}else if(index>0)jump(index-1,steps[index-1]);}
  const toggleNotes=()=>{notes=!notes;$('#notes').hidden=!notes;$('#notes-toggle').setAttribute('aria-pressed',String(notes));};
  const dialog=id=>{const d=$(id);d.open?d.close():d.showModal();};
  async function fullscreen(){try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen();}catch{$('#status').textContent='Use your browser fullscreen control.';}}
  $('#next').onclick=next;$('#previous').onclick=previous;$('#reveal').onclick=()=>{step=steps[index];render();};$('#notes-toggle').onclick=toggleNotes;$('#fullscreen').onclick=fullscreen;$('#overview').onclick=()=>dialog('#overview-dialog');$('#help-toggle').onclick=()=>dialog('#help');
  $('.overview-grid').innerHTML=C.slides.map((s,i)=>`<button data-jump="${i}"><small>${String(i+1).padStart(2,'0')} · ${s.seconds}s</small>${s.title}</button>`).join('');
  document.querySelectorAll('[data-jump]').forEach(b=>b.onclick=()=>{jump(+b.dataset.jump);$('#overview-dialog').close();});document.querySelectorAll('[data-close]').forEach(b=>b.onclick=()=>b.closest('dialog').close());
  document.addEventListener('keydown',e=>{if(e.repeat||e.altKey||e.ctrlKey||e.metaKey||/INPUT|TEXTAREA|SELECT/.test(e.target.tagName))return;if(document.querySelector('dialog[open]'))return;const k=e.key.toLowerCase();if(['arrowright','arrowdown',' ','arrowleft','arrowup','home','end','f','g','n','?'].includes(k))e.preventDefault();if(['arrowright','arrowdown',' '].includes(k))next();if(['arrowleft','arrowup'].includes(k))previous();if(k==='home')jump(0);if(k==='end')jump(10);if(k==='f')fullscreen();if(k==='g')dialog('#overview-dialog');if(k==='n')toggleNotes();if(k==='?')dialog('#help');});
  window.addEventListener('resize',scale);window.addEventListener('hashchange',()=>{const n=Number(location.hash.slice(1));if(n>=1&&n<=11)jump(n-1);});
  function clock(){let ms=elapsed+(timerStart?Date.now()-timerStart:0),sec=Math.floor(ms/1000);$('#timer').textContent=`${timerStart?'Pause':'Start'} · ${Math.floor(sec/60)}:${String(sec%60).padStart(2,'0')} / 4:55`;$('#timer').style.color=sec>300?'var(--red)':'';}
  $('#timer').onclick=()=>{if(timerStart){elapsed+=Date.now()-timerStart;timerStart=0;}else timerStart=Date.now();clock();};$('#timer').ondblclick=()=>{elapsed=0;timerStart=0;clock();};setInterval(clock,1000);
  window.BracesDeck={currentPoll:()=>C.slides[index].poll||'none'};
  scale();jump((Number(location.hash.slice(1))||1)-1);
  const url=window.BRACES_CONFIG.voteURL||new URL('vote.html',location.href).href;
  document.querySelectorAll('.qr').forEach(el=>{try{const q=qrcode(0,'M');q.addData(url);q.make();el.innerHTML=q.createSvgTag({cellSize:3,margin:4,scalable:true});}catch{el.textContent='Open vote.html';}});
})();
