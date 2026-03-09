import moment from 'moment';
interface IPengadaan {
  id: string;
  
  nilai_spk: string;
  no_po: string;
  tanggal_awal: string;
  tanggal_akhir: string;
  tanggal_akhir_perjanjian: string;
  status: string;
}

export const PengadaanField = {
  id: null, // id field primary key harus ada ini perlu untuk update
  
  nilai_spk: null,
  no_po: null,
  
  tanggal_awal:moment().format("YYYY-MM-DD"),
  tanggal_akhir:null,
  tanggal_akhir_perjanjian:null,
  
  status: null
}

export type { IPengadaan };
