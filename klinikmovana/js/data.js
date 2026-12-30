const $=s=>document.querySelector(s),KEY='movana3';
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const NAMES=['Sari Wulandari','Andi Pratama','Budi Hartono','Maya Putri','Rizky Saputra','Nina Lestari','Dimas Nugroho','Intan Permata','Fajar Hidayat','Rina Oktavia'];
const HARI=['Minggu','Senin','Selasa','Rabu','Kamis','Jumat','Sabtu'];
const BLN=['Januari','Februari','Maret','April','Mei','Juni','Juli','Agustus','September','Oktober','November','Desember'];
const BLN_S=['Jan','Feb','Mar','Apr','Mei','Jun','Jul','Agu','Sep','Okt','Nov','Des'];
function fmtDateLong(iso){if(!iso)return'-';const d=new Date(iso+'T00:00:00');return isNaN(d)?iso:`${HARI[d.getDay()]}, ${d.getDate()} ${BLN[d.getMonth()]} ${d.getFullYear()}`}
function fmtDateMed(iso){if(!iso)return'-';const d=new Date(iso+'T00:00:00');return isNaN(d)?iso:`${d.getDate()} ${BLN[d.getMonth()]} ${d.getFullYear()}`}
function fmtDateShort(iso){if(!iso)return'-';const d=new Date(iso+'T00:00:00');return isNaN(d)?iso:`${d.getDate()} ${BLN_S[d.getMonth()]} ${d.getFullYear()}`}
function fmtJamRange(j){if(j.jamEnd)return j.jam+' - '+j.jamEnd;const h=parseInt(String(j.jam||'09').split('.')[0],10);return j.jam+' - '+String(h+1).padStart(2,'0')+'.00'}
function shortTh(name){return String(name||'').split(' ')[0]}
function parseEx(str){
 const m=String(str||'').match(/^(.+?)\s*\(([^)]+)\)\s*:?\s*(.*)$/);
 if(!m)return{name:String(str||''),meta:'',note:''};
 return{name:m[1].trim(),meta:m[2].replace(/,\s*/g,' · ').replace(/repetisi,\s*/i,'repetisi × '),note:m[3].trim()};
}
const seed=()=>({
 currentPid:0,
 p:NAMES.map((n,i)=>({
  id:i,n,
  tel:'0812-3456-78'+(10+i),
  goal:i===0?'Terapi Nyeri Lutut':i===1?'Terapi Nyeri Bahu':i===2?'Terapi Punggung Bawah':['Nyeri punggung bawah','Cedera lutut','Nyeri bahu','Nyeri leher'][i%4],
  nilai:i===0?{area:'Lutut kanan',nyeri:6,batas:'Nyeri saat naik tangga',perlu:true}:
        i===1?{area:'Bahu kanan',nyeri:5,batas:'Sulit mengangkat tangan ke atas',perlu:true}:
        i===2?{area:'Punggung bawah',nyeri:6,batas:'Sulit membungkuk lama',perlu:true}:null,
  plan:i===0?{
   judul:'Rehabilitasi Nyeri Lutut',
   tujuan:'Menurunkan nyeri dari skala 6 ke 2 dan meningkatkan kemampuan berjalan.',
   total:10,frek:'2x/minggu',target:'Berjalan tanpa nyeri naik tangga',
   iv:['Terapi manual','Terapi latihan']
  }:i===1?{
   judul:'Rehabilitasi Nyeri Bahu',
   tujuan:'Mengurangi kekakuan sendi bahu dan mengembalikan rentang gerak lengan.',
   total:8,frek:'2x/minggu',target:'Mengangkat lengan tanpa nyeri',
   iv:['Terapi manual','Panas / dingin','Terapi latihan']
  }:i===2?{
   judul:'Rehabilitasi Punggung Bawah',
   tujuan:'Menurunkan ketegangan otot punggung dan memperbaiki postur duduk.',
   total:6,frek:'1x/minggu',target:'Duduk 60 menit tanpa nyeri punggung',
   iv:['Terapi manual','Edukasi postur','Terapi latihan']
  }:null,
  sesi:i===0?[
   {tgl:'2026-11-02',aksi:'Evaluasi & terapi manual',a:6,b:5,ringkas:'Pasien mulai beradaptasi dengan terapi.',ex:[]},
   {tgl:'2026-11-05',aksi:'Terapi manual & kompres hangat',a:6,b:4,ringkas:'Rentang gerak lutut membaik.',ex:[]},
   {tgl:'2026-11-09',aksi:'Terapi latihan dasar',a:5,b:4,ringkas:'Stabilitas sendi meningkat.',ex:[]},
   {tgl:'2026-11-12',aksi:'Penguatan otot paha',a:4,b:3,ringkas:'Nyeri berkurang saat berjalan datar.',ex:[]},
   {tgl:'2026-11-19',aksi:'Terapi latihan & evaluasi',a:4,b:2,ringkas:'Nyeri lutut berkurang dan berjalan lebih nyaman. Lanjutkan latihan sesuai instruksi.',ex:[
    'Ekstensi lutut duduk (10 repetisi × 2 set, 2x/hari): Luruskan lutut, tahan 5 detik.',
    'Peregangan berdiri (8 repetisi × 2 set, 1x/hari): Regangkan tubuh secara perlahan.'
   ]}
  ]:i===1?[
   {tgl:'2026-11-06',aksi:'Terapi manual bahu & kompres hangat',a:6,b:5,ringkas:'Otot bahu mulai lebih rileks setelah terapi pertama.',ex:[]},
   {tgl:'2026-11-11',aksi:'Mobilisasi sendi bahu',a:5,b:4,ringkas:'Rentang gerak lengan kanan bertambah.',ex:[]},
   {tgl:'2026-11-19',aksi:'Terapi latihan stabilisasi bahu',a:4,b:2,ringkas:'Kekakuan bahu berkurang signifikan. Lakukan latihan pendulum rutin di rumah.',ex:[
    'Pendulum bahu (10 repetisi × 2 set, 2x/hari): Ayunkan lengan rileks membentuk lingkaran kecil.',
    'Rotasi bahu ringan (8 repetisi × 2 set, 1x/hari): Putar bahu perlahan ke belakang dan depan.'
   ]}
  ]:i===2?[
   {tgl:'2026-11-07',aksi:'Evaluasi postur & terapi manual',a:6,b:5,ringkas:'Ketegangan otot lumbal mulai berkurang.',ex:[]},
   {tgl:'2026-11-12',aksi:'Peregangan punggung & elektroterapi',a:5,b:3,ringkas:'Pasien lebih nyaman saat membungkuk ringan.',ex:[]},
   {tgl:'2026-11-19',aksi:'Latihan penguatan core dasar',a:4,b:2,ringkas:'Nyeri punggung bawah jauh membaik. Pertahankan postur duduk tegak dan lakukan latihan.',ex:[
    'Peregangan cat-cow (10 repetisi × 2 set, 2x/hari): Lengkungkan dan turunkan punggung secara perlahan.',
    'Bridge panggul (8 repetisi × 2 set, 1x/hari): Angkat panggul perlahan, tahan 5 detik.'
   ]}
  ]:[]
 })),
 j:[
  // Akun Lengkap 1: Sari Wulandari (pid: 0)
  {id:0,pid:0,tgl:'2026-11-22',jam:'14.00',jamEnd:'15.00',th:'Ibnaty Salsabila',r:'Ruang Terapi 2',layanan:'Terapi Nyeri Lutut',s:'Terjadwal',praSesi:null},
  {id:1,pid:0,tgl:'2026-11-12',jam:'10.00',jamEnd:'11.00',th:'Ibnaty Salsabila',r:'Ruang Terapi 2',layanan:'Terapi Nyeri Lutut',s:'Selesai'},
  {id:2,pid:0,tgl:'2026-11-09',jam:'10.00',jamEnd:'11.00',th:'Ibnaty Salsabila',r:'Ruang Terapi 2',layanan:'Terapi Nyeri Lutut',s:'Selesai'},
  {id:3,pid:0,tgl:'2026-11-05',jam:'09.00',jamEnd:'10.00',th:'Ibnaty Salsabila',r:'Ruang Terapi 2',layanan:'Terapi Nyeri Lutut',s:'Selesai'},
  {id:4,pid:0,tgl:'2026-11-02',jam:'09.00',jamEnd:'10.00',th:'Ibnaty Salsabila',r:'Ruang Terapi 2',layanan:'Terapi Nyeri Lutut',s:'Selesai'},
  // Akun Lengkap 2: Andi Pratama (pid: 1)
  {id:5,pid:1,tgl:'2026-11-23',jam:'10.00',jamEnd:'11.00',th:'Dewi Lestari',r:'Ruang Terapi 1',layanan:'Terapi Nyeri Bahu',s:'Terjadwal',praSesi:null},
  {id:6,pid:1,tgl:'2026-11-19',jam:'10.00',jamEnd:'11.00',th:'Dewi Lestari',r:'Ruang Terapi 1',layanan:'Terapi Nyeri Bahu',s:'Selesai'},
  {id:7,pid:1,tgl:'2026-11-11',jam:'09.00',jamEnd:'10.00',th:'Dewi Lestari',r:'Ruang Terapi 1',layanan:'Terapi Nyeri Bahu',s:'Selesai'},
  {id:8,pid:1,tgl:'2026-11-06',jam:'09.00',jamEnd:'10.00',th:'Dewi Lestari',r:'Ruang Terapi 1',layanan:'Terapi Nyeri Bahu',s:'Selesai'},
  // Akun Lengkap 3: Budi Hartono (pid: 2)
  {id:9,pid:2,tgl:'2026-11-24',jam:'13.00',jamEnd:'14.00',th:'Rani Wijaya',r:'Ruang Terapi 3',layanan:'Terapi Punggung Bawah',s:'Terjadwal',praSesi:null},
  {id:10,pid:2,tgl:'2026-11-19',jam:'13.00',jamEnd:'14.00',th:'Rani Wijaya',r:'Ruang Terapi 3',layanan:'Terapi Punggung Bawah',s:'Selesai'},
  {id:11,pid:2,tgl:'2026-11-12',jam:'11.00',jamEnd:'12.00',th:'Rani Wijaya',r:'Ruang Terapi 3',layanan:'Terapi Punggung Bawah',s:'Selesai'},
  {id:12,pid:2,tgl:'2026-11-07',jam:'11.00',jamEnd:'12.00',th:'Rani Wijaya',r:'Ruang Terapi 3',layanan:'Terapi Punggung Bawah',s:'Selesai'},
  // Slot terisi di 2026-12-10 (08.00 & 09.00 tidak tersedia saat uji Jadwal Ulang)
  {id:13,pid:4,tgl:'2026-12-10',jam:'08.00',jamEnd:'09.00',th:'Dewi Lestari',r:'Ruang Terapi 1',layanan:'Terapi Lutut',s:'Terjadwal'},
  {id:14,pid:3,tgl:'2026-12-10',jam:'09.00',jamEnd:'10.00',th:'Rani Wijaya',r:'Ruang Terapi 3',layanan:'Terapi Leher',s:'Terjadwal'},
  {id:15,pid:5,tgl:'2026-11-20',jam:'15.00',jamEnd:'16.00',th:'Rani Wijaya',r:'Ruang Terapi 1',layanan:'Terapi Lutut',s:'Terjadwal'}
 ],
 notif:[
  {id:1,pid:0,title:'Jadwal ulang disetujui',status:'Disetujui',lines:['Jadwal baru: Selasa, 24 Nov 2026 · 09.00–10.00','Ruangan: Ruang Terapi 2','Terapis: Ibnaty Salsabila'],read:false},
  {id:2,pid:0,title:'Jadwal ulang ditolak',status:'Ditolak',lines:['Slot yang diajukan sudah terisi, silahkan ajukan ulang jadwal lainnya.','Jadwal lama tetap berlaku.'],read:false},
  {id:3,pid:1,title:'Jadwal ulang disetujui',status:'Disetujui',lines:['Jadwal baru: Senin, 23 Nov 2026 · 10.00–11.00','Ruangan: Ruang Terapi 1','Terapis: Dewi Lestari'],read:false},
  {id:4,pid:1,title:'Jadwal ulang ditolak',status:'Ditolak',lines:['Slot yang diajukan sudah terisi, silahkan ajukan ulang jadwal lainnya.','Jadwal lama tetap berlaku.'],read:false},
  {id:5,pid:2,title:'Jadwal ulang disetujui',status:'Disetujui',lines:['Jadwal baru: Selasa, 24 Nov 2026 · 13.00–14.00','Ruangan: Ruang Terapi 3','Terapis: Rani Wijaya'],read:false},
  {id:6,pid:2,title:'Jadwal ulang ditolak',status:'Ditolak',lines:['Slot yang diajukan sudah terisi, silahkan ajukan ulang jadwal lainnya.','Jadwal lama tetap berlaku.'],read:false}
 ]
});
let db;try{db=JSON.parse(localStorage.getItem(KEY))}catch(e){}
db=db||seed();
if(!Array.isArray(db.notif))db.notif=[];
if(typeof db.currentPid!=='number')db.currentPid=0;
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(db))}catch(e){}};
const P=id=>db.p.find(x=>x.id==id),J=id=>db.j.find(x=>x.id==id),CP=()=>P(db.currentPid)||db.p[0];
