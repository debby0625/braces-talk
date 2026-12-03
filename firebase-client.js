(function(){
  'use strict';
  let sdk;
  function load(src){return new Promise((resolve,reject)=>{const script=document.createElement('script');const timeout=setTimeout(()=>reject(new Error('Firebase could not load. Check your connection.')),10000);script.src=src;script.onload=()=>{clearTimeout(timeout);resolve();};script.onerror=()=>{clearTimeout(timeout);reject(new Error('Firebase could not load.'));};document.head.append(script);});}
  async function connect(admin=false){
    const config=window.BRACES_CONFIG?.firebase;
    if(!config?.apiKey||!config?.databaseURL||!config?.projectId)throw new Error('Live voting is not configured. Ask the presenter to finish Firebase setup.');
    if(config.projectId==='qantas-talk'||config.databaseURL.includes('qantas-talk'))throw new Error('Use a separate braces-talk Firebase project.');
    if(!sdk)sdk=load('firebase-app-compat.js').then(()=>load('firebase-auth-compat.js')).then(()=>load('firebase-database-compat.js'));
    await sdk;
    const name=admin?'braces-admin':'braces-public',app=firebase.apps.find(a=>a.name===name)||firebase.initializeApp(config,name);
    const auth=app.auth(),db=app.database();
    if(window.BRACES_CONFIG.emulator && ['localhost','127.0.0.1'].includes(location.hostname)){
      if(!app._bracesEmulator){auth.useEmulator('http://127.0.0.1:9099',{disableWarnings:true});db.useEmulator('127.0.0.1',9000);app._bracesEmulator=true;}
    }
    await auth.setPersistence(admin?firebase.auth.Auth.Persistence.SESSION:firebase.auth.Auth.Persistence.LOCAL);
    await new Promise(resolve=>{const off=auth.onAuthStateChanged(()=>{off();resolve();});});
    if(!admin&&!auth.currentUser)await auth.signInAnonymously();
    return {auth,db,room:db.ref('rooms/braces'),timestamp:firebase.database.ServerValue.TIMESTAMP};
  }
  const normalize=name=>String(name||'').replace(/[\u0000-\u001f\u007f-\u009f]/g,'').trim().slice(0,20).replace(/[\uD800-\uDBFF]$/,'');
  window.BracesFirebase={connect,normalize};
})();
