Object.assign(pages, {
  /* --- Resepsionis --- */
  janji: () => R('janji','Janji Terapi', `
    <div class="chips"><button class="chip on" data-filter="">Semua tanggal</button><button class="chip" data-filter="20 Nov 2026">Hari ini</button>
    <input type="date" id="filterTgl" style="width:180px"></div>${search('Ketik nama atau nomor telepon')}
    ${table(['No.','Nama','Telepon','Tanggal dan jam','Terapis','Aksi'], jadwal.map((j,i)=>`<tr><td>${i+1}</td><td>${esc(j.nama)}</td><td>${esc(j.telp)}</td>
      <td>${j.waktu?esc(j.waktu):'<span class="muted">Belum ada</span>'}</td><td>${esc(j.terapis)||'—'}</td>
      <td>${j.waktu?btn('Jadwal ulang','ulang','soft sm',i)+' '+btn('Batal','batal','pink sm',i):'—'}</td></tr>`), '58 pasien')}`,
    {extra: link('+ Buat janji','buat','primary')}),

  buat: () => R('janji','Buat Janji Terapi', `<form id="fBuat" class="with-side"><div>
    ${card('Pasien', `<div class="seg">${btn('Pasien terdaftar','tipe','primary','lama')}${btn('Pasien baru','tipe','','baru')}</div>
      <fieldset id="lama" style="border:0">${field('Cari pasien *','cari','search','','list="daftar" required placeholder="Ketik nama atau nomor telepon"')}
      <datalist id="daftar">${pasien.map(p=>`<option value="${p[0]}">${p[1]}</option>`).join('')}</datalist></fieldset>
      <fieldset id="baru" style="border:0" hidden disabled><div class="grid2">
      ${field('Nama lengkap','nama','text','','required placeholder="Masukkan nama lengkap"')}${select('Jenis kelamin','jk',['Laki-laki','Perempuan'],'Pilih jenis kelamin')}
      ${field('Tanggal lahir','lahir','date','','required')}${field('Nomor telepon','telp','tel','','required placeholder="Masukkan nomor telepon"')}</div></fieldset>`)}
    <fieldset id="darurat" style="border:0" hidden disabled>${card('Kontak Darurat', `<div class="grid2">${field('Nama kontak darurat','dnama','text','','required placeholder="Masukkan nama"')}${field('Telepon kontak darurat','dtelp','tel','','required placeholder="Masukkan nomor"')}</div>`)}</fieldset>
    ${card('Detail Janji', `<div class="grid2">${field('Tanggal','tanggal','date','','required')}${select('Terapis','terapis',['Rani','Dewi','Arif'],'Pilih terapis')}
      ${select('Ruangan','ruang',['Ruang Terapi 1','Ruang Terapi 2','Ruang Terapi 3'],'Pilih ruangan')}
      <div class="field"><label>Slot jadwal</label><div id="slots" class="row"><span class="muted">Belum tersedia</span></div></div></div>
      <p class="muted mb">Pilih tanggal dan terapis untuk melihat slot yang tersedia.</p>${field('Tujuan kunjungan (opsional)','tujuan','text','','placeholder="Tambahkan tujuan kunjungan"')}`)}
    </div><div>${card('Ringkasan Janji','<div id="ringkas"></div>','tint')}
      <button class="btn primary" id="konfirmasi" style="width:100%" disabled>Konfirmasi Janji</button>
      <p class="muted" id="hint" style="font-size:12px;margin:8px 0">Lengkapi kolom wajib untuk melanjutkan.</p>
      <a class="btn" href="#janji" style="width:100%;text-align:center">Batal</a></div></form>`, {back:'janji', sub:'Semua kolom wajib diisi, kecuali yang bertanda "opsional".'}),

  ulang: () => R('janji','Jadwal Ulang', `${jadwalSaatIni()}<form id="fUlang">
    ${card('Pilih Slot Jadwal Baru', `<div class="form-row"><label>Tanggal</label><input type="date" name="tanggal" value="" required></div>
      <div class="form-row"><label>Pilih Jam</label><div class="row slots">${slotButtons(pilih.jamBaru)}</div></div>
      <div class="note ok slim">ⓘ &nbsp; Slot tersedia</div>`)}
    ${card('Alasan Jadwal Ulang', field('','alasan','area','','required placeholder="Contoh: Pasien meminta perubahan jadwal"'))}
    <div class="actions">${link('Batal','janji')}<button class="btn primary">Simpan Perubahan</button></div></form>`, {back:'janji'}),

  diperbarui: () => R('janji','Jadwal Diperbarui', `<div class="note ok">Perubahan tersimpan. Alasan sudah dicatat.</div>
    ${card('Riwayat Perubahan', table(['Waktu','Tindakan','Jadwal Sebelumnya','Jadwal Baru','Alasan'], [`<tr><td>16 Nov 2026, 16.30</td><td>Jadwal ulang</td><td>18 Nov 2026, 10.00–11.00</td><td>${tgl(pilih.tglBaru)}, ${pilih.jamBaru}–${String(parseInt(pilih.jamBaru,10)+1).padStart(2,'0')}.00</td><td>${esc(pilih.alasan||'Pasien meminta perubahan jadwal')}</td></tr>`]))}`, {back:'janji'}),

  batalkan: () => R('janji','Batalkan Jadwal', `<p class="mb">Jadwal yang akan dibatalkan</p>${jadwalSaatIni()}
    <form id="fBatal">${field('Alasan Pembatalan','alasan','area','','required placeholder="Contoh: Pasien berhalangan hadir"')}
    <p class="muted">Alasan dicatat dan tersimpan di riwayat perubahan.</p>
    <div class="actions">${link('Batal','janji')}<button class="btn primary">Simpan Perubahan</button></div></form>`, {back:'janji'}),

  dibatalkan: () => R('janji','Jadwal Dibatalkan', `<div class="note">Pembatalan tersimpan. Alasan sudah dicatat.</div>
    ${card('Riwayat Perubahan', table(['Waktu','Tindakan','Jadwal yang Dibatalkan','Alasan'], [`<tr><td>16 Nov 2026, 16.30</td><td>Batalkan</td><td>18 Nov 2026, 10.00–11.00</td><td>${esc(pilih.alasan||'Pasien berhalangan hadir')}</td></tr>`]))}`, {back:'janji'}),

  antrean: () => {
    return R('antrean','Antrean', `<div class="grid2"><div class="field"><label>Tanggal Pelayanan</label><input type="date" value="2026-11-20"></div>${search('Cari nama pasien...')}</div>
    ${chips([['Semua (58)',''],['Menunggu (37)','Menunggu'],['Sedang Berlangsung (8)','Sedang Berlangsung'],['Selesai (10)','Selesai'],['No-show (3)','No-show']])}
    ${table(['No','Nama Lengkap','Jam','Terapis','Ruangan','Status','Aksi'], antrean.map((a,i)=>`<tr><td>${i+1}</td><td>${esc(a.nama)}</td><td>${a.jam}</td><td>${a.terapis}</td><td>${a.ruang}</td>
      <td>${badge(a.status,warnaStatus(a.status))}</td><td>${a.status==='Menunggu'?btn('Check-in ›','checkin','soft sm',i)+' '+btn('✕ No-show ›','noshow','pink sm',i):'–'}</td></tr>`), '').replace('</table>','</table><div class="pager"><span>1–10 dari 58 antrean</span><span>Baris per halaman <button>10</button> &nbsp; Halaman 1 dari 6 <button disabled>‹</button> <button>›</button></span></div>')}`,
    {sub:'Kelola antrean pasien sesuai jadwal terapi.'});
  },

  checkin: () => R('antrean','Check-in Pasien', `<div class="grid2">${dataPasien(pilih.antrean)}${jadwalKartu(pilih.antrean,true)}</div>
    <div class="note">ⓘ Konfirmasi kehadiran pasien untuk memulai layanan.</div>
    <div class="actions">${link('Batal','antrean')}${btn('Check-in','tanyaCheckin','primary')}</div>`, {back:'antrean'}),

  checkinOk: () => R('antrean','Check-in Berhasil', `<div class="card tint hero"><div class="icon">✓</div><h2>Check-in Berhasil</h2><p class="muted">Pasien ${esc(pilih.antrean.nama)} telah melakukan check-in dan masuk ke dalam antrean terapi.</p></div>
    ${card('', `<div class="row" style="gap:48px"><div style="text-align:center"><p class="mb">Nomor Antrean</p><div class="ticket">A-012</div></div>
    ${info([['Nama Lengkap',esc(pilih.antrean.nama)],['Jadwal Terapi','20/11/2026, '+pilih.antrean.jam],['Status Pelayanan',badge('Menunggu')],['Status Kehadiran',badge('Hadir')]])}</div>`)}
    <div class="actions">${link('Kembali ke Antrean','antrean')}</div>`),

  noshow: () => R('antrean','Konfirmasi No-show', `<div class="grid2">${dataPasien(pilih.antrean)}${jadwalKartu(pilih.antrean)}</div>
    ${card('ⓘ Konfirmasi No-show', `<p><b>Apakah kamu yakin ingin menandai pasien ${esc(pilih.antrean.nama)} sebagai tidak hadir (No-show)?</b></p><p class="muted">Status kehadiran akan diubah menjadi Tidak Hadir (No-show) dan disimpan oleh sistem.</p>`)}
    <div class="actions">${link('Batal','antrean')}${btn('Ya, Tandai No-show','tanyaNoshow','danger')}</div>`, {back:'antrean'}),

  noshowOk: () => R('antrean','No-show Berhasil Disimpan', `<div class="card tint hero"><div class="icon red">✓</div><h2>Status Tidak Hadir (No-show) Berhasil Disimpan</h2><p class="muted">Kehadiran pasien telah diperbarui menjadi No-show.</p></div>
    ${card('', info([['Nama Lengkap',esc(pilih.antrean.nama)],['Jadwal Terapi','20/11/2026, '+pilih.antrean.jam],['Terapis',pilih.antrean.terapis],['Ruangan',pilih.antrean.ruang],['Status Kehadiran',badge('No-show','red')]]))}
    <div class="actions">${link('Kembali ke Antrean','antrean')}</div>`),

  pasien: () => R('pasien','Pasien', `${search('Cari nama atau nomor telepon')}
    ${table(['Nama','Nomor Telepon','Kunjungan Terakhir'], pasien.map((p,i)=>`<tr class="click" data-act="profil" data-arg="${i}"><td>${p[0]}</td><td>${p[1]}</td><td>${p[2]}</td></tr>`), '126 pasien')}
    <p class="muted">Pilih satu nama untuk membuka profil dan riwayat kunjungan.</p>`),

  profil: () => { const p = pilih.pasien || pasien[0]; return R('pasien','Data Pasien', `
    ${card('Identitas Pasien', cols([['Nama',p[0]],['Jenis Kelamin','Laki-laki'],['Tanggal Lahir','12 Mei 1998'],['Nomor Telepon',p[1]],['Kontak Darurat','Rina Pratama, 0813-5550-1234']]))}
    ${card('Riwayat Kunjungan', table(['Tanggal','Jam','Terapis','Status Kehadiran'], [['18','10.00–11.00','Menunggu'],['12','10.00–11.00','No-show'],['9','10.00–11.00','Selesai'],['5','09.00–10.00','Selesai'],['2','09.00–10.00','Selesai']].map(([d,j,s])=>`<tr><td>${d} Nov 2026</td><td>${j}</td><td>Rani</td><td>${badge(s,warnaStatus(s))}</td></tr>`)))}
    ${card('Informasi Klinis','<div class="note" style="margin:0">🔒 Hanya dapat diakses oleh terapis.</div>')}`, {back:'pasien'}); }
});
