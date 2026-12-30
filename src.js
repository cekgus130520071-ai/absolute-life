import './style.css';

const $ = (s)=>document.querySelector(s);
const fmt = n => new Intl.NumberFormat('id-ID',{style:'currency',currency:'IDR',maximumFractionDigits:0}).format(n);
const initial = () => ({name:'',gender:'Laki-laki',age:0,money:0,health:100,happy:80,smarts:50,looks:60,education:'Belum sekolah',job:'Belum bekerja',family:'Keluarga sederhana',city:'Banda Aceh',alive:true,partner:'Belum memiliki pasangan',children:0,house:'Belum memiliki rumah',reputation:50,history:['Kehidupan baru dimulai.'],pending:null});
let game = JSON.parse(localStorage.getItem('absolute-life-save')||'null');
function save(){localStorage.setItem('absolute-life-save',JSON.stringify(game));}
function log(t){game.history.unshift(`Usia ${game.age}: ${t}`);game.history=game.history.slice(0,80);save();}
function stat(label,val){return `<div class="stat"><small>${label}</small><strong>${val}/100</strong><div class="meter"><i style="width:${val}%"></i></div></div>`}
function render(){
 const s=$('#screen');
 if(!game){s.innerHTML=`<section class="card"><h2>Buat kehidupan baru</h2><p class="muted">Tentukan identitas karakter. Kisahmu akan berkembang berdasarkan pilihan dan kejadian yang kamu hadapi.</p><label class="muted">Nama karakter</label><input id="name" maxlength="24" placeholder="Contoh: Arka Pratama"><label class="muted">Jenis kelamin</label><select id="gender"><option>Laki-laki</option><option>Perempuan</option></select><label class="muted">Kota kelahiran</label><select id="city"><option>Banda Aceh</option><option>Medan</option><option>Jakarta</option><option>Bandung</option><option>Surabaya</option><option>Yogyakarta</option><option>Makassar</option><option>Denpasar</option></select><button class="primary" id="create">MULAI KEHIDUPAN →</button></section>`;$('#create').onclick=()=>{let name=$('#name').value.trim();if(!name){$('#name').focus();return}game=initial();game.name=name;game.gender=$('#gender').value;game.city=$('#city').value;log(`${name} lahir di ${game.city}, Indonesia.`);render()};return}
 const stage=game.age<5?'Masa bayi':game.age<13?'Masa anak-anak':game.age<19?'Masa remaja':game.age<60?'Masa dewasa':'Masa lansia';
 s.innerHTML=`<section class="card"><div class="row"><div><div class="tag">${game.alive?'SEDANG MENJALANI HIDUP':'PERJALANAN BERAKHIR'}</div><h2 style="margin:10px 0 3px">${game.name}</h2><div class="muted">${game.gender} • ${game.age} tahun • ${game.city}</div></div><div style="text-align:right"><small class="muted">SALDO</small><h3 style="color:var(--green);margin-top:5px">${fmt(game.money)}</h3></div></div><p class="muted">${stage} · ${game.education} · ${game.job}</p><div class="grid">${stat('Kesehatan',game.health)}${stat('Kebahagiaan',game.happy)}${stat('Kecerdasan',game.smarts)}${stat('Penampilan',game.looks)}</div></section>
 <div class="tabs"><button class="active" data-tab="life">KEHIDUPAN</button><button data-tab="activity">AKTIVITAS</button><button data-tab="profile">PROFIL</button><button data-tab="history">RIWAYAT</button></div><div id="tabcontent"></div>`;
 document.querySelectorAll('[data-tab]').forEach(b=>b.onclick=()=>{document.querySelectorAll('[data-tab]').forEach(x=>x.classList.remove('active'));b.classList.add('active');tab(b.dataset.tab)});
 tab('life');
}
function tab(which){
 const el=$('#tabcontent');if(!el)return;
 if(which==='life'){
  el.innerHTML=`<section class="card"><div class="row"><h2>${game.age<5?'Tumbuh dan berkembang':game.age<13?'Dunia masa kecil':game.age<19?'Masa remaja':game.age<60?'Bangun masa depan':'Menikmati masa tua'}</h2><span class="tag">TAHUN ${game.age}</span></div><p class="muted">${game.age<5?'Kamu masih bayi. Keluarga merawat dan membesarkanmu.':game.age<13?'Sekolah, teman, keluarga, dan hobi mulai membentuk dirimu.':game.age<19?'Pilihan pendidikan dan pergaulan mulai memengaruhi masa depan.':game.age<60?'Karier, hubungan, keluarga, dan keuangan ada di tanganmu.':'Jaga kesehatan dan nikmati waktu bersama keluarga.'}</p>${game.pending?eventHTML():''}<button class="primary" id="ageup" ${!game.alive?'disabled':''}>LANJUTKAN 1 TAHUN →</button></section><section class="card"><h3>Ringkasan kehidupan</h3><div class="log">❤️ Keluarga: ${game.family}</div><div class="log">💞 Hubungan: ${game.partner}</div><div class="log">🏠 Tempat tinggal: ${game.house}</div><div class="log">⭐ Reputasi: ${game.reputation}/100</div></section>`;
  $('#ageup').onclick=ageUp;
  if(game.pending)wireChoices();
 }else if(which==='activity'){
  let buttons=[];
  if(game.age>=5)buttons.push(['📚','Belajar','study']);
  buttons.push(['🏃','Olahraga','sport'],['🎮','Hiburan','fun']);
  if(game.age>=15)buttons.push(['💼','Bekerja','work']);
  if(game.age>=18)buttons.push(['💰','Cari pekerjaan','job'],['❤️','Cari pasangan','date'],['🏠','Beli rumah','house']);
  if(game.age>=21)buttons.push(['🎓','Kuliah','college'],['🏢','Mulai bisnis','business']);
  el.innerHTML=`<section class="card"><h2>Aktivitas</h2><p class="muted">Aktivitas mengubah statistik dan membuka kemungkinan baru.</p><div class="actions">${buttons.map(x=>`<button class="secondary" data-action="${x[2]}">${x[0]} ${x[1]}</button>`).join('')}</div></section>`;
  el.querySelectorAll('[data-action]').forEach(b=>b.onclick=()=>act(b.dataset.action));
 }else if(which==='profile'){
  el.innerHTML=`<section class="card"><h2>Profil karakter</h2>${[['Nama',game.name],['Kota kelahiran',game.city],['Pendidikan',game.education],['Pekerjaan',game.job],['Keluarga',game.family],['Pasangan',game.partner],['Anak',game.children],['Properti',game.house],['Reputasi',game.reputation+'/100']].map(x=>`<div class="log row"><span class="muted">${x[0]}</span><b>${x[1]}</b></div>`).join('')}</section><section class="card"><button class="secondary" id="reset">HAPUS SAVE & MULAI BARU</button></section>`;
  $('#reset').onclick=()=>{if(confirm('Hapus seluruh progres kehidupan ini?')){localStorage.removeItem('absolute-life-save');game=null;render()}};
 }else{
  el.innerHTML=`<section class="card"><h2>Riwayat kehidupan</h2>${game.history.map(x=>`<div class="log">${x}</div>`).join('')}</section>`;
 }
}
const events=[
 {min:6,max:12,title:'Teman baru di sekolah',body:'Seorang teman sekelas mengajakmu bergabung dalam kelompok belajar.',choices:[['Bergabung dan belajar bersama',g=>{g.smarts+=5;g.happy+=4;return'Kalian menjadi teman baik dan nilai pelajaranmu meningkat.'}],['Menolak dengan sopan',g=>{g.happy-=1;return'Kamu memilih menghabiskan waktu sendiri.'}]]},
 {min:13,max:18,title:'Tekanan pergaulan',body:'Teman-teman mengajakmu bolos sekolah untuk pergi ke pusat perbelanjaan.',choices:[['Tetap masuk sekolah',g=>{g.smarts+=4;g.reputation+=2;return'Kamu tetap belajar dan merasa keputusanmu tepat.'}],['Ikut bersama mereka',g=>{g.happy+=5;g.smarts-=3;return'Kamu bersenang-senang, tetapi pelajaran tertinggal.'}]]},
 {min:18,max:35,title:'Kesempatan kerja',body:'Sebuah perusahaan menawarkan wawancara kerja. Kamu merasa gugup, tetapi ini kesempatan bagus.',choices:[['Persiapkan diri dan ikut wawancara',g=>{g.reputation+=5;g.money+=1500000;g.job='Staf junior';return'Kamu diterima sebagai staf junior dengan bonus awal.'}],['Lewatkan kesempatan',g=>{g.happy+=1;return'Kamu memilih mencari kesempatan lain.'}]]},
 {min:20,max:45,title:'Kenalan istimewa',body:'Kamu bertemu seseorang yang menyenangkan di sebuah acara komunitas.',choices:[['Ajak bertukar nomor',g=>{g.partner='Sedang dekat dengan seseorang';g.happy+=8;return'Kalian mulai saling mengenal.'}],['Fokus pada diri sendiri',g=>{g.smarts+=2;return'Kamu memilih fokus pada tujuan pribadi.'}]]},
 {min:25,max:60,title:'Pengeluaran mendadak',body:'Ada kerusakan di rumah yang perlu segera diperbaiki.',choices:[['Bayar perbaikan',g=>{g.money=Math.max(0,g.money-750000);g.happy+=1;return'Rumah kembali nyaman, tetapi tabungan berkurang.'}],['Tunda perbaikan',g=>{g.health-=3;return'Kondisi rumah membuatmu sedikit stres.'}]]},
 {min:40,max:80,title:'Kesempatan membantu keluarga',body:'Keluargamu membutuhkan bantuan untuk sebuah kebutuhan penting.',choices:[['Bantu semampumu',g=>{g.money=Math.max(0,g.money-1000000);g.happy+=7;return'Keluargamu sangat berterima kasih.'}],['Jelaskan kondisi keuanganmu',g=>{g.reputation+=1;return'Kalian berdiskusi dan mencari solusi bersama.'}]]}
];
function eventHTML(){let e=game.pending;return `<div class="event"><span class="tag">KEJADIAN TAK TERDUGA</span><h3 style="margin-top:10px">${e.title}</h3><p>${e.body}</p><div>${e.choices.map((c,i)=>`<button class="choice" data-choice="${i}">${c[0]}</button>`).join('')}</div></div>`}
function wireChoices(){document.querySelectorAll('[data-choice]').forEach(b=>b.onclick=()=>{let c=game.pending.choices[+b.dataset.choice];let msg=c[1](game);game.health=clamp(game.health);game.happy=clamp(game.happy);game.smarts=clamp(game.smarts);game.reputation=clamp(game.reputation);game.pending=null;log(msg);render()})}
const clamp=n=>Math.max(0,Math.min(100,n));
function act(a){
 let msg='';
 if(a==='study'){game.smarts=clamp(game.smarts+6);game.happy=clamp(game.happy-2);msg='Kamu belajar dengan tekun. Kecerdasan meningkat.'}
 if(a==='sport'){game.health=clamp(game.health+7);game.looks=clamp(game.looks+1);msg='Olahraga membuat tubuhmu lebih sehat.'}
 if(a==='fun'){game.happy=clamp(game.happy+8);game.money=Math.max(0,game.money-50000);msg='Kamu menikmati waktu luang dan melepas penat.'}
 if(a==='work'){game.money+=350000;game.happy=clamp(game.happy-2);msg='Kamu menyelesaikan pekerjaan dan mendapat Rp350.000.'}
 if(a==='job'){game.job='Karyawan';game.money+=1000000;game.reputation=clamp(game.reputation+2);msg='Kamu mendapat pekerjaan sebagai karyawan.'}
 if(a==='date'){game.partner='Menjalin hubungan';game.happy=clamp(game.happy+10);msg='Kamu mulai menjalin hubungan dengan seseorang.'}
 if(a==='house'){if(game.money>=50000000){game.money-=50000000;game.house='Rumah sederhana';msg='Kamu membeli rumah pertamamu!'}else msg='Uangmu belum cukup. Rumah sederhana membutuhkan Rp50.000.000.'}
 if(a==='college'){if(game.money>=5000000){game.money-=5000000;game.education='Mahasiswa';game.smarts=clamp(game.smarts+10);msg='Kamu mendaftar kuliah dan mulai menempuh pendidikan tinggi.'}else msg='Biaya awal kuliah Rp5.000.000. Tabunganmu belum cukup.'}
 if(a==='business'){if(game.money>=10000000){game.money-=10000000;game.job='Pemilik usaha kecil';msg='Kamu mendirikan usaha kecil.'}else msg='Modal awal usaha Rp10.000.000. Tabunganmu belum cukup.'}
 log(msg);render();
}
function ageUp(){
 game.age++;
 if(game.age===5)game.education='TK';
 if(game.age===7)game.education='SD';
 if(game.age===13)game.education='SMP';
 if(game.age===16)game.education='SMA';
 if(game.age===19)game.education='Lulusan SMA';
 if(game.age===22&&game.education==='Mahasiswa')game.education='Sarjana';
 if(game.age%5===0)game.health=clamp(game.health-2);
 if(game.age>=65)game.health=clamp(game.health-3);
 if(game.health<=0){game.alive=false;log('Kesehatanmu mencapai batas. Perjalanan kehidupanmu berakhir.');}
 else{
  log(`Kamu sekarang berusia ${game.age} tahun.`);
  let eligible=events.filter(e=>game.age>=e.min&&game.age<=e.max);
  if(eligible.length&&Math.random()<.62){game.pending=eligible[Math.floor(Math.random()*eligible.length)];}
  if(game.age>=100){game.alive=false;log('Kamu telah mencapai usia 100 tahun. Kisah hidupmu berakhir.')}
 }
 save();render();
}
render();
