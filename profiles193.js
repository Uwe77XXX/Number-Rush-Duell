/* 1.9.3: profile status and duplicate-name guidance. Server enforces name uniqueness. */
const home193=home;
home=function(){
 home193(); const p=current(); if(!p||!$('nrEnable'))return;
 const panel=document.createElement('div');panel.className='panel';
 panel.innerHTML='<b>Online-Profilverwaltung</b><p id="profile193status">'+(p.onlineId?'Bestehendes Profil verknüpft.':'Noch kein Online-Profil verknüpft.')+'</p>'+B('profile193check','Profilstatus prüfen')+'<p><small>Bei Gerätewechsel oder bereits vergebenem Namen: vorhandene Browserdaten behalten und Administrator kontaktieren. Keine erneute Registrierung mit demselben Namen.</small></p>';
 R.appendChild(panel);
 on('profile193check',async()=>{const el=$('profile193status');if(!p.onlineId){el.textContent='Kein Online-Profil auf diesem Gerät verknüpft.';return;}try{const rows=await nrGet('nr_profiles?id=eq.'+encodeURIComponent(p.onlineId));if(!el.isConnected)return;el.textContent=!rows.length?'Profil nicht erreichbar. Bitte Administrator kontaktieren.':rows[0].public_ranking?'Profil aktiv · '+rows[0].display_name:'Profil ausgeblendet · Bitte Administrator kontaktieren.';}catch(e){if(el.isConnected)el.textContent='Prüfung fehlgeschlagen: '+e.message;}});
};
