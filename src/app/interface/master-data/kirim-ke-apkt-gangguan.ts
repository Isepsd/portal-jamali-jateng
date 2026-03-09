// import moment from 'moment';
// ASET STATUS
interface IJadwalPemerliharaan {
  id_apkt_trans_jar: string;
  no_apkt : string;
  jenis_laporan : string;
  status_laporan : string;
  
}

export const JadwalPemerliharaanFeild = {
  id_apkt_trans_jar: null,
  no_apkt:null,
  jenis_laporan: null,
  status_laporan: null,
  
  
}

// ASET STATUS
interface IJadwalPemerliharaanGardu {
  trans_jadwal_har_id: number;
  id_gardu_induk: any;
  // id_og: any;
  trans_jadwal_har_gardu_id: any;

}

export const JadwalPemerliharaanGarduFeild = {
  trans_jadwal_har_id: null,
  id_gardu_induk: null,
  trans_jadwal_har_gardu_id: null,
  // id_og: null,
}

interface IJadwalPemerliharaanDokumentasi {
  nama_dok: any;
  nama_file: any;
  trans_jadwal_har_dok_id: number;
  trans_jadwal_har_id: any

}

export const JadwalPemerliharaanDokumentasiFeild = {
  nama_dok: null,
  nama_file: null,
  trans_jadwal_har_dok_id: null,
  trans_jadwal_har_id: null,
}

export type { IJadwalPemerliharaan, IJadwalPemerliharaanGardu, IJadwalPemerliharaanDokumentasi };


