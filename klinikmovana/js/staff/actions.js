/* ===== Aksi tombol (data-act) ===== */
const actions = {
  tutupModal: closeModal,
  ulang: i => { pilih.jadwal = jadwal[i]; pilih.tglBaru = ''; pilih.jamBaru = ''; pilih.alasan = ''; go('ulang'); },
  batal: i => { pilih.jadwal = jadwal[i]; pilih.alasan = ''; go('batalkan'); },
  checkin: i => { pilih.antrean = antrean[i]; go('checkin'); },
  noshow: i => { pilih.antrean = antrean[i]; go('noshow'); },
  profil: i => { pilih.pasien = pasien[i]; go('profil'); },
  nilai: i => { pilih.penilaian = penilaian[i]; go('nilai'); },
  buatRencana: i => { pilih.rencana = rencana[i]; go('buatRencana'); },
  eval: i => { pilih.program = program[i]; go('ringkasan'); },
  lihatVersi: i => { pilih.versiDetail = +i; go('versiDetail'); },
  pilihTutup: i => { pilih.program = program[i]; go('formTutup'); },
  step: n => { const el = $('#sesiBaru'); el.value = Math.max(+el.min || 1, +el.value + +n); },
  tanyaCheckin: () => confirmBox('?','Konfirmasi Check-in',`Apakah pasien ${esc(pilih.antrean.nama)} sudah hadir dan akan dilakukan check-in?`, btn('Batal','tutupModal')+btn('Ya, Check-in','yaCheckin','primary')),
  yaCheckin: () => { pilih.antrean.status = 'Menunggu'; go('checkinOk'); },
  tanyaNoshow: () => confirmBox('⚠','Konfirmasi No-show',`Apakah pasien ${esc(pilih.antrean.nama)} dinyatakan tidak hadir (No-show)?`, btn('Batal','tutupModal')+btn('Ya, No-show','yaNoshow','danger'),'red'),
  yaNoshow: () => { pilih.antrean.status = 'No-show'; go('noshowOk'); },
  slot: (j, el) => {
    el.parentElement.querySelectorAll('.slot').forEach(b => b.classList.toggle('primary', b === el));
    pilih.jamBaru = j;
    if ($('#fBuat')) updateRingkasan();
  },
  tipe: (t, el) => {
    el.parentElement.querySelectorAll('.btn').forEach(b => b.classList.toggle('primary', b === el));
    const baru = t === 'baru';
    for (const [id,on] of [['lama',!baru],['baru',baru],['darurat',baru]]) { $('#'+id).hidden = !on; $('#'+id).disabled = !on; }
    updateRingkasan();
  },
  sesi: (s, el) => { document.querySelectorAll('.sesi').forEach(b => b.classList.toggle('on', b === el)); $('#detailSesi').innerHTML = detailSesi(s); },
  latihanBaru: i => {
    const l = latihan[i] || {nama:'Angkat Tumit Berdiri',desk:'Berdiri tegak sambil berpegangan pada kursi, angkat kedua tumit secara perlahan, kemudian turunkan kembali.',rep:'10 repetisi',set:'2 set',frek:'2x/hari'};
    const sel = (lbl,n,opts,v) => `<div class="field"><label>${lbl}</label><select name="${n}">${opts.map(o=>`<option ${o===v?'selected':''}>${o}</option>`).join('')}</select></div>`;
    modal(`<h2 class="mb">${i===''?'Tambah':'Ubah'} Latihan</h2><form id="fLatihan" data-i="${i}">
      ${field('Nama Latihan *','nama','text',l.nama,'required')}${field('Deskripsi / Instruksi *','desk','area',l.desk,'required')}
      <div class="row">${sel('Jumlah Repetisi','rep',['5 repetisi','8 repetisi','10 repetisi','15 repetisi'],l.rep)}${sel('Jumlah Set','set',['1 set','2 set','3 set'],l.set)}${sel('Frekuensi','frek',['1x/hari','2x/hari','3x/hari'],l.frek)}</div>
      <div class="actions">${btn('Batal','tutupModal')}<button class="btn primary">Simpan</button></div></form>`);
  },
  hapusLatihan: i => { latihan.splice(i,1); $('#daftarLatihan').innerHTML = listLatihan(true); },
  selesai: to => go(to)
};

/* ===== Saat form disimpan ===== */
const sukses = (title, text, to) => confirmBox('✓', title, text, btn('Selesai','selesai','primary',to));
const submits = {
  fBuat: d => {
    const nama = d.nama || d.cari;
    jadwal.unshift({nama, telp: d.telp || (pasien.find(p=>p[0]===nama)||[])[1] || '-', waktu:`${tgl(d.tanggal)} · ${pilih.slotBuat}`, terapis:d.terapis});
    sukses('Janji Berhasil Disimpan', `${esc(nama)} · ${tgl(d.tanggal)} · ${pilih.slotBuat}`, 'janji');
  },
  fUlang: d => { pilih.tglBaru = d.tanggal; pilih.alasan = d.alasan; pilih.jadwal.waktu = `${tgl(d.tanggal)} · ${pilih.jamBaru}`; go('diperbarui'); },
  fBatal: d => { pilih.alasan = d.alasan; pilih.jadwal.waktu = ''; pilih.jadwal.terapis = ''; go('dibatalkan'); },
  fNilai: d => { Object.assign(pilih.penilaian, {sudah:true, hasil:d}); sukses('Penilaian Awal Berhasil Disimpan', `${pilih.penilaian.nama} · Skala nyeri ${d.nyeri}/10 · ${d.butuh}`, 'penilaian'); },
  fRencana: d => {
    if (!d.jenis) return alert('Pilih minimal satu jenis intervensi terapi.');
    pilih.rencana.ada = true;
    sukses('Rencana Terapi Berhasil Disimpan', `${pilih.rencana.nama} · ${esc(d.sesi)} sesi · ${d.frek}<br>Status program: Sedang Berjalan.`, 'rencana');
  },
  fSesuaikan: d => {
    const p = pilih.program;
    const versiLama = p.riwayatRencana || [{...versiTerapiAwal}];
    p.riwayatRencana = [...versiLama, {
      versi: versiLama[versiLama.length-1].versi + 1,
      tanggal: d.tanggal,
      jumlahSesi: Number(d.sesi),
      target: d.target,
      alasan: d.alasan
    }];
    go('versi');
  },
  fTutup: d => { pilih.program.status = d.status; pilih.tutup = {nama:pilih.program.nama, ...d}; go('ditutup'); },
  fSesi: () => sukses('Catatan Sesi Berhasil Disimpan', 'Sari Wulandari · Sesi ke-3', 'catatan'),
  fLatihan: (d, form) => {
    const i = form.dataset.i;
    if (i === '') latihan.push(d); else latihan[i] = d;
    closeModal(); $('#daftarLatihan').innerHTML = listLatihan(true);
  }
};

/* Ringkasan di halaman Buat Janji */
function updateRingkasan(){
  const f = $('#fBuat'), d = Object.fromEntries(new FormData(f));
  const nama = d.nama ? d.nama+' (Baru)' : d.cari;
  const waktu = d.tanggal && pilih.slotBuat ? `${tgl(d.tanggal)} · ${pilih.slotBuat}` : 'Belum dipilih';
  $('#ringkas').innerHTML = `<small class="muted">Tanggal & jam</small><p class="mb"><b>${waktu}</b></p>
    ${info([['Pasien',esc(nama||'Belum diisi')],['Terapis',d.terapis||'Belum dipilih'],['Ruangan',d.ruang||'Belum dipilih']])}`;
  const ok = f.checkValidity() && !!pilih.slotBuat;
  $('#konfirmasi').disabled = !ok; $('#hint').hidden = ok;
}

/* Pencarian + filter tabel */
function filterTabel(){
  const q = ($('.search')?.value || '').toLowerCase();
  const chip = document.querySelector('.chip[data-filter].on')?.dataset.filter || '';
  const iso = $('#filterTgl')?.value;
  document.querySelectorAll('tbody tr').forEach(tr => {
    const teks = tr.textContent + ' ' + (tr.dataset.status || '');
    tr.hidden = !(teks.toLowerCase().includes(q) && teks.includes(chip) && (!iso || teks.includes(tgl(iso))));
  });
}

/* ===== Event & router ===== */
document.addEventListener('click', e => {
  const chip = e.target.closest('.chip[data-filter]');
  if (chip) {
    document.querySelectorAll('.chip[data-filter]').forEach(c => c.classList.toggle('on', c === chip));
    if ($('#filterTgl')) $('#filterTgl').value = '';
    return filterTabel();
  }
  const el = e.target.closest('[data-act]');
  if (!el) return;
  let act = el.dataset.act;
  if (act === 'slot' && $('#fBuat')) pilih.slotBuat = el.dataset.arg;
  actions[act]?.(el.dataset.arg, el);
});

document.addEventListener('input', e => {
  if (e.target.matches('.search, #filterTgl')) filterTabel();
  if (e.target.name === 'nyeri') {
    $('#nyeriVal').textContent = e.target.value;
    $('#nyeriTxt').textContent = level(e.target.value);
    if ($('#sesudah')) $('#sesudah').textContent = e.target.value;
  }
  if (e.target.closest('#fBuat')) {
    if (['tanggal','terapis'].includes(e.target.name)) {
      const f = $('#fBuat'), siap = f.tanggal.value && f.terapis.value;
      pilih.slotBuat = '';
      $('#slots').innerHTML = siap ? slotButtons() : '<span class="muted">Belum tersedia</span>';
    }
    updateRingkasan();
  }
});

document.addEventListener('change', e => {
  if (!e.target.matches('#fTutup input[name="status"]')) return;
  const alasan = $('#alasanPenutupan');
  const input = alasan.querySelector('input[name="alasan"]');
  const tampilkanAlasan = e.target.value === 'Dihentikan';
  alasan.hidden = !tampilkanAlasan;
  alasan.querySelector('label').classList.toggle('req', tampilkanAlasan);
  input.required = tampilkanAlasan;
  input.disabled = !tampilkanAlasan;
});

document.addEventListener('submit', e => {
  e.preventDefault();
  const fd = new FormData(e.target), d = Object.fromEntries(fd);
  if (d.jenis) d.jenis = fd.getAll('jenis');
  submits[e.target.id]?.(d, e.target);
});

function render(){
  closeModal();
  $('#app').innerHTML = pages[PAGE]();
  document.querySelectorAll('a[href^="#"]').forEach(a => a.setAttribute('href', url(a.getAttribute('href').slice(1))));
  if ($('#fBuat')) { pilih.slotBuat = ''; updateRingkasan(); }
}
muat();
render();
