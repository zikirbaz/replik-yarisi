// Oyunun canlı bağlantısı: Firebase Realtime Database ve anonim giriş.
{
const SDK='https://www.gstatic.com/firebasejs/13.5.1/';
window.WEB_SURUMU=true;
const kur=(async()=>{
  const ayar=window.FIREBASE_AYAR;if(!ayar?.databaseURL)return null;
  const [A,U,D]=await Promise.all(['app','auth','database'].map(m=>import(SDK+'firebase-'+m+'.js')));
  const app=A.initializeApp(ayar),auth=U.initializeAuth(app,{persistence:U.browserSessionPersistence}),db=D.getDatabase(app);
  if(ayar.emulator){U.connectAuthEmulator(auth,'http://127.0.0.1:9099',{disableWarnings:true});D.connectDatabaseEmulator(db,'127.0.0.1',9000)}
  await auth.authStateReady();if(!auth.currentUser)await U.signInAnonymously(auth);
  const uid=auth.currentUser.uid,ref=p=>D.ref(db,p);

  // Herkes yalnızca kendi kaydını yazar. Kurucu, odayı ilk açan kişidir.
  const join=async ad=>{
    const kod=ad.replace(/^masa-/,''),yol='masalar/'+kod,ben=ref(yol+'/oyuncular/'+uid);
    let durum={},herkes={},kurucu=null,cb=null,bitti=false,acik=[];
    const yaz=()=>D.set(ben,JSON.stringify(durum));
    const peers=()=>Object.entries(herkes).map(([k,v])=>{let p={};try{p=JSON.parse(v)||{}}catch{}
      if(k!==kurucu)delete p.host;return{peer:k,presence:p,sameTab:k===uid,isMe:k===uid}});
    const haber=()=>cb&&cb({peers:peers()});
    const hata=()=>{};
    const basla=()=>{
      acik.push(D.onValue(ref(yol+'/oyuncular'),s=>{herkes=s.val()||{};haber()},hata));
      acik.push(D.onValue(ref(yol+'/kurucu'),s=>{kurucu=s.val()?.u||null;haber()},hata));
      acik.push(D.onValue(ref('.info/connected'),s=>{if(s.val()&&!bitti)D.onDisconnect(ben).remove().then(()=>!bitti&&yaz()).catch(hata)},hata));
    };
    return{
      async presence(x){
        const ilk=!acik.length;durum={...durum,...x};for(const k in durum)if(durum[k]===null)delete durum[k];
        if(ilk){if(durum.host)await D.set(ref(yol+'/kurucu'),{u:uid,t:D.serverTimestamp()});await yaz();basla();return}
        await yaz();
      },
      peers,onPeers(f){cb=f;queueMicrotask(haber);return()=>{cb=null}},
      async leave(){bitti=true;acik.forEach(f=>f());acik=[];await D.onDisconnect(ben).cancel();await D.remove(ben);if(kurucu===uid)await D.remove(ref(yol+'/kurucu'))}
    };
  };
  const banka={
    collection:()=>({
      onSnapshot:(f,h)=>D.onValue(D.query(ref('replikler'),D.limitToLast(500)),s=>{const docs=[];s.forEach(c=>{docs.push({id:c.key,data:()=>c.val()})});f({docs})},h),
      add:d=>D.set(D.push(ref('replikler')),{q:d.q,o:d.o,a:d.a,u:uid})
    }),
    doc:p=>({delete:()=>D.remove(ref(p))})
  };
  return{room:{join},db:banka};
})().catch(e=>{console.error('Firebase bağlantısı kurulamadı',e);return null});
window.claude={use:async ad=>(await kur)?.[ad]||null};
}
