/* ===== Data contoh ===== */
const jadwal = [
  ['Andi Pratama','0812-3456-7890','20 Nov 2026 · 10.00','Rani'],
  ['Sari Wulandari','0813-4821-9034','18 Nov 2026 · 11.00','Dewi'],
  ['Budi Hartono','0857-2910-4412','',''],
  ['Maya Putri','0812-8834-1209','21 Nov 2026 · 09.00','Dewi'],
  ['Rizky Saputra','0821-6504-3318','21 Nov 2026 · 13.00','Rani'],
  ['Nina Lestari','0856-7712-9045','22 Nov 2026 · 10.30','Rani'],
  ['Dimas Nugroho','0813-9045-2187','22 Nov 2026 · 14.00','Dewi'],
  ['Intan Permata','0819-4412-8033','24 Nov 2026 · 09.00','Rani'],
  ['Fajar Hidayat','0857-6120-5591','24 Nov 2026 · 11.30','Dewi'],
  ['Rina Oktavia','0822-3390-1478','','']
].map(([nama,telp,waktu,terapis]) => ({nama,telp,waktu,terapis}));

const antrean = [
  ['Andi Pratama','09.00','Rani',2,'No-show'],['Sari Wulandari','09.30','Dewi',1,'Sedang Berlangsung'],
  ['Budi Hartono','10.00','Rani',3,'Menunggu'],['Maya Putri','10.30','Dewi',2,'Menunggu'],
  ['Rizky Saputra','11.00','Rani',1,'Menunggu'],['Nina Lestari','11.30','Arif',3,'Sedang Berlangsung'],
  ['Dimas Nugroho','13.00','Rani',2,'Menunggu'],['Intan Permata','13.30','Dewi',1,'Selesai'],
  ['Fajar Hidayat','14.00','Rani',2,'Selesai'],['Rina Oktavia','14.30','Dewi',3,'Menunggu']
].map(([nama,jam,terapis,r,status]) => ({nama,jam,terapis,ruang:'Ruang Terapi '+r,status}));

const pasien = [
  ['Andi Pratama','0812-3456-7890','12 Nov 2026'],['Andini Putri','0813-2200-4411','09 Nov 2026'],
  ['Bima Saputra','0821-7788-1020','30 Okt 2026'],['Budi Hartono','0857-3300-1188','28 Okt 2026'],
  ['Budi Santoso','0812-9000-2211','15 Nov 2026'],['Citra Lestari','0857-6001-3322','21 Okt 2026'],
  ['Dewi Lestari','0813-4410-7799','14 Nov 2026'],['Hendra Wijaya','0852-1100-6633','14 Nov 2026'],
  ['Rina Kartika','0878-5521-9004','10 Nov 2026'],['Rizky Maulana','0819-3020-4455','13 Nov 2026']
];

const penilaian = [
  ['Sari Wulandari','Nyeri punggung bawah','10.30 – 11.00',true],['Andi Pratama','Cedera lutut','11.00 – 11.30',true],
  ['Rizky Maulana','Pemulihan pasca operasi','13.00 – 13.30',true],['Maya Putri','Nyeri leher','13.30 – 14.00'],
  ['Budi Hartono','Pasca stroke ringan','14.00 – 14.30'],['Nina Lestari','Cedera pergelangan kaki','14.30 – 15.00'],
  ['Dimas Nugroho','Nyeri bahu kronis','15.00 – 15.30'],['Intan Permata','Pemulihan pasca fraktur','15.30 – 16.00'],
  ['Fajar Hidayat','Skoliosis ringan','16.00 – 16.30'],['Rina Oktavia','Nyeri sendi lutut','16.30 – 17.00']
].map(([nama,tujuan,jam,sudah]) => ({nama,tujuan,jam,sudah:!!sudah}));

const rencana = [
  ['Budi Santoso','Nyeri bahu','18 Nov 2026'],['Dewi Lestari','Pemulihan pasca operasi lutut','19 Nov 2026'],
  ['Rizky Maulana','Nyeri punggung bawah','19 Nov 2026'],['Maya Putri','Nyeri leher kronis','20 Nov 2026'],
  ['Nina Lestari','Cedera pergelangan kaki','20 Nov 2026'],['Sari Wulandari','Pemulihan pasca fraktur lengan','21 Nov 2026',true],
  ['Andi Pratama','Cedera lutut','21 Nov 2026',true],['Dimas Nugroho','Skoliosis ringan','21 Nov 2026',true],
  ['Intan Permata','Pemulihan pasca stroke ringan','21 Nov 2026',true],['Fajar Hidayat','Nyeri sendi lutut','21 Nov 2026',true]
].map(([nama,tujuan,tgl,ada]) => ({nama,tujuan,tgl,ada:!!ada}));

const program = [
  ['Andi Pratama','Rehabilitasi Nyeri Lutut','8 dari 8'],['Andini Putri','Terapi Nyeri Punggung','2 dari 6'],
  ['Bima Saputra','Pemulihan Bahu','10 dari 10'],['Citra Lestari','Terapi Nyeri Leher','3 dari 6'],
  ['Budi Hartono','Pemulihan Punggung','2 dari 8'],['Budi Santoso','Rehabilitasi Pergelangan','3 dari 6'],
  ['Dewi Lestari','Pemulihan Bahu','5 dari 8'],['Hendra Wijaya','Terapi Nyeri Leher','3 dari 6'],
  ['Rina Kartika','Terapi Nyeri Punggung','2 dari 6'],['Rizky Maulana','Pemulihan Lutut','4 dari 8']
].map(([nama,prog,sesi]) => ({nama,prog,sesi,status:'Aktif'}));

const catatan = [
  ['Sari Wulandari','Terapi Nyeri Punggung Bawah',3,10,'16 Nov 2026'],['Budi Santoso','Rehabilitasi Pasca Cedera Lutut',6,12,'15 Nov 2026'],
  ['Rina Kartika','Terapi Pemulihan Bahu',1,6,''],['Hendra Wijaya','Terapi Kekakuan Leher',4,8,'14 Nov 2026'],
  ['Dewi Lestari','Pemulihan Pasca Operasi Lutut',8,12,'14 Nov 2026'],['Andi Pratama','Terapi Nyeri Lutut Kronis',5,10,'13 Nov 2026'],
  ['Nina Lestari','Cedera Pergelangan Kaki',2,8,'12 Nov 2026'],['Dimas Nugroho','Skoliosis Ringan',7,10,'12 Nov 2026'],
  ['Intan Permata','Pemulihan Pasca Fraktur',3,6,'11 Nov 2026'],['Fajar Hidayat','Nyeri Sendi Lutut',4,8,'11 Nov 2026']
];

let latihan = [
  {nama:'Ekstensi lutut duduk',desk:'Luruskan lutut, tahan 5 detik.',rep:'10 repetisi',set:'2 set',frek:'2x/hari'},
  {nama:'Peregangan berdiri',desk:'Regangkan tubuh secara perlahan.',rep:'8 repetisi',set:'2 set',frek:'1x/hari'}
];

