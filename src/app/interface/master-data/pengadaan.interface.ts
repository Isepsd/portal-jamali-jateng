import moment from 'moment';
interface IPengadaan {
  id: string;
  judul: string;
  bidang: string;
  nodin: string;
  no_pr: string;
  no_rks: string;
  nilai_anggaran: string;
  hps: string;
  no_spk: string;
  nilai_spk: string;
  no_po: string;
  alasan_pembatalan: string;
  keterangan_dashboard: string;
  tanggal_nodin: string;
  terima_nodin: string;
  tanggal_awal: string;
  tanggal_akhir: string;
  tanggal_akhir_perjanjian: string;
  sumber_anggaran: string;
  jenis: string;
  pemeliharaan: string;
  metode: string;
  cara_bayar: string;
  // created_user: string;
  // updated_user: string;
  status:string;
  id_induk: string;
  penyedia: string;
  nilai_jaminan: string;
  bank: string;
  no_bank_garansi: string;
  tanggal_jaminan: string;
  tanggal_berlaku: string;
  status_jaminan: string;
}

export const PengadaanField = {
  id: null, // id field primary key harus ada ini perlu untuk update
  judul: null,
  bidang: null,
  nodin: null,
  no_pr: null,
  no_rks: null,
  nilai_anggaran: null,
  hps: null,
  no_spk: null,
  nilai_spk: null,
  no_po: null,
  alasan_pembatalan: null,
  keterangan_dashboard: null,
  tanggal_nodin:moment().format("YYYY-MM-DD"),
  terima_nodin:null,
  tanggal_rks:null,
  tanggal_awal:moment().format("YYYY-MM-DD"),
  tanggal_akhir:null,
  tanggal_akhir_perjanjian:null,
  sumber_anggaran:null,
  jenis: null,
  pemeliharaan: null,
  metode: null,
  cara_bayar: null,
  status: null,
  id_induk: null,
  penyedia: null,
  nilai_jaminan: null,
  bank: null,
  no_bank_garansi: null,
  tanggal_jaminan: null,
  tanggal_berlaku: null,
  status_jaminan: null,
  // created_user: '',
  // updated_user: '',
  // status: true
}

export type { IPengadaan };
