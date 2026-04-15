/* ── SEED DATA ── */

const AKTOR = [
  { id:1, name:'Guru',           ppk:'Kepala Sekolah', has_tk:false, tt:true,  status:'active', approval:'ppk_only',        format:'Observasi Kelas' },
  { id:2, name:'Kepala Sekolah', ppk:'Kepala Dinas',   has_tk:true,  tt:false, status:'active', approval:'tk_assisted_ppk', format:'Observasi Satpen' },
  { id:3, name:'Pengawas Sekolah',ppk:'Kepala Dinas',  has_tk:true,  tt:false, status:'active', approval:'auto_approve',    format:'Pendampingan Satpen' },
  { id:4, name:'GPK',            ppk:'Kepala Sekolah', has_tk:false, tt:true,  status:'active', approval:'auto_approve',    format:'Observasi Kelas' },
  { id:5, name:'Guru ASN Swasta',ppk:'Kepala Sekolah', has_tk:false, tt:true,  status:'plan',   approval:'ppk_only',        format:'Observasi Kelas' },
  { id:6, name:'KS ASN Swasta',  ppk:'Kepala Dinas',   has_tk:true,  tt:false, status:'plan',   approval:'tk_assisted_ppk', format:'Observasi Satpen' },
  { id:7, name:'Pamong Belajar', ppk:'Kepala SPNF',    has_tk:false, tt:true,  status:'plan',   approval:'ppk_only',        format:'Observasi Kelas' },
  { id:8, name:'Kepala SPNF',    ppk:'Dinas',          has_tk:true,  tt:false, status:'plan',   approval:'tk_assisted_ppk', format:'Observasi Satpen' },
  { id:9, name:'Penilik',        ppk:'Dinas',          has_tk:false, tt:false, status:'plan',   approval:'auto_approve',    format:'Pendampingan Satpen' },
];

/* PK indikator per aktor — seed dari PRD v0.4 */
const PK_DATA = {
  'Guru': [
    { id:1, dim:'Dimensi: Manajemen Kelas',      title:'Keteraturan Suasana Kelas',    desc:'Suasana kelas yang kondusif untuk proses belajar, dengan minimal disrupsi yang mengalihkan perhatian peserta didik dari aktivitas belajar.' },
    { id:2, dim:'Dimensi: Manajemen Kelas',      title:'Penerapan Disiplin Positif',   desc:'Penerapan prinsip disiplin positif dalam mengelola perilaku dan kebiasaan kelas yang telah disepakati bersama.' },
    { id:3, dim:'Dimensi: Dukungan Psikologis',  title:'Ekspektasi pada Peserta Didik',desc:'Pengkomunikasian ekspektasi yang tinggi kepada semua peserta didik dalam menumbuhkan motivasi.' },
    { id:4, dim:'Dimensi: Dukungan Psikologis',  title:'Perhatian dan Kepedulian',     desc:'Pemberian perhatian dan dukungan sesuai dengan kebutuhan belajar setiap peserta didik untuk memotivasi mereka.' },
    { id:5, dim:'Dimensi: Dukungan Psikologis',  title:'Umpan Balik Konstruktif',      desc:'Penyampaian informasi proses dan hasil aktivitas kepada peserta didik untuk memotivasi peningkatan kapasitasnya.' },
    { id:6, dim:'Dimensi: Metode Pembelajaran',  title:'Instruksi yang Adaptif',       desc:'Penyesuaian praktik pembelajaran sebagai respons atas umpan balik dan respons peserta didik terhadap kebutuhan belajarnya.' },
    { id:7, dim:'Dimensi: Metode Pembelajaran',  title:'Instruksi Pembelajaran',       desc:'Penjelasan terstruktur tentang konsep dan aktivitas pembelajaran disertai demonstrasi, ilustrasi, atau contoh yang relevan dan kontekstual.' },
    { id:8, dim:'Dimensi: Metode Pembelajaran',  title:'Aktivitas Interaktif',         desc:'Praktik pembelajaran yang mendorong kolaborasi dan komunikasi antar peserta didik dalam peningkatan efektivitas pembelajaran.' },
  ],
  'Kepala Sekolah': [
    { id:1, dim:'Dimensi: Kepemimpinan Pembelajaran', title:'Presentasi Visi-Misi Sekolah',     desc:'Upaya mempresentasikan visi-misi dan prioritas satuan pendidikan yang berpusat pada peningkatan kualitas pembelajaran.' },
    { id:2, dim:'Dimensi: Kepemimpinan Pembelajaran', title:'Presentasi Program Sekolah',       desc:'Upaya melakukan presentasi persuasif tentang program sekolah berbasis data untuk peningkatan kualitas pembelajaran.' },
    { id:3, dim:'Dimensi: Kepemimpinan Pembelajaran', title:'Memandu Perencanaan Pembelajaran', desc:'Upaya memandu pertemuan perencanaan program dan anggaran sekolah berbasis data.' },
  ],
  'Pengawas Sekolah': [
    { id:1, dim:'Dimensi: D3 Kepemimpinan',      title:'Peningkatan Kepemimpinan Pembelajaran', desc:'Upaya meningkatkan kapasitas individu kepala satuan pendidikan.' },
    { id:2, dim:'Dimensi: D1 Kualitas Pembelajaran', title:'Peningkatan Kualitas Pembelajaran', desc:'Upaya pendampingan untuk meningkatkan kualitas pembelajaran di satuan pendidikan.' },
    { id:3, dim:'Dimensi: D4-D8 Iklim Sekolah',  title:'Peningkatan Iklim Sekolah',            desc:'Mencakup beragam upaya meningkatkan kapasitas praktik organisasi pada satuan pendidikan.' },
    { id:4, dim:'Dimensi: E Pengelolaan',         title:'Peningkatan Kualitas Pengelolaan',     desc:'Mencakup beragam upaya meningkatkan kapasitas sistem organisasi dalam pengelolaan satuan pendidikan.' },
  ],
};

/* Clone untuk aktor yang share seed yang sama */
['GPK', 'Guru ASN Swasta'].forEach(n => {
  PK_DATA[n] = PK_DATA['Guru'].map(x => ({ ...x }));
});
['KS ASN Swasta'].forEach(n => {
  PK_DATA[n] = PK_DATA['Kepala Sekolah'].map(x => ({ ...x }));
});
['Penilik'].forEach(n => {
  PK_DATA[n] = PK_DATA['Pengawas Sekolah'].map(x => ({ ...x }));
});
['Pamong Belajar', 'Kepala SPNF'].forEach(n => {
  PK_DATA[n] = [];
});

/* State per aktor untuk Perencanaan */
const P_STATE = {};
AKTOR.forEach(a => {
  P_STATE[a.id] = {
    approval:        a.approval,
    sepakat:         'pegawai',
    has_tt:          a.tt,
  };
});
