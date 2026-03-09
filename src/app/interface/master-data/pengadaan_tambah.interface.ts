import moment from 'moment';
interface IPengadaan {
  id: string;
  judul: string;
  bidang: string;
  nodin: string;
  no_pr: string;
  no_rks: string;
  no_spk: string;
  metode: string;
  sumber_anggaran: string;
  nilai_anggaran: string;
  tanggal_nodin: string;
  tanggal_rks: string;
  terima_nodin: string;
  hps: string;
  status: string;
  keterangan_dashboard: string;
  jenis: string;
  pemeliharaan: string;
  id_induk: string;
  cara_bayar: string;
  penyedia: string;
  nilai_jaminan: string;
  bank: string;
  no_bank_garansi: string;
  tanggal_jaminan: string;
  tanggal_berlaku: string;
  status_jaminan: string;
}

export const PengadaanField = {
  id: null,
  tanggal_nodin:moment().format("YYYY-MM-DD"),
  judul: null,
  bidang: null,
  nodin: null,
  no_pr: null,
  no_rks: null,
  no_spk: null,
  metode: null,
  sumber_anggaran: null,
  nilai_anggaran: null,
  tanggal_rks: null,
  terima_nodin: null,
  hps: null,
  status: 1,
  keterangan_dashboard: null,
  jenis: null,
  id_induk: null,
  cara_bayar: null,
  penyedia: null,
  nilai_jaminan: null,
  bank: null,
  no_bank_garansi: null,
  tanggal_jaminan: null,
  tanggal_berlaku: null,
  status_jaminan: null,
}

export type { IPengadaan };
