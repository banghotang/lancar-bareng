const app = document.getElementById('app');
const KUNCI = 'lancar-bareng-v1';
const HEWAN = ['🐣','🐰','🐢','🦊','🐼','🦁','🐬','🦄','🐘','🦉'];
let data = muat(), sesi = null;

function muat(){ try { return JSON.parse(localStorage.getItem(KUNCI)); } catch { return null; } }
function simpan(){ try { localStorage.setItem(KUNCI, JSON.stringify(data)); } catch {} }
const acak = a => { a = [...a]; for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]];} return a; };
const angka = (a,b) => a + (Math.random()*(b-a+1)|0);
const aman = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const tanggal = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
const mundur = n => { const d = new Date(); d.setDate(d.getDate()-n); return tanggal(d); };

function bicara(teks){
  if(!window.speechSynthesis) return;
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(teks);
  u.lang = 'id-ID'; u.rate = .85;
  speechSynthesis.speak(u);
}

function soalHitung(level){
  let a, b, hasil, tanya, gambar = '';
  const jenis = angka(0,1);
  if(level === 1){
    if(jenis){ a=angka(1,5); b=angka(1,5); hasil=a+b; tanya=`${a} + ${b} = ?`; gambar='🍓'.repeat(a)+' ➕ '+'🍓'.repeat(b); }
    else { hasil=angka(3,10); tanya='Ada berapa bintang?'; gambar='⭐'.repeat(hasil); }
  } else if(level === 2){
    a=angka(11,60); b=angka(2,30);
    if(jenis){ hasil=a+b; tanya=`${a} + ${b} = ?`; }
    else { if(b>a)[a,b]=[b,a]; hasil=a-b; tanya=`${a} − ${b} = ?`; }
  } else {
    a=angka(2,9); b=angka(2,9);
    if(jenis){ hasil=a*b; tanya=`Ada ${a} kotak. Tiap kotak berisi ${b} kue. Berapa semua kue?`; gambar='🧁'; }
    else { hasil=b; tanya=`${a*b} permen dibagi rata ke ${a} anak. Tiap anak dapat berapa?`; gambar='🍬'; }
  }
  const opsi = new Set([hasil]);
  while(opsi.size < 4) opsi.add(Math.max(0, hasil + angka(-5,5)));
  return {tipe:'pilih', mapel:'hitung', tanya, gambar, jawab:String(hasil), opsi:[...opsi].map(String)};
}
const soalBaca = (level, n) => acak(BACA[level]).slice(0,n).map(q => ({...q, mapel:'baca', level}));

function tampil(html){ window.speechSynthesis?.cancel(); app.innerHTML = html; window.scrollTo(0,0); }
function tombol(id, fn){ document.getElementById(id).onclick = fn; }

function daftar(){
  tampil(`<div class="maskot">🦉</div><h1>Lancar Bareng</h1>
  <div class="kartu"><p>Halo! Siapa nama kamu?</p><input id="nama" maxlength="20" placeholder="Nama panggilan">
  <p>Kelas berapa?</p>${[1,2,3].map(k=>`<button class="polos" data-k="${k}">Kelas ${k} SD</button>`).join('')}</div>`);
  app.querySelectorAll('[data-k]').forEach(b => b.onclick = () => {
    const nama = document.getElementById('nama').value.trim() || 'Teman';
    data = {nama, kelas:+b.dataset.k, level:{baca:+b.dataset.k, hitung:+b.dataset.k}, bintang:0, riwayat:[], tes:false};
    simpan(); beranda();
  });
}

function beranda(){
  const hari = new Set(data.riwayat.filter(r=>r.selesai).map(r=>r.tgl));
  let runtun = 0, i = hari.has(tanggal()) ? 0 : 1;
  while(hari.has(mundur(i++))) runtun++;
  const koleksi = HEWAN.slice(0, Math.floor(data.bintang/10)).join(' ') || '🥚';
  tampil(`<div class="maskot">🦉</div><h1>Halo, ${aman(data.nama)}!</h1>
  <div class="kartu baris"><b>⭐ ${data.bintang} bintang</b><b>🔥 ${runtun} hari</b></div>
  ${data.tes ? `<button class="kuning" id="mulai">🚀 Petualangan Hari Ini</button>
    <button id="baca">📖 Pulau Membaca</button><button id="hitung">🔢 Pulau Berhitung</button>`
   : `<div class="kartu">Ayo main tebak-tebakan dulu supaya Owi tahu mulai dari mana.</div><button class="kuning" id="tes">🎯 Mulai Tes Awal</button>`}
  <div class="kartu"><h2>Teman Koleksimu</h2><div class="gambar">${koleksi}</div><p class="pesan">1 teman baru tiap 10 bintang</p></div>
  <button class="polos" id="ortu">👨‍👩‍👧 Untuk Orang Tua</button>`);
  if(data.tes){
    tombol('mulai', () => mulai([...soalBaca(data.level.baca,5), ...Array.from({length:5},()=>soalHitung(data.level.hitung))]));
    tombol('baca', () => mulai(soalBaca(data.level.baca,6)));
    tombol('hitung', () => mulai(Array.from({length:6},()=>soalHitung(data.level.hitung))));
  } else tombol('tes', tesAwal);
  tombol('ortu', gerbang);
}

// Tes awal: 3 soal baca + 3 soal hitung pada level sesuai kelas.
function tesAwal(){
  const k = data.kelas;
  mulai([...soalBaca(k,3), ...Array.from({length:3},()=>soalHitung(k))], true);
}
function mulai(soal, tes=false){ sesi = {soal, i:0, tes, benar:{baca:0,hitung:0}}; tanyakan(); }

function tanyakan(){
  const q = sesi.soal[sesi.i];
  let pertama = true, urut = [];
  tampil(`<div class="baris"><button class="polos" id="keluar" style="width:auto">✖</button><button class="polos" id="suara" style="width:auto">🔊 Dengar</button></div>
  <div class="bar"><i style="width:${sesi.i/sesi.soal.length*100}%"></i></div>
  <div class="kartu"><div class="gambar">${q.gambar}</div><h2>${q.tanya}</h2>${q.tipe==='susun'?'<div class="susun" id="susun"></div>':''}</div>
  <div class="pilihan" id="opsi"></div><p class="pesan" id="pesan" aria-live="polite"></p><div id="lanjut"></div>`);
  tombol('keluar', beranda);
  tombol('suara', () => bicara(q.tanya));
  const opsi = document.getElementById('opsi'), pesan = document.getElementById('pesan');

  function nilai(ok){
    if(!sesi.tes) pesan.className = 'pesan ' + (ok?'benar':'salah');
    if(pertama){
      pertama = false;
      data.riwayat.push({tgl:tanggal(), mapel:q.mapel, ok});
      if(ok){ sesi.benar[q.mapel]++; data.bintang++; }
      simpan();
    }
    if(ok || sesi.tes){
      opsi.querySelectorAll('button').forEach(b => b.disabled = true);
      pesan.textContent = sesi.tes ? 'Sip, jawaban tersimpan!' : '🎉 Hebat, benar!';
      document.getElementById('lanjut').innerHTML = '<button class="kuning" id="next">Lanjut ➡</button>';
      tombol('next', () => ++sesi.i < sesi.soal.length ? tanyakan() : selesai());
    } else pesan.textContent = '💪 Hampir! Coba lagi, ya.';
  }

  const buat = (teks, fn) => { const b = document.createElement('button'); b.textContent = teks; b.onclick = () => fn(b); opsi.appendChild(b); };
  if(q.tipe === 'pilih'){
    acak(q.opsi).forEach(o => buat(o, b => { const ok = o === q.jawab; if(!ok) b.disabled = true; nilai(ok); }));
  } else {
    let potongan = acak(q.bagian);
    if(potongan.join() === q.bagian.join()) potongan.reverse();
    const pemisah = q.tanya.includes('suku') ? '' : ' ';
    potongan.forEach(p => buat(p, b => {
      b.disabled = true; urut.push(p);
      document.getElementById('susun').textContent = urut.join(pemisah);
      if(urut.length < q.bagian.length){ pesan.textContent = ''; return; }
      const ok = urut.join('|') === q.bagian.join('|');
      nilai(ok);
      if(!ok && !sesi.tes){ urut = []; setTimeout(() => { opsi.querySelectorAll('button').forEach(x => x.disabled = false); const s = document.getElementById('susun'); if(s) s.textContent = ''; }, 900); }
    }));
  }
}

function selesai(){
  const total = sesi.benar.baca + sesi.benar.hitung;
  if(sesi.tes){
    // Kurang dari 2 benar dari 3 soal: mulai satu level di bawah kelas.
    for(const m of ['baca','hitung']) data.level[m] = sesi.benar[m] >= 2 ? data.kelas : Math.max(1, data.kelas-1);
    data.tes = true;
  } else data.riwayat.push({tgl:tanggal(), selesai:true});
  simpan();
  tampil(`<div class="maskot">🏆</div><h1>Keren, ${aman(data.nama)}!</h1>
  <div class="kartu"><p class="pesan">${total} dari ${sesi.soal.length} benar pada percobaan pertama</p><div class="gambar">${'⭐'.repeat(total)}</div></div>
  <button class="kuning" id="pulang">🏠 Kembali</button>`);
  tombol('pulang', beranda);
}

// Gerbang sederhana agar anak tidak asal masuk (bukan pengaman data).
function gerbang(){
  const a = angka(6,9), b = angka(6,9);
  tampil(`<h2>Khusus Orang Tua</h2><div class="kartu"><p>Berapa ${a} × ${b}?</p><input id="j" inputmode="numeric"><button id="ok">Masuk</button><p class="pesan salah" id="p"></p></div><button class="polos" id="pulang">Kembali</button>`);
  tombol('ok', () => +document.getElementById('j').value === a*b ? laporan() : document.getElementById('p').textContent = 'Jawaban belum tepat.');
  tombol('pulang', beranda);
}

function laporan(){
  const batas = mundur(6);
  const baru = data.riwayat.filter(r => r.tgl >= batas);
  const blok = (m, judul) => {
    const x = baru.filter(r => r.mapel === m), benar = x.filter(r=>r.ok).length;
    const p = x.length ? Math.round(benar/x.length*100) : 0;
    const saran = !x.length ? 'Belum ada latihan minggu ini.' : p < 60 ? 'Perlu didampingi. Ulangi pelan-pelan.' : p < 85 ? 'Berkembang baik. Teruskan latihan.' : 'Sudah lancar. Boleh coba level berikutnya.';
    return `<div class="kartu"><h2>${judul} (level ${data.level[m]})</h2><div class="bar" style="background:#eee"><i style="width:${p}%"></i></div>
    <p>${x.length ? `${benar} dari ${x.length} benar (${p}%)` : ''}</p><p><b>${saran}</b></p><p>💡 ${PANDUAN[m]}</p>
    <label>Level: <select data-m="${m}">${[1,2,3].map(l=>`<option ${l===data.level[m]?'selected':''}>${l}</option>`).join('')}</select></label></div>`;
  };
  tampil(`<h1>Laporan 7 Hari</h1>${blok('baca','📖 Membaca')}${blok('hitung','🔢 Berhitung')}
  <button class="kuning" id="pulang">Kembali</button><button class="polos" id="hapus">Hapus semua data</button>`);
  app.querySelectorAll('select').forEach(s => s.onchange = () => { data.level[s.dataset.m] = +s.value; simpan(); laporan(); });
  tombol('pulang', beranda);
  tombol('hapus', () => { if(confirm('Hapus semua data anak?')){ try{localStorage.removeItem(KUNCI)}catch{} data=null; daftar(); } });
}

data ? beranda() : daftar();
