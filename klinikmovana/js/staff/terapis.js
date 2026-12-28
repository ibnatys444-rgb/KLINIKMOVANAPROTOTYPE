const versiTerapiAwal = {versi:1,tanggal:'2026-11-02',jumlahSesi:8,target:'Nyeri turun dari skala 6 ke 2',alasan:''};
const versiTerapiAktif = p => p.riwayatRencana?.[p.riwayatRencana.length-1] || versiTerapiAwal;

Object.assign(pages, {
  /* --- Terapis --- */
  penilaian: () => { const s = penilaian.filter(p=>p.sudah).length; return T('penilaian','Penilaian Awal', `
    <div class="grid2">${search('Cari nama pasien...')}<div class="field"><input type="date" value="2026-11-21"></div></div>
    ${chips([['Semua (18)',''],['Belum Dinilai (12)','Belum Dinilai'],['Sudah Dinilai (6)','Sudah Dinilai']])}
    ${table(['No.','Nama Pasien','Tujuan Kunjungan','Jadwal Terapi','Status','Aksi'], penilaian.map((p,i)=>`<tr><td>${i+1}</td><td>${p.nama}</td><td>${p.tujuan}</td><td>${p.jam}</td>
      <td>${p.sudah?badge('Sudah Dinilai','done'):badge('Belum Dinilai')}</td><td>${btn(p.sudah?'Lihat Penilaian':'Catat Penilaian','nilai','sm',i)}</td></tr>`), '126 pasien')}`,
    {sub:'Pilih pasien yang akan dilakukan penilaian awal.'}); },

  nilai: () => { const p = pilih.penilaian, h = p.hasil || {}; return T('penilaian','Penilaian Awal', `<div class="with-side"><form id="fNilai">
    <div class="card tint"><b>👤 ${p.nama}</b><p class="muted">Tujuan Kunjungan: ${p.tujuan}</p></div>
    ${card('', field('Area Keluhan *','area','text',h.area,'required placeholder="Tuliskan area keluhan pasien..."'))}
    ${card('', `<label class="req">Kondisi nyeri saat ini (0–10)</label>${slider(h.nyeri ?? 2)}`)}
    ${card('', field('Keterbatasan Aktivitas *','batas','text',h.batas,'required placeholder="Tuliskan aktivitas yang terbatas..."'))}
    ${card('', field('Catatan Hasil Pemeriksaan','periksa','text',h.periksa,'placeholder="Tuliskan hasil pemeriksaan awal..."'))}
    ${card('', `<label class="req">Kebutuhan Terapi</label>${['Perlu program terapi (beberapa sesi)','Cukup 1 kali kunjungan'].map(o=>`<label class="option"><input type="radio" name="butuh" value="${o}" required ${h.butuh===o?'checked':''}>${o}</label>`).join('')}`)}
    <div class="actions"><button class="btn primary">Simpan Penilaian</button></div></form>
    <div class="card tint"><h3>ⓘ Panduan Penilaian Awal</h3><p><b>Skala Nyeri (0 – 10)</b><br>0 = Tidak nyeri<br>10 = Sangat nyeri</p><hr style="margin:12px 0;border-color:var(--line)">
    <p><b>Kebutuhan Terapi</b><br>Perlu program terapi: jika pasien memerlukan beberapa sesi.<br><br>Cukup 1 kali kunjungan: jika selesai dalam satu sesi.</p></div></div>`, {back:'penilaian'}); },

  program: () => T('program','Program', [
    ['<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 4h6M9 3h6v3H9zM7 5H5v16h14V5h-2M8 11h8M8 15h5"/><path d="M15 17l2 2 4-4"/></svg>','Rencana Terapi','Buat rencana program terapi baru berdasarkan hasil penilaian awal pasien.','rencana'],
    ['<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="4" width="16" height="17" rx="2"/><path d="M8 9l1.5 1.5L12 8M14 10h3M8 15l1.5 1.5L12 14M14 16h3"/></svg>','Evaluasi dan Penyesuaian Program','Tinjau program terapi pasien dan sesuaikan target atau jumlah sesi.','evaluasi'],
    ['<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 21V4m1 1h11l-2 4 2 4H7"/></svg>','Tutup Program','Akhiri program terapi pasien dengan status selesai atau dihentikan.','tutup']
  ].map(([ic,t,d,to])=>`<div class="card menu"><div class="row"><span class="icon" style="margin:0">${ic}</span><div><h2>${t}</h2><p class="muted">${d}</p></div></div>${link('Pilih ›',to,'primary')}</div>`).join(''), {className:'program-page'}),

  rencana: () => { const n = rencana.filter(r=>r.ada).length; return T('program','Rencana Terapi', `
    <div class="grid2">${search('Cari nama pasien...')}<div class="field"><input type="date" value="2026-11-21"></div></div>
    ${chips([['Semua (18)',''],['Perlu Rencana (12)','Perlu Rencana'],['Sudah Ada Rencana (6)','Berlangsung']])}
    ${table(['No.','Nama Lengkap','Tujuan Kunjungan','Tanggal Penilaian Awal','Status Rencana','Aksi'], rencana.map((r,i)=>`<tr><td>${i+1}</td><td>${r.nama}</td><td>${r.tujuan}</td><td>${r.tgl}</td>
      <td>${badge(r.ada?'Berlangsung':'Perlu Rencana')}</td><td>${btn(r.ada?'Lihat Rencana':'Buat Rencana','buatRencana','sm',i)}</td></tr>`), '18 pasien')}`,
    {back:'program', sub:'Kelola rencana terapi berdasarkan hasil penilaian awal pasien.'}); },

  buatRencana: () => { const r = pilih.rencana; return T('program','Buat Rencana Terapi', `
    ${card('Informasi Pasien', cols([['Nama Lengkap',r.nama],['Tujuan Kunjungan',r.tujuan],['Terapis','Dewi'],['Tanggal Penilaian',r.tgl]]),'tint')}
    ${card('Hasil Penilaian Awal', info([['Area keluhan','Punggung bawah (area lumbal)'],['Skala nyeri (0-10)','2/10 (Ringan)'],['Keterbatasan aktivitas','Kesulitan membungkuk dan duduk terlalu lama'],['Hasil pemeriksaan','Nyeri tekan pada area lumbal, rentang gerak terbatas'],['Kebutuhan terapi','Perlu program terapi (beberapa sesi).']]))}
    <form id="fRencana"><div class="card"><div class="grid2">
    ${field('Tujuan Terapi *','tujuan','area','Mengurangi nyeri lumbal hingga skala ≤ 1 dan meningkatkan fleksibilitas','required')}
    ${field('Jumlah Sesi Direncanakan *','sesi','number',6,'required min="1"')}
    ${select('Frekuensi Terapi *','frek',['1x per minggu','2x per minggu','3x per minggu'],'Pilih frekuensi')}
    ${field('Target Evaluasi Setelah Sejumlah Sesi *','target','area','Pasien mampu membungkuk tanpa nyeri tajam dan duduk selama 45 menit secara nyaman setelah 6 sesi.','required')}</div>
    <label class="req">Jenis Intervensi Terapi</label><div class="grid2">${['Terapi Manual','Elektroterapi','Terapi Latihan','Edukasi Postur','Terapi Panas / Dingin','Lainnya'].map((o,i)=>`<label class="option"><input type="checkbox" name="jenis" value="${o}" ${i===0||i===2?'checked':''}>${o}</label>`).join('')}</div>
    ${field('Catatan Rencana (Opsional)','cat','area','Fokus stabilisasi otot inti dan edukasi postur duduk selama bekerja.')}</div>
    <div class="row between"><span class="muted">Catatan: Rencana terapi ini akan menjadi 'Sedang Berjalan' setelah disimpan.</span><div class="row">${link('Batal','rencana')}<button class="btn primary">Simpan Rencana Terapi</button></div></div></form>`,
    {back:'rencana', sub:'Susun rencana terapi berdasarkan hasil penilaian awal pasien.'}); },

  evaluasi: () => T('program','Evaluasi Rencana Terapi', `<h3 class="mb">Pilih pasien</h3>
    ${table(['Pasien','Program','Sesi'], program.map((p,i)=>`<tr class="click" data-act="eval" data-arg="${i}"><td>${p.nama}</td><td>${p.prog}</td><td>${({'Andi Pratama':'4 dari 8','Bima Saputra':'7 dari 10'})[p.nama]||p.sesi}</td></tr>`), '126 pasien')}
    <p class="muted">Pilih pasien untuk melihat ringkasan progress seluruh sesi.</p>`, {back:'program'}),

  ringkasan: () => { const p = pilih.program, versi = versiTerapiAktif(p), selesai = 4, sisa = Math.max(0, versi.jumlahSesi - selesai); return T('program','Ringkasan Progress dan Penyesuaian Rencana', `
    ${card('Data Pasien', `<div class="grid2">${info([['Pasien',p.nama],['Sesi',selesai+' dari '+versi.jumlahSesi]])}${info([['Program',p.prog]])}</div>`)}
    <div class="grid2"><div>${card('Rencana Terapi', `${cols([['Target',versi.target],['Jumlah Sesi',versi.jumlahSesi+' sesi']])}<div class="row between" style="margin-top:14px"><b>${selesai} dari ${versi.jumlahSesi} sesi selesai</b><span>${sisa} sesi tersisa</span></div><div class="progress">${[...Array(versi.jumlahSesi).keys()].map(i=>`<i class="${i<selesai?'on':''}"></i>`).join('')}</div>`)}
    ${card('Riwayat Sesi', table(['Sesi','Tanggal','Skala Nyeri (sebelum → sesudah)'], [['2','6 → 5'],['5','5 → 5'],['9','5 → 4'],['12','4 → 4']].map(([d,n],i)=>`<tr><td>${i+1}</td><td>${d} Nov 2026</td><td>${n}</td></tr>`)))}</div>
    <form id="fSesuaikan"><h3 class="mb">Sesuaikan Rencana</h3><label>Jumlah sesi baru</label><div class="row mb">${btn('−','step','',-1)}<input type="number" name="sesi" id="sesiBaru" value="${versi.jumlahSesi}" min="4" required style="width:90px;text-align:center">${btn('+','step','',1)}</div>
    ${field('Target baru','target','text','','required placeholder="Contoh: Nyeri berkurang hingga skala 2"')}${field('Tanggal perubahan','tanggal','date','','required')}<small class="muted field-hint">Contoh: tanggal saat rencana diperbarui.</small>${field('Alasan perubahan','alasan','area','','required placeholder="Contoh: Target belum tercapai karena pasien masih merasakan nyeri."')}
    <p class="muted">Perubahan disimpan sebagai versi baru. Versi lama tetap tersimpan.</p><div class="actions">${link('Batal','evaluasi')}<button class="btn primary">Simpan perubahan</button></div></form></div>`, {back:'evaluasi'}); },

  versi: () => {
    const p = pilih.program, daftar = p.riwayatRencana || [versiTerapiAwal], aktif = daftar[daftar.length-1];
    const sebelumnya = daftar[daftar.length-2] || aktif;
    const riwayat = daftar.slice(0,-1);
    return T('program','Rencana Terapi Diperbarui', `
      ${card(`Rencana Aktif · Versi ${aktif.versi}`, `<div class="versi-active-grid">
        <div><small>Pasien</small><span>${esc(p.nama)}</span></div>
        <div><small>Jumlah Sesi</small><span>${sebelumnya.jumlahSesi} → ${aktif.jumlahSesi} sesi</span></div>
        <div><small>Target</small><span>${esc(aktif.target)}</span></div>
        <div><small>Status</small>${badge('Aktif')}</div>
        <div><small>Tanggal perubahan</small><b>${tgl(aktif.tanggal)}</b></div>
        <div><small>Alasan perubahan</small><b>${esc(aktif.alasan || 'Rencana awal')}</b></div>
      </div>`,'tint')}
      ${card('Riwayat Versi', table(['Versi','Tanggal','Jumlah Sesi','Alasan Perubahan','Status','Aksi'], riwayat.length
        ? riwayat.map((v,i)=>`<tr><td>Versi ${v.versi}</td><td>${tgl(v.tanggal)}</td><td>${v.jumlahSesi}</td><td>${esc(v.alasan || 'Rencana awal')}</td><td>${badge('Arsip')}</td><td>${btn('Lihat detail','lihatVersi','sm',i)}</td></tr>`)
        : ['<tr><td colspan="6" class="muted">Belum ada versi sebelumnya.</td></tr>']))}`, {back:'ringkasan',className:'versi-page'});
  },
  versiDetail: () => {
    const p = pilih.program, v = p.riwayatRencana[pilih.versiDetail];
    const tanggalDibuat = new Date(v.tanggal+'T00:00').toLocaleDateString('id-ID',{day:'numeric',month:'long',year:'numeric'});
    const namaProgram = p.prog.replace(/^Rehabilitasi\s+/i,'');
    return T('program',`Detail Versi ${v.versi}`, card(`Rencana Terapi ${namaProgram} · Versi ${v.versi}`, `<div class="versi-detail-grid">
      <div><small>Tanggal Dibuat</small><span>${tanggalDibuat}</span></div>
      <div><small>Jumlah Sesi</small><span>${v.jumlahSesi} sesi</span></div>
      <div><small>Target</small><span>${esc(v.target)}</span></div>
      <div><small>Status</small>${badge('Arsip')}</div>
    </div>`), {back:'versi',className:'versi-page'});
  },

  tutup: () => T('program','Tutup Program', `<h3 class="mb">Pilih pasien</h3>
    ${table(['Pasien','Program','Sesi','Status'], program.map((p,i)=>`<tr class="click" data-act="pilihTutup" data-arg="${i}"><td>${p.nama}</td><td>${p.prog}</td><td>${p.sesi}</td><td>${badge(p.status, p.status==='Dihentikan'?'stop':p.status==='Selesai'?'done':'')}</td></tr>`), '126 pasien')}
    <p class="muted">Pilih pasien untuk menutup program.</p>`, {back:'program'}),

  formTutup: () => { const p = pilih.program; return T('program','Tutup Program', `
    ${card('Data Pasien', `<div class="grid2">${info([['Pasien',p.nama],['Sesi',p.sesi+' sesi']])}${info([['Program',p.prog],['Status Program',badge(p.status)]])}</div>`)}
    <form id="fTutup">${card('', field('Pencapaian target','capai','text','','required placeholder="Target tercapai: nyeri berkurang dari skala 6 menjadi 2"')+field('Kondisi akhir pasien','kondisi','text','','required placeholder="Pergerakan lutut membaik"')+field('Catatan lanjutan','lanjut','area','','required placeholder="Latihan mandiri di rumah"'))}
    ${card('', `<label>Status penutupan</label><div class="close-status-options" role="radiogroup" aria-label="Status penutupan">${['Selesai','Dihentikan'].map((s,i)=>`<label class="close-status-option"><input type="radio" name="status" value="${s}" ${i?'':'checked'}>${s}</label>`).join('')}</div>
    <div id="alasanPenutupan" class="field" hidden><label for="alasanTutup">Keterangan Alasan</label><input id="alasanTutup" type="text" name="alasan" disabled placeholder="Tuliskan alasan program dihentikan"></div>`)}
    <div class="actions">${link('Batal','tutup')}<button class="btn primary">Simpan Status</button></div></form>`, {back:'tutup'}); },

  ditutup: () => { const t = pilih.tutup; return T('program','Program Ditutup', `
    ${card('Program Tertutup', cols([['Pasien',t.nama],['Pencapaian Target',t.capai],['Kondisi Akhir',t.kondisi],['Catatan Lanjutan',t.lanjut], ...(t.status==='Dihentikan'?[['Keterangan Alasan',t.alasan]]:[])]))}
    <div class="note">🔒 &nbsp;Sesi baru tidak dapat ditambahkan karena program sudah ditutup.</div>
    ${card('Status Program', `${badge(t.status, t.status==='Dihentikan'?'stop':'done')}<p style="margin-top:20px">Ditutup pada 16 November 2026</p>`)}`, {back:'tutup'}); },

  catatan: () => T('catatan','Catatan Sesi', `${search('Cari nama lengkap pasien...')}
    <div class="row mb"><select style="width:auto"><option>Semua Tanggal</option></select><select style="width:auto"><option>Semua Program Terapi</option></select></div>${chips([['Semua (58)',''],['Berlangsung (42)','Berlangsung'],['Selesai (12)','Selesai'],['Belum Mulai (4)','Belum ada sesi']])}
    ${table(['No.','Nama Lengkap Pasien','Program Terapi','Progress Sesi','Jadwal / Tanggal Terakhir','Aksi'], catatan.map(([n,p,a,b,t],i)=>`<tr data-status="${t?'Berlangsung':''}"><td>${i+1}.</td><td>${n}</td><td>${p}</td><td>${a} / ${b} Sesi</td><td>${t||'<span class="muted">Belum ada sesi</span>'}</td><td>${link('Lihat Progress','progress','sm')} ${link('Catat Sesi','catat','primary sm')}</td></tr>`), '58 pasien')}`,
    {sub:'Catat dan pantau sesi terapi pasien berdasarkan program terapi aktif.'}),

  progress: () => T('catatan','Lihat Progress Sesi', `
    ${card('👤 Sari Wulandari', `<div class="grid2">${info([['Tujuan Kunjungan','Nyeri punggung bawah'],['Jumlah Sesi','10 Sesi']])}${info([['Program Terapi','Terapi Nyeri Punggung Bawah'],['Progress Sesi','3 / 10 Sesi (30%)']])}</div>`,'tint')}
    <div class="with-side">${card('Perkembangan Skala Nyeri', `<svg viewBox="0 0 400 150" width="100%" role="img" aria-label="Grafik skala nyeri 3 sesi">
      <g stroke="#d3dcda">${[20,44,68,92,116].map(y=>`<path d="M30 ${y}H390"/>`).join('')}</g>
      <g font-size="10" fill="#6b7673">${[10,8,6,4,0].map((v,i)=>`<text x="8" y="${24+i*24}">${v}</text>`).join('')}${['Sesi 1','Sesi 2','Sesi 3'].map((s,i)=>`<text x="${55+i*140}" y="140">${s}</text>`).join('')}</g>
      <polyline points="70,56 210,68 350,80" fill="none" stroke="#0f6e61" stroke-width="2"/><polyline points="70,68 210,80 350,92" fill="none" stroke="#0f6e61" stroke-width="2"/>
      ${[[70,56],[210,68],[350,80]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="5" fill="#0f6e61"/><circle cx="${x}" cy="${y+12}" r="5" fill="#fff" stroke="#0f6e61" stroke-width="2"/>`).join('')}</svg>
      <p class="muted">● Sebelum Terapi &nbsp; ○ Sesudah Terapi</p>`)}
    ${card('Ringkasan Progress','<p class="muted">Dibagikan terapis · 16 November 2026</p><p>Skala nyeri menurun, mobilitas membaik, dan pasien lebih nyaman saat beraktivitas.</p>')}</div>
    <div class="with-side" style="grid-template-columns:200px minmax(0,1fr)">${card('Daftar Sesi (3)', [[3,16],[2,14],[1,12]].map(([s,d],i)=>`<button class="chip sesi ${i?'':'on'}" data-act="sesi" data-arg="${s}" style="display:block;width:100%;text-align:left;margin-bottom:8px">Sesi ke-${s}<br><small>${d} Nov 2026</small></button>`).join(''))}
    <div id="detailSesi">${detailSesi(3)}</div></div>`, {back:'catatan', sub:'Riwayat catatan sesi dan perkembangan terapi pasien.'}),

  catat: () => T('catatan','Catat Sesi Terapi', `<div class="with-side"><div>
    ${card('👤 Sari Wulandari', info([['Tujuan Kunjungan','Nyeri punggung bawah'],['Terapis','Rina'],['Program Terapi','Terapi Nyeri Punggung Bawah'],['Jumlah Sesi','10 Sesi'],['Progress Sesi','Sesi ke-3 dari 10']]),'tint')}
    <div class="card row between"><b>🕘 Riwayat Sesi Sebelumnya</b>${link('Lihat Sesi Sebelumnya','progress','sm')}</div>
    <form id="fSesi">${card('✎ Catatan Sesi Terapi', `<div class="grid2">${field('Tanggal Sesi *','tanggal','date','2026-11-18','required')}${field('Tindakan yang Dilakukan *','tindakan','text','Lanjutan terapi manual dan latihan fungsional.','required')}</div>
      <div class="grid2"><div class="card tint"><b>Laporan Pra-Sesi</b> ${badge('Diisi pasien')}<p>Skala nyeri sebelum terapi: <b>6/10</b></p><p class="muted">Pinggang terasa nyeri ketika duduk terlalu lama dan saat membungkuk.</p></div>
      <div class="card"><label class="req">Skala nyeri sesudah terapi</label>${slider(4)}</div></div>
      <p class="muted">Dibagikan terapis · 19 November 2026</p>${field('Ringkasan progress','ringkas','area','Nyeri lutut berkurang dan berjalan lebih nyaman. Lanjutkan latihan sesuai instruksi.')}
      <div class="row between mb"><b>⌂ Latihan Rumah</b>${btn('+ Tambah Latihan','latihanBaru','sm')}</div><div id="daftarLatihan">${listLatihan(true)}</div>`)}
    <div class="actions">${link('Batal','catatan')}<button class="btn primary">Simpan Catatan Sesi</button></div></form></div>
    <div>${card('ⓘ Panduan Skala Nyeri (0–10)','<p>0 = Tidak nyeri<br>10 = Sangat nyeri</p>','tint')}${card('Ringkasan Catatan Sesi', info([['Pasien','Sari Wulandari'],['Tanggal Sesi','18 Nov 2026'],['Tindakan','Lanjutan terapi manual'],['Nyeri Sebelum','6/10'],['Nyeri Sesudah','<span id="sesudah">4</span>/10']]))}</div></div>`, {back:'catatan'})
});
